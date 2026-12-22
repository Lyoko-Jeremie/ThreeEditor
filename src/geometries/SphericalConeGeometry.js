import { BufferGeometry } from '../core/BufferGeometry.js';
import { Float32BufferAttribute } from '../core/BufferAttribute.js';

/**
 * 球面圆锥（球扇形）几何体。
 *
 * 由三部分组成：
 * - 球面帽：从圆锥轴（局部 +Y）到半角 halfAngle 的球面（theta ∈ [0, halfAngle]，phi ∈ [0, 2π]）；
 * - 圆锥侧面：球心（原点）到球帽边缘的母线扫出的圆锥面（halfAngle≈π 退化为整球时不生成）；
 * - 原点即球心、半径 radius 为球扇形半径 R。
 *
 * 参数约束：radius > 0；halfAngle ∈ (0, π]（弧度），缺省 π/6（30°），π 表示整球（无角度限制）。
 * 序列化为 {type:'SphericalConeGeometry', radius, halfAngle, widthSegments, heightSegments}（BufferGeometry.toJSON 自动写入 parameters），
 * ObjectLoader 通过 Geometries.SphericalConeGeometry.fromJSON 恢复。
 */
class SphericalConeGeometry extends BufferGeometry {
	constructor( radius = 1, halfAngle = Math.PI / 6, widthSegments = 24, heightSegments = 16 ) {
		super();
		this.type = 'SphericalConeGeometry';
		const safeRadius = Number.isFinite(radius) && radius > 0 ? radius : 1;
		const safeHalf = Number.isFinite(halfAngle) ? Math.min(Math.PI, Math.max(1e-4, halfAngle)) : Math.PI / 6;
		this.parameters = {
			radius: safeRadius,
			halfAngle: safeHalf,
			widthSegments: widthSegments,
			heightSegments: heightSegments
		};
		const w = Math.max(3, Math.floor(widthSegments));
		const h = Math.max(1, Math.floor(heightSegments));
		const positions = [];
		const normals = [];
		const uvs = [];
		const pushVertex = (x, y, z, nx, ny, nz, u, v) => {
			positions.push(x, y, z);
			normals.push(nx, ny, nz);
			uvs.push(u, v);
		};
		// 球面帽：与 SphereGeometry 相同的参数化（+Y 为极轴，theta 从 0 到 halfAngle）
		const capPoint = (theta, phi, out) => {
			const st = Math.sin(theta);
			out.x = -safeRadius * Math.cos(phi) * st;
			out.y = safeRadius * Math.cos(theta);
			out.z = safeRadius * Math.sin(phi) * st;
			return out;
		};
		const p00 = {x: 0, y: 0, z: 0};
		const p10 = {x: 0, y: 0, z: 0};
		const p01 = {x: 0, y: 0, z: 0};
		const p11 = {x: 0, y: 0, z: 0};
		const pushCapTri = (a, b, c, ua, va, ub, vb, uc, vc) => {
			pushVertex(a.x, a.y, a.z, a.x / safeRadius, a.y / safeRadius, a.z / safeRadius, ua, va);
			pushVertex(b.x, b.y, b.z, b.x / safeRadius, b.y / safeRadius, b.z / safeRadius, ub, vb);
			pushVertex(c.x, c.y, c.z, c.x / safeRadius, c.y / safeRadius, c.z / safeRadius, uc, vc);
		};
		for (let iy = 0; iy < h; iy++) {
			const v0 = iy / h;
			const v1 = (iy + 1) / h;
			const theta0 = v0 * safeHalf;
			const theta1 = v1 * safeHalf;
			for (let ix = 0; ix < w; ix++) {
				const u0 = ix / w;
				const u1 = (ix + 1) / w;
				const phi0 = u0 * Math.PI * 2;
				const phi1 = u1 * Math.PI * 2;
				capPoint(theta0, phi0, p00);
				capPoint(theta0, phi1, p10);
				capPoint(theta1, phi0, p01);
				capPoint(theta1, phi1, p11);
				// 与 SphereGeometry 索引方向一致：a=左上(iy,ix)，b=右上(iy,ix+1)，c=右下(iy+1,ix+1)，d=左下(iy+1,ix)
				if (iy !== 0) {
					pushCapTri(p00, p10, p01, u0, 1 - v0, u1, 1 - v0, u0, 1 - v1);
				}
				if (iy !== h - 1) {
					pushCapTri(p10, p11, p01, u1, 1 - v0, u1, 1 - v1, u0, 1 - v1);
				}
			}
		}
		// 圆锥侧面：球心（原点）到球帽边缘（theta=halfAngle）的母线扫出的面；halfAngle≈π 为整球，不生成侧面
		if (safeHalf < Math.PI - 1e-3) {
			const rim = (phi, out) => {
				const s = Math.sin(safeHalf);
				out.x = safeRadius * Math.cos(phi) * s;
				out.y = safeRadius * Math.cos(safeHalf);
				out.z = safeRadius * Math.sin(phi) * s;
				return out;
			};
			const a = {x: 0, y: 0, z: 0};
			const b = {x: 0, y: 0, z: 0};
			for (let ix = 0; ix < w; ix++) {
				rim((ix / w) * Math.PI * 2, a);
				rim(((ix + 1) / w) * Math.PI * 2, b);
				// 面法线：cross(a, b) 归一化，并确保朝外（与径向同向）
				let nx = a.y * b.z - a.z * b.y;
				let ny = a.z * b.x - a.x * b.z;
				let nz = a.x * b.y - a.y * b.x;
				const len = Math.hypot(nx, ny, nz);
				if (len < 1e-12) continue;
				nx /= len; ny /= len; nz /= len;
				const mx = (a.x + b.x) / 3;
				const mz = (a.z + b.z) / 3;
				if (nx * mx + nz * mz < 0) {
					nx = -nx; ny = -ny; nz = -nz;
				}
				const u0 = ix / w;
				const u1 = (ix + 1) / w;
				// 顶点：球心 apex，a，b（v: 0 在圆心，1 在球帽边缘）
				pushVertex(0, 0, 0, nx, ny, nz, (u0 + u1) / 2, 0);
				pushVertex(a.x, a.y, a.z, nx, ny, nz, u0, 1);
				pushVertex(b.x, b.y, b.z, nx, ny, nz, u1, 1);
			}
		}
		this.setAttribute('position', new Float32BufferAttribute(positions, 3));
		this.setAttribute('normal', new Float32BufferAttribute(normals, 3));
		this.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
	}

	copy( source ) {
		super.copy( source );
		this.parameters = Object.assign( {}, source.parameters );
		return this;
	}

	/**
	 * 从 JSON 反序列化（ObjectLoader 通过 Geometries.SphericalConeGeometry.fromJSON 调用）。
	 */
	static fromJSON( data ) {
		return new SphericalConeGeometry( data.radius, data.halfAngle, data.widthSegments, data.heightSegments );
	}
}

export { SphericalConeGeometry };
