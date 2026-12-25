// src/games/voidwalker/world/storageFit.ts
function fitStorage(bay, cargo) {
  const { sizeMm, stackLimit = 1, gapMm = 2, massG, allowTurn = false } = cargo;
  const positive = (n) => Number.isFinite(n) && n > 0;
  if (!Array.isArray(sizeMm) || sizeMm.length !== 3 || !sizeMm.every(positive) || !Number.isSafeInteger(stackLimit) || stackLimit < 1 || !Number.isFinite(gapMm) || gapMm < 0 || massG !== void 0 && !positive(massG) || cargo.shape === "cylinder" && sizeMm[0] !== sizeMm[1]) throw RangeError("Invalid upright item dimensions, mass or spacing");
  const loadChecked = bay.maxLoadG != null && massG != null;
  const no = (reason) => ({
    count: 0,
    reason,
    grid: [0, 0, 0],
    turn: 0,
    startMm: [0, 0, 0],
    stepMm: [0, 0, 0],
    loadChecked
  });
  if (bay.status !== "geometry") return no("unavailable");
  if (bay.kind === "hanger" !== (cargo.kind === "hanger") || bay.kind === "planter" !== (cargo.kind === "plant")) return no("usage");
  const [W, D, H] = bay.clearMm, [O, P] = bay.openingMm;
  const [cx, cy, z] = bay.baseCenterMm;
  const [a, b, h] = sizeMm;
  const limit = Math.min(bay.maxCount ?? Infinity, loadChecked ? Math.floor(bay.maxLoadG / massG) : Infinity);
  if (limit < 1) return no("load");
  const steps = (span, n) => Math.floor((span - gapMm) / (n + gapMm));
  const layers = Math.min(bay.kind === "hanger" || bay.kind === "planter" ? 1 : stackLimit, Math.floor((H - gapMm) / h));
  let best = no("opening");
  for (const turn of [0, 90]) {
    if (turn && (!allowTurn || a === b)) continue;
    const w = turn ? b : a, d = turn ? a : b;
    const round = bay.shape === "round", circle = cargo.shape === "cylinder";
    const front = bay.entry === "front" || bay.entry === "hook";
    const dial = circle ? w : Math.hypot(w, d);
    if (round ? dial + 2 * gapMm > Math.min(O, P) : w + 2 * gapMm > O || (front ? h : d) + 2 * gapMm > P) continue;
    if (!best.count) best = no("clearance");
    const dx = w + gapMm, dy = d + gapMm;
    let nx = steps(W, w), ny = steps(D, d);
    if (layers < 1 || nx < 1 || ny < 1) continue;
    if (round) {
      const diameter = Math.min(W, D) - 2 * gapMm - (circle ? w : 0);
      if (diameter < 0) continue;
      let max = 0, wide = 0, deep = 0;
      if (nx > 1e4) throw RangeError("Sub-millimetre grid exceeds plan limit");
      for (let i = 1; i <= nx; i++) {
        const width = (i - 1) * dx + (circle ? 0 : w);
        if (width > diameter) break;
        const available = Math.sqrt(Math.max(0, diameter * diameter - width * width));
        const rows = Math.min(ny, 1 + Math.floor((available - (circle ? 0 : d)) / dy));
        if (i * rows > max) {
          max = i * rows;
          wide = i;
          deep = rows;
        }
      }
      nx = wide;
      ny = deep;
    }
    const count = Math.min(nx * ny * layers, limit);
    if (count <= best.count) continue;
    if (!Number.isSafeInteger(count)) throw RangeError("Grid exceeds plan limit");
    best = {
      count,
      turn,
      reason: "fits",
      grid: [nx, ny, Math.ceil(count / (nx * ny))],
      startMm: [cx - (nx - 1) * dx / 2, cy - (ny - 1) * dy / 2, z],
      stepMm: [dx, dy, h],
      loadChecked
    };
  }
  return best;
}
export {
  fitStorage
};
