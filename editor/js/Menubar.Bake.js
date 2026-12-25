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

	return container;

}

export { MenubarBake };
