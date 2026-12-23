import { UITabbedPanel } from './libs/ui.js';

import { SidebarObject } from './Sidebar.Object.js';
import { SidebarGeometry } from './Sidebar.Geometry.js';
import { SidebarMaterial } from './Sidebar.Material.js';
import { SidebarScript } from './Sidebar.Script.js';

function SidebarProperties( editor ) {

	const strings = editor.strings;

	const container = new UITabbedPanel();
	container.setId( 'properties' );

	container.addTab( 'objectTab', strings.getKey( 'sidebar/properties/object' ), new SidebarObject( editor ) );
	container.addTab( 'geometryTab', strings.getKey( 'sidebar/properties/geometry' ), new SidebarGeometry( editor ) );
	container.addTab( 'materialTab', strings.getKey( 'sidebar/properties/material' ), new SidebarMaterial( editor ) );
	container.addTab( 'scriptTab', strings.getKey( 'sidebar/properties/script' ), new SidebarScript( editor ) );
	container.select( 'objectTab' );

	function getTabByTabId( tabs, tabId ) {

		return tabs.find( function ( tab ) {

			return tab.dom.id === tabId;

		} );

	}

	const geometryTab = getTabByTabId( container.tabs, 'geometryTab' );
	const materialTab = getTabByTabId( container.tabs, 'materialTab' );
	const scriptTab = getTabByTabId( container.tabs, 'scriptTab' );

	function toggleTabs( object ) {

		container.setHidden( object === null );

		if ( object === null ) return;

		let isFly = false;
		if ( object?.userData?.isFly ) {

			isFly = true;

		}

		editor.selected?.traverseAncestors( function ( a ) {

			if ( a?.userData?.isFly ) {

				isFly = true;

			}

		} );

		// 挂点球（isLiftPoint）位于无人机子树时仍允许编辑其几何/材质（半径等），不随 isFly 隐藏 tab
		const isLiftPoint = object?.userData?.isLiftPoint === true;
		if ( isFly && ! isLiftPoint ) {

			geometryTab.setHidden( true );
			materialTab.setHidden( true );
			scriptTab.setHidden( true );
			// overwrite the selected tab state
			container.select( 'objectTab' );
			return;

		} else {

			// reset
			geometryTab.setHidden( false );
			materialTab.setHidden( false );
			scriptTab.setHidden( false );

		}

		geometryTab.setHidden( ! object.geometry );

		materialTab.setHidden( ! object.material );

		scriptTab.setHidden( true );

		// scriptTab.setHidden( object === editor.camera );

		// set an active tab
		//
		// if ( container.selected === 'geometryTab' ) {
		//
		// 	container.select( geometryTab.isHidden() ? 'objectTab' : 'geometryTab' );
		//
		// } else if ( container.selected === 'materialTab' ) {
		//
		// 	container.select( materialTab.isHidden() ? 'objectTab' : 'materialTab' );
		//
		// } else if ( container.selected === 'scriptTab' ) {
		//
		// 	container.select( scriptTab.isHidden() ? 'objectTab' : 'scriptTab' );
		//
		// }

	}

	// 待执行的“子部件自动回选无人机根”定时器；选择变化或选中挂点球时必须取消，避免旧定时器抢回选中
	let pendingFlyReselectTimer = null;

	editor.signals.objectSelected.add( function ( object ) {

		// 先取消上一个待执行的自动回选：例如先点无人机子部件（已调度 100ms 后回选无人机根）、随后点挂点球时，
		// 挂点球应保持自身选中，旧的回选定时器不能把选中从挂点球改回无人机根。
		if ( pendingFlyReselectTimer !== null ) {

			clearTimeout( pendingFlyReselectTimer );
			pendingFlyReselectTimer = null;

		}

		if ( object === null ) return;

		// 挂点球保持自身选中（不自动重选到飞机根），以便编辑球的半径/位置
		if ( object?.userData?.isLiftPoint === true ) return;

		let isFly = false;
		let topFly = null;
		if ( object?.userData?.isFly ) {

			isFly = true;
			topFly = object;
			return;

		}

		editor.selected?.traverseAncestors( function ( a ) {

			if ( a?.userData?.isFly ) {

				isFly = true;
				topFly = a;

			}

		} );

		if ( isFly ) {

			// select the top fly
			pendingFlyReselectTimer = setTimeout( () => {

				pendingFlyReselectTimer = null;

				// 到点时用户可能已改选其它对象（例如挂点球），只对仍被选中的原对象执行自动回选
				if ( editor.selected === object ) editor.select( topFly );

			}, 100 );

		}

	} );

	editor.signals.objectSelected.add( toggleTabs );

	toggleTabs( editor.selected );

	return container;

}

export { SidebarProperties };
