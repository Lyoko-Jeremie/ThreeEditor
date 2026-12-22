import * as THREE from 'three';

import { UIDiv, UIPanel, UIRow, UIText, UIInteger, UINumber } from './libs/ui.js';

import { SetGeometryCommand } from './commands/SetGeometryCommand.js';

/**
 * 球面圆锥（SphericalConeGeometry）几何参数面板。
 *
 * 由 Sidebar.Geometry.js 按 geometry.type 动态加载（./Sidebar.Geometry.SphericalConeGeometry.js）。
 * 可编辑参数：
 * - radius：球扇形半径 R（米，> 0）；
 * - halfAngleDeg：半角（度，0 < 角度 <= 180；180 表示退化为整球，无角度限制）；
 * - widthSegments / heightSegments：经向/纬向分段数（仅影响可视化精度）。
 * 几何局部 +Y 为圆锥轴（球心指向球帽中心），mesh 原点即球心；轴向由对象旋转决定。
 * 每次修改通过 SetGeometryCommand 重建几何体（可撤销/重做，并触发 geometryChanged 刷新）。
 */
function GeometryParametersPanel( editor, object ) {

	const strings = editor.strings;
	const signals = editor.signals;

	const container = new UIDiv();

	const geometry = object.geometry;
	const parameters = geometry.parameters;

	// radius
	const radiusRow = new UIRow();
	const radius = new UINumber( parameters.radius ).setRange( 0.0001, Infinity ).setStep( 0.01 ).onChange( update );
	radiusRow.add( new UIText( '半径 R' ).setClass( 'Label' ) );
	radiusRow.add( radius );
	container.add( radiusRow );

	// halfAngle
	const halfAngleRow = new UIRow();
	const halfAngleDeg = new UINumber( parameters.halfAngle * THREE.MathUtils.RAD2DEG ).setUnit( '°' ).setRange( 0.01, 180 ).setStep( 1 ).onChange( update );
	halfAngleRow.add( new UIText( '半角' ).setClass( 'Label' ) );
	halfAngleRow.add( halfAngleDeg );
	container.add( halfAngleRow );

	// widthSegments
	const widthSegmentsRow = new UIRow();
	const widthSegments = new UIInteger( parameters.widthSegments ).setRange( 3, Infinity ).onChange( update );
	widthSegmentsRow.add( new UIText( '经向分段' ).setClass( 'Label' ) );
	widthSegmentsRow.add( widthSegments );
	container.add( widthSegmentsRow );

	// heightSegments
	const heightSegmentsRow = new UIRow();
	const heightSegments = new UIInteger( parameters.heightSegments ).setRange( 1, Infinity ).onChange( update );
	heightSegmentsRow.add( new UIText( '纬向分段' ).setClass( 'Label' ) );
	heightSegmentsRow.add( heightSegments );
	container.add( heightSegmentsRow );

	// 说明
	const notePanel = new UIPanel();
	notePanel.setStyle( 'margin-bottom', [ '0.5em' ] );
	notePanel.add( new UIDiv().setTextContent( '球面圆锥：局部 +Y 为圆锥轴（球心指向球帽中心），对象位置即球心；半角最大 180°（退化为整球，表示无角度限制）。在场景里旋转/移动对象即可调整挂点轴向与位置。' ) );
	container.add( notePanel );

	function refreshUI() {

		const parameters = object.geometry.parameters;

		radius.setValue( parameters.radius );
		halfAngleDeg.setValue( parameters.halfAngle * THREE.MathUtils.RAD2DEG );
		widthSegments.setValue( parameters.widthSegments );
		heightSegments.setValue( parameters.heightSegments );

	}

	signals.geometryChanged.add( function ( mesh ) {

		if ( mesh === object ) {

			refreshUI();

		}

	} );

	function update() {

		let radiusValue = radius.getValue();
		if ( ! Number.isFinite( radiusValue ) || radiusValue <= 0 ) radiusValue = 0.0001;
		let halfAngleValueDeg = halfAngleDeg.getValue();
		if ( ! Number.isFinite( halfAngleValueDeg ) ) halfAngleValueDeg = 30;
		halfAngleValueDeg = Math.min( 180, Math.max( 0.01, halfAngleValueDeg ) );
		const widthValue = Math.max( 3, Math.floor( widthSegments.getValue() ) );
		const heightValue = Math.max( 1, Math.floor( heightSegments.getValue() ) );

		editor.execute( new SetGeometryCommand( editor, object, new THREE.SphericalConeGeometry(
			radiusValue,
			halfAngleValueDeg * THREE.MathUtils.DEG2RAD,
			widthValue,
			heightValue
		) ) );

	}

	return container;

}

export { GeometryParametersPanel };
