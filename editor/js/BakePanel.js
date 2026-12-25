/**
 * 离线烘焙导出面板（three-map-editor）。
 *
 * 顶栏「烘焙」菜单 →「烘焙导出」打开本面板：集中列出所有离线烘焙模块，
 * 每个模块有独立的烘焙按钮与进度条；物理烘焙完成后显示结果摘要，并可下载 `.zip.pt3` 烘焙包：
 *   manifest.json（说明）+ project.json（保存按钮同源原始场景 JSON）+ 各模块数据文件（physics/scene.dna、physics/bake.json）。
 * 后续风场、无人机离线风场打表等模块在 BAKE_MODULES 中按同一结构接入（提供 run 函数并把数据文件加入打包器）。
 */
const EXPORT_PACKAGE_NAME = 'scene-bake.zip.pt3';

const BAKE_MODULES = [
	{
		id: 'physics',
		title: '物理烘焙',
		description: '按场景生成 Bullet DNA + bake.json（碰撞体、刚体、节点映射）',
		available: true,
	},
	{
		id: 'wind',
		title: '风场烘焙',
		description: '离线预计算风场数据（后续版本接入）',
		available: false,
	},
	{
		id: 'drone-aero',
		title: '无人机结构离线风场打表',
		description: '无人机旋翼/结构气动查表（后续版本接入）',
		available: false,
	},
];

// 面板状态在模块级保存：关闭面板后重新打开仍可看到上一次的结果与下载按钮（同一场景内）；
// 新建/打开/导入场景（editor.clear() → editorCleared）时会清空结果缓存并重置界面。
const bakeState = {
	physics: {
		status: 'idle', // idle | running | done | error | cancelled
		percent: 0,
		done: 0,
		total: 0,
		message: '',
		controller: null,
		worker: null,
		runId: 0,
		result: null,
		error: null,
		projectBytes: 0,
		startedAt: null, // 本次烘焙开始时刻（performance.now()）；null 表示未在计时
		elapsedMs: 0,
	},
};

// 当前打开面板（若有）在场景被清空/替换时用于重置界面显示；面板关闭后置 null。
let activeBakePanelReset = null;
// 当前打开面板的界面刷新函数（计时器每 100ms 用它刷新已耗时显示）；面板关闭后置 null。
let activeBakePanelRefresh = null;
// 已耗时计时器的 setInterval 句柄；仅在 running 状态存在，结束/取消/出错/场景清理时清除。
let physicsElapsedTimerId = null;
// 每个 editor 只挂一次 editorCleared 监听：新建/打开/导入 .zip.pt3 都经 editor.clear() 触发该信号。
const bakeCleanupEditors = new WeakSet();

function abortActivePhysicsWorker() {

	const state = bakeState.physics;
	if ( state.worker ) {

		try {

			state.worker.terminate();

		} catch ( error ) {

			// ignore

		}
		state.worker = null;

	}
	if ( state.controller ) {

		const controller = state.controller;
		state.controller = null;
		try {

			controller.abort();

		} catch ( error ) {

			// ignore

		}

	}

}

// 新载入/打开场景后清除烘焙界面与内存缓存：终止运行中的烘焙 Worker、abort 旧任务、清空结果对象与导入提示。
function resetPhysicsBakeOnSceneCleared() {

	const state = bakeState.physics;
	// 递增 runId：旧烘焙的进度/结果/异常回调与 finally 都会因 runId 不匹配而失效，不再改动新状态。
	state.runId ++;
	abortActivePhysicsWorker();
	stopElapsedTimer();
	state.status = 'idle';
	state.percent = 0;
	state.done = 0;
	state.total = 0;
	state.message = '';
	state.result = null;
	state.error = null;
	state.projectBytes = 0;
	state.startedAt = null;
	state.elapsedMs = 0;
	if ( activeBakePanelReset ) activeBakePanelReset();

}

function ensureSceneClearedCleanup( editor ) {

	if ( ! editor || ! editor.signals || ! editor.signals.editorCleared || bakeCleanupEditors.has( editor ) ) return;
	bakeCleanupEditors.add( editor );
	editor.signals.editorCleared.add( function () {

		resetPhysicsBakeOnSceneCleared();

	} );

}

function formatBytes( n ) {

	if ( typeof n !== 'number' || ! isFinite( n ) ) return '-';
	if ( n < 1024 ) return n + ' B';
	if ( n < 1024 * 1024 ) return ( n / 1024 ).toFixed( 1 ) + ' KB';
	return ( n / 1024 / 1024 ).toFixed( 2 ) + ' MB';

}

// 已耗时显示：60 秒内保留 1 位小数（短耗时也能看到计时在走），超过 60 秒显示「分 秒」。
function formatElapsed( ms ) {

	const value = ( typeof ms === 'number' && isFinite( ms ) && ms > 0 ) ? ms : 0;
	if ( value < 60000 ) return ( value / 1000 ).toFixed( 1 ) + ' 秒';
	const totalSeconds = Math.floor( value / 1000 );
	return Math.floor( totalSeconds / 60 ) + ' 分 ' + String( totalSeconds % 60 ).padStart( 2, '0' ) + ' 秒';

}

function stopElapsedTimer() {

	if ( physicsElapsedTimerId !== null ) {

		clearInterval( physicsElapsedTimerId );
		physicsElapsedTimerId = null;

	}

}

// 独立的 100ms 计时器：不依赖 Worker 进度消息，即使当前阶段长时间没有进度回报（例如加载 Ammo / VHACD / DNA 导出），
// 界面上的「已耗时」也会持续跳动，让用户知道烘焙仍在进行而不是卡死。
function startElapsedTimer() {

	stopElapsedTimer();
	physicsElapsedTimerId = setInterval( function () {

		const state = bakeState.physics;
		if ( state.status !== 'running' || state.startedAt === null ) {

			stopElapsedTimer();
			return;

		}
		state.elapsedMs = Math.max( 0, performance.now() - state.startedAt );
		if ( activeBakePanelRefresh ) activeBakePanelRefresh();

	}, 100 );

}

// 用导入包内的 project.json 还原编辑器场景：与「文件 → 打开」同一路径（editor.clear() → editor.fromJSON）。
// fromJSON 是异步的（ObjectLoader.parseAsync），这里等待场景恢复完成后再提示导入结果（不自动重新烘焙）。
function loadProjectJsonIntoEditor( editor, projectJson ) {

	return new Promise( function ( resolve, reject ) {

		let settled = false;
		async function onEditorCleared() {

			try {

				await editor.fromJSON( projectJson );
				if ( settled ) return;
				settled = true;
				resolve();

			} catch ( error ) {

				if ( ! settled ) {

					settled = true;
					reject( error );

				}

			} finally {

				editor.signals.editorCleared.remove( onEditorCleared );

			}

		}

		editor.signals.editorCleared.add( onEditorCleared );
		try {

			editor.clear();

		} catch ( error ) {

			editor.signals.editorCleared.remove( onEditorCleared );
			if ( ! settled ) {

				settled = true;
				reject( error );

			}

		}

	} );

}

function openBakePanel( editor, options ) {

	ensureSceneClearedCleanup( editor );
	if ( document.querySelector( '[data-bake-panel]' ) ) return;

	const state = bakeState.physics;

	const overlay = document.createElement( 'div' );
	overlay.setAttribute( 'data-bake-panel', '1' );
	overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;font-family:sans-serif;';

	const panel = document.createElement( 'div' );
	panel.style.cssText = 'width:620px;max-width:92vw;max-height:86vh;overflow:auto;background:#ffffff;color:#222222;border-radius:10px;padding:20px 22px;box-shadow:0 10px 36px rgba(0,0,0,0.38);box-sizing:border-box;';

	let modulesHtml = '';
	for ( const mod of BAKE_MODULES ) {

		modulesHtml += '<div data-bake-module="' + mod.id + '" style="display:flex;align-items:center;gap:14px;padding:12px 0;border-top:1px solid #eceff2;">' +
			'<div style="flex:1;min-width:0;">' +
			'<div style="font-size:13px;font-weight:600;">' + mod.title + '</div>' +
			'<div style="font-size:12px;color:#777;margin-top:2px;">' + mod.description + '</div>' +
			'<div style="height:8px;background:#e8eaed;border-radius:4px;overflow:hidden;margin-top:8px;"><div data-bake-bar="' + mod.id + '" style="height:100%;width:0%;background:#2196f3;transition:width 0.15s;"></div></div>' +
			'<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-top:4px;">' +
			'<div data-bake-status="' + mod.id + '" style="font-size:12px;color:#555;">' + ( mod.available ? '未开始' : '后续版本接入' ) + '</div>' +
			'<div data-bake-elapsed="' + mod.id + '" style="font-size:12px;color:#777;white-space:nowrap;font-variant-numeric:tabular-nums;"></div>' +
			'</div>' +
			'</div>' +
			'<button type="button" data-bake-start="' + mod.id + '"' + ( mod.available ? '' : ' disabled' ) + ' style="padding:6px 14px;cursor:' + ( mod.available ? 'pointer' : 'default' ) + ';white-space:nowrap;">' + ( mod.available ? '开始烘焙' : '后续功能' ) + '</button>' +
			'</div>';

	}

	panel.innerHTML =
		'<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">' +
		'<div style="font-size:17px;font-weight:600;">烘焙导出</div>' +
		'<div style="font-size:12px;color:#888;">离线烘焙数据打包（' + EXPORT_PACKAGE_NAME + '）</div>' +
		'</div>' +
		'<div style="font-size:12px;color:#666;margin-bottom:14px;line-height:1.6;">基于当前编辑器场景生成；打包内含 project.json（与「文件 → 保存」导出的原始场景 JSON 同源）及所有已生成烘焙数据。</div>' +
		'<div data-bake-import-status style="display:none;margin-bottom:12px;padding:8px 10px;background:#fff8e1;border:1px solid #ffe082;border-radius:6px;font-size:12px;line-height:1.6;color:#5d4037;white-space:pre-wrap;"></div>' +
		modulesHtml +
		'<div data-bake-results style="display:none;margin-top:16px;padding:12px 14px;background:#f6f8fa;border:1px solid #e1e6eb;border-radius:8px;">' +
		'<div style="font-size:13px;font-weight:600;margin-bottom:8px;">烘焙结果</div>' +
		'<div data-bake-result-summary style="font-size:12px;color:#333;line-height:1.8;"></div>' +
		'<div style="margin-top:10px;display:flex;align-items:center;gap:10px;">' +
		'<button type="button" data-bake-download style="padding:6px 14px;cursor:pointer;text-transform:none;">下载导出（' + EXPORT_PACKAGE_NAME + '）</button>' +
		'</div>' +
		'</div>' +
		'<div style="display:flex;justify-content:flex-end;margin-top:16px;">' +
		'<button type="button" data-bake-close style="padding:5px 16px;cursor:pointer;">关闭</button>' +
		'</div>';
	overlay.appendChild( panel );
	document.body.appendChild( overlay );

	const rows = {};
	for ( const mod of BAKE_MODULES ) {

		rows[ mod.id ] = {
			mod: mod,
			startBtn: panel.querySelector( '[data-bake-start="' + mod.id + '"]' ),
			barEl: panel.querySelector( '[data-bake-bar="' + mod.id + '"]' ),
			statusEl: panel.querySelector( '[data-bake-status="' + mod.id + '"]' ),
			elapsedEl: panel.querySelector( '[data-bake-elapsed="' + mod.id + '"]' ),
		};

	}
	const resultsEl = panel.querySelector( '[data-bake-results]' );
	const summaryEl = panel.querySelector( '[data-bake-result-summary]' );
	const downloadBtn = panel.querySelector( '[data-bake-download]' );
	const closeBtn = panel.querySelector( '[data-bake-close]' );
	const importStatusEl = panel.querySelector( '[data-bake-import-status]' );

	function setImportStatus( text, isError ) {

		importStatusEl.style.display = text ? 'block' : 'none';
		importStatusEl.textContent = text || '';
		importStatusEl.style.color = isError ? '#b71c1c' : '#5d4037';
		importStatusEl.style.background = isError ? '#ffebee' : '#fff8e1';
		importStatusEl.style.borderColor = isError ? '#ef9a9a' : '#ffe082';

	}

	function refresh() {

		const running = state.status === 'running';

		for ( const id in rows ) {

			const row = rows[ id ];
			if ( ! row.mod.available ) {

				row.barEl.style.width = '0%';
				row.statusEl.textContent = '后续版本接入';
				row.elapsedEl.textContent = '';
				row.startBtn.disabled = true;
				row.startBtn.textContent = '后续功能';
				continue;

			}

			let pct = 0;
			if ( state.status === 'done' ) pct = 100;
			else if ( state.status === 'running' || state.status === 'cancelled' || state.status === 'error' ) pct = Math.max( 0, Math.min( 100, state.percent || 0 ) );
			row.barEl.style.width = pct + '%';

			if ( state.status === 'running' ) {

				row.statusEl.textContent = ( state.message || '处理中' ) + '（' + pct + '%）';
				row.startBtn.textContent = '取消';
				row.startBtn.disabled = false;
				row.startBtn.setAttribute( 'data-bake-cancel', 'physics' );

			} else if ( state.status === 'done' ) {

				row.statusEl.textContent = '已完成';
				row.startBtn.textContent = '重新烘焙';
				row.startBtn.disabled = false;
				row.startBtn.removeAttribute( 'data-bake-cancel' );

			} else if ( state.status === 'error' ) {

				row.statusEl.textContent = '失败：' + ( state.error || state.message || '未知错误' );
				row.startBtn.textContent = '重试';
				row.startBtn.disabled = false;
				row.startBtn.removeAttribute( 'data-bake-cancel' );

			} else if ( state.status === 'cancelled' ) {

				row.statusEl.textContent = '已取消';
				row.startBtn.textContent = '开始烘焙';
				row.startBtn.disabled = false;
				row.startBtn.removeAttribute( 'data-bake-cancel' );

			} else {

				row.statusEl.textContent = '未开始';
				row.startBtn.textContent = '开始烘焙';
				row.startBtn.disabled = false;
				row.startBtn.removeAttribute( 'data-bake-cancel' );

			}

			if ( state.status === 'running' ) {

				row.elapsedEl.textContent = '已耗时 ' + formatElapsed( state.elapsedMs );

			} else if ( state.status === 'done' ) {

				row.elapsedEl.textContent = state.elapsedMs > 0 ? '总耗时 ' + formatElapsed( state.elapsedMs ) : '';

			} else if ( state.status === 'cancelled' || state.status === 'error' ) {

				row.elapsedEl.textContent = state.elapsedMs > 0 ? '已耗时 ' + formatElapsed( state.elapsedMs ) : '';

			} else {

				row.elapsedEl.textContent = '';

			}

		}

		closeBtn.disabled = running;

		const hasResult = state.status === 'done' && !! state.result;
		resultsEl.style.display = hasResult ? 'block' : 'none';
		downloadBtn.disabled = ! hasResult;

		if ( hasResult ) {

			const result = state.result;
			const stats = result.stats;
			const manifest = result.manifest;
			summaryEl.innerHTML = '';
			const addLine = function ( text, bold ) {

				const el = document.createElement( 'div' );
				if ( bold ) el.style.fontWeight = '600';
				el.textContent = text;
				summaryEl.appendChild( el );

			};
			addLine( '物理烘焙：节点 ' + stats.nodes + ' 个，刚体 ' + stats.bodies + ' 个，网格 ' + stats.totalMeshes + ' 个', true );
			addLine( 'Bullet DNA：' + formatBytes( result.dna.byteLength ) + '；Ammo 构建：' + result.metadata.ammoBuildId + '；DNA 版本：' + result.metadata.ammoDnaVersion );
			addLine( '烘焙包：' + formatBytes( result.zip.byteLength ) + '（' + ( manifest.entries.length + 1 ) + ' 个文件，manifest.json 为说明文件）' );
			addLine( '包含文件：', true );
			const listEl = document.createElement( 'div' );
			listEl.style.cssText = 'padding-left:12px;color:#444;';
			const manifestLine = document.createElement( 'div' );
			manifestLine.textContent = 'manifest.json（说明）';
			listEl.appendChild( manifestLine );
			for ( const entry of manifest.entries ) {

				const line = document.createElement( 'div' );
				line.textContent = entry.path + '（' + formatBytes( entry.bytes ) + '）';
				listEl.appendChild( line );

			}
			summaryEl.appendChild( listEl );

		} else {

			// 场景被清空/替换后不仅隐藏结果区，也清掉旧结果摘要 DOM（避免界面残留旧烘焙内容）。
			summaryEl.innerHTML = '';

		}

	}

	// 场景被清空/替换时由模块级监听调用：清空导入状态提示并刷新为初始界面（若面板仍打开）。
	function onSceneClearedUI() {

		setImportStatus( '', false );
		refresh();

	}

	activeBakePanelReset = onSceneClearedUI;
	activeBakePanelRefresh = refresh;

	function cancelPhysicsBake() {

		if ( state.status !== 'running' || ! state.controller ) return;
		state.message = '正在取消…';
		refresh();
		state.controller.abort();

	}

	async function startPhysicsBake() {

		if ( state.status === 'running' ) return;

		const runId = ++ state.runId;
		const controller = new AbortController();
		state.status = 'running';
		state.controller = controller;
		state.worker = null;
		state.percent = 0;
		state.done = 0;
		state.total = 0;
		state.message = '准备数据…';
		state.result = null;
		state.error = null;
		state.startedAt = performance.now();
		state.elapsedMs = 0;
		startElapsedTimer();
		refresh();

		try {

			// 先让出一次事件循环，让「准备数据…」状态先绘制出来，再进行下面的同步 project.json 序列化。
			await new Promise( function ( resolve ) {

				setTimeout( resolve, 0 );

			} );
			if ( state.runId !== runId ) return;
			if ( controller.signal.aborted ) {

				state.status = 'cancelled';
				state.message = '已取消';
				return;

			}

			// 与「文件 → 保存」一致：保存按钮即 JSON.stringify( editor.toJSON() ) 写入 project.json。
			// 主线程只负责这一步（读取编辑器场景）；场景重建、物理构建、DNA 导出、打包 zip 全部在 Worker 中执行。
			const projectJson = JSON.stringify( editor.toJSON() );
			const projectBytes = new TextEncoder().encode( projectJson );
			state.projectBytes = projectBytes.byteLength;

			const base = new URL( './libs/physics-bake/', import.meta.url );
			const workerUrl = new URL( './physics-bake.worker.js', base ).href;
			const ammoBasePath = new URL( './ammo-20261225-1553', base ).href.replace( /\/+$/, '' );
			const vhacdWorkerUrl = new URL( './vhacd-bake-worker.js', base ).href;

			state.message = '启动烘焙 Worker…';
			refresh();

			const worker = new Worker( workerUrl );
			state.worker = worker;

			const result = await new Promise( function ( resolve, reject ) {

				let settled = false;

				function finish( fn, value ) {

					if ( settled ) return;
					settled = true;
					controller.signal.removeEventListener( 'abort', onAbort );
					try {

						worker.terminate();

					} catch ( error ) {

						// ignore

					}
					if ( state.worker === worker ) state.worker = null;
					fn( value );

				}

				function onAbort() {

					const error = new Error( '物理烘焙已取消' );
					error.name = 'AbortError';
					finish( reject, error );

				}

				controller.signal.addEventListener( 'abort', onAbort, { once: true } );
				if ( controller.signal.aborted ) {

					onAbort();
					return;

				}

				worker.onmessage = function ( event ) {

					const message = event.data;
					if ( ! message || typeof message !== 'object' ) return;
					if ( message.id !== runId ) return;

					if ( message.type === 'progress' ) {

						const p = message.progress || {};
						if ( state.runId !== runId || state.status !== 'running' || controller.signal.aborted ) return;
						state.percent = Math.max( 0, Math.min( 100, p.percent || 0 ) );
						state.done = p.done || 0;
						state.total = p.total || 0;
						state.message = p.message || p.phase || '';
						refresh();

					} else if ( message.type === 'result' ) {

						finish( resolve, message.result );

					} else if ( message.type === 'error' ) {

						const info = message.error || {};
						const error = new Error( info.message || '物理烘焙失败' );
						if ( info.name ) error.name = info.name;
						finish( reject, error );

					}

				};
				worker.onerror = function ( event ) {

					const message = ( event && event.message ) ? event.message : '未知 Worker 错误';
					finish( reject, new Error( '[physics-bake] Worker 执行失败：' + message ) );

				};
				worker.onmessageerror = function () {

					finish( reject, new Error( '[physics-bake] Worker 消息反序列化失败' ) );

				};

				try {

					// projectBytes 转移给 Worker（主线程不再需要字节本体，只保留长度用于统计）。
					worker.postMessage( {
						type: 'bake',
						id: runId,
						projectBytes: projectBytes,
						ammoBasePath: ammoBasePath,
						vhacdWorkerUrl: vhacdWorkerUrl,
					}, [ projectBytes.buffer ] );

				} catch ( error ) {

					finish( reject, error );

				}

			} );

			if ( state.runId === runId && state.status === 'running' && ! controller.signal.aborted ) {

				state.result = result;
				state.status = 'done';
				state.percent = 100;
				state.done = result.stats.nodes;
				state.total = result.stats.totalMeshes;
				state.message = '完成';

			}

		} catch ( error ) {

			if ( state.runId === runId && state.status === 'running' ) {

				const aborted = controller.signal.aborted || ( error && error.name === 'AbortError' );
				if ( aborted ) {

					state.status = 'cancelled';
					state.message = '已取消';

				} else {

					state.status = 'error';
					state.error = ( error && error.message ) || String( error );
					state.message = state.error;
					console.error( '[bake-export] 物理烘焙失败', error );

				}

			}

		} finally {

			if ( state.runId === runId ) {

				if ( state.worker ) {

					try {

						state.worker.terminate();

					} catch ( error ) {

						// ignore

					}
					state.worker = null;

				}
				// 固定本次实际耗时（完成/失败/取消），并停止计时器；之后界面显示最终耗时不再变化。
				if ( state.startedAt !== null ) {

					state.elapsedMs = Math.max( 0, performance.now() - state.startedAt );
					state.startedAt = null;

				}
				stopElapsedTimer();
				state.controller = null;
				refresh();

			}

		}

	}

	for ( const id in rows ) {

		const row = rows[ id ];
		if ( ! row.mod.available ) continue;

		row.startBtn.addEventListener( 'click', function () {

			if ( id === 'physics' ) {

				if ( state.status === 'running' ) cancelPhysicsBake();
				else startPhysicsBake();

			}

		} );

	}

	downloadBtn.addEventListener( 'click', function () {

		if ( state.status !== 'done' || ! state.result ) return;
		editor.utils.saveArrayBuffer( state.result.zip, EXPORT_PACKAGE_NAME );

	} );

	closeBtn.addEventListener( 'click', function () {

		if ( state.status === 'running' ) return;
		if ( overlay.parentNode ) overlay.parentNode.removeChild( overlay );
		if ( activeBakePanelReset === onSceneClearedUI ) activeBakePanelReset = null;
		if ( activeBakePanelRefresh === refresh ) activeBakePanelRefresh = null;

	} );

	// 导入 .zip.pt3 文件：只读取并检查包内 project.json 并载入编辑器场景；不自动重新烘焙。
	// 其他烘焙产物（manifest.json、physics/scene.dna、physics/bake.json 以及后续模块的生成物）不读取、不校验，
	// 后续可能添加的设置文件同样只读取（不校验生成物）；需要重新生成时由用户点击下方「开始烘焙」。
	async function importPackage( file ) {

		if ( state.status === 'running' ) return;

		setImportStatus( '正在读取烘焙包中的 project.json：' + file.name + '…', false );
		try {

			const mod = await import( './libs/physics-bake/physics-bake.bundle.js' );
			const bytes = new Uint8Array( await file.arrayBuffer() );
			const loaded = await mod.readProjectFromPhysicsBakeZip( bytes );
			const projectJson = loaded.projectJson;

			// 只检查 project.json 有效性，通过后才清空/还原编辑器场景，避免坏项目文件破坏当前编辑内容。
			if ( ! projectJson || typeof projectJson !== 'object' || ! projectJson.scene || ! projectJson.metadata ) {

				throw new Error( 'project.json 不是有效的 ThreeEditor 项目（缺少 metadata/scene）' );

			}

			setImportStatus( 'project.json 校验通过，正在还原编辑器场景…', false );
			await loadProjectJsonIntoEditor( editor, projectJson );

			setImportStatus( '已从 ' + file.name + ' 还原场景。\n未自动重新烘焙：需要重新生成烘焙内容时，请点击下方「开始烘焙」。', false );

		} catch ( error ) {

			console.error( '[bake-export] 导入 .zip.pt3 文件失败', error );
			setImportStatus( '导入失败：' + ( error && error.message ? error.message : String( error ) ), true );

		}

	}

	// 导入 .zip.pt3 文件会替换整个场景：打开面板时先清掉上一次烘焙的旧结果，避免在导入还原期间显示旧包摘要。
	if ( options && options.importFile && state.status !== 'running' ) {

		state.status = 'idle';
		state.percent = 0;
		state.done = 0;
		state.total = 0;
		state.message = '';
		state.result = null;
		state.error = null;
		state.startedAt = null;
		state.elapsedMs = 0;
		stopElapsedTimer();

	}

	refresh();

	if ( options && options.importFile ) {

		importPackage( options.importFile );

	}

}

export { openBakePanel };
