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

// 面板状态在模块级保存：关闭面板后重新打开仍可看到上一次的结果与下载按钮。
const bakeState = {
	physics: {
		status: 'idle', // idle | running | done | error | cancelled
		percent: 0,
		done: 0,
		total: 0,
		message: '',
		controller: null,
		result: null,
		error: null,
		projectBytes: 0,
	},
};

function formatBytes( n ) {

	if ( typeof n !== 'number' || ! isFinite( n ) ) return '-';
	if ( n < 1024 ) return n + ' B';
	if ( n < 1024 * 1024 ) return ( n / 1024 ).toFixed( 1 ) + ' KB';
	return ( n / 1024 / 1024 ).toFixed( 2 ) + ' MB';

}

// 用导入包内的 project.json 还原编辑器场景：与「文件 → 打开」同一路径（editor.clear() → editor.fromJSON）。
// fromJSON 是异步的（ObjectLoader.parseAsync），这里等待场景恢复完成后再继续重新烘焙。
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
			'<div data-bake-status="' + mod.id + '" style="font-size:12px;color:#555;margin-top:4px;">' + ( mod.available ? '未开始' : '后续版本接入' ) + '</div>' +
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

		}

	}

	function cancelPhysicsBake() {

		if ( state.status !== 'running' || ! state.controller ) return;
		state.message = '正在取消…';
		refresh();
		state.controller.abort();

	}

	async function startPhysicsBake() {

		if ( state.status === 'running' ) return;

		const controller = new AbortController();
		state.status = 'running';
		state.controller = controller;
		state.percent = 0;
		state.done = 0;
		state.total = 0;
		state.message = '准备数据…';
		state.result = null;
		state.error = null;
		refresh();

		let tempScene = null;

		try {

			// 与「文件 → 保存」一致：保存按钮即 JSON.stringify( editor.toJSON() ) 写入 project.json。
			const projectJson = JSON.stringify( editor.toJSON() );
			const projectBytes = new TextEncoder().encode( projectJson );
			state.projectBytes = projectBytes.byteLength;

			// 烘焙工作树：克隆编辑器场景（保留几何类型/层级/userData；几何/材质为共享引用，不能 dispose）。
			// 不能用 GLB 重新加载：那会把几何变成通用 BufferGeometry，使简单几何白名单失效、物理分派与在线不一致。
			tempScene = editor.scene.clone( true );
			tempScene.name = 'PhysicsBakeTempScene';

			state.message = '加载烘焙模块…';
			refresh();

			const mod = await import( './libs/physics-bake/physics-bake.bundle.js' );
			const base = new URL( './libs/physics-bake/', import.meta.url );
			const ammoBasePath = new URL( './ammo-20261225-1553', base ).href.replace( /\/+$/, '' );
			const vhacdWorkerUrl = new URL( './vhacd-bake-worker.js', base ).href;

			const result = await mod.bakePhysicsSceneToZip( {
				scene: tempScene,
				ammoBasePath: ammoBasePath,
				vhacdWorkerUrl: vhacdWorkerUrl,
				sourceScene: { file: 'project.json', bytes: projectBytes },
				signal: controller.signal,
				onProgress: function ( p ) {

					if ( state.status !== 'running' || controller.signal.aborted ) return;
					state.percent = Math.max( 0, Math.min( 100, p.percent || 0 ) );
					state.done = p.done || 0;
					state.total = p.total || 0;
					state.message = p.message || p.phase || '';
					refresh();

				},
			} );

			if ( state.status === 'running' && ! controller.signal.aborted ) {

				state.result = result;
				state.status = 'done';
				state.percent = 100;
				state.done = result.stats.nodes;
				state.total = result.stats.totalMeshes;
				state.message = '完成';

			}

		} catch ( error ) {

			if ( state.status === 'running' ) {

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

			// tempScene 是 editor.scene 的克隆，共享几何/材质，不能 dispose（否则编辑器场景会被破坏）。
			// 物理体/worker 的生命周期在 exporter 内部已清理。
			tempScene = null;
			state.controller = null;
			refresh();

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

	} );

	// 导入 .zip.pt3 重新烘焙：解包校验（不校验 Ammo 版本是否一致，允许旧版本包导入后按当前 Ammo 重烘）
	// → 解析包内原始 project.json 并在不破坏当前场景的前提下先完成校验 → 还原编辑器场景 → 自动开始物理烘焙。
	async function importAndRebake( file ) {

		if ( state.status === 'running' ) return;

		setImportStatus( '正在读取并校验烘焙包：' + file.name + '…', false );
		try {

			const mod = await import( './libs/physics-bake/physics-bake.bundle.js' );
			const bytes = new Uint8Array( await file.arrayBuffer() );
			const unpacked = await mod.unpackPhysicsBakeZip( bytes );

			// 先解析校验 project.json，通过后才清空/还原编辑器场景，避免坏包破坏当前编辑内容。
			const projectJson = JSON.parse( new TextDecoder().decode( unpacked.projectBytes ) );
			if ( ! projectJson || typeof projectJson !== 'object' || ! projectJson.scene || ! projectJson.metadata ) {

				throw new Error( 'project.json 不是有效的 ThreeEditor 项目（缺少 metadata/scene）' );

			}

			const base = new URL( './libs/physics-bake/', import.meta.url );
			const currentAmmoBasePath = new URL( './ammo-20261225-1553', base ).href.replace( /\/+$/, '' );
			const currentBuildId = currentAmmoBasePath.split( '/' ).pop() || currentAmmoBasePath;
			const importedBuildId = unpacked.metadata && unpacked.metadata.ammoBuildId;
			const versionNote = importedBuildId && importedBuildId !== currentBuildId
				? '导入包 Ammo 构建（' + importedBuildId + '）与当前编辑器（' + currentBuildId + '）不一致：已允许导入，重新烘焙将使用当前编辑器 Ammo 构建生成新的烘焙包。'
				: '';

			setImportStatus( '烘焙包校验通过（Ammo 构建：' + ( importedBuildId || '未知' ) + '，DNA 版本：' + ( unpacked.metadata && unpacked.metadata.ammoDnaVersion !== undefined ? unpacked.metadata.ammoDnaVersion : '未知' ) + '），正在还原编辑器场景…', false );
			await loadProjectJsonIntoEditor( editor, projectJson );

			setImportStatus( '已从 ' + file.name + ' 还原场景。\n' + ( versionNote ? versionNote + '\n' : '' ) + '正在按当前编辑器 Ammo 重新烘焙…', false );
			await startPhysicsBake();

			if ( state.status === 'done' ) {

				setImportStatus( '已按当前编辑器 Ammo 重新烘焙完成。\n' + ( versionNote ? versionNote + '\n' : '' ) + '可点击下方「下载导出」获取新的 .zip.pt3 烘焙包。', false );

			} else if ( state.status === 'cancelled' ) {

				setImportStatus( '已取消重新烘焙（场景已从导入包还原）。', true );

			} else if ( state.status === 'error' ) {

				setImportStatus( '重新烘焙失败：' + ( state.error || state.message || '未知错误' ), true );

			}

		} catch ( error ) {

			console.error( '[bake-export] 导入 .zip.pt3 重新烘焙失败', error );
			setImportStatus( '导入失败：' + ( error && error.message ? error.message : String( error ) ), true );

		}

	}

	// 导入 .zip.pt3 重新烘焙会替换整个场景：打开面板时先清掉上一次烘焙的旧结果，避免在还原/重烘期间显示旧包摘要。
	if ( options && options.importFile && state.status !== 'running' ) {

		state.status = 'idle';
		state.percent = 0;
		state.done = 0;
		state.total = 0;
		state.message = '';
		state.result = null;
		state.error = null;

	}

	refresh();

	if ( options && options.importFile ) {

		importAndRebake( options.importFile );

	}

}

export { openBakePanel };
