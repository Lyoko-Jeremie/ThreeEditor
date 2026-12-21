import * as THREE from 'three';
import { UIRow } from './libs/ui.js';
import { AddObjectCommand } from './commands/AddObjectCommand.js';

/**
 * 在“添加 → 吊装”子菜单中注册“添加挂载点球”。
 *
 * 挂点球必须是 isFly（无人机）或 isLiftable（可吊装物体）子树中的 Mesh，
 * 且 userData 必须为 { isLiftPoint: true }、几何体为 SphereGeometry、radius > 0；
 * 引擎（ThreeEditorDecoder）加载场景时沿子树查找它并换算成挂点球。
 *
 * 使用约定：
 * - 选中目标根（飞机或已勾选“可吊装物体”的根）或其子树内任意对象后点击；
 *   从选中对象向上找到最近的 isFly / isLiftable 根，把球直接挂在根下（根为球的世界缩放父级）。
 * - 球默认世界显示半径 0.1m，用根的平均世界缩放换算为模型内的几何半径（root 放在编辑器里通常是 0.01 缩放）。
 * - 可以重复添加多个挂点球，名字自动取未占用的 lift-point-N。
 * - 抓取模式与 CCD 代理球半径都是挂点球（isLiftPoint）自己的属性：吊物挂点球创建时默认
 *   userData.liftGrabMode='near'（之后在“对象”页选中挂点球可改 near/static）；CCD 代理球半径
 *   直接等于挂点球的世界半径（吊物取所有挂点球世界半径的最大值），用户无需也不能手动输入，直接缩放球即可。
 */
export function menuAddLift( submenu, editor, strings ) {

	const option = new UIRow();
	option.setClass( 'option' );
	option.setTextContent( '添加挂载点球' );

	option.onClick( function () {

		const selected = editor.selected;
		if ( selected === null || selected === undefined ) {

			window.alertDialog( '请先选中一个无人机（或已勾选“可吊装物体”的物体），再添加挂载点球。' );
			return;

		}

		let root = null;
		let cursor = selected;
		while ( cursor !== null && cursor !== undefined ) {

			if ( cursor.userData?.isFly === true || cursor.userData?.isLiftable === true ) {

				root = cursor;
				break;

			}

			cursor = cursor.parent;

		}

		if ( root === null ) {

			window.alertDialog( '当前选中对象不在无人机（isFly）或可吊装物体（isLiftable）内，无法添加挂载点球。请先添加无人机，或选中一个物体并在“对象”页勾选“可吊装物体”。' );
			return;

		}

		// 默认世界显示半径 0.1m；球作为 root 的直接子节点且自身 scale=1，其世界缩放即 root 世界缩放
		root.updateWorldMatrix( true, true );
		const worldScale = new THREE.Vector3();
		root.getWorldScale( worldScale );
		const avgScale = ( Math.abs( worldScale.x ) + Math.abs( worldScale.y ) + Math.abs( worldScale.z ) ) / 3;
		if ( ! Number.isFinite( avgScale ) || avgScale <= 0 ) {

			window.alertDialog( '目标根物体的世界缩放非法（必须为非零有限值），无法计算挂载点球半径。' );
			return;

		}

		const rModel = 0.1 / avgScale;

		// 初始位置：选中对象当前世界位置换算到 root 本地坐标；选中 root 自身时即落在 root 原点。之后可用移动工具调整。
		const worldPos = new THREE.Vector3();
		selected.getWorldPosition( worldPos );
		const localPos = root.worldToLocal( worldPos.clone() );

		let index = 1;
		while ( root.children.some( ( child ) => child.name === 'lift-point-' + index ) ) {

			index ++;

		}

		const geometry = new THREE.SphereGeometry( rModel, 16, 12 );
		const material = new THREE.MeshStandardMaterial( { color: 0xff8a00, emissive: 0x331500, roughness: 0.5, metalness: 0.1 } );
		const mesh = new THREE.Mesh( geometry, material );
		mesh.name = 'lift-point-' + index;
		mesh.position.copy( localPos );
		mesh.userData = {
			isLiftPoint: true,
			collisionType: 'None',
		};
		// 吊物挂点球默认带 liftGrabMode: 'near'（抓取模式属于挂点球属性）；飞机挂点球不写该字段
		if ( root.userData?.isLiftable === true ) {

			mesh.userData.liftGrabMode = 'near';

		}

		// 注意：必须把 root 作为 AddObjectCommand 的第三个参数传入，否则球会挂到 scene 根而不是目标根下，
		// 导致引擎 processFly / processLiftableRoot 沿子树向下找不到挂点。
		editor.execute( new AddObjectCommand( editor, mesh, root ) );
		editor.select( mesh );

	} );

	submenu.add( option );

}
