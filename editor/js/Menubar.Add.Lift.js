import * as THREE from 'three';
import { UIRow } from './libs/ui.js';
import { AddObjectCommand } from './commands/AddObjectCommand.js';
import { SOFT_ROPE_DEFAULTS, computePathLength } from './SoftRopePathUtils.js';
import { updateSoftRopePreviewVisual } from './SoftRopePreviewVisual.js';

/**
 * 在“添加 → 吊装”子菜单中注册“添加挂载点球”与“添加球面圆锥挂载点”。
 *
 * 挂点结构必须是 isFly（无人机）或 isLiftable（可吊装物体）子树中的 Mesh，
 * 且 userData 必须为 { isLiftPoint: true }、几何体为 SphereGeometry 或 SphericalConeGeometry、radius > 0；
 * 引擎（ThreeEditorDecoder）加载场景时沿子树查找并换算成挂点：
 * - 球（SphereGeometry）：圆心=球心，轴=局部 +Y，半径=球半径；抓取模式（吊物挂点）可设为 near/static；
 * - 球面圆锥（SphericalConeGeometry）：局部 +Y=圆锥轴（球心指向球帽中心），原点=球心；半径=球扇形半径 R，
 *   半角在“几何”面板编辑（0°<半角<=180°，180°=退化为整球）；球面圆锥挂点自动使用 sphericalCone 模式。
 *
 * 使用约定：
 * - 选中目标根（飞机或已勾选“可吊装物体”的根）或其子树内任意对象后点击；
 *   从选中对象向上找到最近的 isFly / isLiftable 根，把挂点直接挂在根下。
 * - 新建挂点的默认世界显示尺寸：球半径 0.1m、球面圆锥半径 R 1m（按根的平均世界缩放换算为模型内尺寸）；
 *   两种挂点材质默认启用线框（wireframe:true）；
 *   位置取选中对象当前世界位置换算到根局部坐标，之后可用移动/旋转工具调整。
 * - 可以重复添加多个挂点，名字自动取未占用的 lift-point-N / lift-cone-N。
 * - 挂点只是抽象定义，不参与吊物物理碰撞；吊物 CCD 代理球半径由吊物碰撞形状 AABB 外接球决定，与挂点无关。
 */
export function menuAddLift( submenu, editor, strings ) {

	function findTargetRoot( selected ) {

		let cursor = selected;
		while ( cursor !== null && cursor !== undefined ) {

			if ( cursor.userData?.isFly === true || cursor.userData?.isLiftable === true || cursor.userData?.ropeEnd === 'top' || cursor.userData?.ropeEnd === 'bottom' ) {

				return cursor;

			}

			cursor = cursor.parent;

		}

		return null;

	}

	function prepareTargetRoot( selected ) {

		if ( selected === null || selected === undefined ) {

			window.alertDialog( '请先选中一个无人机（或已勾选“可吊装物体”的物体），再添加挂载点。' );
			return null;

		}

		const root = findTargetRoot( selected );
		if ( root === null ) {

			window.alertDialog( '当前选中对象不在无人机（isFly）或可吊装物体（isLiftable）内，无法添加挂载点。请先添加无人机，或选中一个物体并在“对象”页勾选“可吊装物体”。' );
			return null;

		}

		// 软绳端点：每个端点只允许一个用于 LiftHook 的挂点（顶部供飞机抓取、底部供下方吊物挂接）
		if ( root.userData?.ropeEnd === 'top' || root.userData?.ropeEnd === 'bottom' ) {

			let existingPointCount = 0;
			root.traverse( function ( child ) {

				if ( child?.userData?.isLiftPoint === true ) existingPointCount ++;

			} );
			if ( existingPointCount > 0 ) {

				window.alertDialog( '该软绳端点已有一个挂载点，每个软绳端点只允许一个挂接用挂点。' );
				return null;

			}

		}

		root.updateWorldMatrix( true, true );
		const worldScale = new THREE.Vector3();
		root.getWorldScale( worldScale );
		const avgScale = ( Math.abs( worldScale.x ) + Math.abs( worldScale.y ) + Math.abs( worldScale.z ) ) / 3;
		if ( ! Number.isFinite( avgScale ) || avgScale <= 0 ) {

			window.alertDialog( '目标根物体的世界缩放非法（必须为非零有限值），无法计算挂载点尺寸。' );
			return null;

		}

		// 初始位置：选中对象当前世界位置换算到 root 本地坐标；选中 root 自身时即落在 root 原点。
		const worldPos = new THREE.Vector3();
		selected.getWorldPosition( worldPos );
		const localPos = root.worldToLocal( worldPos.clone() );

		return { root, avgScale, localPos };

	}

	function nextName( root, prefix ) {

		let index = 1;
		while ( root.children.some( ( child ) => child.name === prefix + index ) ) {

			index ++;

		}

		return prefix + index;

	}

	// ==================== 添加挂载点球 ====================

	const option = new UIRow();
	option.setClass( 'option' );
	option.setTextContent( '添加挂载点球' );

	option.onClick( function () {

		const prepared = prepareTargetRoot( editor.selected );
		if ( prepared === null ) return;
		const { root, avgScale, localPos } = prepared;

		// 默认球世界半径 0.1m；球作为 root 的直接子节点且自身 scale=1，其世界缩放即 root 世界缩放
		const rModel = 0.1 / avgScale;

		const geometry = new THREE.SphereGeometry( rModel, 16, 12 );
		// 默认线框材质：仅作挂点可视化，不参与物理碰撞
		const material = new THREE.MeshStandardMaterial( { color: 0xff8a00, emissive: 0x331500, roughness: 0.5, metalness: 0.1, wireframe: true } );
		const mesh = new THREE.Mesh( geometry, material );
		mesh.name = nextName( root, 'lift-point-' );
		mesh.position.copy( localPos );
		mesh.userData = {
			isLiftPoint: true,
			collisionType: 'None',
		};
		// 吊物挂点球默认带 liftGrabMode: 'near'（抓取模式属于挂点属性）；飞机挂点球不写该字段
		if ( root.userData?.isLiftable === true || root.userData?.ropeEnd === 'top' || root.userData?.ropeEnd === 'bottom' ) {

			mesh.userData.liftGrabMode = 'near';

		}

		// 注意：必须把 root 作为 AddObjectCommand 的第三个参数传入，否则球会挂到 scene 根而不是目标根下，
		// 导致引擎 processFly / processLiftableRoot 沿子树向下找不到挂点。
		editor.execute( new AddObjectCommand( editor, mesh, root ) );
		editor.select( mesh );

	} );

	submenu.add( option );

	// ==================== 添加球面圆锥挂载点 ====================

	const coneOption = new UIRow();
	coneOption.setClass( 'option' );
	coneOption.setTextContent( '添加球面圆锥挂载点' );

	coneOption.onClick( function () {

		const prepared = prepareTargetRoot( editor.selected );
		if ( prepared === null ) return;
		const { root, avgScale, localPos } = prepared;

		// 默认球扇形半径 R = 1m（换算到模型内），默认半角 30°、经向 24 段、纬向 8 段；局部 +Y 为圆锥轴（球心指向球帽中心）、原点即球心
		const rModel = 1 / avgScale;
		const geometry = new THREE.SphericalConeGeometry( rModel, Math.PI / 6, 24, 8 );
		// 默认半透明线框材质（wireframe:true），双面显示球帽与圆锥侧面
		const material = new THREE.MeshStandardMaterial( {
			color: 0xff8a00,
			emissive: 0x331500,
			roughness: 0.5,
			metalness: 0.1,
			wireframe: true,
			transparent: true,
			opacity: 0.35,
			side: THREE.DoubleSide,
			depthWrite: false,
		} );
		const mesh = new THREE.Mesh( geometry, material );
		mesh.name = nextName( root, 'lift-cone-' );
		mesh.position.copy( localPos );
		mesh.userData = {
			isLiftPoint: true,
			collisionType: 'None',
		};
		if ( root.userData?.isLiftable === true || root.userData?.ropeEnd === 'top' || root.userData?.ropeEnd === 'bottom' ) {

			mesh.userData.liftGrabMode = 'near';

		}

		editor.execute( new AddObjectCommand( editor, mesh, root ) );
		editor.select( mesh );

	} );

	submenu.add( coneOption );

	// ==================== 添加软绳（Bullet SoftBody 绳体 + 两端动态刚体 + LiftHook） ====================
	// 默认结构：根 Group(userData.isSoftRope=true 及全部绳参数) → 顶部端点(ropeEnd='top')、底部端点(ropeEnd='bottom'，各带
	// 一个占位碰撞体 Mesh 与一个 isLiftPoint 挂点球)、两个可拖拽控制点(isSoftRopeControlPoint + ropeControlIndex)、预览线。
	const ropeOption = new UIRow();
	ropeOption.setClass( 'option' );
	ropeOption.setTextContent( '添加软绳' );

	ropeOption.onClick( function () {

		if ( editor.selected !== null ) {
			// 软绳添加到场景根（与目标物体同级），位置取当前选中对象的世界位置或原点；此处默认放在原点
		}
		let index = 1;
		const scene = editor.scene;
		while ( scene.children.some( ( child ) => child.name === 'soft-rope-' + index ) ) index ++;

		const root = new THREE.Group();
		root.name = 'soft-rope-' + index;
		// 默认把软绳整体放在 y=5m，底端 y=1m，避免在 y=0 地面/网格上新建时端点半嵌入或落到地面以下；
		// 路径坐标保持相对根的局部坐标，绳长与形状不受根位置影响
		root.position.set( 0, 5, 0 );
		root.userData = {
			isSoftRope: true,
			...SOFT_ROPE_DEFAULTS,
			ropeLengthM: 4,
		};
		delete root.userData.endpointMassKgTop;
		delete root.userData.endpointMassKgBottom;

		// 默认路径：顶部(0,0,0) → 控制点1(0.5,-1.5,0) → 控制点2(-0.5,-2.5,0) → 底部(0,-4,0)，按实际折线弧长作为默认绳长，保证几何可行
		const topPos = new THREE.Vector3( 0, 0, 0 );
		const controlPos1 = new THREE.Vector3( 0.5, -1.5, 0 );
		const controlPos2 = new THREE.Vector3( -0.5, -2.5, 0 );
		const bottomPos = new THREE.Vector3( 0, -4, 0 );
		const defaultPath = [ topPos, controlPos1, controlPos2, bottomPos ];
		root.userData.ropeLengthM = Math.round( computePathLength( defaultPath ) * 1000 ) / 1000;

		const endpointMaterial = new THREE.MeshStandardMaterial( { color: 0xff8a00, roughness: 0.6, metalness: 0.1 } );
		const pointMaterial = new THREE.MeshStandardMaterial( { color: 0xffb300, wireframe: true } );

		function makeEndpoint( role, pos, massKg ) {

			const group = new THREE.Group();
			group.name = 'rope-' + role;
			group.position.copy( pos );
			group.userData = { ropeEnd: role, endpointMassKg: massKg };

			// 占位碰撞体：解码器按 BoundingBox 白名单生成另一端动态刚体；用户可替换为自定义模型并调整质量
			const body = new THREE.Mesh( new THREE.BoxGeometry( 0.2, 0.2, 0.2 ), endpointMaterial );
			body.name = 'rope-' + role + '-body';
			body.userData = { collisionType: 'BoundingBox' };
			group.add( body );

			// 每个端点只允许一个用于 LiftHook 的挂点球：顶部供飞机抓取，底部供下方吊物挂接
			const point = new THREE.Mesh( new THREE.SphereGeometry( 0.1, 16, 12 ), pointMaterial );
			point.name = 'rope-' + role + '-lift-point';
			point.position.set( 0, role === 'top' ? 0.15 : -0.15, 0 );
			point.userData = { isLiftPoint: true, collisionType: 'None' };
			group.add( point );
			return group;

		}

		root.add( makeEndpoint( 'top', topPos, 0.2 ) );
		root.add( makeEndpoint( 'bottom', bottomPos, 0.5 ) );

		const controlMaterial = new THREE.MeshBasicMaterial( { color: 0xffd54f, wireframe: true } );
		const controlGeometry = new THREE.SphereGeometry( 0.06, 10, 8 );
		const cp1 = new THREE.Mesh( controlGeometry, controlMaterial );
		cp1.name = 'soft-rope-control-0';
		cp1.position.copy( controlPos1 );
		cp1.userData = { isSoftRopeControlPoint: true, ropeControlIndex: 0 };
		root.add( cp1 );
		const cp2 = new THREE.Mesh( controlGeometry, controlMaterial );
		cp2.name = 'soft-rope-control-1';
		cp2.position.copy( controlPos2 );
		cp2.userData = { isSoftRopeControlPoint: true, ropeControlIndex: 1 };
		root.add( cp2 );

		// 预览根为 Group（isSoftRopePreview 标记挂在它自身）；内部具体可视化由 SoftRopePreviewVisual 方案注册表按 ropeVisualScheme 创建
		const preview = new THREE.Group();
		preview.name = 'soft-rope-preview';
		preview.userData = { isSoftRopePreview: true, ropeVisualScheme: root.userData.ropeVisualScheme };
		root.add( preview );
		updateSoftRopePreviewVisual( preview, defaultPath, {
			scheme: root.userData.ropeVisualScheme,
			radiusM: root.userData.ropeRadiusM,
			color: 0x00bcd4,
		} );

		root.updateMatrixWorld( true );
		editor.execute( new AddObjectCommand( editor, root ) );
		editor.select( root );

	} );

	submenu.add( ropeOption );

}
