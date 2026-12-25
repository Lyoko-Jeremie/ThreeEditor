/**
 * 离线物理烘焙（P2）用的 VHACD classic worker。
 *
 * 与运行时 worker（PhantasyEngine/src/worker/vhacd-wasm/worker-ts.ts）使用同一份
 * vhacd-wasm no-modules 产物与同一算法（compute_vhacd(vertices, indices, resolution)），
 * 区别只是这里用最简单的 postMessage 协议，便于编辑器侧以静态文件方式独立部署。
 *
 * 约定：worker 脚本与 vhacd/ 目录相邻；vhacd/vhacd-wasm_no-modules.js 与
 *       vhacd/vhacd-wasm_no-modules_bg.wasm 为同一目录下的两份资产。
 */
importScripts('./vhacd/vhacd-wasm_no-modules.js');

let wasmReady = null;

function ensureWasm() {
    if (!wasmReady) {
        const wasmUrl = new URL('./vhacd/vhacd-wasm_no-modules_bg.wasm', self.location.href).href;
        wasmReady = wasm_bindgen({module_or_path: wasmUrl});
    }
    return wasmReady;
}

self.onmessage = async function (ev) {
    const msg = ev.data || {};
    const id = msg.id;
    try {
        await ensureWasm();
        const result = wasm_bindgen.compute_vhacd(msg.vertices, msg.indices, msg.resolution);
        // result 为 wasm-bindgen 返回的 JS 值（Array<{vertices:number[], indices:number[]}>），可直接结构化克隆
        self.postMessage({id: id, result: result});
    } catch (err) {
        self.postMessage({id: id, error: (err && err.message) ? err.message : String(err)});
    }
};
