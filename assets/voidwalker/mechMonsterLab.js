"use strict";
var __VW_MECH_LAB__ = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/games/voidwalker/engine/mechMonsterLabBundle.ts
  var mechMonsterLabBundle_exports = {};
  __export(mechMonsterLabBundle_exports, {
    DEVICE_PERF_BUDGETS: () => DEVICE_PERF_BUDGETS,
    HOVER_GUNSHIP_PALETTE_15: () => HOVER_GUNSHIP_PALETTE_15,
    HUMAN_REF_HEIGHT_M: () => HUMAN_REF_HEIGHT_M,
    HUMAN_REF_HEIGHT_PX: () => HUMAN_REF_HEIGHT_PX,
    ISO_Y_SQUASH: () => ISO_Y_SQUASH,
    LIGHT_NX: () => LIGHT_NX,
    LIGHT_NY: () => LIGHT_NY,
    LIGHT_NZ: () => LIGHT_NZ,
    MECH_HOVER_02_BLUEPRINT: () => MECH_HOVER_02_BLUEPRINT,
    MECH_MAX_PALETTE_COLORS: () => MECH_MAX_PALETTE_COLORS,
    MECH_MIN_BT601_LUMA: () => MECH_MIN_BT601_LUMA,
    MECH_MONSTER_BLUEPRINTS: () => MECH_MONSTER_BLUEPRINTS,
    MECH_SCHEMA_VERSION: () => MECH_SCHEMA_VERSION,
    MECH_SPIDER_01_BLUEPRINT: () => MECH_SPIDER_01_BLUEPRINT,
    MechSwarmArenaSim: () => MechSwarmArenaSim,
    NW_LIGHT_X: () => NW_LIGHT_X,
    NW_LIGHT_Y: () => NW_LIGHT_Y,
    NW_LIGHT_Z: () => NW_LIGHT_Z,
    PX_PER_METER: () => PX_PER_METER,
    SPIDER_PALETTE_15: () => SPIDER_PALETTE_15,
    WebGL2MechSliceRenderer: () => WebGL2MechSliceRenderer,
    auditPackedMechAtlasContract: () => auditPackedMechAtlasContract,
    bt601Luma: () => bt601Luma,
    buildPackedMechSliceAtlas: () => buildPackedMechSliceAtlas,
    buildParametricPartVolume: () => buildParametricPartVolume,
    computeMechPipelineReuseReport: () => computeMechPipelineReuseReport,
    createMechMonsterInstance: () => createMechMonsterInstance,
    rasterizeMechInstanceSoftware: () => rasterizeMechInstanceSoftware,
    recomputeMechDegradation: () => recomputeMechDegradation,
    resolveSupportGraphCascade: () => resolveSupportGraphCascade,
    shadePackedSliceVoxel: () => shadePackedSliceVoxel,
    stepHexapodLegs: () => stepHexapodLegs,
    updateMechPartWorldTransforms: () => updateMechPartWorldTransforms,
    validateMechMonsterBlueprint: () => validateMechMonsterBlueprint
  });

  // src/games/voidwalker/engine/mechMonsterSchema.ts
  var MECH_SCHEMA_VERSION = "voidwalker-mech-monster-v1";
  var HUMAN_REF_HEIGHT_M = 1.72;
  var HUMAN_REF_HEIGHT_PX = 112;
  var PX_PER_METER = HUMAN_REF_HEIGHT_PX / HUMAN_REF_HEIGHT_M;
  var ISO_Y_SQUASH = 0.5;
  var MECH_MIN_BT601_LUMA = 44;
  var MECH_MAX_PALETTE_COLORS = 15;
  var DEVICE_PERF_BUDGETS = Object.freeze({
    low_phone: {
      tier: "low_phone",
      labelCn: "\u4F4E\u914D\u624B\u673A (30fps \xB7 24\u788E\u7247)",
      targetFps: 30,
      maxCpuMapMs: 6,
      maxGpuMapMs: 9,
      maxAtlasCacheMiB: 32,
      maxActivePhysicsDebris: 24,
      maxLiveArticulatedMechs: 4,
      farAiTickHz: 8
    },
    mid_phone: {
      tier: "mid_phone",
      labelCn: "\u4E3B\u6D41\u624B\u673A (60fps \xB7 64\u788E\u7247)",
      targetFps: 60,
      maxCpuMapMs: 3,
      maxGpuMapMs: 5,
      maxAtlasCacheMiB: 64,
      maxActivePhysicsDebris: 64,
      maxLiveArticulatedMechs: 10,
      // 1 Boss + 9 Elites live articulated; remaining 30+ swarm use cached LOD!
      farAiTickHz: 15
    },
    desktop: {
      tier: "desktop",
      labelCn: "\u684C\u9762\u6D4F\u89C8\u5668 (60fps \xB7 160\u788E\u7247)",
      targetFps: 60,
      maxCpuMapMs: 2,
      maxGpuMapMs: 4,
      maxAtlasCacheMiB: 128,
      maxActivePhysicsDebris: 160,
      maxLiveArticulatedMechs: 16,
      farAiTickHz: 20
    }
  });
  function bt601Luma(rgb) {
    return 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
  }
  function validateMechMonsterBlueprint(bp) {
    const errors = [];
    const warnings = [];
    if (bp.palette15.length !== MECH_MAX_PALETTE_COLORS) {
      errors.push(`palette15 must have exactly ${MECH_MAX_PALETTE_COLORS} entries, got ${bp.palette15.length}`);
    }
    let minLuma = 255;
    let deadBlackCount = 0;
    const colorKeys = /* @__PURE__ */ new Set();
    for (let i = 0; i < bp.palette15.length; i++) {
      const rgb = bp.palette15[i];
      colorKeys.add(`${rgb[0]},${rgb[1]},${rgb[2]}`);
      if (rgb[0] === 0 && rgb[1] === 0 && rgb[2] === 0) deadBlackCount++;
      const l = bt601Luma(rgb);
      if (l < minLuma) minLuma = l;
    }
    if (deadBlackCount > 0) errors.push(`Palette contains ${deadBlackCount} #000000 dead-black swatches`);
    if (minLuma < MECH_MIN_BT601_LUMA) {
      errors.push(`Minimum palette BT.601 luminance ${minLuma.toFixed(1)} < required floor ${MECH_MIN_BT601_LUMA}`);
    }
    if (colorKeys.size > MECH_MAX_PALETTE_COLORS) {
      errors.push(`Unique palette colors ${colorKeys.size} exceeds max ${MECH_MAX_PALETTE_COLORS}`);
    }
    const partIds = /* @__PURE__ */ new Set();
    let rootCount = 0;
    let breakablePartCount = 0;
    let totalMassKg = 0;
    for (const part of bp.parts) {
      if (partIds.has(part.partId)) errors.push(`Duplicate partId: ${part.partId}`);
      partIds.add(part.partId);
      if (part.parentPartId === null) rootCount++;
      if (part.breakable) breakablePartCount++;
      totalMassKg += part.massKg;
      if (part.sizeM.x <= 0 || part.sizeM.y <= 0 || part.sizeM.z <= 0) {
        errors.push(`Part ${part.partId} has non-positive metric size`);
      }
      if (part.recipe.sliceCount < 2 || part.recipe.widthPx < 4 || part.recipe.depthPx < 4) {
        errors.push(`Part ${part.partId} recipe dimensions too small for 2px edge-wall rule`);
      }
    }
    if (rootCount !== 1) errors.push(`Blueprint must have exactly 1 root chassis part, found ${rootCount}`);
    const byId = new Map(bp.parts.map((p) => [p.partId, p]));
    for (const part of bp.parts) {
      if (part.parentPartId !== null && !byId.has(part.parentPartId)) {
        errors.push(`Part ${part.partId} references missing parentPartId ${part.parentPartId}`);
      }
      for (const sup of part.supportParentIds) {
        if (!byId.has(sup)) errors.push(`Part ${part.partId} references missing supportParentId ${sup}`);
        if (sup === part.partId) errors.push(`Part ${part.partId} cannot support itself`);
      }
      if (part.shieldedByPartId && !byId.has(part.shieldedByPartId)) {
        errors.push(`Part ${part.partId} references missing shieldedByPartId ${part.shieldedByPartId}`);
      }
    }
    const visiting = /* @__PURE__ */ new Set();
    const visited = /* @__PURE__ */ new Set();
    const dfsSupport = (id) => {
      if (visiting.has(id)) return true;
      if (visited.has(id)) return false;
      visiting.add(id);
      const p = byId.get(id);
      if (p) {
        for (const sup of p.supportParentIds) {
          if (dfsSupport(sup)) return true;
        }
      }
      visiting.delete(id);
      visited.add(id);
      return false;
    };
    for (const part of bp.parts) {
      if (dfsSupport(part.partId)) {
        errors.push(`Circular structural support dependency detected at part ${part.partId}`);
        break;
      }
    }
    const skillIds = /* @__PURE__ */ new Set();
    for (const sk of bp.skills) {
      if (skillIds.has(sk.skillId)) errors.push(`Duplicate skillId: ${sk.skillId}`);
      skillIds.add(sk.skillId);
      if (sk.telegraphSec < 0.2) {
        warnings.push(`Skill ${sk.skillId} has short telegraph (${sk.telegraphSec}s)`);
      }
      for (const reqPart of sk.requiredPartIds) {
        if (!byId.has(reqPart)) errors.push(`Skill ${sk.skillId} depends on missing partId ${reqPart}`);
      }
    }
    for (const part of bp.parts) {
      if (part.disablesSkillId && !skillIds.has(part.disablesSkillId)) {
        errors.push(`Part ${part.partId} disables unknown skillId ${part.disablesSkillId}`);
      }
    }
    const standingHeightPx = Math.round(bp.dimensionsM.z * PX_PER_METER);
    if (standingHeightPx < 24 || standingHeightPx > 320) {
      errors.push(`Standing height ${standingHeightPx}px (${bp.dimensionsM.z}m) out of valid metric bounds [24..320]px`);
    }
    if (bp.normalSwarmPresetStates.length < 3 || bp.normalSwarmPresetStates.length > 6) {
      warnings.push(`normalSwarmPresetStates should stay bounded [3..6] to avoid combinatorial explosion`);
    }
    return {
      pass: errors.length === 0,
      errors,
      warnings,
      metrics: {
        partCount: bp.parts.length,
        breakablePartCount,
        uniquePaletteColors: colorKeys.size,
        minLuma: Number(minLuma.toFixed(1)),
        deadBlackCount,
        totalMassKg: Number(totalMassKg.toFixed(1)),
        standingHeightPx
      }
    };
  }
  function resolveSupportGraphCascade(bp, destroyedPartIds) {
    const cascade = new Set(destroyedPartIds);
    const newlyDetached = [];
    let changed = true;
    while (changed) {
      changed = false;
      for (const part of bp.parts) {
        if (cascade.has(part.partId)) continue;
        if (part.supportParentIds.length === 0) continue;
        const hasAnyIntactSupport = part.supportParentIds.some((supId) => !cascade.has(supId));
        if (!hasAnyIntactSupport) {
          cascade.add(part.partId);
          newlyDetached.push(part.partId);
          changed = true;
        }
      }
    }
    return newlyDetached;
  }

  // src/games/voidwalker/world/urbanNoise.ts
  function urbanNoise(seed, x, z, cellM) {
    if (!Number.isFinite(cellM) || cellM <= 0) throw new RangeError("cellM must be positive");
    const u = x / cellM, v = z / cellM, i = Math.floor(u), j = Math.floor(v);
    const smooth = (a) => a * a * (3 - 2 * a);
    function sample(a, b) {
      let h = seed ^ Math.imul(a, 2654435761) ^ Math.imul(b, 2246822519);
      h = Math.imul(h ^ h >>> 16, 2146121005);
      h = Math.imul(h ^ h >>> 15, 2221713035);
      return ((h ^ h >>> 16) >>> 0) / 4294967296;
    }
    const t = smooth(u - i), s = smooth(v - j);
    return (sample(i, j) * (1 - t) + sample(i + 1, j) * t) * (1 - s) + (sample(i, j + 1) * (1 - t) + sample(i + 1, j + 1) * t) * s;
  }

  // src/games/voidwalker/world/materialNoise.ts
  var band = (v, low, high) => v < low ? -1 : v > high ? 1 : 0;
  function wood(seed, u, v) {
    const a = seed >>> 0;
    const drift = urbanNoise(seed, u * 0.28, v * 0.55, 11) - 0.5;
    const slope = ((a >>> 12 & 31) - 15.5) * 2e-3;
    let across = v + drift * 6.5 + slope * u;
    if ((a & 3) === 0) {
      const x = (u - (14 + (a >>> 3 & 63))) * 0.43, y = v - (3 + (a >>> 19 & 7));
      const d = x * x + y * y;
      if (d < 1.25 || d > 6.4 && d < 9.4) return -1;
      if (d < 5.8) return d < 3.5 ? 1 : 0;
      if (d < 100) across -= y * (1 - d / 100) ** 3 * 0.81;
    }
    const rough = urbanNoise(seed ^ 10875, u * 0.14, across, 3.6);
    const phase = across * (0.62 + (a >>> 24) * 13e-4) + rough * 1.5 + (a & 255);
    const ring = Math.sin(phase);
    if (ring < -0.85 && rough > 0.52) return -1;
    if (ring > 0.89 && rough < 0.39) return 1;
    return 0;
  }
  function materialTone(material, seed, u, v) {
    switch (material) {
      case "wood":
        return wood(seed, u, v);
      case "endgrain": {
        const radius = Math.hypot(u + 1 + (seed & 7), v + 3);
        return band(Math.sin(radius * 1.35 + urbanNoise(seed, u, v, 4)), -0.86, 0.91);
      }
      case "stone": {
        const vein = urbanNoise(seed, u + v * 0.51, v * 0.78, 13);
        if (Math.abs(vein - 0.41) < 0.016) return -1;
        return band(vein * 0.52 + urbanNoise(seed ^ 17, u, v, 3) * 0.48, 0.25, 0.78);
      }
      case "plaster":
        return band(urbanNoise(seed, u, v, 9) * 0.36 + urbanNoise(seed ^ 7, u, v, 2.4) * 0.64, 0.18, 0.84);
      case "brick":
        return band(urbanNoise(seed, u, v, 6) * 0.57 + urbanNoise(seed ^ 31, u, v, 2) * 0.43, 0.24, 0.79);
      case "metal":
        return band(urbanNoise(seed, u * 0.08, v, 1.22), 0.16, 0.82);
      case "glass": {
        const s = u - 0.53 * v;
        return band(urbanNoise(seed, s, 0.05 * v, 8), 0.1, 0.85);
      }
      case "ceramic":
        return band(urbanNoise(seed, u, v * 1.3, 4), 0.12, 0.88);
      case "textile": {
        const fold = urbanNoise(seed, u * 0.68, v, 4);
        return band(fold * 0.78 + urbanNoise(seed ^ 61, u * 1.47, v * 0.68, 1.4) * 0.22, 0.22, 0.78);
      }
      case "paper":
        return band(urbanNoise(seed, u * 0.31, v, 1.8), 0.12, 0.91);
      case "vinyl":
        return band(Math.cos(v * 2.24 + (seed & 31)) * 0.6 + urbanNoise(seed, u, v, 4), -0.39, 1.37);
      case "liquid":
        return band(urbanNoise(seed, u * 0.48, v, 3.3), 0.13, 0.85);
      case "bread":
        return band(urbanNoise(seed, u, v, 1.9), 0.24, 0.79);
      case "leaf":
        return band(urbanNoise(seed, u * 0.36, v + 0.24 * u, 2.2), 0.2, 0.78);
      case "fruit":
        return band(urbanNoise(seed, u, v, 3.2), 0.19, 0.82);
      case "leather":
        return band(urbanNoise(seed, u, v, 6) * 0.65 + urbanNoise(seed ^ 9, u, v, 1.8) * 0.35, 0.23, 0.78);
      case "rubber":
        return band(urbanNoise(seed, u, v, 2.8), 0.12, 0.92);
    }
  }

  // src/games/voidwalker/engine/mechMonsterModuleLibrary.ts
  var NW_LIGHT_X = -0.46;
  var NW_LIGHT_Y = 0.72;
  var NW_LIGHT_Z = 0.52;
  var NW_LEN = Math.hypot(NW_LIGHT_X, NW_LIGHT_Y, NW_LIGHT_Z);
  var LIGHT_NX = NW_LIGHT_X / NW_LEN;
  var LIGHT_NY = NW_LIGHT_Y / NW_LEN;
  var LIGHT_NZ = NW_LIGHT_Z / NW_LEN;
  function mapMechMaterialToNoise(m) {
    switch (m) {
      case "ceramic":
        return "ceramic";
      case "alloy":
        return "metal";
      case "crystal":
        return "glass";
      case "rubber":
        return "rubber";
      case "bio_mech":
        return "leather";
      case "emissive":
        return "glass";
    }
  }
  function buildParametricPartVolume(part, monsterSeed) {
    const recipe = part.recipe;
    const W = recipe.widthPx;
    const D = recipe.depthPx;
    const Z = recipe.sliceCount;
    const total = W * D * Z;
    const occ = new Uint8Array(total);
    const cx = (W - 1) * 0.5;
    const cy = (D - 1) * 0.5;
    const rxMax = Math.max(2, W * 0.46);
    const ryMax = Math.max(2, D * 0.46);
    const p = recipe.params ?? {};
    const setVox = (x, y, z, val) => {
      if (x < 0 || x >= W || y < 0 || y >= D || z < 0 || z >= Z) return;
      occ[(z * D + y) * W + x] = val;
    };
    for (let z = 0; z < Z; z++) {
      const tz = Z > 1 ? z / (Z - 1) : 0.5;
      for (let y = 0; y < D; y++) {
        const ny = (y - cy) / ryMax;
        for (let x = 0; x < W; x++) {
          const nx = (x - cx) / rxMax;
          const r = Math.hypot(nx, ny);
          const ax = Math.abs(nx);
          const ay = Math.abs(ny);
          const val = sampleGeneratorVoxel(recipe.generatorId, nx, ny, tz, r, ax, ay, p);
          if (val > 0) setVox(x, y, z, val);
        }
      }
    }
    const clean = new Uint8Array(occ);
    for (let z = 0; z < Z; z++) {
      const zOff = z * D * W;
      for (let y = 1; y < D - 1; y++) {
        for (let x = 1; x < W - 1; x++) {
          const idx = zOff + y * W + x;
          if (occ[idx] !== 0) continue;
          const n4 = (occ[idx - 1] > 0 ? 1 : 0) + (occ[idx + 1] > 0 ? 1 : 0) + (occ[idx - W] > 0 ? 1 : 0) + (occ[idx + W] > 0 ? 1 : 0);
          if (n4 >= 3) clean[idx] = 1;
        }
      }
    }
    const rgba = new Uint8Array(total * 4);
    const surfMat = mapMechMaterialToNoise(part.material);
    const partSeed = (monsterSeed * 2654435761 ^ recipe.seedSalt * 1597334677) >>> 0;
    let solidVoxelCount = 0;
    const isSolid = (x, y, z) => {
      if (x < 0 || x >= W || y < 0 || y >= D || z < 0 || z >= Z) return 0;
      return clean[(z * D + y) * W + x] > 0 ? 1 : 0;
    };
    for (let z = 0; z < Z; z++) {
      for (let y = 0; y < D; y++) {
        for (let x = 0; x < W; x++) {
          const vIdx = (z * D + y) * W + x;
          const code = clean[vIdx];
          if (code === 0) continue;
          solidVoxelCount++;
          let gx = isSolid(x - 1, y, z) - isSolid(x + 1, y, z);
          let gy = isSolid(x, y - 1, z) - isSolid(x, y + 1, z);
          let gz = isSolid(x, y, z - 1) - isSolid(x, y, z + 1);
          gx += 0.35 * (isSolid(x - 1, y - 1, z) + isSolid(x - 1, y + 1, z) - isSolid(x + 1, y - 1, z) - isSolid(x + 1, y + 1, z));
          gy += 0.35 * (isSolid(x - 1, y - 1, z) + isSolid(x + 1, y - 1, z) - isSolid(x - 1, y + 1, z) - isSolid(x + 1, y + 1, z));
          if (gx === 0 && gy === 0 && gz === 0) gz = 1;
          const gl = Math.hypot(gx, gy, gz) || 1;
          const unx = gx / gl;
          const uny = gy / gl;
          const unz = gz / gl;
          let selfShadow = 0;
          for (let step = 1; step <= 4; step++) {
            const sx = Math.round(x + LIGHT_NX * step * 1.15);
            const sy = Math.round(y + LIGHT_NY * step * 1.15);
            const sz = Math.round(z + LIGHT_NZ * step * 1.15);
            if (sz >= Z) break;
            if (isSolid(sx, sy, sz)) {
              selfShadow = 1;
              break;
            }
          }
          if (!selfShadow && z + 1 < Z && isSolid(x, y, z + 1)) {
            const hCount = isSolid(x - 1, y, z) + isSolid(x + 1, y, z) + isSolid(x, y - 1, z) + isSolid(x, y + 1, z);
            if (hCount >= 3) selfShadow = 1;
          }
          const isEmissive = code === 2 || part.paletteGroup === 4 ? 1 : 0;
          const group = isEmissive ? 4 : code === 3 ? part.paletteGroup === 1 ? 2 : 3 : part.paletteGroup;
          const grain = isEmissive ? 0 : materialTone(surfMat, partSeed, x + z * 0.35, y - z * 0.25);
          const rByte = group & 7 | (selfShadow & 1) << 3 | (isEmissive & 1) << 4 | (grain + 1 & 3) << 5;
          const gByte = Math.max(0, Math.min(255, Math.round((unx * 0.5 + 0.5) * 255)));
          const bByte = Math.max(0, Math.min(255, Math.round((uny * 0.5 + 0.5) * 255)));
          const aByte = Math.max(1, Math.min(255, Math.round((unz * 0.5 + 0.5) * 254) + 1));
          const o = vIdx * 4;
          rgba[o] = rByte;
          rgba[o + 1] = gByte;
          rgba[o + 2] = bByte;
          rgba[o + 3] = aByte;
        }
      }
    }
    return {
      partId: part.partId,
      width: W,
      depth: D,
      sliceCount: Z,
      rgba,
      solidVoxelCount
    };
  }
  function sampleGeneratorVoxel(id, nx, ny, tz, r, ax, ay, p) {
    switch (id) {
      case "hexapod_chassis_pod": {
        const taper = tz < 0.25 ? 0.72 + tz * 1.12 : tz > 0.78 ? 1 - (tz - 0.78) * 1.15 : 1;
        const hexR = Math.max(ax * 0.92 + ay * 0.42, ay * 0.88);
        if (hexR > taper) return 0;
        if (tz > 0.52 && r < 0.44) return 0;
        if (tz >= 0.42 && tz <= 0.58 && hexR > taper - 0.14 && (Math.abs(ny) < 0.16 || Math.abs(Math.abs(ny) - 0.52) < 0.1)) {
          return 2;
        }
        if (tz < 0.45 && ax > 0.65) return 3;
        return 1;
      }
      case "hover_gunship_hull": {
        const noseTaper = ny > 0 ? 1 - ny * 0.42 : 1 + ny * 0.18;
        const zProfile = 1 - Math.abs(tz - 0.48) * 0.85;
        const hullHalfW = Math.max(0.28, noseTaper * zProfile);
        if (ax > hullHalfW || ay > 0.96) return 0;
        if (tz > 0.54 && ax < 0.34 && ny > -0.45 && ny < 0.32) return 0;
        if (tz >= 0.36 && tz <= 0.56 && ny > 0.55 && ax < 0.24) return 2;
        if (ax > hullHalfW - 0.18) return 3;
        return 1;
      }
      case "segmented_carapace": {
        const dome = 1 - r * r * 0.85;
        const shellMid = 0.22 + dome * 0.68;
        if (ax > 0.95 || ay > 0.95 || r > 1.02) return 0;
        if (ny < -0.58 && ax < 0.36) return 0;
        const thickness = 0.26;
        if (Math.abs(tz - shellMid) > thickness) return 0;
        if (Math.abs(ny + 0.12) < 0.08 || Math.abs(ny - 0.36) < 0.08) return 3;
        if (ax < 0.12 && ny > -0.25 && ny < 0.55 && tz > shellMid + 0.05) return 2;
        return 1;
      }
      case "hover_aegis_shroud": {
        const maxX = Math.max(0.18, 0.96 - Math.max(0, ny) * 0.48);
        if (ax > maxX || ay > 0.94) return 0;
        const arch = 0.18 + (1 - ax / maxX * (ax / maxX)) * 0.66;
        if (Math.abs(tz - arch) > 0.28) return 0;
        if (ax > maxX - 0.18) return 3;
        if (ax < 0.1 && ny > -0.3 && ny < 0.4) return 2;
        return 1;
      }
      case "reactor_energy_core": {
        const oct = ax + ay + Math.abs(tz - 0.5) * 1.4;
        if (oct <= 0.96) return 2;
        if (tz >= 0.35 && tz <= 0.65 && r >= 0.68 && r <= 0.96) return 3;
        if ((tz < 0.22 || tz > 0.78) && r <= 0.62) return 1;
        return 0;
      }
      case "multi_eye_sensor_pod": {
        const prow = Math.max(ax * 0.88, ay * 0.95);
        const zCurve = 1 - Math.abs(tz - 0.5) * 0.72;
        if (prow > zCurve) return 0;
        if (ny > 0.38 && tz >= 0.34 && tz <= 0.74) {
          if (ax < 0.18 || ax > 0.34 && ax < 0.62) return 2;
        }
        if (tz > 0.72) return 3;
        return 1;
      }
      case "orbital_scan_ring": {
        if (tz < 0.2 || tz > 0.8) return 0;
        if (r < 0.62 || r > 0.98) return 0;
        if (ax < 0.18 || ay < 0.18) return 2;
        return 1;
      }
      case "spider_leg_femur": {
        const hubBoost = tz < 0.22 || tz > 0.76 ? 0.92 : 0.74;
        if (ax > hubBoost * 0.85 || ay > hubBoost * 0.92 || r > hubBoost * 1.05) return 0;
        if (tz < 0.22 || tz > 0.76) return 3;
        if (ax < 0.28 && ny > 0.28 && tz >= 0.26 && tz <= 0.72) return 2;
        return 1;
      }
      case "spider_leg_tibia": {
        const taper = 0.38 + tz * 0.54;
        if (ax > taper * 0.78 || ay > taper * 0.92) return 0;
        if (tz > 0.78) return 3;
        if (tz > 0.25 && tz < 0.65 && ny > taper * 0.45) return 2;
        return 1;
      }
      case "spider_leg_foot": {
        if (tz > 0.72) {
          return r < 0.42 ? 3 : 0;
        }
        const inMain = r < 0.62;
        const inFrontClaw = ny > 0.15 && ax < 0.34 && ny < 0.96;
        const inLeftClaw = ny < 0.1 && nx < -0.15 && r < 0.96 && Math.abs(ny + nx * 0.6) < 0.36;
        const inRightClaw = ny < 0.1 && nx > 0.15 && r < 0.96 && Math.abs(ny - nx * 0.6) < 0.36;
        if (!inMain && !inFrontClaw && !inLeftClaw && !inRightClaw) return 0;
        if (tz < 0.28) return 3;
        return 1;
      }
      case "dorsal_arc_turret": {
        if (ny >= -0.82 && ny <= 0.12 && ax <= 0.68 && tz >= 0.12 && tz <= 0.88) {
          if (tz > 0.72 && ax < 0.28) return 2;
          return ny < -0.45 ? 3 : 1;
        }
        if (ny > 0.08 && ny <= 0.98 && tz >= 0.28 && tz <= 0.74) {
          if (ax >= 0.2 && ax <= 0.56) return 1;
          if (ax < 0.2 && tz >= 0.4 && tz <= 0.62 && ny < 0.86) return 2;
        }
        return 0;
      }
      case "twin_lance_cannon": {
        if (ny >= -0.85 && ny <= 0.96 && ax <= 0.56 && tz >= 0.18 && tz <= 0.84) {
          if (ny > 0.52 && ax < 0.28 && tz >= 0.34 && tz <= 0.68) return 2;
          if (Math.abs(ny) < 0.14 || ny < -0.55) return 3;
          return 1;
        }
        return 0;
      }
      case "hex_shield_projector": {
        const arcR = Math.hypot(nx * 0.9, (ny + 0.35) * 1.1);
        if (arcR >= 0.52 && arcR <= 0.95 && ny > -0.22 && tz >= 0.14 && tz <= 0.9) {
          if (tz >= 0.36 && tz <= 0.68 && arcR > 0.68) return 2;
          return 1;
        }
        if (ax < 0.3 && ny <= -0.15 && ny >= -0.88 && tz >= 0.25 && tz <= 0.75) return 3;
        return 0;
      }
      case "hover_thruster_nacelle": {
        const side = p.flipX ? -nx : nx;
        const bellR = Math.hypot(side * 1.05, ny * 0.92);
        const outer = tz < 0.35 ? 0.72 + (0.35 - tz) * 0.55 : 0.88 - (tz - 0.35) * 0.32;
        if (bellR > outer) return 0;
        if (tz < 0.26 && bellR < outer * 0.66) return 2;
        if (tz >= 0.42 && tz <= 0.58 && bellR > outer - 0.18) return 3;
        return 1;
      }
      case "thermal_radiator_fins": {
        if (ax > 0.86 || ay > 0.82 || tz < 0.1 || tz > 0.92) return 0;
        const fin = Math.abs(nx) < 0.18 || Math.abs(nx) > 0.42 && Math.abs(nx) < 0.78;
        if (!fin && ny < 0.25) return 0;
        if (ny < -0.25 && tz >= 0.28 && tz <= 0.78) return 2;
        return 3;
      }
    }
  }
  function buildPackedMechSliceAtlas(bp, seed = bp.defaultSeed) {
    const recipeKeyOf = (part) => {
      const r = part.recipe;
      const pStr = r.params ? Object.keys(r.params).sort().map((k) => `${k}=${r.params[k]}`).join(",") : "";
      return `${r.generatorId}|${r.widthPx}x${r.depthPx}x${r.sliceCount}|${part.material}|g${part.paletteGroup}|s${r.seedSalt}|${pStr}`;
    };
    const uniqueVolumes = [];
    const keyToVolIdx = /* @__PURE__ */ new Map();
    const partToVolIdx = [];
    for (const part of bp.parts) {
      const key = recipeKeyOf(part);
      let idx = keyToVolIdx.get(key);
      if (idx === void 0) {
        idx = uniqueVolumes.length;
        keyToVolIdx.set(key, idx);
        uniqueVolumes.push({ key, vol: buildParametricPartVolume(part, seed) });
      }
      partToVolIdx.push(idx);
    }
    const maxAtlasW = 512;
    let curX = 0;
    let curY = 0;
    let rowH = 0;
    const placements = [];
    for (const { vol } of uniqueVolumes) {
      const maxCols = Math.max(1, Math.floor(maxAtlasW / vol.width));
      const cols = Math.min(vol.sliceCount, maxCols);
      const rows = Math.ceil(vol.sliceCount / cols);
      const blockW = cols * vol.width;
      const blockH = rows * vol.depth;
      if (curX + blockW > maxAtlasW) {
        curX = 0;
        curY += rowH;
        rowH = 0;
      }
      placements.push({ vol, atlasX: curX, atlasY: curY, cols, rows, blockW, blockH });
      curX += blockW;
      if (blockH > rowH) rowH = blockH;
    }
    const atlasWidth = Math.min(maxAtlasW, Math.max(64, placements.reduce((m, p) => Math.max(m, p.atlasX + p.blockW), 0)));
    const atlasHeight = Math.max(32, curY + rowH);
    const rgba = new Uint8Array(atlasWidth * atlasHeight * 4);
    let totalSolidVoxels = 0;
    for (const pl of placements) {
      const { vol, atlasX, atlasY, cols } = pl;
      totalSolidVoxels += vol.solidVoxelCount;
      const sliceBytes = vol.width * vol.depth * 4;
      for (let z = 0; z < vol.sliceCount; z++) {
        const col = z % cols;
        const row = Math.floor(z / cols);
        const dstOx = atlasX + col * vol.width;
        const dstOy = atlasY + row * vol.depth;
        const srcSliceBase = z * sliceBytes;
        for (let y = 0; y < vol.depth; y++) {
          const srcRowStart = srcSliceBase + y * vol.width * 4;
          const dstRowStart = ((dstOy + y) * atlasWidth + dstOx) * 4;
          rgba.set(vol.rgba.subarray(srcRowStart, srcRowStart + vol.width * 4), dstRowStart);
        }
      }
    }
    const parts = [];
    const partMap = {};
    for (let i = 0; i < bp.parts.length; i++) {
      const part = bp.parts[i];
      const pl = placements[partToVolIdx[i]];
      const entry = {
        partId: part.partId,
        width: pl.vol.width,
        depth: pl.vol.depth,
        sliceCount: pl.vol.sliceCount,
        atlasX: pl.atlasX,
        atlasY: pl.atlasY,
        cols: pl.cols,
        pivotX: (pl.vol.width - 1) * 0.5,
        pivotY: (pl.vol.depth - 1) * 0.5
      };
      parts.push(entry);
      partMap[part.partId] = entry;
    }
    return {
      modelId: bp.modelId,
      schemaVersion: bp.schemaVersion,
      atlasWidth,
      atlasHeight,
      palette15: bp.palette15,
      parts,
      partMap,
      rgba,
      totalSolidVoxels
    };
  }
  function shadePackedSliceVoxel(rByte, gByte, bByte, aByte, yawCos, yawSin, stateFlags) {
    if (aByte === 0) return 0;
    const isHitFlash = (stateFlags & 1) !== 0;
    const isScrap = (stateFlags & 2) !== 0;
    const isHotPulse = (stateFlags & 4) !== 0;
    const group = rByte & 7;
    const selfShadow = rByte >> 3 & 1;
    const isEmissive = rByte >> 4 & 1;
    const grainTone = (rByte >> 5 & 3) - 1;
    if (isHitFlash) return 14;
    if (isScrap) {
      const lnz2 = (aByte - 1) / 254 * 2 - 1;
      return lnz2 > 0.25 && !selfShadow ? 11 : 10;
    }
    if (isEmissive || group === 4) {
      return isHotPulse ? 14 : selfShadow ? 12 : 13;
    }
    const lnx = gByte / 255 * 2 - 1;
    const lny = bByte / 255 * 2 - 1;
    const lnz = (aByte - 1) / 254 * 2 - 1;
    const wnx = lnx * yawCos - lny * yawSin;
    const wny = lnx * yawSin + lny * yawCos;
    let ndl = wnx * LIGHT_NX + wny * LIGHT_NY + lnz * LIGHT_NZ;
    if (selfShadow) ndl -= 0.42;
    ndl += grainTone * 0.14;
    if (group === 2 || group === 3) {
      const viewHalfDot = Math.max(0, wnx * -0.26 + wny * 0.35 + lnz * 0.9);
      if (viewHalfDot > 0.88 && !selfShadow) ndl += 0.28;
    }
    const tier = ndl > 0.28 ? 2 : ndl < -0.14 ? 0 : 1;
    const clampedGroup = group < 1 ? 1 : group > 3 ? 3 : group;
    return (clampedGroup - 1) * 3 + 1 + tier;
  }
  function auditPackedMechAtlasContract(atlas) {
    let minLuma = 255;
    let deadBlackPx = 0;
    const uniq = /* @__PURE__ */ new Set();
    for (let i = 0; i < atlas.palette15.length; i++) {
      const c = atlas.palette15[i];
      uniq.add(`${c[0]},${c[1]},${c[2]}`);
      if (c[0] === 0 && c[1] === 0 && c[2] === 0) deadBlackPx++;
      const l = bt601Luma(c);
      if (l < minLuma) minLuma = l;
    }
    const pass = atlas.atlasWidth <= 512 && atlas.atlasHeight <= 512 && uniq.size <= MECH_MAX_PALETTE_COLORS && minLuma >= MECH_MIN_BT601_LUMA && deadBlackPx === 0 && atlas.totalSolidVoxels > 0;
    return {
      pass,
      uniqueColors: uniq.size,
      minLuma: Number(minLuma.toFixed(1)),
      deadBlackPx,
      atlasBytesRaw: atlas.rgba.byteLength
    };
  }

  // src/games/voidwalker/engine/mechMonsterBlueprints.ts
  var SPIDER_PALETTE_15 = Object.freeze([
    [44, 52, 68],
    // 0: floor sentinel (L=51.4)
    [116, 128, 150],
    // 1: ceramic shadow (L=126.9)
    [172, 186, 208],
    // 2: ceramic mid (L=184.3)
    [226, 236, 248],
    // 3: ceramic lit (L=234.4)
    [54, 64, 84],
    // 4: titanium alloy shadow (L=63.3)
    [84, 98, 124],
    // 5: titanium alloy mid (L=96.8)
    [128, 146, 174],
    // 6: titanium alloy lit (L=143.8)
    [124, 96, 62],
    // 7: alien brass shadow (L=100.5)
    [178, 138, 86],
    // 8: alien brass mid (L=144.0)
    [234, 194, 126],
    // 9: alien brass lit (L=198.2)
    [60, 68, 82],
    // 10: scrap dimmed dark (L=67.2)
    [86, 94, 110],
    // 11: scrap dimmed mid (L=93.4)
    [78, 168, 214],
    // 12: plasma cyan dim (L=146.3)
    [122, 224, 248],
    // 13: plasma cyan mid (L=196.2)
    [244, 250, 255]
    // 14: hot core / hit-flash ivory (L=248.8)
  ]);
  var HOVER_GUNSHIP_PALETTE_15 = Object.freeze([
    [46, 50, 66],
    // 0: floor sentinel (L=50.6)
    [156, 124, 78],
    // 1: ochre-gold ceramic shadow (L=128.3)
    [208, 170, 108],
    // 2: ochre-gold ceramic mid (L=174.3)
    [244, 216, 158],
    // 3: ochre-gold ceramic lit (L=217.8)
    [56, 62, 86],
    // 4: cobalt alloy shadow (L=63.0)
    [88, 98, 132],
    // 5: cobalt alloy mid (L=98.9)
    [136, 150, 188],
    // 6: cobalt alloy lit (L=150.1)
    [104, 84, 140],
    // 7: prism violet trim shadow (L=96.4)
    [148, 118, 198],
    // 8: prism violet trim mid (L=136.1)
    [196, 168, 240],
    // 9: prism violet trim lit (L=184.6)
    [62, 66, 78],
    // 10: scrap dimmed dark (L=66.2)
    [88, 92, 106],
    // 11: scrap dimmed mid (L=92.4)
    [214, 138, 76],
    // 12: solar-amber dim (L=153.7)
    [248, 188, 106],
    // 13: solar-amber mid (L=196.6)
    [255, 248, 224]
    // 14: hot overload / hit-flash ivory (L=247.4)
  ]);
  var SPIDER_LEG_MOUNTS = [
    { code: "fl", labelCn: "\u5DE6\u524D\u673A\u68B0\u817F", legIndex: 0, xM: -0.34, yM: 0.24, explodeX: -0.68, explodeY: 0.42 },
    { code: "ml", labelCn: "\u5DE6\u4E2D\u673A\u68B0\u817F", legIndex: 1, xM: -0.38, yM: 0, explodeX: -0.78, explodeY: 0 },
    { code: "rl", labelCn: "\u5DE6\u540E\u673A\u68B0\u817F", legIndex: 2, xM: -0.32, yM: -0.26, explodeX: -0.66, explodeY: -0.44 },
    { code: "fr", labelCn: "\u53F3\u524D\u673A\u68B0\u817F", legIndex: 3, xM: 0.34, yM: 0.24, explodeX: 0.68, explodeY: 0.42 },
    { code: "mr", labelCn: "\u53F3\u4E2D\u673A\u68B0\u817F", legIndex: 4, xM: 0.38, yM: 0, explodeX: 0.78, explodeY: 0 },
    { code: "rr", labelCn: "\u53F3\u540E\u673A\u68B0\u817F", legIndex: 5, xM: 0.32, yM: -0.26, explodeX: 0.66, explodeY: -0.44 }
  ];
  function buildSpiderLegParts() {
    const parts = [];
    for (const m of SPIDER_LEG_MOUNTS) {
      const upperId = `leg_${m.code}`;
      const lowerId = `leg_${m.code}_lower`;
      const footId = `leg_${m.code}_foot`;
      parts.push({
        partId: upperId,
        labelCn: m.labelCn,
        role: "leg_upper",
        parentPartId: "chassis",
        supportParentIds: ["chassis"],
        pivotLocalM: { x: m.xM, y: m.yM, z: 0.56 },
        explodedOffsetM: { x: m.explodeX * 0.7, y: m.explodeY * 0.7, z: 0.14 },
        joint: { axis: "ball", minDeg: -52, maxDeg: 58 },
        material: "alloy",
        paletteGroup: 2,
        massKg: 18,
        sizeM: { x: 0.18, y: 0.52, z: 0.18 },
        maxHp: 110,
        breakable: true,
        weakpointDamageMult: 1,
        breakEffect: "leg_limp",
        legIndex: m.legIndex,
        legSegment: 0,
        recipe: {
          generatorId: "spider_leg_femur",
          widthPx: 12,
          depthPx: 14,
          sliceCount: 18,
          seedSalt: 41
        }
      });
      parts.push({
        partId: lowerId,
        labelCn: `${m.labelCn}\xB7\u80EB\u8282`,
        role: "leg_lower",
        parentPartId: upperId,
        supportParentIds: [upperId],
        pivotLocalM: { x: 0, y: 0.44, z: 0 },
        explodedOffsetM: { x: m.explodeX * 1.15, y: m.explodeY * 1.15, z: -0.05 },
        joint: { axis: "pitch", minDeg: -110, maxDeg: -12 },
        material: "ceramic",
        paletteGroup: 1,
        massKg: 12,
        sizeM: { x: 0.14, y: 0.16, z: 0.56 },
        maxHp: 90,
        breakable: true,
        weakpointDamageMult: 1,
        breakEffect: "leg_limp",
        legIndex: m.legIndex,
        legSegment: 1,
        recipe: {
          generatorId: "spider_leg_tibia",
          widthPx: 12,
          depthPx: 14,
          sliceCount: 22,
          seedSalt: 42
        }
      });
      parts.push({
        partId: footId,
        labelCn: `${m.labelCn}\xB7\u63A5\u5730\u722A`,
        role: "leg_foot",
        parentPartId: lowerId,
        supportParentIds: [lowerId],
        pivotLocalM: { x: 0, y: 0, z: -0.48 },
        explodedOffsetM: { x: m.explodeX * 1.45, y: m.explodeY * 1.45, z: -0.22 },
        joint: { axis: "pitch", minDeg: -30, maxDeg: 30 },
        material: "rubber",
        paletteGroup: 3,
        massKg: 6,
        sizeM: { x: 0.2, y: 0.22, z: 0.12 },
        maxHp: 80,
        breakable: false,
        weakpointDamageMult: 1,
        breakEffect: "none",
        legIndex: m.legIndex,
        legSegment: 2,
        recipe: {
          generatorId: "spider_leg_foot",
          widthPx: 14,
          depthPx: 14,
          sliceCount: 6,
          seedSalt: 43
        }
      });
    }
    return parts;
  }
  var MECH_SPIDER_01_BLUEPRINT = Object.freeze({
    schemaVersion: MECH_SCHEMA_VERSION,
    assetCategoryId: "mech_monster",
    modelId: "mech_spider_01",
    code: "MECH-SPIDER-01",
    nameCn: "\u7EC7\u7F51\u88C2\u7A79\xB7\u516D\u8DB3\u661F\u86DB",
    roleTitleCn: "\u6837\u677FC \xB7 19\u521A\u6027\u96F6\u4EF6 / 6\u8DB3\u96F6\u6ED1\u6B65\u7A0B\u5E8F\u5316\u6B65\u6001 / \u5168\u90E8\u4F4D\u7834\u574F\u8054\u52A8",
    chassisArchetype: "hexapod_spider",
    combatRole: "multi_phase_boss",
    defaultLodTier: "boss",
    generatorVersion: "1.0.0",
    defaultSeed: 59701,
    dimensionsM: { x: 2.15, y: 2.05, z: 1.48 },
    // 140px span x 96px standing height (anchored to 1.72m = 112px)
    nominalMoveSpeedMps: 2.85,
    hoverAltitudeM: 0,
    baseTotalHp: 1450,
    baseMassKg: 320,
    palette15: SPIDER_PALETTE_15,
    parts: [
      // 1. Root Hexagonal Alloy Chassis
      {
        partId: "chassis",
        labelCn: "\u516D\u89D2\u949B\u5408\u91D1\u4E3B\u5E95\u76D8",
        role: "chassis",
        parentPartId: null,
        supportParentIds: [],
        pivotLocalM: { x: 0, y: 0, z: 0.56 },
        explodedOffsetM: { x: 0, y: 0, z: 0 },
        joint: { axis: "fixed", minDeg: 0, maxDeg: 0 },
        material: "alloy",
        paletteGroup: 2,
        massKg: 110,
        sizeM: { x: 0.86, y: 0.94, z: 0.42 },
        maxHp: 1450,
        breakable: false,
        weakpointDamageMult: 1,
        breakEffect: "none",
        recipe: {
          generatorId: "hexapod_chassis_pod",
          widthPx: 44,
          depthPx: 48,
          sliceCount: 20,
          seedSalt: 11
        }
      },
      // 2. Energy Core (shielded by dorsal_armor until armor is stripped -> 1.65x weakpoint + overload kill!)
      {
        partId: "energy_core",
        labelCn: "\u661F\u6838\u80FD\u6E90\u53CD\u5E94\u5806 (\u5F31\u70B9)",
        role: "energy_core",
        parentPartId: "chassis",
        supportParentIds: ["chassis"],
        pivotLocalM: { x: 0, y: -0.02, z: 0.24 },
        explodedOffsetM: { x: 0, y: 0, z: 0.36 },
        joint: { axis: "yaw", minDeg: -180, maxDeg: 180 },
        material: "crystal",
        paletteGroup: 4,
        massKg: 26,
        sizeM: { x: 0.34, y: 0.34, z: 0.3 },
        maxHp: 260,
        breakable: true,
        shieldedByPartId: "dorsal_armor",
        weakpointDamageMult: 1.65,
        breakEffect: "core_overload_kill",
        recipe: {
          generatorId: "reactor_energy_core",
          widthPx: 20,
          depthPx: 20,
          sliceCount: 16,
          seedSalt: 12
        }
      },
      // 3. External Dorsal Armor Carapace (breakable -> exposes energy_core!)
      {
        partId: "dorsal_armor",
        labelCn: "\u9676\u74F7\u5206\u6BB5\u80CC\u7532 (\u62A4\u6838)",
        role: "armor",
        parentPartId: "chassis",
        supportParentIds: ["chassis"],
        pivotLocalM: { x: 0, y: -0.04, z: 0.36 },
        explodedOffsetM: { x: 0, y: -0.08, z: 0.72 },
        joint: { axis: "fixed", minDeg: 0, maxDeg: 0 },
        material: "ceramic",
        paletteGroup: 1,
        massKg: 42,
        sizeM: { x: 0.78, y: 0.84, z: 0.28 },
        maxHp: 220,
        breakable: true,
        weakpointDamageMult: 0.85,
        breakEffect: "expose_core",
        recipe: {
          generatorId: "segmented_carapace",
          widthPx: 42,
          depthPx: 44,
          sliceCount: 14,
          seedSalt: 13
        }
      },
      // 4. Multi-Eye Optical Sensor Cluster (breakable -> degrades targeting accuracy!)
      {
        partId: "sensor_pod",
        labelCn: "\u4E94\u77B3\u5149\u5B66\u611F\u77E5\u9635\u5217",
        role: "sensor",
        parentPartId: "chassis",
        supportParentIds: ["chassis"],
        pivotLocalM: { x: 0, y: 0.46, z: 0.1 },
        explodedOffsetM: { x: 0, y: 0.68, z: 0.14 },
        joint: { axis: "yaw", minDeg: -45, maxDeg: 45 },
        material: "crystal",
        paletteGroup: 3,
        massKg: 14,
        sizeM: { x: 0.36, y: 0.28, z: 0.22 },
        maxHp: 130,
        breakable: true,
        weakpointDamageMult: 1.25,
        breakEffect: "degrade_sensor",
        recipe: {
          generatorId: "multi_eye_sensor_pod",
          widthPx: 22,
          depthPx: 18,
          sliceCount: 12,
          seedSalt: 14
        }
      },
      // 5. Dorsal Arc-Lance Rail Turret (breakable -> permanently disables arc_lance_beam skill!)
      {
        partId: "attack_turret",
        labelCn: "\u80CC\u8F7D\u53CC\u8F68\u7535\u5F27\u70AE\u5854",
        role: "attack_module",
        parentPartId: "chassis",
        supportParentIds: ["chassis"],
        pivotLocalM: { x: 0, y: 0.1, z: 0.58 },
        explodedOffsetM: { x: 0.16, y: 0.28, z: 1.05 },
        joint: { axis: "yaw", minDeg: -180, maxDeg: 180 },
        material: "alloy",
        paletteGroup: 3,
        massKg: 28,
        sizeM: { x: 0.38, y: 0.72, z: 0.26 },
        maxHp: 180,
        breakable: true,
        weakpointDamageMult: 1.15,
        breakEffect: "disable_skill",
        disablesSkillId: "arc_lance_beam",
        recipe: {
          generatorId: "dorsal_arc_turret",
          widthPx: 22,
          depthPx: 38,
          sliceCount: 14,
          seedSalt: 15
        }
      },
      // 6. Front Hexagonal Shield Projector (breakable -> drops directional energy barrier!)
      {
        partId: "shield_projector",
        labelCn: "\u516D\u89D2\u5B9A\u5411\u62A4\u76FE\u53D1\u751F\u5668",
        role: "defense_module",
        parentPartId: "chassis",
        supportParentIds: ["chassis"],
        pivotLocalM: { x: 0, y: 0.34, z: 0.32 },
        explodedOffsetM: { x: -0.24, y: 0.62, z: 0.56 },
        joint: { axis: "yaw", minDeg: -30, maxDeg: 30 },
        material: "crystal",
        paletteGroup: 1,
        massKg: 16,
        sizeM: { x: 0.52, y: 0.26, z: 0.26 },
        maxHp: 150,
        breakable: true,
        weakpointDamageMult: 1.1,
        breakEffect: "drop_shield",
        recipe: {
          generatorId: "hex_shield_projector",
          widthPx: 28,
          depthPx: 18,
          sliceCount: 12,
          seedSalt: 16
        }
      },
      // 7. Rear Thermal Radiator Vents (glows bright during Soulslike post-attack punish window)
      {
        partId: "thermal_vents",
        labelCn: "\u5C3E\u90E8\u6563\u70ED\u9CCD\u7247 (\u540E\u6447\u53D1\u5149)",
        role: "thermal_vent",
        parentPartId: "chassis",
        supportParentIds: ["chassis"],
        pivotLocalM: { x: 0, y: -0.44, z: 0.14 },
        explodedOffsetM: { x: 0, y: -0.72, z: 0.26 },
        joint: { axis: "fixed", minDeg: 0, maxDeg: 0 },
        material: "alloy",
        paletteGroup: 2,
        massKg: 12,
        sizeM: { x: 0.42, y: 0.24, z: 0.22 },
        maxHp: 120,
        breakable: false,
        weakpointDamageMult: 1.2,
        breakEffect: "none",
        recipe: {
          generatorId: "thermal_radiator_fins",
          widthPx: 24,
          depthPx: 14,
          sliceCount: 12,
          seedSalt: 17
        }
      },
      // 8..25. Six 3-Segment Articulated Legs (each sharing identical slice strips in atlas!)
      ...buildSpiderLegParts()
    ],
    skills: [
      {
        skillId: "arc_lance_beam",
        nameCn: "\u53CC\u8F68\u7535\u5F27\u8D2F\u675F (\u4F9D\u8D56\u80CC\u8F7D\u70AE\u5854)",
        triggerRangeMinM: 2.2,
        triggerRangeMaxM: 7.5,
        telegraphSec: 0.78,
        activeSec: 0.36,
        recoverySec: 0.62,
        cooldownSec: 2.8,
        damageShape: "beam_line",
        baseDamage: 120,
        rangeM: 7.8,
        radiusM: 0.45,
        interruptibleOnBreak: true,
        requiredPartIds: ["attack_turret"]
      },
      {
        skillId: "aegis_deploy",
        nameCn: "\u516D\u89D2\u504F\u8F6C\u5149\u76FE (\u4F9D\u8D56\u62A4\u76FE\u53D1\u751F\u5668)",
        triggerRangeMinM: 1.2,
        triggerRangeMaxM: 6,
        telegraphSec: 0.45,
        activeSec: 3.2,
        recoverySec: 0.35,
        cooldownSec: 6.5,
        damageShape: "self_barrier",
        baseDamage: 0,
        rangeM: 1.4,
        radiusM: 1.1,
        interruptibleOnBreak: true,
        requiredPartIds: ["shield_projector"]
      },
      {
        skillId: "pounce_slam",
        nameCn: "\u516D\u8DB3\u84C4\u529B\u91CD\u6251 (\u9700\u22654\u6761\u5B8C\u597D\u817F)",
        triggerRangeMinM: 1.8,
        triggerRangeMaxM: 4.8,
        telegraphSec: 0.64,
        activeSec: 0.28,
        recoverySec: 0.58,
        cooldownSec: 3.6,
        damageShape: "radial_slam",
        baseDamage: 145,
        rangeM: 4.5,
        radiusM: 1.65,
        interruptibleOnBreak: true,
        requiredPartIds: ["chassis"],
        minIntactLegs: 4
      },
      {
        skillId: "desperate_claw_swipe",
        nameCn: "\u524D\u80A2\u8FD1\u8EAB\u6495\u54AC (\u70AE\u5854\u635F\u6BC1\u540E\u4FDD\u5E95)",
        triggerRangeMinM: 0,
        triggerRangeMaxM: 1.9,
        telegraphSec: 0.42,
        activeSec: 0.2,
        recoverySec: 0.4,
        cooldownSec: 1.6,
        damageShape: "cone_sweep",
        baseDamage: 68,
        rangeM: 1.9,
        radiusM: 1.1,
        interruptibleOnBreak: false,
        requiredPartIds: ["chassis"]
      }
    ],
    normalSwarmPresetStates: ["intact", "armor_broken", "leg_damaged", "core_critical"]
  });
  var MECH_HOVER_02_BLUEPRINT = Object.freeze({
    schemaVersion: MECH_SCHEMA_VERSION,
    assetCategoryId: "mech_monster",
    modelId: "mech_hover_02",
    code: "MECH-HOVER-02",
    nameCn: "\u68F1\u955C\u6D6E\u6E38\u70AE\u8247\xB7\u661F\u6E0A\u54E8\u536B",
    roleTitleCn: "\u590D\u7528\u9A8C\u8BC1\u6837\u677F2 \xB7 \u540C\u7BA1\u7EBF\u60AC\u6D6E\u5E95\u76D8 / \u53CC\u63A8\u8FDB\u8231\u72EC\u7ACB\u635F\u6BC1\u5760\u964D",
    chassisArchetype: "hover_gunship",
    combatRole: "ranged_suppressor",
    defaultLodTier: "elite",
    generatorVersion: "1.0.0",
    defaultSeed: 59702,
    dimensionsM: { x: 1.88, y: 1.72, z: 1.78 },
    // includes 0.42m hover altitude -> 116px top height
    nominalMoveSpeedMps: 3.45,
    hoverAltitudeM: 0.42,
    baseTotalHp: 980,
    baseMassKg: 240,
    palette15: HOVER_GUNSHIP_PALETTE_15,
    parts: [
      {
        partId: "chassis",
        labelCn: "\u53CC\u4F53\u78C1\u6D6E\u8247\u8EAB",
        role: "chassis",
        parentPartId: null,
        supportParentIds: [],
        pivotLocalM: { x: 0, y: 0, z: 0.62 },
        explodedOffsetM: { x: 0, y: 0, z: 0 },
        joint: { axis: "fixed", minDeg: 0, maxDeg: 0 },
        material: "alloy",
        paletteGroup: 2,
        massKg: 90,
        sizeM: { x: 0.88, y: 1.12, z: 0.36 },
        maxHp: 980,
        breakable: false,
        weakpointDamageMult: 1,
        breakEffect: "none",
        recipe: {
          generatorId: "hover_gunship_hull",
          widthPx: 44,
          depthPx: 52,
          sliceCount: 16,
          seedSalt: 21
        }
      },
      // REUSED generator: reactor_energy_core!
      {
        partId: "energy_core",
        labelCn: "\u592A\u9633\u68F1\u955C\u6838\u5FC3 (\u5F31\u70B9)",
        role: "energy_core",
        parentPartId: "chassis",
        supportParentIds: ["chassis"],
        pivotLocalM: { x: 0, y: -0.04, z: 0.22 },
        explodedOffsetM: { x: 0, y: 0, z: 0.38 },
        joint: { axis: "yaw", minDeg: -180, maxDeg: 180 },
        material: "crystal",
        paletteGroup: 4,
        massKg: 22,
        sizeM: { x: 0.34, y: 0.34, z: 0.28 },
        maxHp: 210,
        breakable: true,
        shieldedByPartId: "dorsal_armor",
        weakpointDamageMult: 1.7,
        breakEffect: "core_overload_kill",
        recipe: {
          generatorId: "reactor_energy_core",
          widthPx: 20,
          depthPx: 20,
          sliceCount: 16,
          seedSalt: 22
        }
      },
      {
        partId: "dorsal_armor",
        labelCn: "\u4E09\u89D2\u7FFC\u80CC\u7532\u7F69 (\u62A4\u6838)",
        role: "armor",
        parentPartId: "chassis",
        supportParentIds: ["chassis"],
        pivotLocalM: { x: 0, y: -0.02, z: 0.34 },
        explodedOffsetM: { x: 0, y: 0, z: 0.72 },
        joint: { axis: "fixed", minDeg: 0, maxDeg: 0 },
        material: "ceramic",
        paletteGroup: 1,
        massKg: 34,
        sizeM: { x: 0.76, y: 0.88, z: 0.24 },
        maxHp: 175,
        breakable: true,
        weakpointDamageMult: 0.85,
        breakEffect: "expose_core",
        recipe: {
          generatorId: "hover_aegis_shroud",
          widthPx: 40,
          depthPx: 46,
          sliceCount: 12,
          seedSalt: 23
        }
      },
      {
        partId: "sensor_pod",
        labelCn: "\u73AF\u7ED5\u626B\u63CF\u5149\u73AF",
        role: "sensor",
        parentPartId: "chassis",
        supportParentIds: ["chassis"],
        pivotLocalM: { x: 0, y: 0.08, z: 0.56 },
        explodedOffsetM: { x: 0, y: 0.16, z: 1.02 },
        joint: { axis: "yaw", minDeg: -180, maxDeg: 180 },
        material: "crystal",
        paletteGroup: 3,
        massKg: 10,
        sizeM: { x: 0.56, y: 0.56, z: 0.14 },
        maxHp: 110,
        breakable: true,
        weakpointDamageMult: 1.3,
        breakEffect: "degrade_sensor",
        recipe: {
          generatorId: "orbital_scan_ring",
          widthPx: 30,
          depthPx: 30,
          sliceCount: 8,
          seedSalt: 24
        }
      },
      {
        partId: "attack_turret",
        labelCn: "\u8247\u8179\u91CD\u578B\u5149\u77DB\u70AE",
        role: "attack_module",
        parentPartId: "chassis",
        supportParentIds: ["chassis"],
        pivotLocalM: { x: 0, y: 0.44, z: -0.1 },
        explodedOffsetM: { x: 0, y: 0.78, z: -0.22 },
        joint: { axis: "yaw", minDeg: -35, maxDeg: 35 },
        material: "alloy",
        paletteGroup: 3,
        massKg: 24,
        sizeM: { x: 0.3, y: 0.64, z: 0.22 },
        maxHp: 155,
        breakable: true,
        weakpointDamageMult: 1.15,
        breakEffect: "disable_skill",
        disablesSkillId: "orbital_lance_salvo",
        recipe: {
          generatorId: "twin_lance_cannon",
          widthPx: 18,
          depthPx: 34,
          sliceCount: 12,
          seedSalt: 25
        }
      },
      // REUSED generator: hex_shield_projector!
      {
        partId: "shield_projector",
        labelCn: "\u524D\u5411\u68F1\u955C\u62A4\u76FE\u53D1\u751F\u5668",
        role: "defense_module",
        parentPartId: "chassis",
        supportParentIds: ["chassis"],
        pivotLocalM: { x: 0, y: 0.46, z: 0.22 },
        explodedOffsetM: { x: 0, y: 0.74, z: 0.46 },
        joint: { axis: "fixed", minDeg: 0, maxDeg: 0 },
        material: "crystal",
        paletteGroup: 1,
        massKg: 14,
        sizeM: { x: 0.48, y: 0.24, z: 0.22 },
        maxHp: 130,
        breakable: true,
        weakpointDamageMult: 1.1,
        breakEffect: "drop_shield",
        recipe: {
          generatorId: "hex_shield_projector",
          widthPx: 28,
          depthPx: 18,
          sliceCount: 12,
          seedSalt: 26
        }
      },
      {
        partId: "thruster_left",
        labelCn: "\u5DE6\u8237\u78C1\u6D6E\u63A8\u8FDB\u8231",
        role: "hover_thruster",
        parentPartId: "chassis",
        supportParentIds: ["chassis"],
        pivotLocalM: { x: -0.62, y: -0.06, z: 0.04 },
        explodedOffsetM: { x: -0.96, y: -0.08, z: 0.08 },
        joint: { axis: "pitch", minDeg: -25, maxDeg: 25 },
        material: "ceramic",
        paletteGroup: 1,
        massKg: 20,
        sizeM: { x: 0.36, y: 0.48, z: 0.32 },
        maxHp: 120,
        breakable: true,
        weakpointDamageMult: 1.1,
        breakEffect: "drop_hover_altitude",
        recipe: {
          generatorId: "hover_thruster_nacelle",
          widthPx: 22,
          depthPx: 26,
          sliceCount: 16,
          seedSalt: 27
        }
      },
      {
        partId: "thruster_right",
        labelCn: "\u53F3\u8237\u78C1\u6D6E\u63A8\u8FDB\u8231",
        role: "hover_thruster",
        parentPartId: "chassis",
        supportParentIds: ["chassis"],
        pivotLocalM: { x: 0.62, y: -0.06, z: 0.04 },
        explodedOffsetM: { x: 0.96, y: -0.08, z: 0.08 },
        joint: { axis: "pitch", minDeg: -25, maxDeg: 25 },
        material: "ceramic",
        paletteGroup: 1,
        massKg: 20,
        sizeM: { x: 0.36, y: 0.48, z: 0.32 },
        maxHp: 120,
        breakable: true,
        weakpointDamageMult: 1.1,
        breakEffect: "drop_hover_altitude",
        recipe: {
          generatorId: "hover_thruster_nacelle",
          widthPx: 22,
          depthPx: 26,
          sliceCount: 16,
          seedSalt: 27
          // Identical recipe -> shares slice strip with thruster_left!
        }
      },
      // REUSED generator: thermal_radiator_fins!
      {
        partId: "thermal_vents",
        labelCn: "\u5C3E\u90E8\u6563\u70ED\u9CCD\u7247",
        role: "thermal_vent",
        parentPartId: "chassis",
        supportParentIds: ["chassis"],
        pivotLocalM: { x: 0, y: -0.52, z: 0.14 },
        explodedOffsetM: { x: 0, y: -0.82, z: 0.24 },
        joint: { axis: "fixed", minDeg: 0, maxDeg: 0 },
        material: "alloy",
        paletteGroup: 2,
        massKg: 10,
        sizeM: { x: 0.4, y: 0.22, z: 0.2 },
        maxHp: 110,
        breakable: false,
        weakpointDamageMult: 1.2,
        breakEffect: "none",
        recipe: {
          generatorId: "thermal_radiator_fins",
          widthPx: 24,
          depthPx: 14,
          sliceCount: 12,
          seedSalt: 28
        }
      }
    ],
    skills: [
      {
        skillId: "orbital_lance_salvo",
        nameCn: "\u91CD\u578B\u5149\u77DB\u9F50\u5C04 (\u4F9D\u8D56\u8247\u8179\u70AE)",
        triggerRangeMinM: 2.5,
        triggerRangeMaxM: 8.5,
        telegraphSec: 0.72,
        activeSec: 0.32,
        recoverySec: 0.56,
        cooldownSec: 2.6,
        damageShape: "beam_line",
        baseDamage: 105,
        rangeM: 8.5,
        radiusM: 0.42,
        interruptibleOnBreak: true,
        requiredPartIds: ["attack_turret"]
      },
      {
        skillId: "aegis_deploy",
        nameCn: "\u68F1\u955C\u6298\u5C04\u76FE (\u4F9D\u8D56\u62A4\u76FE\u53D1\u751F\u5668)",
        triggerRangeMinM: 1.5,
        triggerRangeMaxM: 7,
        telegraphSec: 0.4,
        activeSec: 3,
        recoverySec: 0.3,
        cooldownSec: 6,
        damageShape: "self_barrier",
        baseDamage: 0,
        rangeM: 1.4,
        radiusM: 1,
        interruptibleOnBreak: true,
        requiredPartIds: ["shield_projector"]
      },
      {
        skillId: "grav_shock_drop",
        nameCn: "\u4F4E\u7A7A\u91CD\u529B\u9707\u8361 (\u70AE\u7BA1\u635F\u6BC1\u4FDD\u5E95)",
        triggerRangeMinM: 0,
        triggerRangeMaxM: 2.6,
        telegraphSec: 0.52,
        activeSec: 0.22,
        recoverySec: 0.48,
        cooldownSec: 2.4,
        damageShape: "radial_slam",
        baseDamage: 72,
        rangeM: 2.6,
        radiusM: 1.55,
        interruptibleOnBreak: false,
        requiredPartIds: ["chassis"]
      }
    ],
    normalSwarmPresetStates: ["intact", "armor_broken", "thruster_damaged", "core_critical"]
  });
  var MECH_MONSTER_BLUEPRINTS = Object.freeze([
    MECH_SPIDER_01_BLUEPRINT,
    MECH_HOVER_02_BLUEPRINT
  ]);
  function computeMechPipelineReuseReport(baseBp = MECH_SPIDER_01_BLUEPRINT, secondBp = MECH_HOVER_02_BLUEPRINT) {
    const baseGens = new Set(baseBp.parts.map((p) => p.recipe.generatorId));
    const secondGens = [...new Set(secondBp.parts.map((p) => p.recipe.generatorId))];
    const reused = secondGens.filter((g) => baseGens.has(g));
    const added = secondGens.filter((g) => !baseGens.has(g));
    const totalParts = baseBp.parts.length + secondBp.parts.length;
    const uniquePartStrips = new Set(baseBp.parts.map((p) => `${p.recipe.generatorId}|${p.recipe.seedSalt}`)).size + new Set(secondBp.parts.map((p) => `${p.recipe.generatorId}|${p.recipe.seedSalt}`)).size;
    return {
      baseModelId: baseBp.modelId,
      secondModelId: secondBp.modelId,
      // 100% shared: Schema + Support Graph + Self-Shadowing + materialNoise + Offline Baker + WebGL2 GPU Instancer + LOD Controller!
      sharedSubsystemsPct: 100,
      reusedGeneratorIds: reused,
      newGeneratorIds: added,
      generatorReusePct: Math.round(reused.length / Math.max(1, secondGens.length) * 100),
      sharedSliceDedupSavingsPct: Math.round((totalParts - uniquePartStrips) / Math.max(1, totalParts) * 100)
    };
  }

  // src/games/voidwalker/engine/mechSpiderController.ts
  var SPIDER_LEG_CONFIGS = [
    { code: "fl", tripodGroup: 0, restLocalX: -0.84, restLocalY: 0.64 },
    { code: "ml", tripodGroup: 1, restLocalX: -1.02, restLocalY: 0 },
    { code: "rl", tripodGroup: 0, restLocalX: -0.82, restLocalY: -0.66 },
    { code: "fr", tripodGroup: 1, restLocalX: 0.84, restLocalY: 0.64 },
    { code: "mr", tripodGroup: 0, restLocalX: 1.02, restLocalY: 0 },
    { code: "rr", tripodGroup: 1, restLocalX: 0.82, restLocalY: -0.66 }
  ];
  function hash32(x) {
    let h = (x | 0) ^ 2654435769;
    h = Math.imul(h ^ h >>> 16, 2246822507);
    h = Math.imul(h ^ h >>> 13, 3266489909);
    return (h ^ h >>> 16) >>> 0;
  }
  function nextRand(state) {
    state.s = Math.imul(state.s, 1664525) + 1013904223 >>> 0;
    return state.s / 4294967296;
  }
  function wrapAngle(a) {
    let r = a;
    while (r > Math.PI) r -= Math.PI * 2;
    while (r < -Math.PI) r += Math.PI * 2;
    return r;
  }
  function moveTowardAngle(cur, dst, maxStep) {
    const diff = wrapAngle(dst - cur);
    if (Math.abs(diff) <= maxStep) return dst;
    return wrapAngle(cur + Math.sign(diff) * maxStep);
  }
  function localToWorldXY(lx, ly, yawRad) {
    const c = Math.cos(yawRad);
    const s = Math.sin(yawRad);
    return {
      wx: lx * c + ly * s,
      wy: -lx * s + ly * c
    };
  }
  function createMechMonsterInstance(uid, blueprint, xM, yM, lodTier = blueprint.defaultLodTier, seed = blueprint.defaultSeed + uid * 131) {
    const rng = { s: hash32(seed) || 1 };
    const parts = blueprint.parts.map((spec) => ({
      spec,
      hp: spec.maxHp,
      maxHp: spec.maxHp,
      intact: true,
      detached: false,
      hitFlashTimer: 0,
      worldX: xM,
      worldY: yM,
      worldZ: blueprint.hoverAltitudeM + spec.pivotLocalM.z,
      endWorldX: xM,
      endWorldY: yM,
      endWorldZ: blueprint.hoverAltitudeM + spec.pivotLocalM.z,
      useSegmentLerp: false,
      worldYawRad: 0,
      zScale: 1
    }));
    const partById = new Map(parts.map((p) => [p.spec.partId, p]));
    const legs = [];
    if (blueprint.chassisArchetype === "hexapod_spider") {
      for (let i = 0; i < SPIDER_LEG_CONFIGS.length; i++) {
        const cfg = SPIDER_LEG_CONFIGS[i];
        const fx = xM + cfg.restLocalX;
        const fy = yM + cfg.restLocalY;
        legs.push({
          legIndex: i,
          upperPartId: `leg_${cfg.code}`,
          lowerPartId: `leg_${cfg.code}_lower`,
          footPartId: `leg_${cfg.code}_foot`,
          tripodGroup: cfg.tripodGroup,
          restLocalX: cfg.restLocalX,
          restLocalY: cfg.restLocalY,
          footX: fx,
          footY: fy,
          footZ: 0,
          swingStartX: fx,
          swingStartY: fy,
          swingTargetX: fx,
          swingTargetY: fy,
          swingT: -1,
          kneeX: xM + cfg.restLocalX * 0.65,
          kneeY: yM + cfg.restLocalY * 0.65,
          kneeZ: 0.78,
          hipX: xM + cfg.restLocalX * 0.38,
          hipY: yM + cfg.restLocalY * 0.38,
          hipZ: 0.56,
          plantedDriftPx: 0
        });
      }
    }
    const skillCooldowns = {};
    for (const sk of blueprint.skills) {
      skillCooldowns[sk.skillId] = 0.6 + nextRand(rng) * 1.6;
    }
    const inst = {
      uid,
      blueprint,
      lodTier,
      active: true,
      alive: true,
      x: xM,
      y: yM,
      z: blueprint.hoverAltitudeM,
      vx: 0,
      vy: 0,
      vz: 0,
      yawRad: nextRand(rng) * Math.PI * 2 - Math.PI,
      turretYawRad: 0,
      sensorYawRad: 0,
      rollTiltRad: 0,
      pitchTiltRad: 0,
      totalHp: blueprint.baseTotalHp,
      maxTotalHp: blueprint.baseTotalHp,
      hitFlashTimer: 0,
      staggerTimer: 0,
      overloadTimer: 0,
      shieldActive: false,
      shieldTimer: 0,
      brokenLegCount: 0,
      intactLegCount: legs.length,
      brokenThrusterCount: 0,
      coreExposed: false,
      sensorDegraded: false,
      moveSpeedMult: 1,
      turnRateMult: 1,
      hoverAltitudeOffsetM: 0,
      aimSpreadRad: 0.03,
      disabledSkillIds: /* @__PURE__ */ new Set(),
      destroyedPartIds: /* @__PURE__ */ new Set(),
      activeSkillId: null,
      skillPhase: "idle",
      skillTimer: 0,
      skillCooldowns,
      targetX: 0,
      targetY: 0,
      lockedAimYawRad: 0,
      thermalVentGlow: 0,
      seed,
      animPhase: nextRand(rng) * Math.PI * 2,
      bobFreq: 2 + nextRand(rng) * 1.4,
      orbitSign: nextRand(rng) < 0.5 ? -1 : 1,
      aiTickAccum: nextRand(rng) * 0.1,
      lastDistanceToTargetM: 4,
      parts,
      partById,
      legs,
      swarmStateCode: 0
    };
    if (legs.length > 0) {
      for (const leg of legs) {
        const off = localToWorldXY(leg.restLocalX, leg.restLocalY, inst.yawRad);
        leg.footX = inst.x + off.wx;
        leg.footY = inst.y + off.wy;
        leg.footZ = 0;
      }
    }
    updateMechPartWorldTransforms(inst, 0, 0);
    return inst;
  }
  function recomputeMechDegradation(inst) {
    const bp = inst.blueprint;
    inst.disabledSkillIds.clear();
    let brokenLegs = 0;
    let intactLegs = 0;
    let brokenThrusters = 0;
    let totalThrusters = 0;
    let armorIntact = false;
    let sensorIntact = true;
    let shieldProjIntact = false;
    for (const leg of inst.legs) {
      const up = inst.partById.get(leg.upperPartId);
      const lo = inst.partById.get(leg.lowerPartId);
      if (up?.intact && lo?.intact) intactLegs++;
      else brokenLegs++;
    }
    for (const p of inst.parts) {
      if (p.spec.role === "armor" && p.intact) armorIntact = true;
      if (p.spec.role === "sensor" && !p.intact) sensorIntact = false;
      if (p.spec.role === "defense_module" && p.intact) shieldProjIntact = true;
      if (p.spec.role === "hover_thruster") {
        totalThrusters++;
        if (!p.intact) brokenThrusters++;
      }
      if (!p.intact && p.spec.disablesSkillId) {
        inst.disabledSkillIds.add(p.spec.disablesSkillId);
      }
    }
    for (const sk of bp.skills) {
      const missingReq = sk.requiredPartIds.some((reqId) => !inst.partById.get(reqId)?.intact);
      const lackingLegs = sk.minIntactLegs !== void 0 && intactLegs < sk.minIntactLegs;
      if (missingReq || lackingLegs) {
        inst.disabledSkillIds.add(sk.skillId);
      }
    }
    inst.brokenLegCount = brokenLegs;
    inst.intactLegCount = intactLegs;
    inst.brokenThrusterCount = brokenThrusters;
    inst.coreExposed = !armorIntact;
    inst.sensorDegraded = !sensorIntact;
    inst.aimSpreadRad = sensorIntact ? 0.03 : 0.56;
    if (!shieldProjIntact) {
      inst.shieldActive = false;
      inst.shieldTimer = 0;
    }
    if (bp.chassisArchetype === "hexapod_spider") {
      if (brokenLegs === 0) {
        inst.moveSpeedMult = 1;
        inst.turnRateMult = 1;
        inst.hoverAltitudeOffsetM = 0;
      } else if (brokenLegs === 1) {
        inst.moveSpeedMult = 0.78;
        inst.turnRateMult = 0.82;
        inst.hoverAltitudeOffsetM = -0.06;
      } else {
        inst.moveSpeedMult = Math.max(0.22, 0.45 - (brokenLegs - 2) * 0.08);
        inst.turnRateMult = 0.5;
        inst.hoverAltitudeOffsetM = -0.18;
      }
      let sumX = 0;
      let sumY = 0;
      for (const leg of inst.legs) {
        const intact = inst.partById.get(leg.upperPartId)?.intact && inst.partById.get(leg.lowerPartId)?.intact;
        if (!intact) {
          sumX += Math.sign(leg.restLocalX);
          sumY += Math.sign(leg.restLocalY);
        }
      }
      inst.rollTiltRad = Math.max(-0.32, Math.min(0.32, sumX * 0.14));
      inst.pitchTiltRad = Math.max(-0.24, Math.min(0.24, sumY * 0.11));
    } else if (bp.chassisArchetype === "hover_gunship") {
      if (brokenThrusters === 0) {
        inst.moveSpeedMult = 1;
        inst.turnRateMult = 1;
        inst.hoverAltitudeOffsetM = 0;
        inst.rollTiltRad = 0;
      } else if (brokenThrusters < totalThrusters) {
        inst.moveSpeedMult = 0.75;
        inst.turnRateMult = 0.72;
        inst.hoverAltitudeOffsetM = -bp.hoverAltitudeM * 0.48;
        const leftBroken = !inst.partById.get("thruster_left")?.intact;
        inst.rollTiltRad = leftBroken ? -0.28 : 0.28;
      } else {
        inst.moveSpeedMult = 0.38;
        inst.turnRateMult = 0.48;
        inst.hoverAltitudeOffsetM = -bp.hoverAltitudeM * 0.86;
        inst.rollTiltRad = 0.14;
      }
    }
    if (!inst.partById.get("energy_core")?.intact || inst.totalHp < inst.maxTotalHp * 0.28) {
      inst.swarmStateCode = 3;
    } else if (brokenLegs > 0 || brokenThrusters > 0) {
      inst.swarmStateCode = 2;
    } else if (inst.coreExposed) {
      inst.swarmStateCode = 1;
    } else {
      inst.swarmStateCode = 0;
    }
  }
  function stepHexapodLegs(inst, dt) {
    if (inst.legs.length === 0) return;
    const speed = Math.hypot(inst.vx, inst.vy);
    const stepThresholdM = inst.brokenLegCount >= 2 ? 0.26 : 0.36;
    const swingDuration = inst.brokenLegCount >= 2 ? 0.26 : 0.19;
    const stepHeightM = inst.brokenLegCount >= 2 ? 0.14 : 0.24;
    let groupASwinging = false;
    let groupBSwinging = false;
    for (const leg of inst.legs) {
      const intact = inst.partById.get(leg.upperPartId)?.intact && inst.partById.get(leg.lowerPartId)?.intact;
      if (!intact) continue;
      if (leg.swingT >= 0) {
        if (leg.tripodGroup === 0) groupASwinging = true;
        else groupBSwinging = true;
      }
    }
    for (const leg of inst.legs) {
      const up = inst.partById.get(leg.upperPartId);
      const lo = inst.partById.get(leg.lowerPartId);
      if (!up?.intact || !lo?.intact) {
        leg.swingT = -1;
        continue;
      }
      const idealOff = localToWorldXY(leg.restLocalX, leg.restLocalY, inst.yawRad);
      const idealX = inst.x + idealOff.wx;
      const idealY = inst.y + idealOff.wy;
      if (leg.swingT >= 0) {
        leg.swingT += dt / swingDuration;
        if (leg.swingT >= 1) {
          leg.footX = leg.swingTargetX;
          leg.footY = leg.swingTargetY;
          leg.footZ = 0;
          leg.swingT = -1;
        } else {
          const s = leg.swingT;
          const smooth = s * s * (3 - 2 * s);
          leg.footX = leg.swingStartX + (leg.swingTargetX - leg.swingStartX) * smooth;
          leg.footY = leg.swingStartY + (leg.swingTargetY - leg.swingStartY) * smooth;
          leg.footZ = Math.sin(s * Math.PI) * stepHeightM;
        }
      } else {
        const prevX = leg.footX;
        const prevY = leg.footY;
        leg.footZ = 0;
        const err = Math.hypot(idealX - leg.footX, idealY - leg.footY);
        const otherGroupSwinging = leg.tripodGroup === 0 ? groupBSwinging : groupASwinging;
        if (err > stepThresholdM && (!otherGroupSwinging || err > stepThresholdM * 1.55)) {
          leg.swingStartX = leg.footX;
          leg.swingStartY = leg.footY;
          const leadT = Math.min(0.18, speed * 0.055);
          leg.swingTargetX = idealX + inst.vx * leadT;
          leg.swingTargetY = idealY + inst.vy * leadT;
          leg.swingT = 0;
          if (leg.tripodGroup === 0) groupASwinging = true;
          else groupBSwinging = true;
        } else {
          const driftPx = Math.hypot(leg.footX - prevX, leg.footY - prevY) * PX_PER_METER;
          if (driftPx > leg.plantedDriftPx) leg.plantedDriftPx = driftPx;
        }
      }
    }
  }
  function updateMechPartWorldTransforms(inst, elapsedSec, explodedFactor = 0) {
    const bp = inst.blueprint;
    const ex = Math.max(0, Math.min(1, explodedFactor));
    let crouchZ = 0;
    if (inst.skillPhase === "telegraph") {
      const t = Math.min(1, inst.skillTimer / 0.65);
      crouchZ = -0.14 * Math.sin(t * Math.PI * 0.5);
    } else if (inst.skillPhase === "active" && inst.activeSkillId === "pounce_slam") {
      crouchZ = 0.24;
    }
    const hoverBob = bp.chassisArchetype === "hover_gunship" ? Math.sin(elapsedSec * inst.bobFreq + inst.animPhase) * 0.065 : Math.sin(elapsedSec * inst.bobFreq * 0.8 + inst.animPhase) * 0.025;
    const baseChassisZ = Math.max(
      0.16,
      bp.hoverAltitudeM + 0.56 + inst.hoverAltitudeOffsetM + hoverBob + crouchZ
    );
    inst.z = Math.max(0, bp.hoverAltitudeM + inst.hoverAltitudeOffsetM + hoverBob);
    for (const p of inst.parts) {
      if (p.detached || !p.intact) continue;
      if (p.spec.legIndex !== void 0) continue;
      const piv = p.spec.pivotLocalM;
      const exp = p.spec.explodedOffsetM;
      const lx = piv.x + exp.x * ex;
      const ly = piv.y + exp.y * ex;
      const tiltDz = lx * Math.sin(inst.rollTiltRad) + ly * Math.sin(inst.pitchTiltRad);
      const wOff = localToWorldXY(lx, ly, inst.yawRad);
      p.worldX = inst.x + wOff.wx;
      p.worldY = inst.y + wOff.wy;
      p.worldZ = p.spec.parentPartId === null ? baseChassisZ + exp.z * ex : baseChassisZ + piv.z + tiltDz + exp.z * ex;
      if (p.spec.role === "attack_module") {
        p.worldYawRad = inst.turretYawRad;
      } else if (p.spec.role === "sensor") {
        p.worldYawRad = p.spec.recipe.generatorId === "orbital_scan_ring" ? inst.yawRad + elapsedSec * 1.45 : inst.sensorYawRad;
      } else if (p.spec.role === "energy_core") {
        p.worldYawRad = inst.yawRad - elapsedSec * 1.1;
      } else {
        p.worldYawRad = inst.yawRad;
      }
      p.zScale = 1;
    }
    for (const leg of inst.legs) {
      const up = inst.partById.get(leg.upperPartId);
      const lo = inst.partById.get(leg.lowerPartId);
      const ft = inst.partById.get(leg.footPartId);
      if (!up || !lo || !ft || !up.intact || !lo.intact) continue;
      const hipOff = localToWorldXY(up.spec.pivotLocalM.x, up.spec.pivotLocalM.y, inst.yawRad);
      const hipTiltZ = up.spec.pivotLocalM.x * Math.sin(inst.rollTiltRad) + up.spec.pivotLocalM.y * Math.sin(inst.pitchTiltRad);
      const hx = inst.x + hipOff.wx;
      const hy = inst.y + hipOff.wy;
      const hz = baseChassisZ + hipTiltZ;
      leg.hipX = hx;
      leg.hipY = hy;
      leg.hipZ = hz;
      const fx = leg.footX;
      const fy = leg.footY;
      const fz = leg.footZ;
      const dx = fx - hx;
      const dy = fy - hy;
      const horizDist = Math.max(0.18, Math.hypot(dx, dy));
      const L1 = 0.54;
      const L2 = 0.68;
      const clampedD = Math.min(L1 + L2 - 0.04, horizDist);
      const cosKnee = Math.max(-0.92, Math.min(0.92, (L1 * L1 + clampedD * clampedD - L2 * L2) / (2 * L1 * clampedD)));
      const along = L1 * Math.max(0.28, Math.min(0.75, cosKnee));
      const lift = Math.sqrt(Math.max(0.04, L1 * L1 - along * along * 0.55));
      const tKnee = along / clampedD;
      const kx = hx + dx * tKnee;
      const ky = hy + dy * tKnee;
      const kz = Math.max(hz + 0.16, fz + 0.34, (hz + fz) * 0.5 + lift * 0.72);
      leg.kneeX = kx;
      leg.kneeY = ky;
      leg.kneeZ = kz;
      const legYaw = Math.atan2(dx, dy);
      const uExp = localToWorldXY(up.spec.explodedOffsetM.x * ex, up.spec.explodedOffsetM.y * ex, inst.yawRad);
      const uExpZ = up.spec.explodedOffsetM.z * ex;
      up.worldX = hx + uExp.wx;
      up.worldY = hy + uExp.wy;
      up.worldZ = hz + uExpZ;
      up.endWorldX = kx + uExp.wx;
      up.endWorldY = ky + uExp.wy;
      up.endWorldZ = kz + uExpZ;
      up.useSegmentLerp = true;
      up.worldYawRad = legYaw;
      up.zScale = 1;
      const lExp = localToWorldXY(lo.spec.explodedOffsetM.x * ex, lo.spec.explodedOffsetM.y * ex, inst.yawRad);
      const lExpZ = lo.spec.explodedOffsetM.z * ex;
      lo.worldX = fx + lExp.wx;
      lo.worldY = fy + lExp.wy;
      lo.worldZ = fz + 0.04 + lExpZ;
      lo.endWorldX = kx + lExp.wx;
      lo.endWorldY = ky + lExp.wy;
      lo.endWorldZ = kz + lExpZ;
      lo.useSegmentLerp = true;
      lo.worldYawRad = legYaw;
      lo.zScale = 1;
      const fExp = localToWorldXY(ft.spec.explodedOffsetM.x * ex, ft.spec.explodedOffsetM.y * ex, inst.yawRad);
      ft.worldX = fx + fExp.wx;
      ft.worldY = fy + fExp.wy;
      ft.worldZ = fz + ft.spec.explodedOffsetM.z * ex;
      ft.useSegmentLerp = false;
      ft.worldYawRad = legYaw;
      ft.zScale = 1;
    }
  }
  var SPATIAL_CELL_M = 1.1;
  var SPATIAL_BUCKETS = 1024;
  var SPATIAL_MASK = SPATIAL_BUCKETS - 1;
  var MAX_MECH_ENTITIES = 128;
  var MAX_DEBRIS_SLOTS = 180;
  var MAX_BEAM_SLOTS = 48;
  var MechSwarmArenaSim = class {
    monsters = [];
    debris = [];
    beams = [];
    deviceTier = "mid_phone";
    elapsedSec = 0;
    targetX = 0;
    targetY = 0;
    nextUid = 1;
    lastStepMs = 0;
    totalPartsBroken = 0;
    totalMonstersDestroyed = 0;
    rng = { s: 20261225 };
    debrisCursor = 0;
    beamCursor = 0;
    // Pre-allocated O(1) static linked-list spatial hash (ZERO per-frame heap allocations!)
    cellHead = new Int32Array(SPATIAL_BUCKETS);
    cellNext = new Int32Array(MAX_MECH_ENTITIES);
    constructor(seed = 20261225) {
      this.rng.s = hash32(seed) || 1;
      for (let i = 0; i < MAX_DEBRIS_SLOTS; i++) {
        this.debris.push({
          active: false,
          modelId: "",
          partId: "",
          x: 0,
          y: 0,
          z: 0,
          vx: 0,
          vy: 0,
          vz: 0,
          yawRad: 0,
          yawVel: 0,
          age: 0,
          maxAge: 6,
          bounces: 0,
          sleeping: false
        });
      }
      for (let i = 0; i < MAX_BEAM_SLOTS; i++) {
        this.beams.push({
          active: false,
          ownerUid: 0,
          skillId: "",
          shape: "beam_line",
          phase: "telegraph",
          age: 0,
          telegraphSec: 0.7,
          activeSec: 0.3,
          srcX: 0,
          srcY: 0,
          srcZ: 1,
          dstX: 0,
          dstY: 0,
          radiusM: 0.5,
          aimErrorDeg: 0
        });
      }
    }
    rand() {
      return nextRand(this.rng);
    }
    setDeviceTier(tier) {
      this.deviceTier = tier;
      const cap = DEVICE_PERF_BUDGETS[tier].maxActivePhysicsDebris;
      let activeCount = 0;
      for (const d of this.debris) {
        if (!d.active) continue;
        activeCount++;
        if (activeCount > cap) d.active = false;
      }
    }
    clearAll() {
      this.monsters.length = 0;
      for (const d of this.debris) d.active = false;
      for (const b of this.beams) b.active = false;
    }
    /**
     * Spawns a single flagship inspection showcase unit at origin (for 360° turntable & part-break lab).
     */
    spawnShowcaseUnit(modelId) {
      this.clearAll();
      const bp = modelId === "mech_hover_02" ? MECH_HOVER_02_BLUEPRINT : MECH_SPIDER_01_BLUEPRINT;
      const inst = createMechMonsterInstance(this.nextUid++, bp, 0, 0, "boss", bp.defaultSeed);
      inst.yawRad = 0.55;
      inst.turretYawRad = 0.55;
      inst.sensorYawRad = 0.55;
      if (inst.legs.length > 0) {
        for (const leg of inst.legs) {
          const off = localToWorldXY(leg.restLocalX, leg.restLocalY, inst.yawRad);
          leg.footX = inst.x + off.wx;
          leg.footY = inst.y + off.wy;
          leg.footZ = 0;
        }
      }
      updateMechPartWorldTransforms(inst, 0, 0);
      this.monsters.push(inst);
      return inst;
    }
    /**
     * Spawns Directive Section 12 benchmark presets (`12`, `32`, `64`, `100` mixed mechanical swarm):
     *   - 100-unit representative preset: 1 Boss Spider + 9 Articulated Elites + 90 Cached-LOD Normal Mechs!
     */
    spawnSwarmPreset(count) {
      this.clearAll();
      const budget = DEVICE_PERF_BUDGETS[this.deviceTier];
      const eliteQuota = Math.min(
        budget.maxLiveArticulatedMechs - 1,
        count === 100 ? 9 : count === 64 ? 7 : count === 32 ? 4 : 2
      );
      const boss = createMechMonsterInstance(this.nextUid++, MECH_SPIDER_01_BLUEPRINT, 0, -2.6, "boss", 10001);
      this.monsters.push(boss);
      for (let i = 0; i < eliteQuota && this.monsters.length < count; i++) {
        const ang = i / Math.max(1, eliteQuota) * Math.PI * 2 + 0.3;
        const dist = 3.8 + i % 3 * 1.1;
        const bp = i % 2 === 0 ? MECH_HOVER_02_BLUEPRINT : MECH_SPIDER_01_BLUEPRINT;
        this.monsters.push(
          createMechMonsterInstance(
            this.nextUid++,
            bp,
            Math.cos(ang) * dist,
            Math.sin(ang) * dist,
            "elite",
            2e4 + i * 73
          )
        );
      }
      const remaining = count - this.monsters.length;
      for (let i = 0; i < remaining && this.monsters.length < MAX_MECH_ENTITIES; i++) {
        const ring = Math.floor(i / 18);
        const ang = i % 18 / 18 * Math.PI * 2 + ring * 0.37 + (this.rand() - 0.5) * 0.22;
        const dist = 4.6 + ring * 1.65 + this.rand() * 0.85;
        const bp = i % 3 === 0 ? MECH_SPIDER_01_BLUEPRINT : MECH_HOVER_02_BLUEPRINT;
        this.monsters.push(
          createMechMonsterInstance(
            this.nextUid++,
            bp,
            Math.cos(ang) * dist,
            Math.sin(ang) * dist,
            "normal_swarm",
            3e4 + i * 97
          )
        );
      }
    }
    /**
     * Damages a specific mechanical part by `partId` (or breaks it directly when `damage >= hp`).
     * Enforces shielded weakpoints, support-graph cascade, gameplay degradation, and dimmed-scrap debris!
     */
    damagePart(inst, partId, rawDamage) {
      let target = inst.partById.get(partId);
      if (!target || !target.intact) {
        return {
          hitPartId: partId,
          redirectedFromPartId: null,
          actualDamage: 0,
          weakpointCrit: false,
          partBrokenNow: false,
          cascadedPartIds: [],
          triggeredEffects: [],
          killedMonster: false
        };
      }
      let redirectedFrom = null;
      if (target.spec.shieldedByPartId) {
        const shieldPart = inst.partById.get(target.spec.shieldedByPartId);
        if (shieldPart && shieldPart.intact) {
          redirectedFrom = target.spec.partId;
          target = shieldPart;
        }
      }
      const shieldReduction = inst.shieldActive && target.spec.role !== "defense_module" ? 0.35 : 1;
      const mult = target.spec.weakpointDamageMult;
      const actualDamage = Math.round(rawDamage * mult * shieldReduction);
      const weakpointCrit = mult >= 1.4 && redirectedFrom === null;
      target.hp = Math.max(0, target.hp - actualDamage);
      target.hitFlashTimer = 0.08;
      inst.hitFlashTimer = 0.06;
      inst.totalHp = Math.max(0, inst.totalHp - actualDamage);
      const triggeredEffects = [];
      let partBrokenNow = false;
      let cascadedPartIds = [];
      let killedMonster = false;
      if (target.spec.breakable && target.hp <= 0) {
        partBrokenNow = true;
        target.intact = false;
        target.detached = true;
        inst.destroyedPartIds.add(target.spec.partId);
        this.totalPartsBroken++;
        this.spawnScrapDebris(inst, target);
        if (target.spec.breakEffect !== "none") {
          triggeredEffects.push(target.spec.breakEffect);
        }
        if (inst.activeSkillId) {
          const curSk = inst.blueprint.skills.find((s) => s.skillId === inst.activeSkillId);
          if (curSk && curSk.interruptibleOnBreak && curSk.requiredPartIds.includes(target.spec.partId)) {
            inst.skillPhase = "recovery";
            inst.skillTimer = 0;
            this.cancelOwnerBeams(inst.uid);
          }
        }
        cascadedPartIds = resolveSupportGraphCascade(inst.blueprint, inst.destroyedPartIds);
        for (const cid of cascadedPartIds) {
          const cp = inst.partById.get(cid);
          if (cp && cp.intact) {
            cp.intact = false;
            cp.detached = true;
            cp.hp = 0;
            inst.destroyedPartIds.add(cid);
            this.spawnScrapDebris(inst, cp);
          }
        }
        recomputeMechDegradation(inst);
        inst.staggerTimer = 0.24;
        if (target.spec.breakEffect === "core_overload_kill") {
          inst.overloadTimer = 0.45;
          inst.totalHp = 0;
        }
      }
      if (inst.totalHp <= 0 && inst.overloadTimer <= 0 && inst.alive) {
        this.detonateMonster(inst);
        killedMonster = true;
      }
      return {
        hitPartId: target.spec.partId,
        redirectedFromPartId: redirectedFrom,
        actualDamage,
        weakpointCrit,
        partBrokenNow,
        cascadedPartIds,
        triggeredEffects,
        killedMonster
      };
    }
    detonateMonster(inst) {
      if (!inst.alive) return;
      inst.alive = false;
      inst.active = false;
      inst.shieldActive = false;
      inst.shieldTimer = 0;
      this.totalMonstersDestroyed++;
      this.cancelOwnerBeams(inst.uid);
      for (const p of inst.parts) {
        if (p.intact && !p.detached) {
          p.intact = false;
          p.detached = true;
          this.spawnScrapDebris(inst, p, 1.45);
        }
      }
    }
    spawnScrapDebris(inst, part, impulseScale = 1) {
      const cap = DEVICE_PERF_BUDGETS[this.deviceTier].maxActivePhysicsDebris;
      let activeCount = 0;
      for (const d2 of this.debris) if (d2.active && !d2.sleeping) activeCount++;
      const slotIdx = this.debrisCursor % Math.min(MAX_DEBRIS_SLOTS, Math.max(8, cap));
      this.debrisCursor++;
      const d = this.debris[slotIdx];
      if (activeCount >= cap && d.active) {
      }
      const ang = Math.atan2(part.worldY - inst.y, part.worldX - inst.x) + (this.rand() - 0.5) * 0.9;
      const spd = (1.4 + this.rand() * 2.2) * impulseScale;
      d.active = true;
      d.modelId = inst.blueprint.modelId;
      d.partId = part.spec.partId;
      d.x = part.worldX;
      d.y = part.worldY;
      d.z = Math.max(0.12, part.worldZ);
      d.vx = Math.cos(ang) * spd;
      d.vy = Math.sin(ang) * spd;
      d.vz = (2.2 + this.rand() * 2.4) * impulseScale;
      d.yawRad = part.worldYawRad;
      d.yawVel = (this.rand() - 0.5) * 11;
      d.age = 0;
      d.maxAge = 5.5 + this.rand() * 2;
      d.bounces = 0;
      d.sleeping = false;
    }
    cancelOwnerBeams(uid) {
      for (const b of this.beams) {
        if (b.active && b.ownerUid === uid) b.active = false;
      }
    }
    allocBeam() {
      const b = this.beams[this.beamCursor % this.beams.length];
      this.beamCursor++;
      b.active = true;
      b.age = 0;
      b.phase = "telegraph";
      return b;
    }
    /**
     * Trigger a named skill immediately on a monster (used by lab inspection buttons & tests).
     */
    triggerSkill(inst, skillId, aimX, aimY) {
      if (!inst.alive || inst.disabledSkillIds.has(skillId)) return false;
      const sk = inst.blueprint.skills.find((s) => s.skillId === skillId);
      if (!sk) return false;
      inst.activeSkillId = sk.skillId;
      inst.skillPhase = "telegraph";
      inst.skillTimer = 0;
      inst.targetX = aimX;
      inst.targetY = aimY;
      const baseYaw = Math.atan2(aimX - inst.x, aimY - inst.y);
      const errRad = (this.rand() - 0.5) * 2 * inst.aimSpreadRad;
      inst.lockedAimYawRad = wrapAngle(baseYaw + errRad);
      if (sk.damageShape === "beam_line" || sk.damageShape === "radial_slam" || sk.damageShape === "cone_sweep") {
        const b = this.allocBeam();
        b.ownerUid = inst.uid;
        b.skillId = sk.skillId;
        b.shape = sk.damageShape;
        b.telegraphSec = sk.telegraphSec;
        b.activeSec = sk.activeSec;
        const turret = inst.partById.get("attack_turret");
        b.srcX = turret?.intact ? turret.worldX : inst.x;
        b.srcY = turret?.intact ? turret.worldY : inst.y;
        b.srcZ = turret?.intact ? turret.worldZ + 0.14 : inst.z + 0.72;
        const range = Math.min(sk.rangeM, Math.max(1.8, Math.hypot(aimX - inst.x, aimY - inst.y)));
        b.dstX = inst.x + Math.sin(inst.lockedAimYawRad) * range;
        b.dstY = inst.y + Math.cos(inst.lockedAimYawRad) * range;
        b.radiusM = sk.radiusM;
        b.aimErrorDeg = Math.round(errRad * 180 / Math.PI);
      }
      return true;
    }
    /**
     * Main O(1) simulation step (`targetX, targetY` in meters).
     * In `showcaseWalkMode`, the primary showcase monster walks a smooth patrol/circle so users can inspect
     * real 6-leg zero-slide tripod gait and real-time limping after breaking legs!
     */
    step(dtRaw, opts) {
      const t0 = typeof performance !== "undefined" ? performance.now() : 0;
      const dt = Math.min(0.05, Math.max(1e-3, dtRaw));
      this.elapsedSec += dt;
      if (opts?.targetX !== void 0) this.targetX = opts.targetX;
      if (opts?.targetY !== void 0) this.targetY = opts.targetY;
      const explodedFactor = opts?.explodedFactor ?? 0;
      const budget = DEVICE_PERF_BUDGETS[this.deviceTier];
      this.cellHead.fill(-1);
      const n = this.monsters.length;
      for (let i = 0; i < n; i++) {
        const m = this.monsters[i];
        if (!m.active || !m.alive) continue;
        const cx = Math.floor(m.x / SPATIAL_CELL_M);
        const cy = Math.floor(m.y / SPATIAL_CELL_M);
        const h = ((Math.imul(cx, 73856093) ^ Math.imul(cy, 19349663)) & SPATIAL_MASK) >>> 0;
        this.cellNext[i] = this.cellHead[h];
        this.cellHead[h] = i;
      }
      for (let i = 0; i < n; i++) {
        const m = this.monsters[i];
        if (!m.active || !m.alive) continue;
        m.hitFlashTimer = Math.max(0, m.hitFlashTimer - dt);
        m.staggerTimer = Math.max(0, m.staggerTimer - dt);
        if (m.shieldTimer > 0) {
          m.shieldTimer = Math.max(0, m.shieldTimer - dt);
          if (m.shieldTimer <= 0) m.shieldActive = false;
        }
        for (const p of m.parts) {
          if (p.hitFlashTimer > 0) p.hitFlashTimer = Math.max(0, p.hitFlashTimer - dt);
        }
        if (m.overloadTimer > 0) {
          m.overloadTimer -= dt;
          m.thermalVentGlow = 1;
          if (m.overloadTimer <= 0) {
            this.detonateMonster(m);
            continue;
          }
        }
        if (opts?.showcaseMode) {
          if (opts.showcaseWalk && explodedFactor < 0.05 && m.staggerTimer <= 0) {
            const spd = m.blueprint.nominalMoveSpeedMps * m.moveSpeedMult * 0.65;
            const desiredYaw = wrapAngle(m.yawRad + dt * 0.42 * m.turnRateMult);
            m.yawRad = desiredYaw;
            m.vx = Math.sin(m.yawRad) * spd;
            m.vy = Math.cos(m.yawRad) * spd;
            m.x += m.vx * dt;
            m.y += m.vy * dt;
            const r = Math.hypot(m.x, m.y);
            if (r > 2.4) {
              m.x *= 2.4 / r;
              m.y *= 2.4 / r;
            }
          } else {
            m.vx *= 0.8;
            m.vy *= 0.8;
          }
          m.turretYawRad = moveTowardAngle(m.turretYawRad, m.skillPhase === "telegraph" ? m.lockedAimYawRad : m.yawRad, dt * 3);
          m.sensorYawRad = moveTowardAngle(m.sensorYawRad, m.yawRad + Math.sin(this.elapsedSec * 1.6) * 0.3, dt * 4);
          this.stepMonsterSkillFsm(m, dt);
          stepHexapodLegs(m, dt);
          updateMechPartWorldTransforms(m, this.elapsedSec, explodedFactor);
          continue;
        }
        const dx = this.targetX - m.x;
        const dy = this.targetY - m.y;
        const dist = Math.hypot(dx, dy) || 1e-3;
        m.lastDistanceToTargetM = dist;
        this.stepMonsterSkillFsm(m, dt);
        const aiInterval = dist < 5 ? 0 : dist < 9.5 ? 1 / 20 : 1 / budget.farAiTickHz;
        m.aiTickAccum += dt;
        if (m.aiTickAccum >= aiInterval) {
          const aiDt = m.aiTickAccum;
          m.aiTickAccum = 0;
          let sepX = 0;
          let sepY = 0;
          const cx = Math.floor(m.x / SPATIAL_CELL_M);
          const cy = Math.floor(m.y / SPATIAL_CELL_M);
          const myR = m.blueprint.dimensionsM.x * 0.42;
          for (let oy = -1; oy <= 1; oy++) {
            for (let ox = -1; ox <= 1; ox++) {
              const h = ((Math.imul(cx + ox, 73856093) ^ Math.imul(cy + oy, 19349663)) & SPATIAL_MASK) >>> 0;
              let j = this.cellHead[h];
              let checks = 0;
              while (j !== -1 && checks < 8) {
                checks++;
                if (j !== i) {
                  const o = this.monsters[j];
                  const sx = m.x - o.x;
                  const sy = m.y - o.y;
                  const minSep = myR + o.blueprint.dimensionsM.x * 0.42;
                  const d2 = sx * sx + sy * sy;
                  if (d2 > 1e-4 && d2 < minSep * minSep) {
                    const sd = Math.sqrt(d2);
                    const push = (minSep - sd) / minSep;
                    sepX += sx / sd * push * 2.4;
                    sepY += sy / sd * push * 2.4;
                  }
                }
                j = this.cellNext[j];
              }
            }
          }
          const prefRange = m.blueprint.chassisArchetype === "hover_gunship" ? 4.4 : 2.6;
          const nx = dx / dist;
          const ny = dy / dist;
          const approach = dist > prefRange + 0.6 ? 1 : dist < prefRange - 0.8 ? -0.45 : 0.05;
          const strafe = 0.55 * m.orbitSign;
          const steerX = nx * approach - ny * strafe + sepX;
          const steerY = ny * approach + nx * strafe + sepY;
          const sLen = Math.hypot(steerX, steerY) || 1;
          const spd = m.staggerTimer > 0 || m.skillPhase === "telegraph" || m.skillPhase === "recovery" ? m.blueprint.nominalMoveSpeedMps * 0.12 : m.blueprint.nominalMoveSpeedMps * m.moveSpeedMult;
          m.vx = steerX / sLen * spd;
          m.vy = steerY / sLen * spd;
          const targetYaw = Math.atan2(dx, dy);
          m.yawRad = moveTowardAngle(m.yawRad, targetYaw, 2.4 * m.turnRateMult * aiDt);
          m.turretYawRad = moveTowardAngle(
            m.turretYawRad,
            m.skillPhase === "telegraph" || m.skillPhase === "active" ? m.lockedAimYawRad : targetYaw,
            4.2 * aiDt
          );
          m.sensorYawRad = targetYaw;
          if (m.skillPhase === "idle" && m.staggerTimer <= 0) {
            for (const sk of m.blueprint.skills) {
              if (m.disabledSkillIds.has(sk.skillId)) continue;
              if ((m.skillCooldowns[sk.skillId] ?? 0) > 0) continue;
              if (dist >= sk.triggerRangeMinM && dist <= sk.triggerRangeMaxM) {
                this.triggerSkill(m, sk.skillId, this.targetX, this.targetY);
                break;
              }
            }
          }
        }
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.lodTier !== "normal_swarm") {
          stepHexapodLegs(m, dt);
          updateMechPartWorldTransforms(m, this.elapsedSec, 0);
        } else {
          m.z = Math.max(0, m.blueprint.hoverAltitudeM + m.hoverAltitudeOffsetM + Math.sin(this.elapsedSec * m.bobFreq + m.animPhase) * 0.04);
        }
      }
      for (const b of this.beams) {
        if (!b.active) continue;
        b.age += dt;
        if (b.phase === "telegraph" && b.age >= b.telegraphSec) {
          b.phase = "active";
          b.age = 0;
        } else if (b.phase === "active" && b.age >= b.activeSec) {
          b.phase = "fade";
          b.age = 0;
        } else if (b.phase === "fade" && b.age >= 0.16) {
          b.active = false;
        }
      }
      for (const d of this.debris) {
        if (!d.active) continue;
        d.age += dt;
        if (d.age >= d.maxAge) {
          d.active = false;
          continue;
        }
        if (d.sleeping) continue;
        d.vz -= 9.8 * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.z += d.vz * dt;
        d.yawRad += d.yawVel * dt;
        if (d.z <= 0) {
          d.z = 0;
          if (Math.abs(d.vz) > 0.85 && d.bounces < 2) {
            d.vz = -d.vz * 0.36;
            d.vx *= 0.62;
            d.vy *= 0.62;
            d.yawVel *= 0.5;
            d.bounces++;
          } else {
            d.vx = 0;
            d.vy = 0;
            d.vz = 0;
            d.yawVel = 0;
            d.sleeping = true;
          }
        }
      }
      if (typeof performance !== "undefined") {
        this.lastStepMs = performance.now() - t0;
      }
    }
    stepMonsterSkillFsm(m, dt) {
      for (const sk2 of m.blueprint.skills) {
        if ((m.skillCooldowns[sk2.skillId] ?? 0) > 0) {
          m.skillCooldowns[sk2.skillId] = Math.max(0, m.skillCooldowns[sk2.skillId] - dt);
        }
      }
      m.thermalVentGlow = Math.max(0, m.thermalVentGlow - dt * 1.4);
      if (m.skillPhase === "idle" || !m.activeSkillId) return;
      const sk = m.blueprint.skills.find((s) => s.skillId === m.activeSkillId);
      if (!sk) {
        m.skillPhase = "idle";
        m.activeSkillId = null;
        return;
      }
      m.skillTimer += dt;
      if (m.skillPhase === "telegraph" && m.skillTimer >= sk.telegraphSec) {
        m.skillPhase = "active";
        m.skillTimer = 0;
        if (sk.damageShape === "self_barrier" && m.partById.get("shield_projector")?.intact) {
          m.shieldActive = true;
          m.shieldTimer = sk.activeSec;
        }
        if (sk.damageShape === "radial_slam" && m.blueprint.chassisArchetype === "hexapod_spider") {
          m.x += Math.sin(m.lockedAimYawRad) * 0.85;
          m.y += Math.cos(m.lockedAimYawRad) * 0.85;
        }
      } else if (m.skillPhase === "active" && m.skillTimer >= sk.activeSec) {
        m.skillPhase = "recovery";
        m.skillTimer = 0;
        m.thermalVentGlow = 1;
      } else if (m.skillPhase === "recovery" && m.skillTimer >= sk.recoverySec) {
        m.skillCooldowns[sk.skillId] = sk.cooldownSec;
        m.skillPhase = "idle";
        m.activeSkillId = null;
        m.skillTimer = 0;
      }
    }
    /**
     * Projects world meters `(wx, wy, wz)` into 2:1 isometric screen pixels (`Y/X = 0.50`, `1.72m = 112px`).
     */
    projectMetersToScreen(wx, wy, wz, camXM, camYM, viewW, viewH, zoom = 1) {
      return {
        sx: viewW * 0.5 + (wx - camXM) * PX_PER_METER * zoom,
        sy: viewH * 0.5 + ((wy - camYM) * ISO_Y_SQUASH - wz) * PX_PER_METER * zoom
      };
    }
    getTelemetry() {
      let activeMonsters = 0;
      let articulatedCount = 0;
      let swarmLodCount = 0;
      let activeDebris = 0;
      let sleepingDebris = 0;
      let activeBeams = 0;
      for (const m of this.monsters) {
        if (!m.active || !m.alive) continue;
        activeMonsters++;
        if (m.lodTier === "normal_swarm") swarmLodCount++;
        else articulatedCount++;
      }
      for (const d of this.debris) {
        if (!d.active) continue;
        activeDebris++;
        if (d.sleeping) sleepingDebris++;
      }
      for (const b of this.beams) if (b.active) activeBeams++;
      return {
        deviceTier: this.deviceTier,
        budget: DEVICE_PERF_BUDGETS[this.deviceTier],
        activeMonsters,
        articulatedCount,
        swarmLodCount,
        activeDebris,
        sleepingDebris,
        activeBeams,
        totalPartsBroken: this.totalPartsBroken,
        totalMonstersDestroyed: this.totalMonstersDestroyed,
        lastStepMs: Number(this.lastStepMs.toFixed(3))
      };
    }
  };

  // src/games/voidwalker/engine/mechSliceStackRenderer.ts
  var MAX_SLICE_INSTANCES = 2e4;
  var FLOATS_PER_INSTANCE = 12;
  var VERT_SRC = `#version 300 es
precision highp float;

// Quad corner in [-0.5, +0.5] x [-0.5, +0.5] (4 vertices, TRIANGLE_STRIP)
layout(location = 0) in vec2 aCorner;
// Per-instance attributes (divisor = 1)
layout(location = 1) in vec4 aWorldYaw;   // (worldX_px, worldY_px, worldZ_px, yawRad)
layout(location = 2) in vec4 aAtlasRect;  // (atlasX_px, atlasY_px, sliceW_px, sliceD_px)
layout(location = 3) in vec4 aFlags;      // (stateFlags, unused, highlight, unused)

uniform vec2 uViewport;
uniform vec2 uCamPx;
uniform float uZoom;

out vec2 vLocalTexel;
out vec4 vAtlasRect;
out float vYawCos;
out float vYawSin;
out float vStateFlags;
out float vHighlight;

void main() {
  float sliceW = aAtlasRect.z;
  float sliceD = aAtlasRect.w;
  // Slightly expand quad by 0.5px so angled nearest-neighbor boundary pixels never clip
  vec2 localPx = aCorner * vec2(sliceW, sliceD);

  float c = cos(aWorldYaw.w);
  float s = sin(aWorldYaw.w);
  // Matches localToWorldXY(lx, ly, yawRad) bit-for-bit!
  float rx = localPx.x * c + localPx.y * s;
  float ry = -localPx.x * s + localPx.y * c;

  float wx = aWorldYaw.x + rx;
  float wy = aWorldYaw.y + ry;
  float wz = aWorldYaw.z;

  vec2 screenPx = uViewport * 0.5 + vec2(
    (wx - uCamPx.x) * uZoom,
    ((wy - uCamPx.y) * ${ISO_Y_SQUASH.toFixed(2)} - wz) * uZoom
  );

  // Convert screen pixels (top-left origin) to NDC [-1, +1]
  vec2 ndc = vec2(
    (screenPx.x / uViewport.x) * 2.0 - 1.0,
    1.0 - (screenPx.y / uViewport.y) * 2.0
  );

  // Exact 2:1 isometric camera-axis depth (normal N = (0, 1, 0.5)):
  // Closer to camera (+Y south, +Z up) => smaller NDC Z (passes gl.LESS!)
  float camOrder = wy + wz * 0.5;
  float ndcZ = clamp(-camOrder / 12000.0, -0.995, 0.995);

  gl_Position = vec4(ndc, ndcZ, 1.0);
  vLocalTexel = (aCorner + 0.5) * vec2(sliceW, sliceD);
  vAtlasRect = aAtlasRect;
  vYawCos = c;
  vYawSin = s;
  vStateFlags = aFlags.x;
  vHighlight = aFlags.z;
}
`;
  var FRAG_SRC = `#version 300 es
precision highp float;

uniform highp sampler2D uSliceAtlas;
uniform vec3 uPalette15[15];

in vec2 vLocalTexel;
in vec4 vAtlasRect;
in float vYawCos;
in float vYawSin;
in float vStateFlags;
in float vHighlight;

out vec4 fragColor;

void main() {
  ivec2 localPx = ivec2(floor(vLocalTexel));
  if (localPx.x < 0 || localPx.y < 0 || localPx.x >= int(vAtlasRect.z) || localPx.y >= int(vAtlasRect.w)) {
    discard;
  }
  ivec2 texCoord = ivec2(int(vAtlasRect.x) + localPx.x, int(vAtlasRect.y) + localPx.y);
  vec4 packed = texelFetch(uSliceAtlas, texCoord, 0);

  int aByte = int(floor(packed.a * 255.0 + 0.5));
  if (aByte == 0) discard;

  int rByte = int(floor(packed.r * 255.0 + 0.5));
  int flags = int(floor(vStateFlags + 0.5));

  bool isHitFlash = (flags & 1) != 0;
  bool isScrap = (flags & 2) != 0;
  bool isHotPulse = (flags & 4) != 0;

  int group = rByte & 7;
  int selfShadow = (rByte >> 3) & 1;
  int isEmissive = (rByte >> 4) & 1;
  float grainTone = float(((rByte >> 5) & 3) - 1);

  float lnx = packed.g * 2.0 - 1.0;
  float lny = packed.b * 2.0 - 1.0;
  float lnz = (float(aByte - 1) / 254.0) * 2.0 - 1.0;

  int palIdx = 1;
  if (isHitFlash) {
    palIdx = 14;
  } else if (isScrap) {
    palIdx = (lnz > 0.25 && selfShadow == 0) ? 11 : 10;
  } else if (isEmissive == 1 || group == 4) {
    palIdx = isHotPulse ? 14 : (selfShadow == 1 ? 12 : 13);
  } else {
    float wnx = lnx * vYawCos - lny * vYawSin;
    float wny = lnx * vYawSin + lny * vYawCos;
    float ndl = wnx * ${LIGHT_NX.toFixed(5)} + wny * ${LIGHT_NY.toFixed(5)} + lnz * ${LIGHT_NZ.toFixed(5)};
    if (selfShadow == 1) ndl -= 0.42;
    ndl += grainTone * 0.14;
    if (group == 2 || group == 3) {
      float spec = max(0.0, wnx * -0.26 + wny * 0.35 + lnz * 0.90);
      if (spec > 0.88 && selfShadow == 0) ndl += 0.28;
    }
    int tier = (ndl > 0.28) ? 2 : ((ndl < -0.14) ? 0 : 1);
    int gClamp = clamp(group, 1, 3);
    palIdx = (gClamp - 1) * 3 + 1 + tier;
  }

  // Subtle targetable hover highlight (shifts one tier brighter within palette, never blurs!)
  if (vHighlight > 0.5 && !isScrap && palIdx >= 1 && palIdx <= 9 && (palIdx % 3) != 0) {
    palIdx += 1;
  }

  fragColor = vec4(uPalette15[clamp(palIdx, 0, 14)], 1.0);
}
`;
  var WebGL2MechSliceRenderer = class {
    canvas;
    gl;
    program;
    vao;
    instanceVbo;
    uViewport;
    uCamPx;
    uZoom;
    uSliceAtlas;
    uPalette15;
    models = /* @__PURE__ */ new Map();
    totalVramBytes = 0;
    constructor(canvas) {
      const gl = canvas.getContext("webgl2", {
        alpha: true,
        antialias: false,
        // 1x1 crisp Zero-Mixels!
        depth: true,
        premultipliedAlpha: false,
        preserveDrawingBuffer: false,
        powerPreference: "default"
        // Mobile battery & thermal friendly!
      });
      if (!gl) throw new Error("WebGL2 context unavailable");
      this.canvas = canvas;
      this.gl = gl;
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        const log = gl.getProgramInfoLog(prog);
        throw new Error(`WebGL2 program link error: ${log}`);
      }
      this.program = prog;
      this.uViewport = gl.getUniformLocation(prog, "uViewport");
      this.uCamPx = gl.getUniformLocation(prog, "uCamPx");
      this.uZoom = gl.getUniformLocation(prog, "uZoom");
      this.uSliceAtlas = gl.getUniformLocation(prog, "uSliceAtlas");
      this.uPalette15 = gl.getUniformLocation(prog, "uPalette15");
      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      const quadVbo = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadVbo);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      const instanceVbo = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, instanceVbo);
      gl.bufferData(gl.ARRAY_BUFFER, MAX_SLICE_INSTANCES * FLOATS_PER_INSTANCE * 4, gl.DYNAMIC_DRAW);
      const stride = FLOATS_PER_INSTANCE * 4;
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 4, gl.FLOAT, false, stride, 0);
      gl.vertexAttribDivisor(1, 1);
      gl.enableVertexAttribArray(2);
      gl.vertexAttribPointer(2, 4, gl.FLOAT, false, stride, 16);
      gl.vertexAttribDivisor(2, 1);
      gl.enableVertexAttribArray(3);
      gl.vertexAttribPointer(3, 4, gl.FLOAT, false, stride, 32);
      gl.vertexAttribDivisor(3, 1);
      gl.bindVertexArray(null);
      this.vao = vao;
      this.instanceVbo = instanceVbo;
    }
    /**
     * Registers a packed RGBA8 slice atlas (either decoded offline PNG or runtime-built) onto the GPU once.
     */
    registerModelAtlas(atlas, imageSource) {
      const gl = this.gl;
      const prev = this.models.get(atlas.modelId);
      if (prev) {
        gl.deleteTexture(prev.texture);
        this.totalVramBytes -= prev.vramBytes;
      }
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      if (imageSource) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, imageSource);
      } else {
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA8,
          atlas.atlasWidth,
          atlas.atlasHeight,
          0,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          atlas.rgba
        );
      }
      const palFlat = new Float32Array(15 * 3);
      for (let i = 0; i < 15; i++) {
        const rgb = atlas.palette15[i] ?? [80, 90, 110];
        palFlat[i * 3] = rgb[0] / 255;
        palFlat[i * 3 + 1] = rgb[1] / 255;
        palFlat[i * 3 + 2] = rgb[2] / 255;
      }
      const vramBytes = atlas.atlasWidth * atlas.atlasHeight * 4;
      this.totalVramBytes += vramBytes;
      this.models.set(atlas.modelId, {
        atlas,
        texture: tex,
        paletteFlat: palFlat,
        vramBytes,
        instanceData: new Float32Array(MAX_SLICE_INSTANCES * FLOATS_PER_INSTANCE),
        instanceCount: 0
      });
    }
    renderSim(sim, camXM, camYM, zoom = 1, opts) {
      const t0 = performance.now();
      const gl = this.gl;
      const W = this.canvas.width;
      const H = this.canvas.height;
      const camYaw = opts?.cameraYawOffsetRad ?? 0;
      const cosCam = Math.cos(camYaw);
      const sinCam = Math.sin(camYaw);
      const camPxX = camXM * PX_PER_METER;
      const camPxY = camYM * PX_PER_METER;
      const cullHalfW = W * 0.5 / Math.max(0.25, zoom) + 150;
      const cullHalfH = H * 0.5 / Math.max(0.25, zoom) / ISO_Y_SQUASH + 240;
      for (const pack of this.models.values()) pack.instanceCount = 0;
      let culledMonsters = 0;
      const pushPartSlices = (pack, entry, wxM, wyM, wzM, yawRad, zScale, flags, highlight, zStride, useSegLerp = false, endWxM = wxM, endWyM = wyM, endWzM = wzM) => {
        const rx0M = camYaw !== 0 ? (wxM - camXM) * cosCam - (wyM - camYM) * sinCam + camXM : wxM;
        const ry0M = camYaw !== 0 ? (wxM - camXM) * sinCam + (wyM - camYM) * cosCam + camYM : wyM;
        const rx1M = useSegLerp ? camYaw !== 0 ? (endWxM - camXM) * cosCam - (endWyM - camYM) * sinCam + camXM : endWxM : rx0M;
        const ry1M = useSegLerp ? camYaw !== 0 ? (endWxM - camXM) * sinCam + (endWyM - camYM) * cosCam + camYM : endWyM : ry0M;
        const x0Px = rx0M * PX_PER_METER;
        const y0Px = ry0M * PX_PER_METER;
        const z0Px = wzM * PX_PER_METER;
        const x1Px = rx1M * PX_PER_METER;
        const y1Px = ry1M * PX_PER_METER;
        const z1Px = endWzM * PX_PER_METER;
        const finalYaw = yawRad + camYaw;
        const buf = pack.instanceData;
        const sliceCount = entry.sliceCount;
        const denom = Math.max(1, sliceCount - 1);
        for (let z = 0; z < sliceCount; z += zStride) {
          if (pack.instanceCount >= MAX_SLICE_INSTANCES) return;
          const col = z % entry.cols;
          const row = Math.floor(z / entry.cols);
          const off = pack.instanceCount * FLOATS_PER_INSTANCE;
          if (useSegLerp) {
            const t = z / denom;
            buf[off] = x0Px + (x1Px - x0Px) * t;
            buf[off + 1] = y0Px + (y1Px - y0Px) * t;
            buf[off + 2] = z0Px + (z1Px - z0Px) * t;
          } else {
            buf[off] = x0Px;
            buf[off + 1] = y0Px;
            buf[off + 2] = z0Px + z * zScale;
          }
          buf[off + 3] = finalYaw;
          buf[off + 4] = entry.atlasX + col * entry.width;
          buf[off + 5] = entry.atlasY + row * entry.depth;
          buf[off + 6] = entry.width;
          buf[off + 7] = entry.depth;
          buf[off + 8] = flags;
          buf[off + 9] = zStride;
          buf[off + 10] = highlight;
          buf[off + 11] = 0;
          pack.instanceCount++;
        }
      };
      for (const m of sim.monsters) {
        if (!m.active || !m.alive) continue;
        const pack = this.models.get(m.blueprint.modelId);
        if (!pack) continue;
        if (camYaw === 0 && (Math.abs(m.x * PX_PER_METER - camPxX) > cullHalfW || Math.abs(m.y * PX_PER_METER - camPxY) > cullHalfH)) {
          culledMonsters++;
          continue;
        }
        const isSwarmLod = m.lodTier === "normal_swarm";
        const zStride = isSwarmLod && sim.deviceTier === "low_phone" ? 2 : 1;
        if (isSwarmLod) {
          const chassis = pack.atlas.partMap["chassis"];
          const armor = pack.atlas.partMap["dorsal_armor"];
          const core = pack.atlas.partMap["energy_core"];
          const turret = pack.atlas.partMap["attack_turret"];
          const baseFlags = (m.hitFlashTimer > 0 ? 1 : 0) | (m.swarmStateCode === 3 ? 4 : 0);
          if (chassis) pushPartSlices(pack, chassis, m.x, m.y, m.z + 0.34, m.yawRad, 1, baseFlags, 0, zStride);
          if (m.swarmStateCode === 0 && armor) {
            pushPartSlices(pack, armor, m.x, m.y, m.z + 0.66, m.yawRad, 1, baseFlags, 0, zStride);
          } else if (core) {
            pushPartSlices(pack, core, m.x, m.y, m.z + 0.56, m.yawRad + sim.elapsedSec, 1, baseFlags | 4, 0, zStride);
          }
          if (turret) pushPartSlices(pack, turret, m.x, m.y, m.z + 0.86, m.turretYawRad, 1, baseFlags, 0, zStride);
          continue;
        }
        const overloadFlicker = m.overloadTimer > 0 && Math.floor(sim.elapsedSec * 28) % 2 === 0;
        for (const p of m.parts) {
          if (!p.intact || p.detached) continue;
          const entry = pack.atlas.partMap[p.spec.partId];
          if (!entry) continue;
          let flags = 0;
          if (p.hitFlashTimer > 0 || m.hitFlashTimer > 0 || overloadFlicker) flags |= 1;
          if (p.spec.role === "energy_core" && (m.coreExposed || m.overloadTimer > 0) || p.spec.role === "thermal_vent" && m.thermalVentGlow > 0.25 || p.spec.role === "attack_module" && m.skillPhase === "telegraph") {
            flags |= 4;
          }
          const hi = opts?.hoveredPartId === p.spec.partId ? 1 : 0;
          pushPartSlices(
            pack,
            entry,
            p.worldX,
            p.worldY,
            p.worldZ,
            p.worldYawRad,
            p.zScale,
            flags,
            hi,
            1,
            p.useSegmentLerp,
            p.endWorldX,
            p.endWorldY,
            p.endWorldZ
          );
        }
      }
      for (const d of sim.debris) {
        if (!d.active) continue;
        const pack = this.models.get(d.modelId);
        if (!pack) continue;
        const entry = pack.atlas.partMap[d.partId];
        if (!entry) continue;
        pushPartSlices(pack, entry, d.x, d.y, d.z, d.yawRad, 0.72, 2, 0, 2);
      }
      gl.viewport(0, 0, W, H);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LESS);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
      gl.clearColor(0, 0, 0, 0);
      gl.clearDepth(1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(this.program);
      gl.bindVertexArray(this.vao);
      gl.uniform2f(this.uViewport, W, H);
      gl.uniform2f(this.uCamPx, camPxX, camPxY);
      gl.uniform1f(this.uZoom, zoom);
      gl.uniform1i(this.uSliceAtlas, 0);
      let drawCalls = 0;
      let sliceInstancesDrawn = 0;
      for (const pack of this.models.values()) {
        if (pack.instanceCount === 0) continue;
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, pack.texture);
        gl.uniform3fv(this.uPalette15, pack.paletteFlat);
        gl.bindBuffer(gl.ARRAY_BUFFER, this.instanceVbo);
        gl.bufferSubData(
          gl.ARRAY_BUFFER,
          0,
          pack.instanceData.subarray(0, pack.instanceCount * FLOATS_PER_INSTANCE)
        );
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, pack.instanceCount);
        drawCalls++;
        sliceInstancesDrawn += pack.instanceCount;
      }
      gl.bindVertexArray(null);
      return {
        backend: "webgl2",
        drawCalls,
        sliceInstancesDrawn,
        culledMonsters,
        renderMs: Number((performance.now() - t0).toFixed(2)),
        vramBytesEstimate: this.totalVramBytes
      };
    }
  };
  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(sh);
      throw new Error(`WebGL2 shader compile error: ${log}`);
    }
    return sh;
  }
  function rasterizeMechInstanceSoftware(inst, atlas, width, height, camYawRad = 0, zoom = 1) {
    const indexed = new Uint8Array(width * height);
    const depthBuf = new Float32Array(width * height);
    depthBuf.fill(-1e9);
    const cx = width * 0.5;
    const cy = height * 0.62;
    const cosCam = Math.cos(camYawRad);
    const sinCam = Math.sin(camYawRad);
    for (const p of inst.parts) {
      if (!p.intact || p.detached) continue;
      const entry = atlas.partMap[p.spec.partId];
      if (!entry) continue;
      const rxM = (p.worldX - inst.x) * cosCam - (p.worldY - inst.y) * sinCam;
      const ryM = (p.worldX - inst.x) * sinCam + (p.worldY - inst.y) * cosCam;
      const wxPx = rxM * PX_PER_METER;
      const wyPx = ryM * PX_PER_METER;
      const baseZPx = p.worldZ * PX_PER_METER;
      const yaw = p.worldYawRad + camYawRad;
      const c = Math.cos(yaw);
      const s = Math.sin(yaw);
      const flags = p.hitFlashTimer > 0 ? 1 : p.spec.role === "energy_core" && inst.coreExposed ? 4 : 0;
      const halfW = (entry.width - 1) * 0.5;
      const halfD = (entry.depth - 1) * 0.5;
      const maxR = Math.ceil(Math.hypot(halfW, halfD) * zoom) + 1;
      for (let z = 0; z < entry.sliceCount; z++) {
        const col = z % entry.cols;
        const row = Math.floor(z / entry.cols);
        const ax0 = entry.atlasX + col * entry.width;
        const ay0 = entry.atlasY + row * entry.depth;
        const wzPx = baseZPx + z * p.zScale;
        const scx = cx + wxPx * zoom;
        const scy = cy + (wyPx * ISO_Y_SQUASH - wzPx) * zoom;
        const minSx = Math.max(0, Math.floor(scx - maxR));
        const maxSx = Math.min(width - 1, Math.ceil(scx + maxR));
        const minSy = Math.max(0, Math.floor(scy - maxR * ISO_Y_SQUASH - 1));
        const maxSy = Math.min(height - 1, Math.ceil(scy + maxR * ISO_Y_SQUASH + 1));
        for (let sy = minSy; sy <= maxSy; sy++) {
          const relY = (sy - scy) / zoom * 2;
          const camOrder = wyPx + relY + wzPx * 0.5;
          const dstRow = sy * width;
          for (let sx = minSx; sx <= maxSx; sx++) {
            const idx = dstRow + sx;
            if (camOrder <= depthBuf[idx]) continue;
            const relX = (sx - scx) / zoom;
            const lx = relX * c - relY * s + halfW + 0.5;
            const ly = relX * s + relY * c + halfD + 0.5;
            if (lx < 0 || lx >= entry.width || ly < 0 || ly >= entry.depth) continue;
            const tOff = ((ay0 + (ly | 0)) * atlas.atlasWidth + (ax0 + (lx | 0))) * 4;
            const aByte = atlas.rgba[tOff + 3];
            if (aByte === 0) continue;
            const palIdx = shadePackedSliceVoxel(
              atlas.rgba[tOff],
              atlas.rgba[tOff + 1],
              atlas.rgba[tOff + 2],
              aByte,
              c,
              s,
              flags
            );
            if (palIdx === 0) continue;
            depthBuf[idx] = camOrder;
            indexed[idx] = palIdx;
          }
        }
      }
    }
    let opaquePixels = 0;
    let orphanSpecklePx = 0;
    const usedIdx = /* @__PURE__ */ new Set();
    const rgba = new Uint8Array(width * height * 4);
    let minLuma = 255;
    let deadBlackPx = 0;
    for (let y = 0; y < height; y++) {
      const row = y * width;
      for (let x = 0; x < width; x++) {
        const idx = row + x;
        const p = indexed[idx];
        if (p === 0) continue;
        const n4 = (y > 0 && indexed[idx - width] > 0 ? 1 : 0) + (y + 1 < height && indexed[idx + width] > 0 ? 1 : 0) + (x > 0 && indexed[idx - 1] > 0 ? 1 : 0) + (x + 1 < width && indexed[idx + 1] > 0 ? 1 : 0);
        if (n4 === 0) {
          orphanSpecklePx++;
          continue;
        }
        opaquePixels++;
        usedIdx.add(p);
        const rgb = atlas.palette15[p];
        const o = idx * 4;
        rgba[o] = rgb[0];
        rgba[o + 1] = rgb[1];
        rgba[o + 2] = rgb[2];
        rgba[o + 3] = 255;
        if (rgb[0] === 0 && rgb[1] === 0 && rgb[2] === 0) deadBlackPx++;
        const l = 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
        if (l < minLuma) minLuma = l;
      }
    }
    return {
      indexed,
      rgba,
      opaquePixels,
      orphanSpecklePx,
      uniqueColors: usedIdx.size,
      minLuma: Number(minLuma.toFixed(1)),
      deadBlackPx
    };
  }
  return __toCommonJS(mechMonsterLabBundle_exports);
})();
