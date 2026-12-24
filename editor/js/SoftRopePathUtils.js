import * as THREE from 'three';

/**
 * 软绳路径工具（纯函数，便于单元测试与编辑器/Sidebar 复用）。
 * 路径 points 顺序为：顶部锚点 → 控制点（按 ropeControlIndex 升序）→ 底部锚点。
 * 约束：两端点固定；中间控制点可拖动，但投影后所有相邻段等长且总长严格等于 ropeLengthM（默认不可拉伸），
 * 即折线始终贴合以两端锚点为焦点、总长 L 的椭球面（等长约束流形）。
 */

/** 软绳参数默认值与校验范围（必须与 ThreeEditorDecoder.resolveSoftRopeParams 保持一致）。 */
export const SOFT_ROPE_DEFAULTS = Object.freeze({
	ropeSegments: 12,
	ropeLengthM: 4,
	ropeMassKg: 0.3,
	ropeRadiusM: 0.02,
	ropeVisualScheme: 'instanced',
	ropeDamping: 0.05,
	ropeFriction: 0.6,
	ropeDrag: 0,
	anchorInfluence: 1.0,
	anchorHardness: 0.7,
	contactHardness: 1.0,
	kineticContactHardness: 0.1,
	ropeIterationsP: 4,
	ropeIterationsV: 2,
	ropeIterationsD: 1,
	bendingEnabled: false,
	bendingDistance: 2,
	bendingStiffness: 0.1,
	solverMassScaleMode: 'auto',
	solverMassRatio: 0.05,
	ropeStretchEnabled: false,
	ropeElasticStiffness: 0.4,
	ropeStretchLimit: 1.5,
	ropeElasticDamping: 0.05,
	endpointMassKgTop: 0.2,
	endpointMassKgBottom: 0.5,
});

export const SOFT_ROPE_BOUNDS = Object.freeze({
	ropeSegments: { min: 2, max: 64, integer: true },
	ropeLengthM: { min: 0.1, max: 100 },
	ropeMassKg: { min: 0.01, max: 10 },
	ropeRadiusM: { min: 0.005, max: 0.1 },
	ropeDamping: { min: 0, max: 1 },
	ropeFriction: { min: 0, max: 1 },
	ropeDrag: { min: 0, max: 1 },
	anchorInfluence: { min: 0.1, max: 1 },
	anchorHardness: { min: 0, max: 1 },
	contactHardness: { min: 0, max: 1 },
	kineticContactHardness: { min: 0, max: 1 },
	ropeIterationsP: { min: 1, max: 12, integer: true },
	ropeIterationsV: { min: 0, max: 8, integer: true },
	ropeIterationsD: { min: 0, max: 8, integer: true },
	bendingDistance: { min: 1, max: 4, integer: true },
	bendingStiffness: { min: 0, max: 1 },
	solverMassRatio: { min: 0.001, max: 1 },
	ropeElasticStiffness: { min: 0.01, max: 1 },
	ropeStretchLimit: { min: 1.0, max: 2.0 },
	ropeElasticDamping: { min: 0, max: 1 },
	endpointMassKg: { min: 0.01, max: 1000 },
});

/** 预设：默认 / 柔软 / 较硬 / 自定义。只覆盖软绳物理参数，不改 ropeLengthM/ropeSegments。 */
export const SOFT_ROPE_PRESETS = Object.freeze({
	'default': {
		label: '默认',
		values: {
			ropeMassKg: 0.3, ropeRadiusM: 0.02, ropeDamping: 0.05, ropeFriction: 0.6, ropeDrag: 0,
			anchorInfluence: 1.0, anchorHardness: 0.7, contactHardness: 1.0, kineticContactHardness: 0.1,
			ropeIterationsP: 4, ropeIterationsV: 2, ropeIterationsD: 1,
			bendingEnabled: false, bendingDistance: 2, bendingStiffness: 0.1,
			solverMassScaleMode: 'auto', solverMassRatio: 0.05,
			ropeStretchEnabled: false, ropeElasticStiffness: 0.4, ropeStretchLimit: 1.5, ropeElasticDamping: 0.05,
		},
	},
	'soft': {
		label: '柔软',
		values: {
			ropeMassKg: 0.25, ropeRadiusM: 0.015, ropeDamping: 0.08, ropeFriction: 0.4, ropeDrag: 0.02,
			anchorInfluence: 1.0, anchorHardness: 0.5, contactHardness: 0.9, kineticContactHardness: 0.15,
			ropeIterationsP: 5, ropeIterationsV: 3, ropeIterationsD: 1,
			bendingEnabled: false, bendingDistance: 2, bendingStiffness: 0.05,
			solverMassScaleMode: 'auto', solverMassRatio: 0.05,
			ropeStretchEnabled: false, ropeElasticStiffness: 0.3, ropeStretchLimit: 1.5, ropeElasticDamping: 0.05,
		},
	},
	'stiff': {
		label: '较硬',
		values: {
			ropeMassKg: 0.4, ropeRadiusM: 0.03, ropeDamping: 0.03, ropeFriction: 0.8, ropeDrag: 0,
			anchorInfluence: 1.0, anchorHardness: 0.95, contactHardness: 1.0, kineticContactHardness: 0.05,
			ropeIterationsP: 6, ropeIterationsV: 2, ropeIterationsD: 1,
			bendingEnabled: true, bendingDistance: 2, bendingStiffness: 0.3,
			solverMassScaleMode: 'auto', solverMassRatio: 0.05,
			ropeStretchEnabled: false, ropeElasticStiffness: 0.7, ropeStretchLimit: 1.5, ropeElasticDamping: 0.05,
		},
	},
});

/** 折线总长度（世界/局部单位取决于传入点坐标）。 */
export function computePathLength(points) {
	let total = 0;
	for (let i = 0; i + 1 < points.length; i++) total += points[i].distanceTo(points[i + 1]);
	return total;
}

/** 两端锚点弦长。 */
export function getPathChord(points) {
	if (points.length < 2) return 0;
	return points[0].distanceTo(points[points.length - 1]);
}

/**
 * 固定总长投影：保持首尾点不动，把中间控制点投影到“所有段等长且总长 = targetLength”的流形上。
 * 采用对称 Gauss-Seidel（FABRIK 风格）迭代；要求 targetLength >= 弦长（否则几何不可行，原样返回）。
 * @returns {{ok: boolean, points: THREE.Vector3[], length: number, error: string}}
 */
export function projectPathToFixedLength(points, targetLength, iterations = 96) {
	const n = points.length;
	const result = points.map((p) => p.clone());
	if (n < 2) return { ok: false, points: result, length: 0, error: '路径至少需要 2 个点' };
	if (!Number.isFinite(targetLength) || targetLength <= 0) {
		return { ok: false, points: result, length: computePathLength(result), error: '目标绳长非法' };
	}
	const chord = getPathChord(result);
	if (chord > targetLength + 1e-6) {
		return { ok: false, points: result, length: computePathLength(result), error: `绳长 ${targetLength} 小于两端弦长 ${chord}，几何不可行` };
	}
	// 退化：两端重合（弦长≈0）时无唯一形状，保持不动
	if (chord <= 1e-9) {
		return { ok: true, points: result, length: computePathLength(result), error: '' };
	}
	const rest = targetLength / (n - 1);
	// 目标长度等于弦长（或仅余浮点容差）：唯一可行流形是首尾连线上的等距直线，直接构造解析解
	if (targetLength <= chord + 1e-6) {
		const a = result[0];
		const b = result[n - 1];
		for (let i = 1; i <= n - 2; i++) {
			const t = i / (n - 1);
			result[i].set(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t);
		}
		const length = computePathLength(result);
		return { ok: true, points: result, length, error: '' };
	}
	// 一般情况：依次把每个内部点投影到“到左右邻点距离均等于 rest”的两个球面交线上（邻居球面投影 / PBD 距离约束）。
	// 两端点始终保持不动；交点取离当前点最近的那一支（在 ab 方向垂直平面内保持原有弯曲方向），因此拖拽不会翻转形状。
	for (let iter = 0; iter < iterations; iter++) {
		for (let i = 1; i <= n - 2; i++) {
			const a = result[i - 1], b = result[i + 1], p = result[i];
			const abx = b.x - a.x, aby = b.y - a.y, abz = b.z - a.z;
			const d2 = abx * abx + aby * aby + abz * abz;
			if (d2 < 1e-18) continue;
			const d = Math.sqrt(d2);
			const m = (a.x + b.x) * 0.5, my = (a.y + b.y) * 0.5, mz = (a.z + b.z) * 0.5;
			let half = rest * rest - (d * 0.5) * (d * 0.5);
			if (half <= 0) {
				// 两邻点距离 >= 2*rest：只能取两球面交点的退化中点（直线方向）
				p.set(m, my, mz);
				continue;
			}
			const h = Math.sqrt(half);
			// 当前点相对 ab 中点的垂线分量（去掉沿 ab 的投影），保持原有弯曲平面
			const cx = p.x - m, cy = p.y - my, cz = p.z - mz;
			const proj = (cx * abx + cy * aby + cz * abz) / d2;
			let px = cx - abx * proj, py = cy - aby * proj, pz = cz - abz * proj;
			let pl = Math.sqrt(px * px + py * py + pz * pz);
			if (pl < 1e-9) {
				// 当前点已落在直线 ab 上：任取一个垂直方向（优先 X 方向构造）
				let ux = 0, uy = 0, uz = 0;
				if (Math.abs(abx) <= Math.abs(aby) && Math.abs(abx) <= Math.abs(abz)) { ux = 1; } else if (Math.abs(aby) <= Math.abs(abz)) { uy = 1; } else { uz = 1; }
				const dot = (ux * abx + uy * aby + uz * abz) / d2;
				px = ux - abx * dot; py = uy - aby * dot; pz = uz - abz * dot;
				pl = Math.sqrt(px * px + py * py + pz * pz) || 1;
			}
			p.set(m + px / pl * h, my + py / pl * h, mz + pz / pl * h);
		}
		if (Math.abs(computePathLength(result) - targetLength) < 1e-5) break;
	}
	const length = computePathLength(result);
	return { ok: Math.abs(length - targetLength) <= Math.max(2e-3, targetLength * 2e-3), points: result, length, error: '' };
}

/** 沿折线按弧长等距采样 nodeCount 个点（含两端）。 */
export function resamplePathByArcLength(points, nodeCount) {
	const total = computePathLength(points);
	const n = Math.max(2, nodeCount);
	const segLengths = [];
	for (let i = 0; i + 1 < points.length; i++) segLengths.push(points[i].distanceTo(points[i + 1]));
	const out = [];
	for (let k = 0; k < n; k++) {
		let remaining = total * (k / (n - 1));
		let idx = 0;
		while (idx < segLengths.length - 1 && remaining > segLengths[idx]) {
			remaining -= segLengths[idx];
			idx++;
		}
		const segLen = segLengths[idx] ?? 0;
		const t = segLen > 1e-12 ? Math.min(1, Math.max(0, remaining / segLen)) : 0;
		const a = points[idx];
		const b = points[idx + 1] ?? a;
		out.push(new THREE.Vector3(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t));
	}
	return out;
}
