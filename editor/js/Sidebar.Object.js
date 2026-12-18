import * as THREE from 'three';

import {
	UIPanel,
	UIRow,
	UIInput,
	UIButton,
	UIColor,
	UICheckbox,
	UIInteger,
	UITextArea,
	UIText,
	UINumber,
	UISelect, UIDiv
} from './libs/ui.js';
import { UIBoolean } from './libs/ui.three.js';

import { SetUuidCommand } from './commands/SetUuidCommand.js';
import { SetValueCommand } from './commands/SetValueCommand.js';
import { MultiCmdsCommand } from './commands/MultiCmdsCommand.js';
import { SetPositionCommand } from './commands/SetPositionCommand.js';
import { SetRotationCommand } from './commands/SetRotationCommand.js';
import { SetScaleCommand } from './commands/SetScaleCommand.js';
import { SetColorCommand } from './commands/SetColorCommand.js';
import { SetShadowValueCommand } from './commands/SetShadowValueCommand.js';

import { SidebarObjectAnimation } from './Sidebar.Object.Animation.js';

function SidebarObject( editor ) {

	const strings = editor.strings;

	const signals = editor.signals;

	const container = new UIPanel();
	container.setBorderTop( '0' );
	container.setPaddingTop( '20px' );
	container.setDisplay( 'none' );

	// Actions

	/*
	let objectActions = new UI.Select().setPosition( 'absolute' ).setRight( '8px' ).setFontSize( '11px' );
	objectActions.setOptions( {

		'Actions': 'Actions',
		'Reset Position': 'Reset Position',
		'Reset Rotation': 'Reset Rotation',
		'Reset Scale': 'Reset Scale'

	} );
	objectActions.onClick( function ( event ) {

		event.stopPropagation(); // Avoid panel collapsing

	} );
	objectActions.onChange( function ( event ) {

		let object = editor.selected;

		switch ( this.getValue() ) {

			case 'Reset Position':
				editor.execute( new SetPositionCommand( editor, object, new Vector3( 0, 0, 0 ) ) );
				break;

			case 'Reset Rotation':
				editor.execute( new SetRotationCommand( editor, object, new Euler( 0, 0, 0 ) ) );
				break;

			case 'Reset Scale':
				editor.execute( new SetScaleCommand( editor, object, new Vector3( 1, 1, 1 ) ) );
				break;

		}

		this.setValue( 'Actions' );

	} );
	container.addStatic( objectActions );
	*/

	// type

	const objectTypeRow = new UIRow();
	const objectType = new UIText();

	objectTypeRow.add( new UIText( strings.getKey( 'sidebar/object/type' ) ).setClass( 'Label' ) );
	objectTypeRow.add( objectType );

	container.add( objectTypeRow );

	// uuid

	const objectUUIDRow = new UIRow();
	const objectUUID = new UIInput().setWidth( '102px' ).setFontSize( '12px' ).setDisabled( true );
	const objectUUIDRenew = new UIButton( strings.getKey( 'sidebar/object/new' ) ).setMarginLeft( '7px' ).onClick( function () {

		objectUUID.setValue( THREE.MathUtils.generateUUID() );

		editor.execute( new SetUuidCommand( editor, editor.selected, objectUUID.getValue() ) );

	} );

	objectUUIDRow.add( new UIText( strings.getKey( 'sidebar/object/uuid' ) ).setClass( 'Label' ) );
	objectUUIDRow.add( objectUUID );
	objectUUIDRow.add( objectUUIDRenew );

	container.add( objectUUIDRow );

	// name

	const objectNameRow = new UIRow();
	const objectName = new UIInput().setWidth( '150px' ).setFontSize( '12px' ).onChange( function () {

		editor.execute( new SetValueCommand( editor, editor.selected, 'name', objectName.getValue() ) );

	} );

	objectNameRow.add( new UIText( strings.getKey( 'sidebar/object/name' ) ).setClass( 'Label' ) );
	objectNameRow.add( objectName );

	container.add( objectNameRow );

	// position

	const objectPositionRow = new UIRow();
	const objectPositionX = new UINumber().setPrecision( 3 ).setWidth( '50px' ).onChange( update );
	const objectPositionY = new UINumber().setPrecision( 3 ).setWidth( '50px' ).onChange( update );
	const objectPositionZ = new UINumber().setPrecision( 3 ).setWidth( '50px' ).onChange( update );

	objectPositionRow.add( new UIText( strings.getKey( 'sidebar/object/position' ) ).setClass( 'Label' ) );
	objectPositionRow.add( objectPositionX, objectPositionY, objectPositionZ );

	container.add( objectPositionRow );

	// rotation

	const objectRotationRow = new UIRow();
	const objectRotationX = new UINumber().setStep( 10 ).setNudge( 0.1 ).setUnit( '°' ).setWidth( '50px' ).onChange( update );
	const objectRotationY = new UINumber().setStep( 10 ).setNudge( 0.1 ).setUnit( '°' ).setWidth( '50px' ).onChange( update );
	const objectRotationZ = new UINumber().setStep( 10 ).setNudge( 0.1 ).setUnit( '°' ).setWidth( '50px' ).onChange( update );

	objectRotationRow.add( new UIText( strings.getKey( 'sidebar/object/rotation' ) ).setClass( 'Label' ) );
	objectRotationRow.add( objectRotationX, objectRotationY, objectRotationZ );

	container.add( objectRotationRow );

	// scale

	const objectScaleRow = new UIRow();
	const objectScaleX = new UINumber( 1 ).setPrecision( 3 ).setWidth( '50px' ).onChange( update );
	const objectScaleY = new UINumber( 1 ).setPrecision( 3 ).setWidth( '50px' ).onChange( update );
	const objectScaleZ = new UINumber( 1 ).setPrecision( 3 ).setWidth( '50px' ).onChange( update );

	objectScaleRow.add( new UIText( strings.getKey( 'sidebar/object/scale' ) ).setClass( 'Label' ) );
	objectScaleRow.add( objectScaleX, objectScaleY, objectScaleZ );

	container.add( objectScaleRow );

	// fov

	const objectFovRow = new UIRow();
	const objectFov = new UINumber().onChange( update );

	objectFovRow.add( new UIText( strings.getKey( 'sidebar/object/fov' ) ).setClass( 'Label' ) );
	objectFovRow.add( objectFov );

	container.add( objectFovRow );

	// left

	const objectLeftRow = new UIRow();
	const objectLeft = new UINumber().onChange( update );

	objectLeftRow.add( new UIText( strings.getKey( 'sidebar/object/left' ) ).setClass( 'Label' ) );
	objectLeftRow.add( objectLeft );

	container.add( objectLeftRow );

	// right

	const objectRightRow = new UIRow();
	const objectRight = new UINumber().onChange( update );

	objectRightRow.add( new UIText( strings.getKey( 'sidebar/object/right' ) ).setClass( 'Label' ) );
	objectRightRow.add( objectRight );

	container.add( objectRightRow );

	// top

	const objectTopRow = new UIRow();
	const objectTop = new UINumber().onChange( update );

	objectTopRow.add( new UIText( strings.getKey( 'sidebar/object/top' ) ).setClass( 'Label' ) );
	objectTopRow.add( objectTop );

	container.add( objectTopRow );

	// bottom

	const objectBottomRow = new UIRow();
	const objectBottom = new UINumber().onChange( update );

	objectBottomRow.add( new UIText( strings.getKey( 'sidebar/object/bottom' ) ).setClass( 'Label' ) );
	objectBottomRow.add( objectBottom );

	container.add( objectBottomRow );

	// near

	const objectNearRow = new UIRow();
	const objectNear = new UINumber().onChange( update );

	objectNearRow.add( new UIText( strings.getKey( 'sidebar/object/near' ) ).setClass( 'Label' ) );
	objectNearRow.add( objectNear );

	container.add( objectNearRow );

	// far

	const objectFarRow = new UIRow();
	const objectFar = new UINumber().onChange( update );

	objectFarRow.add( new UIText( strings.getKey( 'sidebar/object/far' ) ).setClass( 'Label' ) );
	objectFarRow.add( objectFar );

	container.add( objectFarRow );

	// intensity

	const objectIntensityRow = new UIRow();
	const objectIntensity = new UINumber().onChange( update );

	objectIntensityRow.add( new UIText( strings.getKey( 'sidebar/object/intensity' ) ).setClass( 'Label' ) );
	objectIntensityRow.add( objectIntensity );

	container.add( objectIntensityRow );

	// color

	const objectColorRow = new UIRow();
	const objectColor = new UIColor().onInput( update );

	objectColorRow.add( new UIText( strings.getKey( 'sidebar/object/color' ) ).setClass( 'Label' ) );
	objectColorRow.add( objectColor );

	container.add( objectColorRow );

	// ground color

	const objectGroundColorRow = new UIRow();
	const objectGroundColor = new UIColor().onInput( update );

	objectGroundColorRow.add( new UIText( strings.getKey( 'sidebar/object/groundcolor' ) ).setClass( 'Label' ) );
	objectGroundColorRow.add( objectGroundColor );

	container.add( objectGroundColorRow );

	// distance

	const objectDistanceRow = new UIRow();
	const objectDistance = new UINumber().setRange( 0, Infinity ).onChange( update );

	objectDistanceRow.add( new UIText( strings.getKey( 'sidebar/object/distance' ) ).setClass( 'Label' ) );
	objectDistanceRow.add( objectDistance );

	container.add( objectDistanceRow );

	// angle

	const objectAngleRow = new UIRow();
	const objectAngle = new UINumber().setPrecision( 3 ).setRange( 0, Math.PI / 2 ).onChange( update );

	objectAngleRow.add( new UIText( strings.getKey( 'sidebar/object/angle' ) ).setClass( 'Label' ) );
	objectAngleRow.add( objectAngle );

	container.add( objectAngleRow );

	// penumbra

	const objectPenumbraRow = new UIRow();
	const objectPenumbra = new UINumber().setRange( 0, 1 ).onChange( update );

	objectPenumbraRow.add( new UIText( strings.getKey( 'sidebar/object/penumbra' ) ).setClass( 'Label' ) );
	objectPenumbraRow.add( objectPenumbra );

	container.add( objectPenumbraRow );

	// decay

	const objectDecayRow = new UIRow();
	const objectDecay = new UINumber().setRange( 0, Infinity ).onChange( update );

	objectDecayRow.add( new UIText( strings.getKey( 'sidebar/object/decay' ) ).setClass( 'Label' ) );
	objectDecayRow.add( objectDecay );

	container.add( objectDecayRow );

	// shadow

	const objectShadowRow = new UIRow();

	objectShadowRow.add( new UIText( strings.getKey( 'sidebar/object/shadow' ) ).setClass( 'Label' ) );

	const objectCastShadow = new UIBoolean( false, strings.getKey( 'sidebar/object/cast' ) ).onChange( update );
	objectShadowRow.add( objectCastShadow );

	const objectReceiveShadow = new UIBoolean( false, strings.getKey( 'sidebar/object/receive' ) ).onChange( update );
	objectShadowRow.add( objectReceiveShadow );

	container.add( objectShadowRow );

	// shadow intensity

	const objectShadowIntensityRow = new UIRow();

	objectShadowIntensityRow.add( new UIText( strings.getKey( 'sidebar/object/shadowIntensity' ) ).setClass( 'Label' ) );

	const objectShadowIntensity = new UINumber( 0 ).setRange( 0, 1 ).onChange( update );
	objectShadowIntensityRow.add( objectShadowIntensity );

	container.add( objectShadowIntensityRow );

	// shadow bias

	const objectShadowBiasRow = new UIRow();

	objectShadowBiasRow.add( new UIText( strings.getKey( 'sidebar/object/shadowBias' ) ).setClass( 'Label' ) );

	const objectShadowBias = new UINumber( 0 ).setPrecision( 5 ).setStep( 0.0001 ).setNudge( 0.00001 ).onChange( update );
	objectShadowBiasRow.add( objectShadowBias );

	container.add( objectShadowBiasRow );

	// shadow normal offset

	const objectShadowNormalBiasRow = new UIRow();

	objectShadowNormalBiasRow.add( new UIText( strings.getKey( 'sidebar/object/shadowNormalBias' ) ).setClass( 'Label' ) );

	const objectShadowNormalBias = new UINumber( 0 ).onChange( update );
	objectShadowNormalBiasRow.add( objectShadowNormalBias );

	container.add( objectShadowNormalBiasRow );

	// shadow radius

	const objectShadowRadiusRow = new UIRow();

	objectShadowRadiusRow.add( new UIText( strings.getKey( 'sidebar/object/shadowRadius' ) ).setClass( 'Label' ) );

	const objectShadowRadius = new UINumber( 1 ).onChange( update );
	objectShadowRadiusRow.add( objectShadowRadius );

	container.add( objectShadowRadiusRow );

	// visible

	const objectVisibleRow = new UIRow();
	const objectVisible = new UICheckbox().onChange( update );

	objectVisibleRow.add( new UIText( strings.getKey( 'sidebar/object/visible' ) ).setClass( 'Label' ) );
	objectVisibleRow.add( objectVisible );

	container.add( objectVisibleRow );

	// frustumCulled

	const objectFrustumCulledRow = new UIRow();
	const objectFrustumCulled = new UICheckbox().onChange( update );

	objectFrustumCulledRow.add( new UIText( strings.getKey( 'sidebar/object/frustumcull' ) ).setClass( 'Label' ) );
	objectFrustumCulledRow.add( objectFrustumCulled );

	container.add( objectFrustumCulledRow );

	// renderOrder

	const objectRenderOrderRow = new UIRow();
	const objectRenderOrder = new UIInteger().setWidth( '50px' ).onChange( update );

	objectRenderOrderRow.add( new UIText( strings.getKey( 'sidebar/object/renderorder' ) ).setClass( 'Label' ) );
	objectRenderOrderRow.add( objectRenderOrder );

	container.add( objectRenderOrderRow );

	// collision type

	const collisionTypeRow = new UIRow();
	//      simple_or_convexMesh    convexMesh
	//      simple_or_concaveMesh   concaveMesh
	//      simple_or_hull          hull
	//      simple_or_HACD          hacd
	//      simple_or_VHACD         vhacd
	//      simple_or_GImpact       gimpact
	//      simple_or_BoundingBox
	//      BoundingBox
	//      None                    no physics
	const collisionType = new UISelect().setOptions( {
		simple_or_convexMesh: '简单形体或convex Mesh生成',
		simple_or_concaveMesh: '简单形体或concave Mesh生成',
		simple_or_hull: '简单形体或hull生成',
		simple_or_HACD: '简单形体或 HACD 自动生成',
		simple_or_VHACD: '简单形体或 V-HACD 自动生成',
		simple_or_GImpact: '简单形体或 GImpact 生成',
		simple_or_Simplify_convexMesh: '简易形体或 裁剪 convex Mesh',
		simple_or_BoundingBox: '简易形体或 包围盒 生成',
		BoundingBox: '包围盒',
		None: '无物理碰撞',
		inherit: '继承父元素或包围盒',
	} ).onChange( function () {

		try {

			const userData = JSON.parse( objectUserData.getValue() );

			userData.collisionType = collisionType.getValue();

			if ( JSON.stringify( editor.selected.userData ) != JSON.stringify( userData ) ) {

				editor.execute( new SetValueCommand( editor, editor.selected, 'userData', userData ) );

				setTimeout( () => {

					objectUserData.setValue( JSON.stringify( editor.selected.userData, undefined, 2 ) );

				}, 10 );

			}

		} catch ( exception ) {

			console.warn( exception );

		}

	} );

	collisionTypeRow.add( new UIText( /*strings.getKey( 'sidebar/geometry/tube_geometry/curvetype' )*/ '物理类型' ).setClass( 'Label' ), collisionType );

	container.add( collisionTypeRow );

	// forceNotSimpleCollisionType

	const forceNotSimpleCollisionTypeBoxRow = new UIRow();
	const forceNotSimpleCollisionTypeBox = new UICheckbox().onChange( function () {

		try {

			const userData = JSON.parse( objectUserData.getValue() );

			userData.forceNotSimpleCollisionType = forceNotSimpleCollisionTypeBox.getValue();

			if ( JSON.stringify( editor.selected.userData ) != JSON.stringify( userData ) ) {

				editor.execute( new SetValueCommand( editor, editor.selected, 'userData', userData ) );

				setTimeout( () => {

					objectUserData.setValue( JSON.stringify( editor.selected.userData, undefined, 2 ) );

				}, 10 );

			}

		} catch ( exception ) {

			console.warn( exception );

		}

	} );

	forceNotSimpleCollisionTypeBoxRow.add( new UIText( '强制为非简单形体' ).setClass( 'Label' ), forceNotSimpleCollisionTypeBox );

	container.add( forceNotSimpleCollisionTypeBoxRow );

	const collisionTypeReadmeRow = new UIPanel();
	collisionTypeReadmeRow.setStyle( 'margin-bottom', [ '0.5em' ] );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '【物理类型说明】' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '---' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '简单形体：正方体、球、环、管、平面' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '---' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( 'convexMesh: 凸多边形网格，适用于快速计算' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '---' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( 'concaveMesh: 凹多边形网格，用于高精度计算' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '---' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( 'Hull: 凸包（慢）' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '---' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( 'HACD: 分层近似凸分解（慢）（暂未实现）' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '---' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( 'V-HACD: 体素分层近似凸分解（慢），适用于大块物体' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '---' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '裁剪 convex Mesh: 先进行边裁剪，后使用convexMesh生成，适用于三维重建场景' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '---' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '包围盒: 最小外包围立方体' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '---' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '无物理碰撞: 海市蜃楼' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '---' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '继承: 继承父元素的设置' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '------' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '选择方法：优先选择包围盒，不规则小物体选convexMesh/concaveMesh，规则大物体选包围盒或V-HACD。' ) );
	collisionTypeReadmeRow.add( new UIDiv().setTextContent( '宗旨：在不影响使用的前提下，尽量减少不必要的细节。' ) );
	container.add( collisionTypeReadmeRow );

	const skipChildrenRow = new UIRow();
	const skipChildren = new UICheckbox().onChange( function () {

		try {

			const userData = JSON.parse( objectUserData.getValue() );

			userData.skipChildren = skipChildren.getValue();

			if ( JSON.stringify( editor.selected.userData ) != JSON.stringify( userData ) ) {

				editor.execute( new SetValueCommand( editor, editor.selected, 'userData', userData ) );

				setTimeout( () => {

					objectUserData.setValue( JSON.stringify( editor.selected.userData, undefined, 2 ) );

				}, 10 );

			}

		} catch ( exception ) {

			console.warn( exception );

		}

	} );

	skipChildrenRow.add( new UIText( /*strings.getKey( 'sidebar/geometry/tube_geometry/curvetype' )*/ '跳过子成员' ).setClass( 'Label' ), skipChildren );

	container.add( skipChildrenRow );

	const cleanCollisionType = new UIButton( /*strings.getKey( 'sidebar/object/export' )*/ '清除当前元素下所有子元素的物理类型设置' );
	cleanCollisionType.setStyle( 'margin-bottom', [ '1em' ] );
	cleanCollisionType.onClick( async function () {

		if ( ( await SwalConfirm( '确认清除当前元素下的所有子元素的物理类型？' ) ).isConfirmed === false ) return;

		const object = editor.selected;

		const cmdList = [];
		object.traverse( function ( child ) {

			if ( child.userData.collisionType !== undefined ) {

				const userData = JSON.parse( JSON.stringify( child.userData ) );
				delete userData.collisionType;

				cmdList.push( new SetValueCommand( editor, child, 'userData', userData ) );

			}

		} );

		if ( cmdList.length > 0 ) {

			editor.execute( new MultiCmdsCommand( editor, cmdList ) );

		}

		setTimeout( () => {

			objectUserData.setValue( JSON.stringify( editor.selected.userData, undefined, 2 ) );

		}, 10 );

	} );
	container.add( cleanCollisionType );

	editor.signals.objectSelected.add( function ( object ) {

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

		if ( ! isFly ) {

			collisionTypeRow.setHidden( false );
			collisionTypeReadmeRow.setHidden( false );
			cleanCollisionType.setHidden( false );

		} else {

			collisionTypeRow.setHidden( true );
			collisionTypeReadmeRow.setHidden( true );
			cleanCollisionType.setHidden( true );

		}

	} );


	// barrier

	const isSensorBoxRow = new UIRow();
	const isSensorBox = new UICheckbox().onChange( function () {

		try {

			const userData = JSON.parse( objectUserData.getValue() );

			userData.isSensorBox = isSensorBox.getValue();

			if ( JSON.stringify( editor.selected.userData ) != JSON.stringify( userData ) ) {

				editor.execute( new SetValueCommand( editor, editor.selected, 'userData', userData ) );

				setTimeout( () => {

					objectUserData.setValue( JSON.stringify( editor.selected.userData, undefined, 2 ) );

				}, 10 );

			}

		} catch ( exception ) {

			console.warn( exception );

		}

	} );

	isSensorBoxRow.add( new UIText( /*strings.getKey( 'sidebar/geometry/tube_geometry/curvetype' )*/ '是碰撞检测器' ).setClass( 'Label' ), isSensorBox );

	container.add( isSensorBoxRow );

	const isSensorBoxReadmeRow = new UIPanel();
	isSensorBoxReadmeRow.setStyle( 'margin-bottom', [ '0.5em' ] );
	isSensorBoxReadmeRow.add( new UIDiv().setTextContent( '设定为碰撞检测器的物体将可以被穿过，被穿过时或重叠时发出碰撞事件。其物理形状代表碰撞检测范围。可以在评分逻辑编辑器中设计碰撞检测器发出碰撞事件后的评分计算逻辑。' ) );
	container.add( isSensorBoxReadmeRow );

	// fly port

	const flyPortRow = new UIRow();
	const flyPort = new UIInput().setWidth( '150px' ).setFontSize( '12px' ).onChange( function () {

		try {

			const userData = JSON.parse( JSON.stringify( editor.selected.userData ) );

			userData.flyPort = flyPort.getValue();

			editor.execute( new SetValueCommand( editor, editor.selected, 'userData', userData ) );

		} catch ( exception ) {

			console.warn( exception );

		}

	} );

	flyPortRow.add( new UIText( '无人机端口' /*strings.getKey( 'sidebar/object/flyPort' )*/ ).setClass( 'Label' ) );
	flyPortRow.add( flyPort );

	container.add( flyPortRow );

	editor.signals.objectSelected.add( function ( object ) {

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

		if ( ! isFly ) {

			isSensorBoxRow.setHidden( false );
			isSensorBoxReadmeRow.setHidden( false );
			objectUserDataRow.setHidden( false );
			objectShadowRadiusRow.setHidden( false );
			objectVisibleRow.setHidden( false );
			objectShadowNormalBiasRow.setHidden( false );
			objectShadowBiasRow.setHidden( false );
			objectShadowIntensityRow.setHidden( false );
			objectShadowRow.setHidden( false );
			objectRenderOrderRow.setHidden( false );
			objectUUIDRow.setHidden( false );
			objectFrustumCulledRow.setHidden( false );
			exportJson.setHidden( false );

			flyPortRow.setHidden( true );

		} else {

			isSensorBoxRow.setHidden( true );
			isSensorBoxReadmeRow.setHidden( true );
			objectUserDataRow.setHidden( true );
			objectShadowRadiusRow.setHidden( true );
			objectVisibleRow.setHidden( true );
			objectShadowNormalBiasRow.setHidden( true );
			objectShadowBiasRow.setHidden( true );
			objectShadowIntensityRow.setHidden( true );
			objectShadowRow.setHidden( true );
			objectRenderOrderRow.setHidden( true );
			objectUUIDRow.setHidden( true );
			objectFrustumCulledRow.setHidden( true );
			exportJson.setHidden( true );

			flyPortRow.setHidden( false );

		}

		if ( object.isLight ) {

			collisionTypeRow.setHidden( true );
			isSensorBoxRow.setHidden( true );
			isSensorBoxReadmeRow.setHidden( true );
			objectUserDataRow.setHidden( true );
			collisionTypeReadmeRow.setHidden( true );
			exportJson.setHidden( true );
			flyPortRow.setHidden( true );

		}

	} );

	// user data

	const objectUserDataRow = new UIRow();
	const objectUserData = new UITextArea().setWidth( '150px' ).setHeight( '40px' ).setFontSize( '12px' ).onChange( update );
	objectUserData.onKeyUp( function () {

		try {

			JSON.parse( objectUserData.getValue() );

			objectUserData.dom.classList.add( 'success' );
			objectUserData.dom.classList.remove( 'fail' );

		} catch ( error ) {

			objectUserData.dom.classList.remove( 'success' );
			objectUserData.dom.classList.add( 'fail' );

		}

	} );

	objectUserDataRow.add( new UIText( strings.getKey( 'sidebar/object/userdata' ) ).setClass( 'Label' ) );
	objectUserDataRow.add( objectUserData );

	container.add( objectUserDataRow );

	// Export JSON

	const exportJson = new UIButton( strings.getKey( 'sidebar/object/export' ) );
	exportJson.setMarginLeft( '120px' );
	exportJson.onClick( function () {

		const object = editor.selected;

		try {

			let output = object.toJSON();

			try {

				output = JSON.stringify( output, null, '\t' );
				output = output.replace( /[\n\t]+([\d\.e\-\[\]]+)/g, '$1' );

			} catch ( e ) {

				// TODO Uncaught InternalError: allocation size overflow
				output = JSON.stringify( output );

			}


			editor.utils.save( new Blob( [ output ] ), `${objectName.getValue() || 'object'}.json` );

		} catch ( e ) {

			console.error( e );
			window.alertDialog( 'Fail to export object JSON: ' + e.message );
			throw e;

		}

	} );
	container.add( exportJson );

	// Animations

	container.add( new SidebarObjectAnimation( editor ) );

	//

	function update() {

		const object = editor.selected;

		if ( object !== null ) {

			const newPosition = new THREE.Vector3( objectPositionX.getValue(), objectPositionY.getValue(), objectPositionZ.getValue() );
			if ( object.position.distanceTo( newPosition ) >= 0.01 ) {

				editor.execute( new SetPositionCommand( editor, object, newPosition ) );

			}

			const newRotation = new THREE.Euler( objectRotationX.getValue() * THREE.MathUtils.DEG2RAD, objectRotationY.getValue() * THREE.MathUtils.DEG2RAD, objectRotationZ.getValue() * THREE.MathUtils.DEG2RAD );
			if ( new THREE.Vector3().setFromEuler( object.rotation ).distanceTo( new THREE.Vector3().setFromEuler( newRotation ) ) >= 0.01 ) {

				editor.execute( new SetRotationCommand( editor, object, newRotation ) );

			}

			const newScale = new THREE.Vector3( objectScaleX.getValue(), objectScaleY.getValue(), objectScaleZ.getValue() );
			if ( object.scale.distanceTo( newScale ) >= 0.01 ) {

				editor.execute( new SetScaleCommand( editor, object, newScale ) );

			}

			if ( object.fov !== undefined && Math.abs( object.fov - objectFov.getValue() ) >= 0.01 ) {

				editor.execute( new SetValueCommand( editor, object, 'fov', objectFov.getValue() ) );
				object.updateProjectionMatrix();

			}

			if ( object.left !== undefined && Math.abs( object.left - objectLeft.getValue() ) >= 0.01 ) {

				editor.execute( new SetValueCommand( editor, object, 'left', objectLeft.getValue() ) );
				object.updateProjectionMatrix();

			}

			if ( object.right !== undefined && Math.abs( object.right - objectRight.getValue() ) >= 0.01 ) {

				editor.execute( new SetValueCommand( editor, object, 'right', objectRight.getValue() ) );
				object.updateProjectionMatrix();

			}

			if ( object.top !== undefined && Math.abs( object.top - objectTop.getValue() ) >= 0.01 ) {

				editor.execute( new SetValueCommand( editor, object, 'top', objectTop.getValue() ) );
				object.updateProjectionMatrix();

			}

			if ( object.bottom !== undefined && Math.abs( object.bottom - objectBottom.getValue() ) >= 0.01 ) {

				editor.execute( new SetValueCommand( editor, object, 'bottom', objectBottom.getValue() ) );
				object.updateProjectionMatrix();

			}

			if ( object.near !== undefined && Math.abs( object.near - objectNear.getValue() ) >= 0.01 ) {

				editor.execute( new SetValueCommand( editor, object, 'near', objectNear.getValue() ) );
				if ( object.isOrthographicCamera ) {

					object.updateProjectionMatrix();

				}

			}

			if ( object.far !== undefined && Math.abs( object.far - objectFar.getValue() ) >= 0.01 ) {

				editor.execute( new SetValueCommand( editor, object, 'far', objectFar.getValue() ) );
				if ( object.isOrthographicCamera ) {

					object.updateProjectionMatrix();

				}

			}

			if ( object.intensity !== undefined && Math.abs( object.intensity - objectIntensity.getValue() ) >= 0.01 ) {

				editor.execute( new SetValueCommand( editor, object, 'intensity', objectIntensity.getValue() ) );

			}

			if ( object.color !== undefined && object.color.getHex() !== objectColor.getHexValue() ) {

				editor.execute( new SetColorCommand( editor, object, 'color', objectColor.getHexValue() ) );

			}

			if ( object.groundColor !== undefined && object.groundColor.getHex() !== objectGroundColor.getHexValue() ) {

				editor.execute( new SetColorCommand( editor, object, 'groundColor', objectGroundColor.getHexValue() ) );

			}

			if ( object.distance !== undefined && Math.abs( object.distance - objectDistance.getValue() ) >= 0.01 ) {

				editor.execute( new SetValueCommand( editor, object, 'distance', objectDistance.getValue() ) );

			}

			if ( object.angle !== undefined && Math.abs( object.angle - objectAngle.getValue() ) >= 0.01 ) {

				editor.execute( new SetValueCommand( editor, object, 'angle', objectAngle.getValue() ) );

			}

			if ( object.penumbra !== undefined && Math.abs( object.penumbra - objectPenumbra.getValue() ) >= 0.01 ) {

				editor.execute( new SetValueCommand( editor, object, 'penumbra', objectPenumbra.getValue() ) );

			}

			if ( object.decay !== undefined && Math.abs( object.decay - objectDecay.getValue() ) >= 0.01 ) {

				editor.execute( new SetValueCommand( editor, object, 'decay', objectDecay.getValue() ) );

			}

			if ( object.visible !== objectVisible.getValue() ) {

				editor.execute( new SetValueCommand( editor, object, 'visible', objectVisible.getValue() ) );

			}

			if ( object.frustumCulled !== objectFrustumCulled.getValue() ) {

				editor.execute( new SetValueCommand( editor, object, 'frustumCulled', objectFrustumCulled.getValue() ) );

			}

			if ( object.renderOrder !== objectRenderOrder.getValue() ) {

				editor.execute( new SetValueCommand( editor, object, 'renderOrder', objectRenderOrder.getValue() ) );

			}

			if ( object.castShadow !== undefined && object.castShadow !== objectCastShadow.getValue() ) {

				editor.execute( new SetValueCommand( editor, object, 'castShadow', objectCastShadow.getValue() ) );

			}

			if ( object.receiveShadow !== objectReceiveShadow.getValue() ) {

				if ( object.material !== undefined ) object.material.needsUpdate = true;
				editor.execute( new SetValueCommand( editor, object, 'receiveShadow', objectReceiveShadow.getValue() ) );

			}

			if ( object.shadow !== undefined ) {

				if ( object.shadow.intensity !== objectShadowIntensity.getValue() ) {

					editor.execute( new SetShadowValueCommand( editor, object, 'intensity', objectShadowIntensity.getValue() ) );

				}

				if ( object.shadow.bias !== objectShadowBias.getValue() ) {

					editor.execute( new SetShadowValueCommand( editor, object, 'bias', objectShadowBias.getValue() ) );

				}

				if ( object.shadow.normalBias !== objectShadowNormalBias.getValue() ) {

					editor.execute( new SetShadowValueCommand( editor, object, 'normalBias', objectShadowNormalBias.getValue() ) );

				}

				if ( object.shadow.radius !== objectShadowRadius.getValue() ) {

					editor.execute( new SetShadowValueCommand( editor, object, 'radius', objectShadowRadius.getValue() ) );

				}

			}

			try {

				const userData = JSON.parse( objectUserData.getValue() );
				if ( JSON.stringify( object.userData ) != JSON.stringify( userData ) ) {

					editor.execute( new SetValueCommand( editor, object, 'userData', userData ) );

				}

			} catch ( exception ) {

				console.warn( exception );

			}

		}

	}

	function updateRows( object ) {

		const properties = {
			'fov': objectFovRow,
			'left': objectLeftRow,
			'right': objectRightRow,
			'top': objectTopRow,
			'bottom': objectBottomRow,
			'near': objectNearRow,
			'far': objectFarRow,
			'intensity': objectIntensityRow,
			'color': objectColorRow,
			'groundColor': objectGroundColorRow,
			'distance': objectDistanceRow,
			'angle': objectAngleRow,
			'penumbra': objectPenumbraRow,
			'decay': objectDecayRow,
			'castShadow': objectShadowRow,
			'receiveShadow': objectReceiveShadow,
			'shadow': [ objectShadowIntensityRow, objectShadowBiasRow, objectShadowNormalBiasRow, objectShadowRadiusRow ]
		};

		for ( const property in properties ) {

			const uiElement = properties[ property ];

			if ( Array.isArray( uiElement ) === true ) {

				for ( let i = 0; i < uiElement.length; i ++ ) {

					uiElement[ i ].setDisplay( object[ property ] !== undefined ? '' : 'none' );

				}

			} else {

				uiElement.setDisplay( object[ property ] !== undefined ? '' : 'none' );

			}

		}

		//

		if ( object.isLight ) {

			objectReceiveShadow.setDisplay( 'none' );

		}

		if ( object.isAmbientLight || object.isHemisphereLight ) {

			objectShadowRow.setDisplay( 'none' );

		}

	}

	function updateTransformRows( object ) {

		if ( object.isLight ) {

			objectRotationRow.setDisplay( 'none' );
			objectScaleRow.setDisplay( 'none' );

		} else {

			objectRotationRow.setDisplay( '' );
			objectScaleRow.setDisplay( '' );

		}

	}

	// events

	signals.objectSelected.add( function ( object ) {

		if ( object !== null ) {

			container.setDisplay( 'block' );

			updateRows( object );
			updateUI( object );

		} else {

			container.setDisplay( 'none' );

		}

	} );

	signals.objectChanged.add( function ( object ) {

		if ( object !== editor.selected ) return;

		updateUI( object );

	} );

	signals.refreshSidebarObject3D.add( function ( object ) {

		if ( object !== editor.selected ) return;

		updateUI( object );

	} );

	function updateUI( object ) {

		objectType.setValue( object.type );

		objectUUID.setValue( object.uuid );
		objectName.setValue( object.name );

		objectPositionX.setValue( object.position.x );
		objectPositionY.setValue( object.position.y );
		objectPositionZ.setValue( object.position.z );

		objectRotationX.setValue( object.rotation.x * THREE.MathUtils.RAD2DEG );
		objectRotationY.setValue( object.rotation.y * THREE.MathUtils.RAD2DEG );
		objectRotationZ.setValue( object.rotation.z * THREE.MathUtils.RAD2DEG );

		objectScaleX.setValue( object.scale.x );
		objectScaleY.setValue( object.scale.y );
		objectScaleZ.setValue( object.scale.z );

		if ( object.fov !== undefined ) {

			objectFov.setValue( object.fov );

		}

		if ( object.left !== undefined ) {

			objectLeft.setValue( object.left );

		}

		if ( object.right !== undefined ) {

			objectRight.setValue( object.right );

		}

		if ( object.top !== undefined ) {

			objectTop.setValue( object.top );

		}

		if ( object.bottom !== undefined ) {

			objectBottom.setValue( object.bottom );

		}

		if ( object.near !== undefined ) {

			objectNear.setValue( object.near );

		}

		if ( object.far !== undefined ) {

			objectFar.setValue( object.far );

		}

		if ( object.intensity !== undefined ) {

			objectIntensity.setValue( object.intensity );

		}

		if ( object.color !== undefined ) {

			objectColor.setHexValue( object.color.getHexString() );

		}

		if ( object.groundColor !== undefined ) {

			objectGroundColor.setHexValue( object.groundColor.getHexString() );

		}

		if ( object.distance !== undefined ) {

			objectDistance.setValue( object.distance );

		}

		if ( object.angle !== undefined ) {

			objectAngle.setValue( object.angle );

		}

		if ( object.penumbra !== undefined ) {

			objectPenumbra.setValue( object.penumbra );

		}

		if ( object.decay !== undefined ) {

			objectDecay.setValue( object.decay );

		}

		if ( object.castShadow !== undefined ) {

			objectCastShadow.setValue( object.castShadow );

		}

		if ( object.receiveShadow !== undefined ) {

			objectReceiveShadow.setValue( object.receiveShadow );

		}

		if ( object.shadow !== undefined ) {

			objectShadowIntensity.setValue( object.shadow.intensity );
			objectShadowBias.setValue( object.shadow.bias );
			objectShadowNormalBias.setValue( object.shadow.normalBias );
			objectShadowRadius.setValue( object.shadow.radius );

		}

		objectVisible.setValue( object.visible );
		objectFrustumCulled.setValue( object.frustumCulled );
		objectRenderOrder.setValue( object.renderOrder );

		try {

			objectUserData.setValue( JSON.stringify( object.userData, null, '  ' ) );
			collisionType.setValue( object.userData.collisionType || 'inherit' );
			isSensorBox?.setValue( !! object.userData.isSensorBox );

			flyPort.setValue( object.userData.flyPort ?? '' );

		} catch ( error ) {

			console.log( error );

		}

		objectUserData.setBorderColor( 'transparent' );
		objectUserData.setBackgroundColor( '' );

		updateTransformRows( object );

	}

	return container;

}

export { SidebarObject };
