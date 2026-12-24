import * as THREE from 'three';

/**
 * 编辑器软绳预览可视化（与运行时 SoftRopeVisual 的可扩展方案注册表思路保持一致）。
 * 编辑器仓库独立于引擎，因此这里用纯 JS 维护一份预览渲染器注册表：
 * - 'instanced'：方案 B，每段一个圆柱实例 + 每个节点一个球实例（默认，有真实粗细）；
 * - 'line'：旧版一维 Line 预览（兼容回退/对比）。
 * 后续新增方案（如动态管、粗线）只需 registerSoftRopePreviewRenderer(名称, 工厂) 即可被 userData.ropeVisualScheme 选中。
 */

export const DEFAULT_SOFT_ROPE_PREVIEW_SCHEME = 'instanced';

/** 供 Sidebar 下拉使用的方案名与中文标签 */
export const SOFT_ROPE_PREVIEW_SCHEME_OPTIONS = Object.freeze( {
	instanced: '圆柱实例（有粗细）',
	line: '细线（兼容）',
} );

const previewRendererFactories = new Map();

/**
 * 注册编辑器软绳预览方案。
 * @param {string} scheme 方案名
 * @param {(options: {pointCount: number, radiusM: number, color: number}) => {scheme: string, root: THREE.Object3D, update: (points: THREE.Vector3[], options?: {radiusM?: number}) => void, dispose: () => void}} factory 工厂
 */
export function registerSoftRopePreviewRenderer( scheme, factory ) {

	const name = String( scheme ?? '' ).trim();
	if ( name === '' || typeof factory !== 'function' ) throw new RangeError( '[SoftRopePreviewVisual] 方案名不能为空且工厂必须是函数。' );
	previewRendererFactories.set( name, factory );

}

/** 列出当前已注册的预览方案名 */
export function getSoftRopePreviewRendererSchemes() {

	return Array.from( previewRendererFactories.keys() );

}

function normalizeRadiusM( value ) {

	const radiusM = Number( value );
	return Number.isFinite( radiusM ) && radiusM > 0 ? radiusM : 0.02;

}

function createPreviewRenderer( requestedScheme, pointCount, radiusM, color ) {

	const requested = typeof requestedScheme === 'string' && requestedScheme.trim() !== '' ? requestedScheme.trim() : DEFAULT_SOFT_ROPE_PREVIEW_SCHEME;
	let factory = previewRendererFactories.get( requested );
	if ( factory === undefined ) {

		console.warn( '[SoftRopePreviewVisual] 未注册的软绳预览方案 "' + requested + '"，回退默认 "' + DEFAULT_SOFT_ROPE_PREVIEW_SCHEME + '"。' );
		factory = previewRendererFactories.get( DEFAULT_SOFT_ROPE_PREVIEW_SCHEME );
		if ( factory === undefined ) throw new Error( '[SoftRopePreviewVisual] 默认预览方案未注册。' );

	}
	return factory( { pointCount: Math.max( 2, pointCount ), radiusM, color } );

}

/** 清理预览根下由旧方案/序列化文件遗留的子节点资源 */
function clearPreviewChildren( preview ) {

	for ( const child of preview.children.slice() ) {

		child.traverse( ( node ) => {

			if ( node.geometry?.dispose ) node.geometry.dispose();
			if ( node.material ) {

				const materials = Array.isArray( node.material ) ? node.material : [ node.material ];
				for ( const material of materials ) material?.dispose?.();

			}
			if ( node.isInstancedMesh && typeof node.dispose === 'function' ) node.dispose();

		} );
		child.removeFromParent();

	}

}

const previewEntries = new WeakMap();

function disposePreviewEntry( preview, entry ) {

	try {

		entry.renderer.dispose?.();

	} finally {

		// 保险：渲染器 dispose 后仍残留的子树统一清理
		clearPreviewChildren( preview );
		previewEntries.delete( preview );

	}

}

/**
 * 刷新编辑器软绳预览对象的显示。
 * 当方案/半径/路径点数/颜色变化时重建预览子对象；未变时只更新实例矩阵或顶点。
 * @param {THREE.Object3D} preview 预览根对象（Group，userData.isSoftRopePreview=true）
 * @param {THREE.Vector3[]} points 根局部空间路径点（顶部锚点 → 控制点... → 底部锚点）
 * @param {{scheme?: string, radiusM?: number, color?: number}} [options]
 * @returns {string} 实际生效的预览方案名
 */
export function updateSoftRopePreviewVisual( preview, points, options = {} ) {

	if ( preview === null || preview === undefined ) return DEFAULT_SOFT_ROPE_PREVIEW_SCHEME;
	const list = Array.isArray( points ) ? points : [];
	const pointCount = Math.max( 2, list.length );
	const radiusM = normalizeRadiusM( options.radiusM ?? preview.userData?.ropeRadiusM );
	const color = options.color ?? 0x00bcd4;
	const requestedScheme = options.scheme ?? preview.userData?.ropeVisualScheme ?? DEFAULT_SOFT_ROPE_PREVIEW_SCHEME;
	const requested = typeof requestedScheme === 'string' && requestedScheme.trim() !== '' ? requestedScheme.trim() : DEFAULT_SOFT_ROPE_PREVIEW_SCHEME;
	let entry = previewEntries.get( preview );
	const needsRebuild = entry === undefined || entry.requestedScheme !== requested || entry.pointCount !== pointCount || Math.abs( entry.radiusM - radiusM ) > 1e-12 || entry.color !== color || entry.renderer.root.parent !== preview;
	if ( needsRebuild ) {

		if ( entry !== undefined ) {

			disposePreviewEntry( preview, entry );

		} else {

			clearPreviewChildren( preview );

		}
		const renderer = createPreviewRenderer( requested, pointCount, radiusM, color );
		if ( renderer.root.parent !== preview ) preview.add( renderer.root );
		entry = { requestedScheme: requested, effectiveScheme: renderer.scheme, pointCount, radiusM, color, renderer };
		previewEntries.set( preview, entry );
		preview.userData = { ...( preview.userData ?? {} ), isSoftRopePreview: true, ropeVisualScheme: renderer.scheme };

	}
	entry.renderer.update( list, { radiusM } );
	preview.userData.isSoftRopePreview = true;
	return entry.effectiveScheme;

}

/** 释放预览对象持有的渲染器与子对象（移除整个软绳根或切换预览对象时调用） */
export function disposeSoftRopePreviewVisual( preview ) {

	if ( preview === null || preview === undefined ) return;
	const entry = previewEntries.get( preview );
	if ( entry !== undefined ) disposePreviewEntry( preview, entry );
	else clearPreviewChildren( preview );

}

/** line 兼容预览：一维折线（与旧版 soft-rope-preview 行为一致） */
class LineSoftRopePreviewRenderer {

	constructor( { pointCount, color } ) {

		this.scheme = 'line';
		this.root = new THREE.Group();
		this.root.name = 'soft-rope-preview-line-root';
		this.pointCount = Math.max( 2, pointCount );
		this.positions = new Float32Array( this.pointCount * 3 );
		this.geometry = new THREE.BufferGeometry();
		this.attr = new THREE.BufferAttribute( this.positions, 3 );
		this.attr.setUsage( THREE.DynamicDrawUsage );
		this.geometry.setAttribute( 'position', this.attr );
		this.material = new THREE.LineBasicMaterial( { color } );
		this.line = new THREE.Line( this.geometry, this.material );
		this.line.name = 'soft-rope-preview-line';
		this.line.frustumCulled = false;
		this.line.raycast = () => {};
		this.root.add( this.line );
		this.disposed = false;

	}

	update( points ) {

		if ( this.disposed ) return;
		const arr = this.positions;
		for ( let i = 0; i < this.pointCount; i ++ ) {

			const p = points[ i ];
			arr[ i * 3 ] = p ? p.x : 0;
			arr[ i * 3 + 1 ] = p ? p.y : 0;
			arr[ i * 3 + 2 ] = p ? p.z : 0;

		}
		this.attr.needsUpdate = true;
		this.geometry.computeBoundingSphere?.();

	}

	dispose() {

		if ( this.disposed ) return;
		this.disposed = true;
		this.root.removeFromParent();
		this.root.clear();
		this.geometry.dispose();
		this.material.dispose();

	}

}

/** instanced 预览（方案 B）：圆柱段实例 + 节点球实例，数学与运行时一致，仅点数少很多 */
class InstancedSoftRopePreviewRenderer {

	constructor( { pointCount, radiusM, color } ) {

		this.scheme = 'instanced';
		this.pointCount = Math.max( 2, pointCount );
		this.segmentCount = this.pointCount - 1;
		this.radiusM = radiusM;
		this.disposed = false;
		this.root = new THREE.Group();
		this.root.name = 'soft-rope-preview-instanced-root';
		this.material = new THREE.MeshStandardMaterial( { color, roughness: 0.55, metalness: 0.1 } );
		this.cylinderGeometry = new THREE.CylinderGeometry( 1, 1, 1, 8, 1, false );
		this.sphereGeometry = new THREE.SphereGeometry( 1, 10, 5 );
		this.segmentMesh = new THREE.InstancedMesh( this.cylinderGeometry, this.material, this.segmentCount );
		this.segmentMesh.name = 'soft-rope-preview-segments';
		this.segmentMesh.instanceMatrix.setUsage( THREE.DynamicDrawUsage );
		this.segmentMesh.frustumCulled = false;
		this.segmentMesh.raycast = () => {};
		this.root.add( this.segmentMesh );
		this.nodeMesh = new THREE.InstancedMesh( this.sphereGeometry, this.material, this.pointCount );
		this.nodeMesh.name = 'soft-rope-preview-nodes';
		this.nodeMesh.instanceMatrix.setUsage( THREE.DynamicDrawUsage );
		this.nodeMesh.frustumCulled = false;
		this.nodeMesh.raycast = () => {};
		this.root.add( this.nodeMesh );
		this.matrix = new THREE.Matrix4();
		this.mid = new THREE.Vector3();
		this.dir = new THREE.Vector3();
		this.pos = new THREE.Vector3();
		this.scale = new THREE.Vector3();
		this.quat = new THREE.Quaternion();
		this.identityQuat = new THREE.Quaternion();
		this.up = new THREE.Vector3( 0, 1, 0 );
		this.update( [], { radiusM } );

	}

	update( points, options = {} ) {

		if ( this.disposed ) return;
		this.radiusM = normalizeRadiusM( options.radiusM ?? this.radiusM );
		const radius = this.radiusM;
		for ( let i = 0; i < this.segmentCount; i ++ ) {

			const a = points[ i ];
			const b = points[ i + 1 ];
			if ( ! a || ! b ) {

				this.scale.set( 0, 0, 0 );
				this.matrix.compose( this.mid.set( 0, 0, 0 ), this.identityQuat, this.scale );
				this.segmentMesh.setMatrixAt( i, this.matrix );
				continue;

			}
			const dx = b.x - a.x;
			const dy = b.y - a.y;
			const dz = b.z - a.z;
			const length = Math.hypot( dx, dy, dz );
			this.mid.set( ( a.x + b.x ) * 0.5, ( a.y + b.y ) * 0.5, ( a.z + b.z ) * 0.5 );
			if ( length <= 1e-9 ) {

				this.quat.identity();
				this.scale.set( 0, 0, 0 );

			} else {

				this.dir.set( dx / length, dy / length, dz / length );
				this.quat.setFromUnitVectors( this.up, this.dir );
				this.scale.set( radius, length, radius );

			}
			this.matrix.compose( this.mid, this.quat, this.scale );
			this.segmentMesh.setMatrixAt( i, this.matrix );

		}
		this.segmentMesh.instanceMatrix.needsUpdate = true;
		for ( let i = 0; i < this.pointCount; i ++ ) {

			const p = points[ i ];
			if ( ! p ) {

				this.scale.set( 0, 0, 0 );
				this.matrix.compose( this.pos.set( 0, 0, 0 ), this.identityQuat, this.scale );

			} else {

				this.pos.set( p.x, p.y, p.z );
				this.scale.set( radius, radius, radius );
				this.matrix.compose( this.pos, this.identityQuat, this.scale );

			}
			this.nodeMesh.setMatrixAt( i, this.matrix );

		}
		this.nodeMesh.instanceMatrix.needsUpdate = true;

	}

	dispose() {

		if ( this.disposed ) return;
		this.disposed = true;
		this.root.removeFromParent();
		this.root.clear();
		this.segmentMesh.dispose();
		this.nodeMesh.dispose();
		this.cylinderGeometry.dispose();
		this.sphereGeometry.dispose();
		this.material.dispose();

	}

}

registerSoftRopePreviewRenderer( 'line', ( options ) => new LineSoftRopePreviewRenderer( options ) );
registerSoftRopePreviewRenderer( 'instanced', ( options ) => new InstancedSoftRopePreviewRenderer( options ) );
