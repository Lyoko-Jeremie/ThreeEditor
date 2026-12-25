import { UIPanel, UIRow } from './libs/ui.js';

import { openBakePanel } from './BakePanel.js';

function MenubarBake( editor ) {

	const container = new UIPanel();
	container.setClass( 'menu' );

	const title = new UIPanel();
	title.setClass( 'title' );
	title.setTextContent( '烘焙' );
	container.add( title );

	const options = new UIPanel();
	options.setClass( 'options' );
	container.add( options );

	// 烘焙导出：打开离线烘焙面板（物理 / 风场 / 无人机离线打表等模块统一入口）

	const option = new UIRow();
	option.setClass( 'option' );
	option.setTextContent( '烘焙导出' );
	option.onClick( function () {

		openBakePanel( editor );

	} );
	options.add( option );

	// 导入 .zip.pt3 重新烘焙：选择离线烘焙包 → 解包校验 → 用包内 project.json 还原编辑器场景
	// → 打开烘焙面板并自动按当前编辑器 Ammo 重新烘焙（允许旧 Ammo 构建版本的包导入后重烘）。

	const importInput = document.createElement( 'input' );
	importInput.type = 'file';
	importInput.accept = '.zip.pt3,.pt3,.zip';
	importInput.style.display = 'none';
	importInput.setAttribute( 'data-bake-import-input', '1' );
	document.body.appendChild( importInput );
	importInput.addEventListener( 'change', function () {

		const file = importInput.files && importInput.files[ 0 ];
		importInput.value = '';
		if ( ! file ) return;
		openBakePanel( editor, { importFile: file } );

	} );

	const importOption = new UIRow();
	importOption.setClass( 'option' );
	importOption.setTextContent( '导入 .zip.pt3 重新烘焙' );
	importOption.onClick( function () {

		importInput.click();

	} );
	options.add( importOption );

	return container;

}

export { MenubarBake };
