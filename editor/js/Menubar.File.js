import { UIPanel, UIRow, UIHorizontalRule } from './libs/ui.js';

function MenubarFile( editor ) {

	const strings = editor.strings;

	const saveArrayBuffer = editor.utils.saveArrayBuffer;
	const saveString = editor.utils.saveString;

	const container = new UIPanel();
	container.setClass( 'menu' );

	const title = new UIPanel();
	title.setClass( 'title' );
	title.setTextContent( strings.getKey( 'menubar/file' ) );
	container.add( title );

	const options = new UIPanel();
	options.setClass( 'options' );
	container.add( options );

	// New Project

	const newProjectSubmenuTitle = new UIRow().setTextContent( strings.getKey( 'menubar/file/new' ) ).addClass( 'option' ).addClass( 'submenu-title' );
	newProjectSubmenuTitle.onMouseOver( function () {

		const { top, right } = this.dom.getBoundingClientRect();
		const { paddingTop } = getComputedStyle( this.dom );
		newProjectSubmenu.setLeft( right + 'px' );
		newProjectSubmenu.setTop( top - parseFloat( paddingTop ) + 'px' );
		newProjectSubmenu.setDisplay( 'block' );

	} );
	newProjectSubmenuTitle.onMouseOut( function () {

		newProjectSubmenu.setDisplay( 'none' );

	} );
	options.add( newProjectSubmenuTitle );

	const newProjectSubmenu = new UIPanel().setPosition( 'fixed' ).addClass( 'options' ).setDisplay( 'none' );
	newProjectSubmenuTitle.add( newProjectSubmenu );

	// New Project / Empty

	let option = new UIRow().setTextContent( strings.getKey( 'menubar/file/new/empty' ) ).setClass( 'option' );
	option.onClick( async function () {

		if ( ( await SwalConfirm( strings.getKey( 'prompt/file/open' ) ) ).isConfirmed ) {

			editor.clear();

		}

	} );
	newProjectSubmenu.add( option );

	//

	newProjectSubmenu.add( new UIHorizontalRule() );

	// New Project / ...

	const examples = [
		// { title: 'menubar/file/new/Arkanoid', file: 'arkanoid.app.json' },
		// { title: 'menubar/file/new/Camera', file: 'camera.app.json' },
		// { title: 'menubar/file/new/Particles', file: 'particles.app.json' },
		// { title: 'menubar/file/new/Pong', file: 'pong.app.json' },
		// { title: 'menubar/file/new/Shaders', file: 'shaders.app.json' }
	];

	const loader = new THREE.FileLoader();

	for ( let i = 0; i < examples.length; i ++ ) {

		( function ( i ) {

			const example = examples[ i ];

			const option = new UIRow();
			option.setClass( 'option' );
			option.setTextContent( strings.getKey( example.title ) );
			option.onClick( async function () {

				if ( ( await SwalConfirm( strings.getKey( 'prompt/file/open' ) ) ).isConfirmed ) {

					loader.load( 'examples/' + example.file, function ( text ) {

						editor.clear();
						editor.fromJSON( JSON.parse( text ) );

					} );

				}

			} );
			newProjectSubmenu.add( option );

		} )( i );

	}

	// Open

	const openProjectForm = document.createElement( 'form' );
	openProjectForm.style.display = 'none';
	document.body.appendChild( openProjectForm );

	const openProjectInput = document.createElement( 'input' );
	openProjectInput.multiple = false;
	openProjectInput.type = 'file';
	openProjectInput.accept = '.json';
	openProjectInput.addEventListener( 'change', async function () {

		const file = openProjectInput.files[ 0 ];

		if ( file === undefined ) return;

		try {

			const json = JSON.parse( await file.text() );

			async function onEditorCleared() {

				await editor.fromJSON( json );

				editor.signals.editorCleared.remove( onEditorCleared );

			}

			editor.signals.editorCleared.add( onEditorCleared );

			editor.clear();

		} catch ( e ) {

			console.error( e );
			window.alertDialog( strings.getKey( 'prompt/file/failedToOpenProject' ) );

		} finally {

			form.reset();

		}

	} );

	openProjectForm.appendChild( openProjectInput );

	option = new UIRow()
		.addClass( 'option' )
		.setTextContent( strings.getKey( 'menubar/file/open' ) )
		.onClick( async function () {

			if ( ( await SwalConfirm( strings.getKey( 'prompt/file/open' ) ) ).isConfirmed ) {

				openProjectInput.click();

			}

		} );

	options.add( option );

	// Save

	option = new UIRow()
		.addClass( 'option' )
		.setTextContent( strings.getKey( 'menubar/file/save' ) )
		.onClick( function () {

			try {

				const json = editor.toJSON();
				// TODO Uncaught InternalError: allocation size overflow
				const blob = new Blob( [ JSON.stringify( json ) ], { type: 'application/json' } );
				editor.utils.save( blob, 'project.json' );

			} catch ( e ) {

				console.error( e );
				window.alertDialog( 'Failed to save project.' + '\n' + e.message );
				throw e;

			}

		} );

	options.add( option );

	//

	options.add( new UIHorizontalRule() );

	// toggleTheme

	option = new UIRow()
		.addClass( 'option' )
		.setTextContent( /*strings.getKey( 'menubar/file/save' )*/ '切换主题' )
		.onClick( async function () {

			await window.toggleTheme();

		} );

	options.add( option );

	//

	options.add( new UIHorizontalRule() );

	// Import

	const form = document.createElement( 'form' );
	form.style.display = 'none';
	document.body.appendChild( form );

	const fileInput = document.createElement( 'input' );
	fileInput.multiple = true;
	fileInput.type = 'file';
	fileInput.addEventListener( 'change', function () {

		editor.loader.loadFiles( fileInput.files );
		form.reset();

	} );
	form.appendChild( fileInput );

	option = new UIRow();
	option.setClass( 'option' );
	option.setTextContent( strings.getKey( 'menubar/file/import' ) );
	option.onClick( function () {

		fileInput.click();

	} );
	options.add( option );

	// Export

	const fileExportSubmenuTitle = new UIRow().setTextContent( strings.getKey( 'menubar/file/export' ) ).addClass( 'option' ).addClass( 'submenu-title' );
	fileExportSubmenuTitle.onMouseOver( function () {

		const { top, right } = this.dom.getBoundingClientRect();
		const { paddingTop } = getComputedStyle( this.dom );
		fileExportSubmenu.setLeft( right + 'px' );
		fileExportSubmenu.setTop( top - parseFloat( paddingTop ) + 'px' );
		fileExportSubmenu.setDisplay( 'block' );

	} );
	fileExportSubmenuTitle.onMouseOut( function () {

		fileExportSubmenu.setDisplay( 'none' );

	} );
	options.add( fileExportSubmenuTitle );

	const fileExportSubmenu = new UIPanel().setPosition( 'fixed' ).addClass( 'options' ).setDisplay( 'none' );
	fileExportSubmenuTitle.add( fileExportSubmenu );

	// Export DRC

	option = new UIRow();
	option.setClass( 'option' );
	option.setTextContent( 'DRC' );
	option.onClick( async function () {

		const object = editor.selected;

		if ( object === null || object.isMesh === undefined ) {

			window.alertDialog( strings.getKey( 'prompt/file/export/noMeshSelected' ) );
			return;

		}

		const { DRACOExporter } = await import( 'three/addons/exporters/DRACOExporter.js' );

		const exporter = new DRACOExporter();

		const options = {
			decodeSpeed: 5,
			encodeSpeed: 5,
			encoderMethod: DRACOExporter.MESH_EDGEBREAKER_ENCODING,
			quantization: [ 16, 8, 8, 8, 8 ],
			exportUvs: true,
			exportNormals: true,
			exportColor: object.geometry.hasAttribute( 'color' )
		};

		// TODO: Change to DRACOExporter's parse( geometry, onParse )?
		const result = exporter.parse( object, options );
		saveArrayBuffer( result, 'model.drc' );

	} );
	fileExportSubmenu.add( option );

	// Export GLB

	option = new UIRow();
	option.setClass( 'option' );
	option.setTextContent( 'GLB' );
	option.onClick( async function () {

		const scene = editor.scene;
		const animations = getAnimations( scene );

		const optimizedAnimations = [];

		for ( const animation of animations ) {

			optimizedAnimations.push( animation.clone().optimize() );

		}

		const { GLTFExporter } = await import( 'three/addons/exporters/GLTFExporter.js' );

		const exporter = new GLTFExporter();

		exporter.parse( scene, function ( result ) {

			saveArrayBuffer( result, 'scene.glb' );

		}, undefined, { binary: true, animations: optimizedAnimations } );

	} );
	fileExportSubmenu.add( option );

	// Export GLTF

	option = new UIRow();
	option.setClass( 'option' );
	option.setTextContent( 'GLTF' );
	option.onClick( async function () {

		const scene = editor.scene;
		const animations = getAnimations( scene );

		const optimizedAnimations = [];

		for ( const animation of animations ) {

			optimizedAnimations.push( animation.clone().optimize() );

		}

		const { GLTFExporter } = await import( 'three/addons/exporters/GLTFExporter.js' );

		const exporter = new GLTFExporter();

		exporter.parse( scene, function ( result ) {

			saveString( JSON.stringify( result, null, 2 ), 'scene.gltf' );

		}, undefined, { animations: optimizedAnimations } );


	} );
	fileExportSubmenu.add( option );

	// Export OBJ

	option = new UIRow();
	option.setClass( 'option' );
	option.setTextContent( 'OBJ' );
	option.onClick( async function () {

		const object = editor.selected;

		if ( object === null ) {

			window.alertDialog( strings.getKey( 'prompt/file/export/noObjectSelected' ) );
			return;

		}

		const { OBJExporter } = await import( 'three/addons/exporters/OBJExporter.js' );

		const exporter = new OBJExporter();

		saveString( exporter.parse( object ), 'model.obj' );

	} );
	fileExportSubmenu.add( option );

	// Export PLY (ASCII)

	option = new UIRow();
	option.setClass( 'option' );
	option.setTextContent( 'PLY' );
	option.onClick( async function () {

		const { PLYExporter } = await import( 'three/addons/exporters/PLYExporter.js' );

		const exporter = new PLYExporter();

		exporter.parse( editor.scene, function ( result ) {

			saveArrayBuffer( result, 'model.ply' );

		} );

	} );
	fileExportSubmenu.add( option );

	// Export PLY (BINARY)

	option = new UIRow();
	option.setClass( 'option' );
	option.setTextContent( 'PLY (BINARY)' );
	option.onClick( async function () {

		const { PLYExporter } = await import( 'three/addons/exporters/PLYExporter.js' );

		const exporter = new PLYExporter();

		exporter.parse( editor.scene, function ( result ) {

			saveArrayBuffer( result, 'model-binary.ply' );

		}, { binary: true } );

	} );
	fileExportSubmenu.add( option );

	// Export STL (ASCII)

	option = new UIRow();
	option.setClass( 'option' );
	option.setTextContent( 'STL' );
	option.onClick( async function () {

		const { STLExporter } = await import( 'three/addons/exporters/STLExporter.js' );

		const exporter = new STLExporter();

		saveString( exporter.parse( editor.scene ), 'model.stl' );

	} );
	fileExportSubmenu.add( option );

	// Export STL (BINARY)

	option = new UIRow();
	option.setClass( 'option' );
	option.setTextContent( 'STL (BINARY)' );
	option.onClick( async function () {

		const { STLExporter } = await import( 'three/addons/exporters/STLExporter.js' );

		const exporter = new STLExporter();

		saveArrayBuffer( exporter.parse( editor.scene, { binary: true } ), 'model-binary.stl' );

	} );
	fileExportSubmenu.add( option );

	// Export USDZ

	option = new UIRow();
	option.setClass( 'option' );
	option.setTextContent( 'USDZ' );
	option.onClick( async function () {

		const { USDZExporter } = await import( 'three/addons/exporters/USDZExporter.js' );

		const exporter = new USDZExporter();

		saveArrayBuffer( await exporter.parseAsync( editor.scene ), 'model.usdz' );

	} );
	fileExportSubmenu.add( option );

	// Export Physics Bake ZIP（离线物理烘焙：GLB → 临时场景 → Ammo DNA + bake.json → zip）

	option = new UIRow();
	option.setClass( 'option' );
	option.setTextContent( '物理烘焙 ZIP' );
	option.onClick( async function () {

		await runPhysicsBake( editor, saveArrayBuffer, getAnimations );

	} );
	fileExportSubmenu.add( option );

	//

	function getAnimations( scene ) {

		const animations = [];

		scene.traverse( function ( object ) {

			animations.push( ... object.animations );

		} );

		return animations;

	}

	async function runPhysicsBake( editor, saveArrayBuffer, getAnimations ) {

		if ( document.querySelector( '[data-physics-bake-overlay]' ) ) return;

		const overlay = document.createElement( 'div' );
		overlay.setAttribute( 'data-physics-bake-overlay', '1' );
		overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;';

		const panel = document.createElement( 'div' );
		panel.style.cssText = 'width:440px;max-width:90vw;background:#ffffff;color:#222222;border-radius:8px;padding:18px 20px;box-shadow:0 8px 30px rgba(0,0,0,0.35);font-family:sans-serif;';
		panel.innerHTML = '<div style="font-size:15px;font-weight:600;margin-bottom:10px;">物理烘焙（离线生成 DNA + 场景包）</div>' +
			'<div data-physics-bake-status style="font-size:13px;color:#444444;margin-bottom:8px;">准备中…</div>' +
			'<div style="height:10px;background:#eeeeee;border-radius:5px;overflow:hidden;margin-bottom:12px;"><div data-physics-bake-bar style="height:100%;width:0%;background:#2196f3;transition:width 0.15s;"></div></div>' +
			'<div style="display:flex;justify-content:flex-end;"><button type="button" data-physics-bake-cancel style="padding:5px 14px;cursor:pointer;">取消</button></div>';
		overlay.appendChild( panel );
		document.body.appendChild( overlay );

		const statusEl = panel.querySelector( '[data-physics-bake-status]' );
		const barEl = panel.querySelector( '[data-physics-bake-bar]' );
		const cancelBtn = panel.querySelector( '[data-physics-bake-cancel]' );

		const controller = new AbortController();
		let aborted = false;
		let tempScene = null;

		cancelBtn.addEventListener( 'click', function () {

			if ( aborted ) return;
			aborted = true;
			controller.abort();
			cancelBtn.disabled = true;
			statusEl.textContent = '正在取消…';

		} );

		try {

			// 用编辑器场景导出 GLB 后重新加载到临时场景：与运行时加载同一份源数据，保证节点遍历顺序/位姿一致；不修改 editor.scene

			statusEl.textContent = '导出场景 GLB…';
			const { GLTFExporter } = await import( 'three/addons/exporters/GLTFExporter.js' );
			const exporter = new GLTFExporter();
			const animations = getAnimations( editor.scene ).map( function ( animation ) {

				return animation.clone().optimize();
			} );
			const glb = await new Promise( function ( resolve, reject ) {

				exporter.parse( editor.scene, resolve, reject, { binary: true, animations: animations } );

			} );
			if ( ! ( glb instanceof ArrayBuffer ) ) throw new Error( 'GLB 导出结果不是 ArrayBuffer' );
			if ( aborted ) throw new DOMException( '已取消', 'AbortError' );

			// 烘焙工作树：直接克隆编辑器场景（保留几何类型/层级/userData；几何与材质是共享引用，不能 dispose）。
			// 从导出的 GLB 重新加载会把所有几何变成 BufferGeometry，导致简单几何白名单失效、物理分派与在线不一致。
			const THREE = await import( 'three' );
			tempScene = editor.scene.clone( true );
			tempScene.name = 'PhysicsBakeTempScene';
			if ( aborted ) throw new DOMException( '已取消', 'AbortError' );

			statusEl.textContent = '加载烘焙模块…';
			const mod = await import( './libs/physics-bake/physics-bake.bundle.js' );
			const base = new URL( './libs/physics-bake/', import.meta.url );
			const ammoBasePath = new URL( './ammo-20261225-1553', base ).href.replace( /\/+$/, '' );
			const vhacdWorkerUrl = new URL( './vhacd-bake-worker.js', base ).href;

			const result = await mod.bakePhysicsSceneToZip( {
				scene: tempScene,
				ammoBasePath: ammoBasePath,
				vhacdWorkerUrl: vhacdWorkerUrl,
				sourceScene: { file: 'scene.glb', bytes: glb },
				signal: controller.signal,
				onProgress: function ( p ) {

					const pct = Math.max( 0, Math.min( 100, p.percent || 0 ) );
					barEl.style.width = pct + '%';
					statusEl.textContent = ( p.message || p.phase ) + '（' + pct + '%）';

				}
			} );

			saveArrayBuffer( result.zip, 'scene-physics-bake.zip' );
			statusEl.textContent = '烘焙完成，已生成 scene-physics-bake.zip';

		} catch ( error ) {

			if ( aborted || ( error && error.name === 'AbortError' ) ) {

				statusEl.textContent = '已取消';

			} else {

				console.error( '[physics-bake]', error );
				const message = ( error && error.message ) || String( error );
				statusEl.textContent = '失败：' + message;
				if ( window.alertDialog ) window.alertDialog( '物理烘焙失败：' + message );

			}

		} finally {

			// tempScene 是 editor.scene 的克隆，几何/材质与编辑器共享引用，不能 dispose（否则编辑器场景会变白/报错）。
			// 仅丢弃引用由 GC 回收克隆对象本身；物理体销毁已在 exporter 的 finally 内完成。
			tempScene = null;

			window.setTimeout( function () {

				if ( overlay.parentNode ) overlay.parentNode.removeChild( overlay );

			}, 800 );

		}

	}

	return container;

}

export { MenubarFile };
