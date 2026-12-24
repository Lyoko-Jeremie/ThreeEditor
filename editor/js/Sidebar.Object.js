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
import { AddObjectCommand } from './commands/AddObjectCommand.js';
import { RemoveObjectCommand } from './commands/RemoveObjectCommand.js';

import { SidebarObjectAnimation } from './Sidebar.Object.Animation.js';
import { SOFT_ROPE_DEFAULTS, SOFT_ROPE_BOUNDS, SOFT_ROPE_PRESETS, projectPathToFixedLength } from './SoftRopePathUtils.js';
import {
	DEFAULT_SOFT_ROPE_PREVIEW_SCHEME,
	SOFT_ROPE_PREVIEW_SCHEME_OPTIONS,
	updateSoftRopePreviewVisual,
} from './SoftRopePreviewVisual.js';

// 物理类型下拉的全部选项（普通物体）
const COLLISION_TYPE_OPTIONS_ALL = {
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
};

// 可吊装物体（isLiftable 根及其子树）允许的物理类型白名单。
// 必须与 PhantasyEngine/src/ThreeEditor/ThreeEditorDecoder.ts 的 LiftableCollisionTypeWhitelist 保持一致：
// simple_or_GImpact / simple_or_VHACD / simple_or_BoundingBox / BoundingBox / None。
// 额外保留 inherit：可吊装根的 inherit/缺省在引擎里按 BoundingBox 解析，使未设置 collisionType 的对象在下拉里仍能正常显示。
const LIFT_COLLISION_TYPE_OPTIONS = {
	simple_or_GImpact: '简单形体或 GImpact 生成',
	simple_or_VHACD: '简单形体或 V-HACD 自动生成',
	simple_or_BoundingBox: '简易形体或 包围盒 生成',
	BoundingBox: '包围盒',
	None: '无物理碰撞',
	inherit: '继承（可吊装根按包围盒解析）',
};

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
	const collisionType = new UISelect().setOptions( COLLISION_TYPE_OPTIONS_ALL ).onChange( function () {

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

	// 可吊装物体的物理类型白名单提示（仅 isLiftable 子树显示）
	const liftCollisionHintPanel = new UIPanel();
	liftCollisionHintPanel.setStyle( 'margin-bottom', [ '0.5em' ] );
	liftCollisionHintPanel.setHidden( true );
	liftCollisionHintPanel.add( new UIDiv().setTextContent( '【可吊装物体】物理类型仅支持：简单形体或 GImpact、简单形体或 V-HACD、包围盒、简单形体或包围盒、无物理碰撞；物理类型只按可吊装根元素设置解析，子节点的物理类型、强制非简单形体、跳过子成员、碰撞检测器设置都会被忽略（加载时告警）。' ) );
	const liftCollisionInvalidText = new UIDiv();
	liftCollisionInvalidText.setStyle( 'color', [ '#ff9800' ] );
	liftCollisionHintPanel.add( liftCollisionInvalidText );
	container.add( liftCollisionHintPanel );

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

	// ==================== 吊装（可吊装物体，isLiftable） ====================
	// 注意：isLiftable 只允许设置在“没有 isFly / isLiftPoint / isLiftable 祖先”的对象上（防止嵌套与误配）；
	// 根上只保留“可吊装物体”（isLiftable）与“吊装质量”（liftMass，缺省 1kg）。
	// 抓取模式是挂点（isLiftPoint）自己的属性（见下方挂点属性区块）；CCD 代理球半径由吊物碰撞形状 AABB 外接球决定，与挂点无关。

	const isLiftableRow = new UIRow();
	const isLiftableBox = new UICheckbox().onChange( function () {
		try {
			const userData = JSON.parse( objectUserData.getValue() );
			if ( isLiftableBox.getValue() ) {
				userData.isLiftable = true;
			} else {
				delete userData.isLiftable;
			}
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
	isLiftableRow.add( new UIText( '可吊装物体' ).setClass( 'Label' ), isLiftableBox );
	container.add( isLiftableRow );

	// 吊装质量输入（liftMass）：空串表示删除该字段使用默认值；非数字或 <=0 的输入被忽略并恢复显示
	function onLiftNumberChange( input, key, label ) {
		return function () {
			const selected = editor.selected;
			if ( selected === null ) return;
			const raw = String( input.getValue() ).trim();
			if ( raw !== '' ) {
				const num = Number( raw );
				if ( ! Number.isFinite( num ) || num <= 0 ) {
					console.warn( '[吊装] ' + label + ' 必须是大于 0 的有限数值，已忽略输入：' + raw );
					input.setValue( selected.userData?.[ key ] ?? '' );
					return;
				}
			}
			try {
				const userData = JSON.parse( objectUserData.getValue() );
				if ( raw === '' ) {
					delete userData[ key ];
				} else {
					userData[ key ] = Number( raw );
				}
				if ( JSON.stringify( selected.userData ) != JSON.stringify( userData ) ) {
					editor.execute( new SetValueCommand( editor, selected, 'userData', userData ) );
					setTimeout( () => {
						if ( editor.selected === selected ) objectUserData.setValue( JSON.stringify( editor.selected.userData, undefined, 2 ) );
					}, 10 );
				}
			} catch ( exception ) {
				console.warn( exception );
			}
		};
	}

	const liftMassRow = new UIRow();
	// 注意：先创建控件再挂 onChange，不能在 const 初始化表达式中把控件自身传给 onLiftNumberChange（会触发 TDZ ReferenceError）
	const liftMass = new UIInput().setWidth( '150px' ).setFontSize( '12px' );
	liftMass.onChange( onLiftNumberChange( liftMass, 'liftMass', '吊装质量（kg）' ) );
	liftMass.dom.placeholder = '留空默认 1';
	liftMassRow.add( new UIText( '吊装质量 (kg)' ).setClass( 'Label' ), liftMass );
	container.add( liftMassRow );

	// ==================== 挂点球属性（isLiftPoint） ====================
	// 抓取模式属于挂点（只对吊物挂点生效，飞机挂点隐藏）：
	// - 球挂点（SphereGeometry）：可选 near/static，写挂点 userData.liftGrabMode，缺省 near；
	// - 球面圆锥挂点（SphericalConeGeometry）：自动使用 sphericalCone 模式，半径/半角在“几何”面板编辑，不显示抓取模式下拉框；
	// - CCD 代理球半径由吊物碰撞形状 AABB 外接球决定，与挂点无关（这里只读提示，不提供输入框）。
	const liftPointGrabModeRow = new UIRow();
	const liftPointGrabMode = new UISelect().setOptions( {
		near: '最近点（near）',
		static: '上下极点（static）',
	} ).onChange( function () {
		const selected = editor.selected;
		if ( selected === null || selected === undefined || selected.userData?.isLiftPoint !== true ) return;
		try {
			const userData = JSON.parse( objectUserData.getValue() );
			userData.liftGrabMode = liftPointGrabMode.getValue() === 'static' ? 'static' : 'near';
			if ( JSON.stringify( selected.userData ) != JSON.stringify( userData ) ) {
				editor.execute( new SetValueCommand( editor, selected, 'userData', userData ) );
				setTimeout( () => {
					if ( editor.selected === selected ) objectUserData.setValue( JSON.stringify( editor.selected.userData, undefined, 2 ) );
				}, 10 );
			}
		} catch ( exception ) {
			console.warn( exception );
		}
	} );
	liftPointGrabModeRow.add( new UIText( '抓取模式' ).setClass( 'Label' ), liftPointGrabMode );
	container.add( liftPointGrabModeRow );

	const liftPointCcdInfoRow = new UIPanel();
	liftPointCcdInfoRow.setStyle( 'margin-bottom', [ '0.5em' ] );
	const liftPointCcdInfo = new UIDiv().setTextContent( 'CCD 代理球半径由吊物碰撞形状 AABB 外接球决定，与挂点无关。' );
	liftPointCcdInfoRow.add( liftPointCcdInfo );
	container.add( liftPointCcdInfoRow );

	const liftLiftableReadmeRow = new UIPanel();
	liftLiftableReadmeRow.setStyle( 'margin-bottom', [ '0.5em' ] );
	liftLiftableReadmeRow.add( new UIDiv().setTextContent( '可吊装物体：首次抓取前冻结，首次抓取成功后转为动态刚体；吊装质量留空默认 1kg。挂点（isLiftPoint）是抽象定义，不参与吊物物理碰撞。挂点类型：①球（SphereGeometry）——“添加 → 吊装 → 添加挂载点球”创建，吊物挂点球可在选中后选择抓取模式 near（重叠/相切按球心连线最近点挂接）/static（上下极点）；②球面圆锥（SphericalConeGeometry）——“添加 → 吊装 → 添加球面圆锥挂点”创建，自动使用 sphericalCone 模式：在“几何”面板设置半径 R 与半角（最大 180°，退化为整球表示无限位），在场景里移动/旋转对象设置球心位置与圆锥轴。CCD 代理球半径由吊物碰撞形状 AABB 外接球决定，与挂点大小无关。' ) );
	container.add( liftLiftableReadmeRow );

	// ==================== 软绳辅助：userData 写回与路径收集 ====================
	function writeRopeUserData( target, mutate ) {

		try {

			const userData = JSON.parse( JSON.stringify( target.userData ?? {} ) );
			mutate( userData );
			editor.execute( new SetValueCommand( editor, target, 'userData', userData ) );
			setTimeout( () => {

				if ( editor.selected === target ) objectUserData.setValue( JSON.stringify( target.userData, undefined, 2 ) );

			}, 10 );

		} catch ( exception ) {

			console.warn( exception );

		}

	}

	// 球面圆锥挂点三开关：硬限位 / 软摆动阻尼 / 软归中（缺省 true，写显式 true/false）
	function makeLiftConeFlagRow( label, key ) {

		const row = new UIRow();
		const box = new UICheckbox().onChange( function () {

			const selected = editor.selected;
			if ( selected === null || selected === undefined || selected.userData?.isLiftPoint !== true ) return;
			const value = box.getValue() === true;
			writeRopeUserData( selected, ( userData ) => {

				userData[ key ] = value;

			} );

		} );
		row.add( new UIText( label ).setClass( 'Label' ), box );
		container.add( row );
		return { row, box };

	}

	const liftConeHardLimitRow = makeLiftConeFlagRow( '圆锥硬限位', 'liftConeHardLimitEnabled' );
	const liftConeSwingDampingRow = makeLiftConeFlagRow( '圆锥软摆动阻尼', 'liftConeSwingDampingEnabled' );
	const liftConeSwingCenteringRow = makeLiftConeFlagRow( '圆锥软归中', 'liftConeSwingCenteringEnabled' );

	// 预挂选择（仅飞机挂点 / 软绳底部挂点显示）：写入挂点 userData.preAttachPayloadId = 目标根 uuid
	const liftPointPreAttachRow = new UIRow();
	const liftPointPreAttach = new UISelect().setOptions( { '': '（不预挂）' } ).onChange( function () {

		const selected = editor.selected;
		if ( selected === null || selected === undefined || selected.userData?.isLiftPoint !== true ) return;
		const value = liftPointPreAttach.getValue();
		writeRopeUserData( selected, ( userData ) => {

			if ( value === '' ) delete userData.preAttachPayloadId;
			else userData.preAttachPayloadId = value;

		} );

	} );
	liftPointPreAttachRow.add( new UIText( '预挂载物体' ).setClass( 'Label' ), liftPointPreAttach );
	container.add( liftPointPreAttachRow );

	const liftPointPreAttachReadmeRow = new UIPanel();
	liftPointPreAttachReadmeRow.setStyle( 'margin-bottom', [ '0.5em' ] );
	liftPointPreAttachReadmeRow.add( new UIDiv().setTextContent( '预挂载：地图加载完成时自动建立挂接（飞机挂点可预挂可吊装物体或软绳，软绳底部挂点只能预挂可吊装物体）；在编辑器中只保存目标根 uuid，不会立即创建物理约束。' ) );
	container.add( liftPointPreAttachReadmeRow );

	// ==================== 软绳（isSoftRope 根）参数面板 ====================
	const softRopeRootRows = [];
	const softRopeNumberInputs = {};
	const softRopeCheckboxes = {};

	function addSoftRopeRootRow( row ) {

		softRopeRootRows.push( row );
		container.add( row );
		return row;

	}

	const softRopeReadmeRow = new UIPanel();
	softRopeReadmeRow.setStyle( 'margin-bottom', [ '0.5em' ] );
	softRopeReadmeRow.add( new UIDiv().setTextContent( '软绳（Bullet SoftBody）：两端各有一个动态刚体端点（ropeEnd=top/bottom，各含占位碰撞体与唯一一个 isLiftPoint 挂点），默认不可拉伸、无弹力绳；编辑器中固定绳长，拖拽中间控制点会自动重投影并保持总长。绳子与端点只与地面/障碍碰撞（不触发 sensor），下方仍挂接的吊物保持原有物理与 sensor 行为。' ) );
	addSoftRopeRootRow( softRopeReadmeRow );

	const softRopePresetRow = new UIRow();
	const softRopePreset = new UISelect().setOptions( {
		'default': '默认',
		'soft': '柔软',
		'stiff': '较硬',
		'custom': '自定义',
	} ).onChange( function () {

		const selected = editor.selected;
		if ( selected === null || selected === undefined || selected.userData?.isSoftRope !== true ) return;
		const name = softRopePreset.getValue();
		if ( name === 'custom' ) return;
		const preset = SOFT_ROPE_PRESETS[ name ];
		if ( preset === undefined ) return;
		writeRopeUserData( selected, ( userData ) => {

			Object.assign( userData, preset.values );
			userData.ropePreset = name;

		} );
		const previewParts = collectSoftRopeParts( selected );
		if ( previewParts !== null ) updateSoftRopePreview( selected, previewParts, getSoftRopePathPoints( selected, previewParts ) );
		updateUI( selected );

	} );
	softRopePresetRow.add( new UIText( '参数预设' ).setClass( 'Label' ), softRopePreset );
	addSoftRopeRootRow( softRopePresetRow );

	// 绳体可视化方案：instanced=方案 B 圆柱实例+节点球（默认）；line=旧版一维细线；后续注册的新方案可通过同名 value 扩展
	const softRopeVisualSchemeRow = new UIRow();
	const softRopeVisualScheme = new UISelect().setOptions( { ...SOFT_ROPE_PREVIEW_SCHEME_OPTIONS } ).onChange( function () {

		const selected = editor.selected;
		if ( selected === null || selected === undefined || selected.userData?.isSoftRope !== true ) return;
		const scheme = softRopeVisualScheme.getValue();
		writeRopeUserData( selected, ( userData ) => {

			userData.ropeVisualScheme = scheme;

		} );
		const parts = collectSoftRopeParts( selected );
		if ( parts !== null ) {

			if ( parts.preview ) parts.preview.userData.ropeVisualScheme = scheme;
			updateSoftRopePreview( selected, parts, getSoftRopePathPoints( selected, parts ), scheme );

		}

	} );
	softRopeVisualSchemeRow.add( new UIText( '绳体显示' ).setClass( 'Label' ), softRopeVisualScheme );
	addSoftRopeRootRow( softRopeVisualSchemeRow );

	function makeSoftRopeNumberRow( label, key ) {

		const bounds = SOFT_ROPE_BOUNDS[ key ] ?? { min: - Infinity, max: Infinity };
		const row = new UIRow();
		const input = new UIInput().setWidth( '150px' ).setFontSize( '12px' );
		input.onChange( function () {

			const selected = editor.selected;
			if ( selected === null || selected === undefined || selected.userData?.isSoftRope !== true ) return;
			const raw = String( input.getValue() ).trim();
			let num = Number( raw );
			if ( raw === '' || ! Number.isFinite( num ) || num < bounds.min || num > bounds.max ) {

				console.warn( '[软绳] ' + label + ' 输入非法（范围 ' + bounds.min + ' ~ ' + bounds.max + '），已恢复：' + raw );
				input.setValue( selected.userData?.[ key ] ?? SOFT_ROPE_DEFAULTS[ key ] ?? '' );
				return;

			}
			if ( bounds.integer === true ) num = Math.round( num );

			if ( key === 'ropeLengthM' ) {

				const parts = collectSoftRopeParts( selected );
				if ( parts !== null ) {

					const points = getSoftRopePathPoints( selected, parts );
					const chord = points[ 0 ].distanceTo( points[ points.length - 1 ] );
					if ( num < chord - 1e-6 ) {

						console.warn( '[软绳] 绳长不能小于两端弦长 ' + chord.toFixed( 3 ) );
						input.setValue( selected.userData?.ropeLengthM ?? '' );
						return;

					}

				}

			}

			writeRopeUserData( selected, ( userData ) => {

				userData[ key ] = num;
				if ( key !== 'ropeLengthM' && key !== 'ropeSegments' ) userData.ropePreset = 'custom';

			} );
			if ( key === 'ropeLengthM' ) enforceSoftRopePath( selected, num );
			else if ( key === 'ropeRadiusM' ) {

				const parts = collectSoftRopeParts( selected );
				if ( parts !== null ) updateSoftRopePreview( selected, parts, getSoftRopePathPoints( selected, parts ) );

			}

		} );
		row.add( new UIText( label ).setClass( 'Label' ), input );
		softRopeNumberInputs[ key ] = input;
		addSoftRopeRootRow( row );
		return row;

	}

	function makeSoftRopeCheckboxRow( label, key ) {

		const row = new UIRow();
		const box = new UICheckbox().onChange( function () {

			const selected = editor.selected;
			if ( selected === null || selected === undefined || selected.userData?.isSoftRope !== true ) return;
			const value = box.getValue() === true;
			writeRopeUserData( selected, ( userData ) => {

				userData[ key ] = value;
				userData.ropePreset = 'custom';

			} );

		} );
		row.add( new UIText( label ).setClass( 'Label' ), box );
		softRopeCheckboxes[ key ] = box;
		addSoftRopeRootRow( row );
		return row;

	}

	makeSoftRopeNumberRow( '绳段数（真实连杆数）', 'ropeSegments' );
	makeSoftRopeNumberRow( '绳长 (m)', 'ropeLengthM' );
	makeSoftRopeNumberRow( '绳质量 (kg)', 'ropeMassKg' );
	makeSoftRopeNumberRow( '绳半径 (m)', 'ropeRadiusM' );
	makeSoftRopeNumberRow( '阻尼 (kDP)', 'ropeDamping' );
	makeSoftRopeNumberRow( '摩擦 (kDF)', 'ropeFriction' );
	makeSoftRopeNumberRow( '空气阻力 (kDG)', 'ropeDrag' );
	makeSoftRopeNumberRow( '锚点影响', 'anchorInfluence' );
	makeSoftRopeNumberRow( '锚点硬度 (kAHR)', 'anchorHardness' );
	makeSoftRopeNumberRow( '接触硬度 (kCHR)', 'contactHardness' );
	makeSoftRopeNumberRow( '动接触硬度 (kKHR)', 'kineticContactHardness' );
	makeSoftRopeNumberRow( '位置迭代', 'ropeIterationsP' );
	makeSoftRopeNumberRow( '速度迭代', 'ropeIterationsV' );
	makeSoftRopeNumberRow( '漂移迭代', 'ropeIterationsD' );
	makeSoftRopeCheckboxRow( '启用弯曲约束', 'bendingEnabled' );
	makeSoftRopeNumberRow( '弯曲距离', 'bendingDistance' );
	makeSoftRopeNumberRow( '弯曲刚度', 'bendingStiffness' );

	const softRopeSolverModeRow = new UIRow();
	const softRopeSolverMode = new UISelect().setOptions( {
		auto: '自动',
		off: '关闭',
		manual: '手动',
	} ).onChange( function () {

		const selected = editor.selected;
		if ( selected === null || selected === undefined || selected.userData?.isSoftRope !== true ) return;
		const value = softRopeSolverMode.getValue();
		writeRopeUserData( selected, ( userData ) => {

			userData.solverMassScaleMode = [ 'auto', 'off', 'manual' ].includes( value ) ? value : 'auto';
			userData.ropePreset = 'custom';

		} );

	} );
	softRopeSolverModeRow.add( new UIText( '求解质量缩放' ).setClass( 'Label' ), softRopeSolverMode );
	addSoftRopeRootRow( softRopeSolverModeRow );
	makeSoftRopeNumberRow( '求解质量比例', 'solverMassRatio' );
	makeSoftRopeCheckboxRow( '启用弹性（可拉伸）', 'ropeStretchEnabled' );
	makeSoftRopeNumberRow( '弹性刚度 (kLST)', 'ropeElasticStiffness' );
	makeSoftRopeNumberRow( '拉伸上限倍率', 'ropeStretchLimit' );
	makeSoftRopeNumberRow( '弹性阻尼', 'ropeElasticDamping' );

	// 软绳控制点增删（固定长度由 enforceSoftRopePath 重投影保证）
	const softRopeAddPointRow = new UIRow();
	const softRopeAddPointButton = new UIButton( '添加控制点' ).setMarginLeft( '7px' ).onClick( function () {

		const selected = editor.selected;
		if ( selected === null || selected === undefined || selected.userData?.isSoftRope !== true ) return;
		const parts = collectSoftRopeParts( selected );
		if ( parts === null ) return;
		const points = getSoftRopePathPoints( selected, parts );
		let bestSeg = - 1;
		let bestLen = - 1;
		for ( let i = 0; i + 1 < points.length; i ++ ) {

			const len = points[ i ].distanceTo( points[ i + 1 ] );
			if ( len > bestLen ) { bestLen = len; bestSeg = i; }

		}
		if ( bestSeg < 0 || bestLen <= 1e-9 ) return;
		const mid = points[ bestSeg ].clone().add( points[ bestSeg + 1 ] ).multiplyScalar( 0.5 );
		let newIndex = bestSeg;
		const cmds = [];
		const existingControls = parts.controls.slice();
		for ( const control of existingControls ) {

			const idx = Number( control.userData?.ropeControlIndex ) || 0;
			if ( idx >= newIndex ) {

				const userData = JSON.parse( JSON.stringify( control.userData ) );
				userData.ropeControlIndex = idx + 1;
				cmds.push( new SetValueCommand( editor, control, 'userData', userData ) );

			}

		}
		const ctrl = new THREE.Mesh( new THREE.SphereGeometry( 0.06, 10, 8 ), new THREE.MeshBasicMaterial( { color: 0xffd54f, wireframe: true } ) );
		ctrl.name = 'soft-rope-control-' + Date.now();
		ctrl.position.copy( mid );
		ctrl.userData = { isSoftRopeControlPoint: true, ropeControlIndex: newIndex };
		cmds.push( new AddObjectCommand( editor, ctrl, selected ) );
		editor.execute( new MultiCmdsCommand( editor, cmds ) );
		enforceSoftRopePath( selected, selected.userData?.ropeLengthM ?? 4 );
		updateUI( selected );

	} );
	softRopeAddPointRow.add( new UIText( '控制点' ).setClass( 'Label' ), softRopeAddPointButton );
	addSoftRopeRootRow( softRopeAddPointRow );

	const softRopeRemovePointRow = new UIRow();
	const softRopeRemovePointButton = new UIButton( '移除末控制点' ).setMarginLeft( '7px' ).onClick( function () {

		const selected = editor.selected;
		if ( selected === null || selected === undefined || selected.userData?.isSoftRope !== true ) return;
		const parts = collectSoftRopeParts( selected );
		if ( parts === null ) return;
		if ( parts.controls.length <= 1 ) {

			window.alertDialog( '至少保留一个控制点以维持固定绳长的弯曲形状。' );
			return;

		}
		editor.execute( new RemoveObjectCommand( editor, parts.controls[ parts.controls.length - 1 ] ) );
		enforceSoftRopePath( selected, selected.userData?.ropeLengthM ?? 4 );
		updateUI( selected );

	} );
	softRopeRemovePointRow.add( new UIText( '删除控制点' ).setClass( 'Label' ), softRopeRemovePointButton );
	addSoftRopeRootRow( softRopeRemovePointRow );

	// 软绳端点质量（选中 rope-top / rope-bottom 或其子对象时显示）
	const softRopeEndpointMassRow = new UIRow();
	const softRopeEndpointMassLabel = new UIText( '端点质量 (kg)' ).setClass( 'Label' );
	const softRopeEndpointMassInput = new UIInput().setWidth( '150px' ).setFontSize( '12px' );
	softRopeEndpointMassInput.onChange( function () {

		const selected = editor.selected;
		if ( selected === null || selected === undefined ) return;
		const endpoint = findSoftRopeEndpointOf( selected );
		if ( endpoint === null ) return;
		const raw = String( softRopeEndpointMassInput.getValue() ).trim();
		const num = Number( raw );
		if ( raw === '' || ! Number.isFinite( num ) || num < 0.01 || num > 1000 ) {

			console.warn( '[软绳] 端点质量必须在 0.01 ~ 1000 kg 之间，已恢复：' + raw );
			softRopeEndpointMassInput.setValue( endpoint.userData?.endpointMassKg ?? '' );
			return;

		}
		writeRopeUserData( endpoint, ( userData ) => {

			userData.endpointMassKg = num;

		} );

	} );
	softRopeEndpointMassRow.add( softRopeEndpointMassLabel, softRopeEndpointMassInput );
	container.add( softRopeEndpointMassRow );

	// ==================== 软绳固定长度路径辅助函数 ====================
	function collectSoftRopeParts( root ) {

		if ( ! root || root.userData?.isSoftRope !== true ) return null;
		const top = root.children.find( ( child ) => child.userData?.ropeEnd === 'top' );
		const bottom = root.children.find( ( child ) => child.userData?.ropeEnd === 'bottom' );
		if ( top === undefined || bottom === undefined ) return null;
		const controls = root.children.filter( ( child ) => child.userData?.isSoftRopeControlPoint === true ).slice().sort( ( a, b ) => ( Number( a.userData?.ropeControlIndex ) || 0 ) - ( Number( b.userData?.ropeControlIndex ) || 0 ) );
		const preview = root.children.find( ( child ) => child.userData?.isSoftRopePreview === true );
		return { top, bottom, controls, preview };

	}

	function findSoftRopeEndpointOf( object ) {

		let cursor = object;
		while ( cursor !== null && cursor !== undefined ) {

			if ( cursor.userData?.ropeEnd === 'top' || cursor.userData?.ropeEnd === 'bottom' ) return cursor;
			cursor = cursor.parent;

		}
		return null;

	}

	function getSoftRopeAnchorLocal( root, endpoint ) {

		root.updateWorldMatrix( true, true );
		let anchor = null;
		endpoint.traverse( ( child ) => {

			if ( anchor === null && child !== endpoint && child.userData?.ropeAnchor === true ) anchor = child;

		} );
		const target = anchor ?? endpoint;
		const world = target.getWorldPosition( new THREE.Vector3() );
		return root.worldToLocal( world );

	}

	function getSoftRopePathPoints( root, parts ) {

		root.updateWorldMatrix( true, true );
		const points = [ getSoftRopeAnchorLocal( root, parts.top ) ];
		for ( const control of parts.controls ) {

			const world = control.getWorldPosition( new THREE.Vector3() );
			points.push( root.worldToLocal( world ) );

		}
		points.push( getSoftRopeAnchorLocal( root, parts.bottom ) );
		return points;

	}

	/**
	 * 刷新软绳预览对象：按 root.userData.ropeVisualScheme 选择预览渲染器（默认 instanced），
	 * 半径取 root.userData.ropeRadiusM（与物理 ropeRadiusM 一致）。
	 */
	function updateSoftRopePreview( root, parts, points, schemeOverride ) {

		if ( parts === null || parts.preview === null || parts.preview === undefined ) return;
		const rawScheme = schemeOverride ?? root?.userData?.ropeVisualScheme;
		const scheme = typeof rawScheme === 'string' && rawScheme.trim() !== '' ? rawScheme.trim() : DEFAULT_SOFT_ROPE_PREVIEW_SCHEME;
		const rawRadius = Number( root?.userData?.ropeRadiusM );
		const radiusM = Number.isFinite( rawRadius ) && rawRadius > 0 ? rawRadius : SOFT_ROPE_DEFAULTS.ropeRadiusM;
		updateSoftRopePreviewVisual( parts.preview, points, { scheme, radiusM, color: 0x00bcd4 } );

	}

	function enforceSoftRopePath( root, preferredLength ) {

		const parts = collectSoftRopeParts( root );
		if ( parts === null || parts.controls.length === 0 ) return null;
		root.updateWorldMatrix( true, true );
		const points = getSoftRopePathPoints( root, parts );
		const chord = points[ 0 ].distanceTo( points[ points.length - 1 ] );
		let target = Number( preferredLength );
		if ( ! Number.isFinite( target ) || target <= 0 ) target = Number( root.userData?.ropeLengthM ) || chord;
		if ( target < chord - 1e-6 ) {

			// 两端超出固定绳长可达范围：绳长夹紧到弦长（近似直线）并同步 userData，避免无解投影
			console.warn( '[软绳] 两端弦长 ' + chord.toFixed( 3 ) + ' 超过绳长 ' + target.toFixed( 3 ) + '，绳长更新为弦长。' );
			target = chord;
			writeRopeUserData( root, ( userData ) => {

				userData.ropeLengthM = chord;

			} );

		}
		const projected = projectPathToFixedLength( points, target, 128 );
		if ( ! projected.ok ) {

			console.warn( '[软绳] 固定绳长投影失败：' + projected.error );
			return projected;

		}
		for ( let i = 0; i < parts.controls.length; i ++ ) {

			parts.controls[ i ].position.copy( projected.points[ i + 1 ] );
			parts.controls[ i ].updateMatrixWorld( true );

		}
		updateSoftRopePreview( root, parts, projected.points );
		return projected;

	}

	const softRopeLastPathKeys = new WeakMap();
	const softRopeEnforcingRoots = new WeakSet();
	function handleSoftRopeObjectChanged( object ) {

		if ( object === null || object === undefined ) return;
		let root = null;
		let cursor = object;
		while ( cursor !== null && cursor !== undefined ) {

			if ( cursor.userData?.isSoftRope === true ) { root = cursor; break; }
			cursor = cursor.parent;

		}
		if ( root === null ) return;
		// 仅当被移动对象是控制点或端点（或其子树）时才重新投影；根整体移动/旋转/缩放不改变局部路径
		let involved = null;
		cursor = object;
		while ( cursor !== null && cursor !== root ) {

			if ( cursor.userData?.isSoftRopeControlPoint === true || cursor.userData?.ropeEnd === 'top' || cursor.userData?.ropeEnd === 'bottom' ) { involved = cursor; break; }
			cursor = cursor.parent;

		}
		if ( involved === null ) return;
		const parts = collectSoftRopeParts( root );
		if ( parts === null || parts.controls.length === 0 ) return;
		const points = getSoftRopePathPoints( root, parts );
		const key = points.map( ( p ) => p.x.toFixed( 5 ) + ',' + p.y.toFixed( 5 ) + ',' + p.z.toFixed( 5 ) ).join( '|' ) + '|' + String( root.userData?.ropeLengthM );
		if ( softRopeLastPathKeys.get( root ) === key ) return;
		if ( softRopeEnforcingRoots.has( root ) ) return;
		softRopeEnforcingRoots.add( root );
		try {

			const result = enforceSoftRopePath( root, root.userData?.ropeLengthM );
			const partsAfter = collectSoftRopeParts( root );
			if ( partsAfter !== null ) {

				const pointsAfter = getSoftRopePathPoints( root, partsAfter );
				softRopeLastPathKeys.set( root, pointsAfter.map( ( p ) => p.x.toFixed( 5 ) + ',' + p.y.toFixed( 5 ) + ',' + p.z.toFixed( 5 ) ).join( '|' ) + '|' + String( root.userData?.ropeLengthM ) );

			}
			return result;

		} finally {

			softRopeEnforcingRoots.delete( root );

		}

	}

	function updateSoftRopeUI( object ) {

		const isSoftRopeRoot = object?.userData?.isSoftRope === true;
		for ( const row of softRopeRootRows ) row.setHidden( ! isSoftRopeRoot );
		const endpoint = findSoftRopeEndpointOf( object );
		const showEndpointMass = endpoint !== null && object?.userData?.isLiftPoint !== true;
		softRopeEndpointMassRow.setHidden( ! showEndpointMass );
		if ( showEndpointMass ) {

			softRopeEndpointMassLabel.setTextContent( ( endpoint.userData.ropeEnd === 'top' ? '顶部' : '底部' ) + '端点质量 (kg)' );
			softRopeEndpointMassInput.setValue( endpoint.userData.endpointMassKg ?? ( endpoint.userData.ropeEnd === 'top' ? 0.2 : 0.5 ) );

		}
		if ( ! isSoftRopeRoot ) return;
		for ( const key of Object.keys( softRopeNumberInputs ) ) {

			const value = object.userData?.[ key ];
			softRopeNumberInputs[ key ].setValue( value !== undefined ? value : SOFT_ROPE_DEFAULTS[ key ] );

		}
		for ( const key of Object.keys( softRopeCheckboxes ) ) softRopeCheckboxes[ key ].setValue( object.userData?.[ key ] === true );
		const mode = object.userData?.solverMassScaleMode;
		softRopeSolverMode.setValue( [ 'auto', 'off', 'manual' ].includes( mode ) ? mode : 'auto' );
		const presetName = object.userData?.ropePreset;
		softRopePreset.setValue( Object.prototype.hasOwnProperty.call( SOFT_ROPE_PRESETS, presetName ) ? presetName : 'custom' );
		const visualSchemeName = object.userData?.ropeVisualScheme;
		softRopeVisualScheme.setValue( typeof visualSchemeName === 'string' && Object.prototype.hasOwnProperty.call( SOFT_ROPE_PREVIEW_SCHEME_OPTIONS, visualSchemeName ) ? visualSchemeName : DEFAULT_SOFT_ROPE_PREVIEW_SCHEME );
		// 选中软绳根或参数变化刷新时确保预览与当前方案/半径同步（兼容旧存档的 Line 预览自动升级为当前方案）
		const previewParts = collectSoftRopeParts( object );
		if ( previewParts !== null && previewParts.preview !== undefined ) {

			updateSoftRopePreview( object, previewParts, getSoftRopePathPoints( object, previewParts ) );

		}

	}

	function refreshLiftPointPreAttachOptions( selected, inSoftRopeSubtree ) {

		const options = { '': '（不预挂）' };
		if ( editor.scene && typeof editor.scene.traverse === 'function' ) {

			editor.scene.traverse( ( child ) => {

				if ( child === selected ) return;
				const isLiftable = child?.userData?.isLiftable === true;
				const isSoftRope = child?.userData?.isSoftRope === true;
				if ( isLiftable || ( isSoftRope && ! inSoftRopeSubtree ) ) {

					options[ child.uuid ] = ( child.name || '未命名' ) + '（' + ( isSoftRope ? '软绳' : '可吊装' ) + '）';

				}

			} );

		}
		const current = selected?.userData?.preAttachPayloadId;
		if ( typeof current === 'string' && current !== '' && ! Object.prototype.hasOwnProperty.call( options, current ) ) {

			options[ current ] = current.slice( 0, 8 ) + '…（目标不存在）';

		}
		liftPointPreAttach.setOptions( options );
		liftPointPreAttach.setValue( typeof current === 'string' && current !== '' ? current : '' );

	}

	editor.signals.objectSelected.add( function ( object ) {

		if ( object === null ) return;

		let isFly = false;
		let inSoftRopeSubtree = object?.userData?.isSoftRope === true;
		if ( object?.userData?.isFly ) {

			isFly = true;

		}

		editor.selected?.traverseAncestors( function ( a ) {

			if ( a?.userData?.isFly ) {

				isFly = true;

			}

			if ( a?.userData?.isSoftRope === true ) {

				inSoftRopeSubtree = true;

			}

		} );

		// 挂点球（isLiftPoint）不随无人机 isFly 隐藏通用属性行，允许编辑其全部通用参数
		const isLiftPoint = object?.userData?.isLiftPoint === true;
		const isSoftRopeHelper = object?.userData?.isSoftRopeControlPoint === true || object?.userData?.isSoftRopePreview === true;
		// 软绳整体走软体仿真，不需要普通刚体配置；只有端点上的刚体（ropeEnd 子树中参与碰撞形状的对象）保留物理类型等刚体配置。
		const isRopeRigidBody = inSoftRopeSubtree && isSoftRopeEndpointRigidBody( object );
		if ( ( ! isFly || isLiftPoint ) && ! isSoftRopeHelper && ( ! inSoftRopeSubtree || isRopeRigidBody ) ) {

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

		// 挂点球（isLiftPoint）不随无人机 isFly 隐藏通用属性行；无人机专属的“无人机端口”行仍只给无人机显示
		const isLiftPoint = object?.userData?.isLiftPoint === true;
		if ( ! isFly || isLiftPoint ) {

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

				let userData = JSON.parse( objectUserData.getValue() );

				// 挂点球：isLiftPoint 与 collisionType 是引擎识别挂点球的身份字段，只读保护。
				// 任何通过 UserData 文本框进行的删改都在保存时校验并强制恢复，避免破坏挂点球的引擎语义。
				if ( object.userData?.isLiftPoint === true ) {

					if ( userData === null || typeof userData !== 'object' || Array.isArray( userData ) ) {

						console.warn( '[挂点球] userData 必须是 JSON 对象，已忽略这次修改。' );
						objectUserData.setValue( JSON.stringify( object.userData ) );
						return;

					}

					const protectedUserData = Object.assign( {}, userData, { isLiftPoint: true, collisionType: 'None' } );
					if ( protectedUserData.isLiftPoint !== userData.isLiftPoint || protectedUserData.collisionType !== userData.collisionType ) {

						console.warn( '[挂点球] userData 的 isLiftPoint 必须为 true、collisionType 必须为 None，已自动恢复受保护字段。' );
						objectUserData.setValue( JSON.stringify( protectedUserData ) );

					}

					userData = protectedUserData;

				}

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

		handleSoftRopeObjectChanged( object );
		updateUI( object );

	} );

	signals.refreshSidebarObject3D.add( function ( object ) {

		if ( object !== editor.selected ) return;

		updateUI( object );

	} );

	function updateLiftCollisionTypeUI( object ) {
		// 飞机子树（isFly）由既有逻辑隐藏物理类型行，不做吊装限制
		let isFly = object?.userData?.isFly === true;
		let hasLiftableAncestor = false;
		if ( typeof object?.traverseAncestors === 'function' ) {
			object.traverseAncestors( function ( a ) {
				if ( a?.userData?.isFly === true ) isFly = true;
				if ( a?.userData?.isLiftable === true ) hasLiftableAncestor = true;
			} );
		}
		const isLiftableSubtree = object?.userData?.isLiftable === true || hasLiftableAncestor;

		const raw = object?.userData?.collisionType;
		const existingKey = ( raw === undefined || raw === null || raw === '' ) ? 'inherit' : String( raw );
		const isLegacyValue = raw !== undefined && raw !== null && raw !== '' && ! Object.prototype.hasOwnProperty.call( LIFT_COLLISION_TYPE_OPTIONS, existingKey );

		if ( isLiftableSubtree && ! isFly ) {
			const options = Object.assign( {}, LIFT_COLLISION_TYPE_OPTIONS );
			if ( isLegacyValue ) {
				// 保留旧值并显式提示：不强制改数据，但告知运行时会告警并回退
				options[ existingKey ] = '⚠ ' + existingKey + '（不在白名单，运行时回退为 BoundingBox）';
				liftCollisionInvalidText.setTextContent( '当前物理类型“' + existingKey + '”不在白名单内：加载时会告警并回退为 BoundingBox（若是子节点，以根元素的物理类型为准）。' );
			} else {
				liftCollisionInvalidText.setTextContent( '' );
			}
			collisionType.setOptions( options );
			liftCollisionHintPanel.setHidden( false );
		} else {
			collisionType.setOptions( COLLISION_TYPE_OPTIONS_ALL );
			liftCollisionHintPanel.setHidden( true );
		}
	}

	// 判断对象是否属于软绳端点上的刚体（端点自身或其子网格参与刚体碰撞形状构建）。
	// 软绳根、控制点、预览、挂点（isLiftPoint）与锚点标记（ropeAnchor）都不属于刚体碰撞配置，需要隐藏物理类型等刚体物理行。
	function isSoftRopeEndpointRigidBody( object ) {
		if ( object === null || object === undefined ) return false;
		if ( object.userData?.isLiftPoint === true || object.userData?.ropeAnchor === true ) return false;
		if ( object.userData?.isSoftRopeControlPoint === true || object.userData?.isSoftRopePreview === true ) return false;
		if ( object.userData?.ropeEnd === 'top' || object.userData?.ropeEnd === 'bottom' ) return true;
		let inEndpoint = false;
		let excluded = false;
		if ( typeof object.traverseAncestors === 'function' ) {
			object.traverseAncestors( function ( a ) {
				if ( a?.userData?.ropeEnd === 'top' || a?.userData?.ropeEnd === 'bottom' ) inEndpoint = true;
				if ( a?.userData?.isLiftPoint === true || a?.userData?.ropeAnchor === true || a?.userData?.isSoftRopeControlPoint === true || a?.userData?.isSoftRopePreview === true ) excluded = true;
			} );
		}
		return inEndpoint && ! excluded;
	}

	function updateLiftVisibility( object ) {
		if ( object === null || object === undefined ) return;

		let isFly = object.userData?.isFly === true;
		let hasLiftableAncestor = false;
		let hasSoftRopeAncestor = false;
		if ( typeof object.traverseAncestors === 'function' ) {
			object.traverseAncestors( function ( a ) {
				if ( a?.userData?.isFly === true ) isFly = true;
				if ( a?.userData?.isLiftable === true ) hasLiftableAncestor = true;
				if ( a?.userData?.isSoftRope === true ) hasSoftRopeAncestor = true;
			} );
		}
		const isLiftPoint = object.userData?.isLiftPoint === true;
		const isLiftableSelf = object.userData?.isLiftable === true;
		const inLiftableSubtree = isLiftableSelf || hasLiftableAncestor;
		const isSoftRopeSelf = object.userData?.isSoftRope === true;
		const inSoftRopeSubtree = isSoftRopeSelf || hasSoftRopeAncestor;
		const isSoftRopeHelper = object.userData?.isSoftRopeControlPoint === true || object.userData?.isSoftRopePreview === true;

		// 仅普通对象可勾选“可吊装物体”：已有 isFly / isLiftPoint / isLiftable 祖先的对象隐藏勾选框，防止误建嵌套/挂点球误标
		const showMarkRow = ! isFly && ! isLiftPoint && ! hasLiftableAncestor && ! inSoftRopeSubtree;
		const showProps = ! isFly && isLiftableSelf;
		// 挂点属性（抓取模式 / 只读说明）只在选中吊物子树的挂点（isLiftPoint，且不在飞机子树）时显示
		const showLiftPointProps = isLiftPoint && ! isFly && inLiftableSubtree;
		const isSphericalConePoint = object.geometry?.type === 'SphericalConeGeometry';

		isLiftableRow.setHidden( ! showMarkRow );
		liftMassRow.setHidden( ! showProps );
		liftLiftableReadmeRow.setHidden( ! showProps );
		// 球面圆锥挂点自动使用 sphericalCone 模式，不显示 near/static 下拉框；球挂点显示
		liftPointGrabModeRow.setHidden( ! showLiftPointProps || isSphericalConePoint );
		liftPointCcdInfoRow.setHidden( ! showLiftPointProps );

		// 球面圆锥挂点三开关：所有球面圆锥挂点（飞机/可吊装/软绳端点）均显示；缺省视为 true
		const isConeFlagPoint = isLiftPoint && isSphericalConePoint;
		liftConeHardLimitRow.row.setHidden( ! isConeFlagPoint );
		liftConeSwingDampingRow.row.setHidden( ! isConeFlagPoint );
		liftConeSwingCenteringRow.row.setHidden( ! isConeFlagPoint );
		if ( isConeFlagPoint ) {

			liftConeHardLimitRow.box.setValue( object.userData.liftConeHardLimitEnabled !== false );
			liftConeSwingDampingRow.box.setValue( object.userData.liftConeSwingDampingEnabled !== false );
			liftConeSwingCenteringRow.box.setValue( object.userData.liftConeSwingCenteringEnabled !== false );

		}

		// 预挂下拉：仅飞机子树挂点（可预挂可吊装物体/软绳）与软绳底部端点挂点（只能预挂可吊装物体）显示
		let inSoftRopeBottomEndpoint = false;
		if ( inSoftRopeSubtree ) {

			let cursor = object;
			while ( cursor !== null && cursor !== undefined ) {

				if ( cursor.userData?.ropeEnd === 'bottom' ) { inSoftRopeBottomEndpoint = true; break; }
				cursor = cursor.parent;

			}

		}
		const showPreAttach = isLiftPoint && ( isFly || inSoftRopeBottomEndpoint );
		liftPointPreAttachRow.setHidden( ! showPreAttach );
		liftPointPreAttachReadmeRow.setHidden( ! showPreAttach );
		if ( showPreAttach ) refreshLiftPointPreAttachOptions( object, inSoftRopeBottomEndpoint && ! isFly );

		if ( showLiftPointProps ) {
			liftPointGrabMode.setValue( object.userData.liftGrabMode === 'static' ? 'static' : 'near' );
			// 只读说明：CCD 半径由吊物碰撞形状 AABB 外接球决定，与挂点大小无关；不提供输入框也不写回任何数据。
			let ccdInfoText = isSphericalConePoint
				? '球面圆锥挂点自动使用 sphericalCone 模式（半径 R 与半角在“几何”面板编辑；半角最大 180°，退化为整球表示无限位；局部 +Y 为圆锥轴）。CCD 代理球半径由吊物碰撞形状 AABB 外接球决定，与挂点无关。'
				: 'CCD 代理球半径由吊物碰撞形状 AABB 外接球决定，与挂点无关。';
			liftPointCcdInfo.setTextContent( ccdInfoText );
		}

		// 可吊装子树内：强制非简单形体 / 跳过子成员 / 清除子元素物理类型 / 碰撞检测器 对吊物无效（引擎忽略），隐藏以免误配；
		// 飞机子树（含挂点球）同样隐藏这些物理行。
		// 例外：飞机挂点球（isFly 子树内且 isLiftPoint）属于可编辑的通用对象，不隐藏这些物理行；
		// 吊物挂点球仍受 inLiftableSubtree 约束、保持原有隐藏行为（不动吊物挂点球）。
		// 离开时恢复（isFly 与灯光对象的显隐由既有 objectSelected 监听负责，这里不覆盖）。
		// 软绳子树默认隐藏全部刚体物理配置；例外：端点上的刚体（ropeEnd 子树中用于构建端点碰撞形状的对象）保留这些行。
		const isRopeRigidBody = inSoftRopeSubtree && isSoftRopeEndpointRigidBody( object );
		const hideIgnored = ( isFly && ! isLiftPoint ) || inLiftableSubtree || ( inSoftRopeSubtree && ! isRopeRigidBody ) || isSoftRopeHelper;
		forceNotSimpleCollisionTypeBoxRow.setHidden( hideIgnored );
		skipChildrenRow.setHidden( hideIgnored );
		cleanCollisionType.setHidden( hideIgnored );
		isSensorBoxRow.setHidden( hideIgnored );
		isSensorBoxReadmeRow.setHidden( hideIgnored );

		if ( ! hideIgnored && ! object.isLight ) {
			forceNotSimpleCollisionTypeBoxRow.setHidden( false );
			skipChildrenRow.setHidden( false );
			cleanCollisionType.setHidden( false );
			isSensorBoxRow.setHidden( false );
			isSensorBoxReadmeRow.setHidden( false );
		}
		updateSoftRopeUI( object );
	}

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

		updateLiftCollisionTypeUI( object );

		try {

			objectUserData.setValue( JSON.stringify( object.userData, null, '  ' ) );
			collisionType.setValue( object.userData.collisionType || 'inherit' );
			isSensorBox?.setValue( !! object.userData.isSensorBox );

			flyPort.setValue( object.userData.flyPort ?? '' );

			isLiftableBox?.setValue( object.userData.isLiftable === true );
			liftMass.setValue( object.userData.liftMass ?? '' );

		} catch ( error ) {

			console.log( error );

		}

		objectUserData.setBorderColor( 'transparent' );
		objectUserData.setBackgroundColor( '' );

		updateTransformRows( object );
		updateLiftVisibility( object );

	}

	return container;

}

export { SidebarObject };
