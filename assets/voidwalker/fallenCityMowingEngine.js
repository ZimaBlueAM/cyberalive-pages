"use strict";
var __VW_FALLEN_MOW__ = (() => {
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

  // src/games/voidwalker/engine/fallenCityMowingEngine.ts
  var fallenCityMowingEngine_exports = {};
  __export(fallenCityMowingEngine_exports, {
    FallenCityMowingEngine: () => FallenCityMowingEngine,
    GRAVITY_Z_PX: () => GRAVITY_Z_PX,
    ISO_Y_SQUASH: () => ISO_Y_SQUASH,
    computeAlienMuzzleWorldPos: () => computeAlienMuzzleWorldPos,
    projectWorldToScreen: () => projectWorldToScreen
  });

  // src/games/voidwalker/engine/alienSpriteStackMechs.ts
  var ALIEN_MECH_STATE_LABELS = Object.freeze({
    hover_idle: { cn: "\u4F4E\u7A7A\u60AC\u505C", fpsHint: "60fps \u5207\u7247\u5FAE\u6D6E", desc: "0 \u9AA8\u9ABC\u53CD\u91CD\u529B\u547C\u5438\u6D6E\u6C89 + \u72EC\u7ACB\u78C1\u73AF\u6162\u65CB" },
    move_glide: { cn: "\u4F4E\u7A7A\u8D34\u5730\u6ED1\u63A0", fpsHint: "\u5B9E\u901F\u5377\u5730", desc: "\u673A\u4F53\u5FAE\u503E\u8D34\u5730\u4F4E\u7A7A\u98DE\u884C\uFF0C\u5730\u9762\u6295\u5F71\u968F\u9AD8\u52A8\u6001\u7F29\u653E" },
    telegraph_charge: { cn: "\u9B42\u7CFB\u6162\u524D\u6447\u84C4\u80FD", fpsHint: "600\u2013850ms \u9884\u8B66", desc: "\u5916\u73AF/\u62A4\u76FE/\u5206\u8282\u5916\u6269\u505C\u987F\uFF0C\u6838\u5FC3\u5207\u6362\u70BD\u4EAE\u8FC7\u8F7D\u5207\u7247" },
    attack_burst: { cn: "\u7206\u53D1\u9F50\u5C04 / \u91CD\u538B", fpsHint: "\u5F3A\u540E\u5750\u56DE\u5F39", desc: "\u77AC\u95F4\u7206\u53D1\u51B2\u51FB\u4E0E\u58F3\u4F53\u8F74\u5411\u540E\u5750\u9707\u8361 + \u6563\u70ED\u7A97\u53E3" },
    phase2_overdrive: { cn: "\u4E8C\u9636\u6BB5\u8FC7\u70ED\u66B4\u8D70", fpsHint: "\u9AD8\u901F\u9006\u65CB", desc: "\u5168\u673A\u80FD\u91CF\u7F1D\u9699\u8FC7\u8F7D\u70B9\u4EAE\uFF0C\u5916\u73AF\u500D\u901F\u9006\u65CB\u538B\u8FEB" },
    hit_spark: { cn: "\u88AB\u51FB\u6253\u786C\u76F4", fpsHint: "60ms \u767D\u95EA\u540E\u4EF0", desc: "\u53D7\u51FB\u9AD8\u4EAE\u95EA\u767D + \u8F74\u5411\u5FAE\u9707\u56DE\u5F39\uFF0C\u89E6\u53D1\u706B\u82B1\u55B7\u5C04" },
    armor_break: { cn: "\u62A4\u7532\u51FB\u7834\u5265\u79BB", fpsHint: "\u5916\u73AF/\u62A4\u76FE\u5D29\u98DE", desc: "\u7834\u9632\u77AC\u95F4\u5916\u5C42\u78C1\u73AF/\u5723\u76FE/\u88C2\u74E3\u5F39\u98DE\u5265\u79BB\uFF0C\u9732\u51FA\u8FC7\u8F7D\u8106\u6838" },
    knockback_launch: { cn: "\u5F3A\u529B\u51FB\u98DE\u817E\u7A7A", fpsHint: "\u629B\u7269\u7EBF\u7FFB\u6EDA", desc: "\u6574\u673A\u79BB\u5730\u9AD8\u629B\u7FFB\u6EDA\u5E76\u5FAE\u6563\u5207\u7247\uFF0C\u843D\u5730\u89E6\u53D1\u9707\u5730\u53CD\u5F39" },
    shatter_death: { cn: "\u51FB\u6BC1\u6563\u7247\u89E3\u4F53", fpsHint: "\u5F84\u5411\u70B8\u88C2", desc: "\u96F6\u9AA8\u9ABC\u5207\u7247\u5C42\u7269\u7406\u5F84\u5411\u70B8\u88C2\u98DE\u6563\u5760\u843D\u89E3\u4F53" }
  });
  var PAL_STAREYE_DRONE = Object.freeze([
    { r: 50, g: 58, b: 82 },
    // 1  hull shadow (L=58.4)
    { r: 86, g: 98, b: 128 },
    // 2  hull mid    (L=97.8)
    { r: 142, g: 158, b: 188 },
    // 3  hull lit    (L=156.6)
    { r: 132, g: 138, b: 154 },
    // 4  ceramic sh  (L=138.0)
    { r: 188, g: 194, b: 206 },
    // 5  ceramic mid (L=193.6)
    { r: 228, g: 234, b: 244 },
    // 6  ceramic lit (L=233.3)
    { r: 64, g: 76, b: 102 },
    // 7  ring sh     (L=75.4)
    { r: 112, g: 130, b: 162 },
    // 8  ring mid    (L=128.3)
    { r: 174, g: 196, b: 224 },
    // 9  ring lit    (L=192.6)
    { r: 42, g: 126, b: 150 },
    // 10 eye dim     (L=103.6)
    { r: 84, g: 212, b: 232 },
    // 11 eye mid     (L=176.0)
    { r: 206, g: 250, b: 255 },
    // 12 eye bright  (L=237.4)
    { r: 196, g: 112, b: 64 },
    // 13 flare warm  (L=131.6)
    { r: 244, g: 184, b: 92 },
    // 14 flare hi    (L=191.5)
    { r: 255, g: 244, b: 212 }
    // 15 flare white (L=243.6)
  ]);
  var PAL_TRIPRISM_DRONE = Object.freeze([
    { r: 54, g: 48, b: 82 },
    // 1  obsidian violet sh (L=53.7)
    { r: 90, g: 82, b: 132 },
    // 2  obsidian violet md (L=90.1)
    { r: 142, g: 132, b: 192 },
    // 3  obsidian violet lt (L=141.8)
    { r: 110, g: 86, b: 62 },
    // 4  alien gold sh      (L=90.4)
    { r: 182, g: 146, b: 88 },
    // 5  alien gold md      (L=150.2)
    { r: 236, g: 206, b: 134 },
    // 6  alien gold lt      (L=206.8)
    { r: 58, g: 76, b: 108 },
    // 7  spine sh           (L=74.3)
    { r: 102, g: 130, b: 168 },
    // 8  spine md           (L=125.9)
    { r: 164, g: 194, b: 226 },
    // 9  spine lt           (L=188.7)
    { r: 44, g: 148, b: 136 },
    // 10 prism dim          (L=115.5)
    { r: 94, g: 232, b: 204 },
    // 11 prism mid          (L=187.5)
    { r: 214, g: 255, b: 244 },
    // 12 prism bright       (L=241.5)
    { r: 198, g: 82, b: 112 },
    // 13 overdrive warm     (L=120.1)
    { r: 246, g: 132, b: 156 },
    // 14 overdrive hi       (L=168.8)
    { r: 255, g: 232, b: 238 }
    // 15 overdrive white    (L=239.6)
  ]);
  var PAL_OBELISK_ROBOT = Object.freeze([
    { r: 52, g: 58, b: 74 },
    // 1  titanium sh (L=58.0)
    { r: 92, g: 102, b: 124 },
    // 2  titanium md (L=101.5)
    { r: 148, g: 160, b: 184 },
    // 3  titanium lt (L=159.1)
    { r: 142, g: 144, b: 156 },
    // 4  ivory sh    (L=144.8)
    { r: 196, g: 200, b: 210 },
    // 5  ivory md    (L=199.9)
    { r: 236, g: 240, b: 248 },
    // 6  ivory lt    (L=239.7)
    { r: 114, g: 90, b: 64 },
    // 7  brass sh    (L=94.2)
    { r: 178, g: 144, b: 92 },
    // 8  brass md    (L=148.2)
    { r: 232, g: 202, b: 136 },
    // 9  brass lt    (L=203.4)
    { r: 46, g: 136, b: 158 },
    // 10 core dim    (L=111.6)
    { r: 96, g: 224, b: 238 },
    // 11 core mid    (L=187.3)
    { r: 218, g: 252, b: 255 },
    // 12 core hi     (L=242.2)
    { r: 210, g: 98, b: 74 },
    // 13 flare dim   (L=128.7)
    { r: 248, g: 166, b: 104 },
    // 14 flare hi    (L=183.4)
    { r: 255, g: 242, b: 214 }
    // 15 flare white (L=242.7)
  ]);
  var PAL_SPINDLE_ROBOT = Object.freeze([
    { r: 56, g: 62, b: 78 },
    // 1  slate sh   (L=62.0)
    { r: 98, g: 108, b: 132 },
    // 2  slate md   (L=107.7)
    { r: 152, g: 166, b: 194 },
    // 3  slate lt   (L=165.0)
    { r: 120, g: 76, b: 62 },
    // 4  copper sh  (L=87.6)
    { r: 184, g: 118, b: 86 },
    // 5  copper md  (L=134.1)
    { r: 232, g: 174, b: 128 },
    // 6  copper lt  (L=186.1)
    { r: 134, g: 142, b: 156 },
    // 7  porcelain  (L=141.2)
    { r: 188, g: 196, b: 208 },
    // 8  porcelain  (L=195.0)
    { r: 234, g: 238, b: 246 },
    // 9  porcelain  (L=237.7)
    { r: 78, g: 136, b: 198 },
    // 10 gyro dim   (L=125.7)
    { r: 136, g: 204, b: 252 },
    // 11 gyro mid   (L=189.1)
    { r: 224, g: 246, b: 255 },
    // 12 gyro hi    (L=240.4)
    { r: 202, g: 138, b: 56 },
    // 13 surge dim  (L=147.8)
    { r: 246, g: 206, b: 96 },
    // 14 surge hi   (L=205.4)
    { r: 255, g: 248, b: 214 }
    // 15 surge wht  (L=246.2)
  ]);
  var PAL_ARK_MECH = Object.freeze([
    { r: 46, g: 52, b: 70 },
    // 1  dark hull sh (L=52.3)
    { r: 78, g: 88, b: 114 },
    // 2  dark hull md (L=88.0)
    { r: 128, g: 142, b: 172 },
    // 3  dark hull lt (L=141.2)
    { r: 108, g: 76, b: 58 },
    // 4  bronze sh    (L=83.5)
    { r: 172, g: 124, b: 80 },
    // 5  bronze md    (L=133.3)
    { r: 228, g: 184, b: 118 },
    // 6  bronze lt    (L=189.6)
    { r: 92, g: 108, b: 124 },
    // 7  deck sh      (L=105.0)
    { r: 146, g: 164, b: 182 },
    // 8  deck md      (L=160.7)
    { r: 204, g: 218, b: 232 },
    // 9  deck lt      (L=215.4)
    { r: 186, g: 64, b: 68 },
    // 10 rift dim     (L=100.9)
    { r: 242, g: 124, b: 84 },
    // 11 rift mid     (L=154.7)
    { r: 255, g: 226, b: 146 },
    // 12 rift hi      (L=225.5)
    { r: 48, g: 146, b: 164 },
    // 13 anti-grav d  (L=118.8)
    { r: 104, g: 224, b: 236 },
    // 14 anti-grav m  (L=189.5)
    { r: 220, g: 252, b: 255 }
    // 15 anti-grav h  (L=242.8)
  ]);
  var PAL_MONOLITH_MECH = Object.freeze([
    { r: 48, g: 50, b: 72 },
    // 1  basalt sh  (L=51.9)
    { r: 80, g: 84, b: 114 },
    // 2  basalt md  (L=86.2)
    { r: 130, g: 136, b: 170 },
    // 3  basalt lt  (L=138.1)
    { r: 124, g: 98, b: 56 },
    // 4  gilt sh    (L=101.0)
    { r: 192, g: 158, b: 86 },
    // 5  gilt md    (L=160.0)
    { r: 244, g: 218, b: 138 },
    // 6  gilt lt    (L=216.7)
    { r: 66, g: 86, b: 108 },
    // 7  ring sh    (L=82.5)
    { r: 114, g: 142, b: 172 },
    // 8  ring md    (L=137.1)
    { r: 178, g: 204, b: 228 },
    // 9  ring lt    (L=199.0)
    { r: 136, g: 76, b: 198 },
    // 10 void dim   (L=107.8)
    { r: 192, g: 132, b: 248 },
    // 11 void mid   (L=163.2)
    { r: 238, g: 214, b: 255 },
    // 12 void hi    (L=225.8)
    { r: 218, g: 124, b: 64 },
    // 13 awaken d   (L=145.3)
    { r: 252, g: 194, b: 96 },
    // 14 awaken m   (L=200.2)
    { r: 255, g: 246, b: 214 }
    // 15 awaken h   (L=245.0)
  ]);
  function createSliceModule(id, labelCn, gridW, gridD, sliceCount, baseZ, sliceStepPx, motionRole, filler, tierIndex) {
    const sliceStride = gridW * gridD;
    const total = sliceStride * sliceCount;
    const voxels = new Uint8Array(total);
    const emissive = new Uint8Array(total);
    const normCode = new Uint8Array(total);
    const sliceRadius = new Float32Array(sliceCount);
    const cx = (gridW - 1) * 0.5;
    const cy = (gridD - 1) * 0.5;
    for (let z = 0; z < sliceCount; z++) {
      const zBase = z * sliceStride;
      let maxR2 = 0;
      let any = false;
      for (let y = 0; y < gridD; y++) {
        const row = zBase + y * gridW;
        const dy = y - cy;
        for (let x = 0; x < gridW; x++) {
          filler(x, y, z, cx, cy, (mat, em = 0) => {
            voxels[row + x] = mat;
            emissive[row + x] = em;
            if (mat !== 0) {
              any = true;
              const dx = x - cx;
              const r2 = dx * dx + dy * dy;
              if (r2 > maxR2) maxR2 = r2;
            }
          });
        }
      }
      sliceRadius[z] = any ? Math.ceil(Math.sqrt(maxR2) + 1.5) : 0;
    }
    for (let z = 0; z < sliceCount; z++) {
      const zBase = z * sliceStride;
      for (let y = 0; y < gridD; y++) {
        const row = zBase + y * gridW;
        for (let x = 0; x < gridW; x++) {
          const vIdx = row + x;
          if (voxels[vIdx] === 0) continue;
          const occL = x > 0 && voxels[vIdx - 1] !== 0 ? 1 : 0;
          const occR = x + 1 < gridW && voxels[vIdx + 1] !== 0 ? 1 : 0;
          const occB = y > 0 && voxels[vIdx - gridW] !== 0 ? 1 : 0;
          const occF = y + 1 < gridD && voxels[vIdx + gridW] !== 0 ? 1 : 0;
          const occD = z > 0 && voxels[vIdx - sliceStride] !== 0 ? 1 : 0;
          const occU = z + 1 < sliceCount && voxels[vIdx + sliceStride] !== 0 ? 1 : 0;
          const nx = occL - occR;
          const ny = occB - occF;
          const nz = occD - occU;
          normCode[vIdx] = (nx + 1) * 9 + (ny + 1) * 3 + (nz + 1);
        }
      }
    }
    return { id, labelCn, gridW, gridD, sliceCount, baseZ, sliceStepPx, voxels, emissive, normCode, sliceRadius, motionRole, tierIndex };
  }
  function buildStarEyeDrone() {
    const hull = createSliceModule("hull", "\u65B0\u6708\u5916\u661F\u4E3B\u58F3", 48, 48, 22, 2, 1, "hull", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - cy;
      const t = z / 21;
      const r = Math.hypot(dx, dy);
      const rx = 18.5 - Math.abs(t - 0.45) * 9.5;
      const ry = 17.5 - Math.abs(t - 0.5) * 7.5;
      const norm = dx * dx / (rx * rx) + (dy + 2) * (dy + 2) / (ry * ry);
      const rearCut = Math.hypot(dx, dy + 16.5) < 10.5;
      const eyeSocket = Math.hypot(dx, dy - 13) < 5.6 && z >= 5 && z <= 15;
      if (norm <= 1 && !rearCut && !eyeSocket) {
        const isCeramic = z >= 14 || Math.abs(dx) < 7.5 && dy < 5 && z >= 9;
        const isFin = Math.abs(dx) > 12.5 && dy < 3;
        set(isCeramic ? 2 : isFin ? 3 : 1, 0);
      }
      if (z <= 5 && r < 5.2 && dy > 2) set(3, 0);
    });
    const ringLower = createSliceModule("ring_low", "\u4E0B\u5C42\u9006\u65CB\u78C1\u73AF", 60, 60, 5, 0, 1, "ring_ccw", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - cy;
      const r = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);
      const sector = (ang + Math.PI) / (Math.PI * 2) * 3;
      const frac = sector - Math.floor(sector);
      if (r >= 21.5 && r <= 26.8 && frac > 0.14 && frac < 0.88) {
        const isNode = frac > 0.44 && frac < 0.58 && (z >= 1 && z <= 3);
        set(isNode ? 4 : 3, isNode ? 1 : 0);
      }
    });
    const ringUpper = createSliceModule("ring_hi", "\u4E0A\u5C42\u987A\u65CB\u78C1\u73AF", 54, 54, 5, 19, 1, "ring_cw", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - cy;
      const r = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);
      const sector = (ang + Math.PI) / (Math.PI * 2) * 4;
      const frac = sector - Math.floor(sector);
      if (r >= 16.8 && r <= 21.2 && frac > 0.2 && frac < 0.82) {
        set(z >= 2 ? 2 : 3, 0);
      }
    });
    const core = createSliceModule("eye_core", "\u89C2\u6D4B\u77B3\u6838", 22, 22, 13, 6, 1, "core_eye", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - (cy + 4.5), dz = z - 6;
      const d = Math.hypot(dx, dy, dz * 1.05);
      if (d <= 5.6) set(4, 1);
    });
    return {
      id: "alien_drone_stareye",
      code: "DRONE-01",
      cat: "drone",
      nameCn: "\u661F\u77B3\xB7\u9006\u65CB\u73AF\u7FFC\u89C2\u6D4B\u5668",
      subtitleCn: "\u5916\u661F\u53CC\u73AF\u78C1\u6D6E\u4FA6\u5BDF\u4F53 \xB7 0 \u9AA8\u9ABC\u7CBE\u7075\u5806\u53E0 \xB7 4 \u7EC4\u72EC\u7ACB\u5207\u7247",
      zoneCn: "\u6CA6\u9677\u533A\u7A7A\u4E2D\u5DE1\u903B / \u5149\u5B66\u9501\u5B9A\u88AD\u6270",
      heightMeters: 1.05,
      hoverAltitudePx: 26,
      muzzleHeightPx: 38,
      muzzleForwardPx: 14,
      glideSpeedPxPerSec: 125,
      shadowRx: 21,
      shadowRy: 7,
      palette15: PAL_STAREYE_DRONE,
      states: ["hover_idle", "move_glide", "telegraph_charge", "attack_burst", "hit_spark", "armor_break", "knockback_launch", "shatter_death"],
      modules: [ringLower, hull, core, ringUpper]
    };
  }
  function buildTriPrismDrone() {
    const spine = createSliceModule("spine", "\u68F1\u955C\u60AC\u6D6E\u5149\u67F1", 24, 24, 34, 0, 1, "core_eye", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - cy;
      const t = z / 33;
      const rad = Math.sin(t * Math.PI) * 7.2 + 1.6;
      if (Math.abs(dx) + Math.abs(dy) <= rad * 1.28) {
        const isCore = z >= 8 && z <= 25 && Math.hypot(dx, dy) <= 4.8;
        set(isCore ? 4 : 3, isCore ? 1 : 0);
      }
    });
    const petals = createSliceModule("petals", "\u4E09\u74E3\u5916\u661F\u88C2\u5203\u7FFC", 58, 58, 28, 3, 1, "petal_tri", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - cy;
      const r = Math.hypot(dx, dy);
      const t = z / 27;
      const ang = Math.atan2(dy, dx);
      for (let k = 0; k < 3; k++) {
        const a0 = k * Math.PI * 2 / 3 + (t - 0.5) * 0.35;
        let da = ang - a0;
        while (da > Math.PI) da -= Math.PI * 2;
        while (da < -Math.PI) da += Math.PI * 2;
        const rMin = 8.5 + (1 - Math.sin(t * Math.PI)) * 4.5;
        const rMax = 25.5 - Math.abs(t - 0.58) * 13;
        const halfSpan = Math.max(0.11, 0.42 * (1 - (r - rMin) / Math.max(1, rMax - rMin)));
        if (r >= rMin && r <= rMax && Math.abs(da) <= halfSpan) {
          const isGoldEdge = Math.abs(da) > halfSpan * 0.64 || z >= 25 || z <= 2;
          set(isGoldEdge ? 2 : 1, 0);
        }
      }
    });
    const halo = createSliceModule("prism_halo", "\u5E95\u90E8\u78C1\u6D6E\u5171\u632F\u73AF", 40, 40, 4, 2, 1, "ring_ccw", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - cy;
      const r = Math.hypot(dx, dy);
      if (r >= 13.5 && r <= 16.8 && (z === 1 || z === 2)) set(4, 1);
    });
    return {
      id: "alien_drone_triprism",
      code: "DRONE-02",
      cat: "drone",
      nameCn: "\u4E09\u68F1\xB7\u88C2\u74E3\u6D6E\u6E38\u8702",
      subtitleCn: "\u5916\u661F\u4E09\u74E3\u7EFD\u653E\u68F1\u955C\u4F53 \xB7 0 \u9AA8\u9ABC\u7CBE\u7075\u5806\u53E0 \xB7 \u84C4\u529B\u5916\u5C55\u82B1\u82DE",
      zoneCn: "\u6CA6\u9677\u533A\u9AD8\u901F\u96C6\u7FA4\u88AD\u6270",
      heightMeters: 0.96,
      hoverAltitudePx: 25,
      muzzleHeightPx: 41,
      muzzleForwardPx: 12,
      glideSpeedPxPerSec: 155,
      shadowRx: 19,
      shadowRy: 6,
      palette15: PAL_TRIPRISM_DRONE,
      states: ["hover_idle", "move_glide", "telegraph_charge", "attack_burst", "hit_spark", "armor_break", "knockback_launch", "shatter_death"],
      modules: [halo, spine, petals]
    };
  }
  function buildObeliskRobot() {
    const obelisk = createSliceModule("obelisk", "\u5012\u7F6E\u6D6E\u7A7A\u516B\u68F1\u65B9\u7891", 38, 38, 70, 0, 1, "hull", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - cy;
      const t = z / 69;
      const widthScale = t < 0.72 ? 0.14 + t / 0.72 * 0.86 : 1 - (t - 0.72) / 0.28 * 0.4;
      const rx = 14 * widthScale;
      const ry = 12.2 * widthScale;
      const oct = Math.max(Math.abs(dx) / rx, Math.abs(dy) / ry, (Math.abs(dx) + Math.abs(dy)) / ((rx + ry) * 0.72));
      if (oct <= 1) {
        const isSeam = Math.abs(dx) <= 1.6 && dy > ry * 0.42 && t > 0.2 && t < 0.84 || z >= 46 && z <= 50 && oct > 0.76;
        const isIvoryFace = t > 0.44 && t < 0.86 && Math.abs(dx) < rx * 0.66;
        const isBrassBand = z >= 25 && z <= 27 || z >= 52 && z <= 54;
        set(isSeam ? 4 : isBrassBand ? 3 : isIvoryFace ? 2 : 1, isSeam ? 1 : 0);
      }
    });
    const shields = createSliceModule("shields", "\u4E09\u9762\u6D6E\u7A7A\u5F27\u5F62\u5723\u76FE", 58, 58, 38, 20, 1, "shield_tri", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - cy;
      const r = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);
      const t = z / 37;
      for (let k = 0; k < 3; k++) {
        const a0 = k * Math.PI * 2 / 3 + 0.52;
        let da = ang - a0;
        while (da > Math.PI) da -= Math.PI * 2;
        while (da < -Math.PI) da += Math.PI * 2;
        const halfAng = 0.44 - Math.abs(t - 0.5) * 0.28;
        if (r >= 20 && r <= 24.8 && Math.abs(da) <= halfAng) {
          const isTrim = z <= 3 || z >= 34 || Math.abs(da) > halfAng * 0.76;
          set(isTrim ? 3 : 2, 0);
        }
      }
    });
    const haloCrown = createSliceModule("crown", "\u60AC\u6D6E\u661F\u51A0\u5149\u773C", 38, 38, 16, 68, 1, "ring_cw", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - cy;
      const r = Math.hypot(dx, dy);
      if (Math.hypot(dx, dy, (z - 7.5) * 1.05) <= 5.6) set(4, 1);
      else if (z >= 5 && z <= 10 && r >= 12.2 && r <= 16) set(3, 0);
    });
    return {
      id: "alien_robot_obelisk",
      code: "ROBOT-01",
      cat: "robot",
      nameCn: "\u5012\u9525\xB7\u78C1\u6D6E\u5BA1\u5224\u4EEA",
      subtitleCn: "\u5916\u661F\u5012\u7F6E\u516B\u68F1\u65B9\u7891 + \u4E09\u9762\u6D6E\u7A7A\u76FE \xB7 0 \u9AA8\u9ABC\u81EA\u5F8B\u6CBB\u5B89\u4F53",
      zoneCn: "\u6CA6\u9677\u533A\u8DEF\u53E3 / \u5730\u94C1\u51FA\u5165\u53E3\u5C01\u9501",
      heightMeters: 1.68,
      hoverAltitudePx: 22,
      muzzleHeightPx: 96,
      muzzleForwardPx: 8,
      glideSpeedPxPerSec: 105,
      shadowRx: 22,
      shadowRy: 8,
      palette15: PAL_OBELISK_ROBOT,
      states: ["hover_idle", "move_glide", "telegraph_charge", "attack_burst", "hit_spark", "armor_break", "knockback_launch", "shatter_death"],
      modules: [obelisk, shields, haloCrown]
    };
  }
  function buildSpindleRobot() {
    const spindle = createSliceModule("spindle", "\u74F7\u94DC\u60AC\u6D6E\u7EBA\u9524\u4E3B\u6838", 36, 36, 74, 0, 1, "hull", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - cy;
      const t = z / 73;
      const rad = Math.sin(t * Math.PI) * 13 + 1.6;
      const r = Math.hypot(dx, dy);
      if (r <= rad) {
        const isCoreBand = z >= 31 && z <= 42 && r >= rad - 3.2;
        const isCopper = z >= 16 && z <= 27 || z >= 46 && z <= 57;
        const isPorcelain = z >= 28 && z <= 45;
        set(isCoreBand ? 4 : isCopper ? 2 : isPorcelain ? 3 : 1, isCoreBand ? 1 : 0);
      }
    });
    const innerRing = createSliceModule("inner_gyro", "\u5185\u5C42\u503E\u659C\u78C1\u73AF", 60, 60, 22, 26, 1, "ring_ccw", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - cy;
      const r = Math.hypot(dx, dy);
      const tiltZ = 10.5 + dx / 24 * 7.8;
      if (r >= 18.5 && r <= 23 && Math.abs(z - tiltZ) <= 2.4) {
        set(2, 0);
      }
    });
    const outerRing = createSliceModule("outer_gyro", "\u5916\u5C42\u56DB\u951A\u529B\u573A\u73AF", 72, 72, 12, 32, 1, "ring_cw", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - cy;
      const r = Math.hypot(dx, dy);
      if (z >= 3 && z <= 8 && r >= 27.5 && r <= 31.8) set(1, 0);
      for (let k = 0; k < 4; k++) {
        const a0 = k * (Math.PI * 0.5);
        const px = Math.cos(a0) * 29.6, py = Math.sin(a0) * 29.6;
        if (Math.hypot(dx - px, dy - py) <= 4.6 && z >= 1 && z <= 10) {
          const isGlow = z >= 4 && z <= 7;
          set(isGlow ? 4 : 3, isGlow ? 1 : 0);
        }
      }
    });
    return {
      id: "alien_robot_spindle",
      code: "ROBOT-02",
      cat: "robot",
      nameCn: "\u7EBA\u9524\xB7\u53CC\u73AF\u6D6E\u6E38\u5DE5\u5320",
      subtitleCn: "\u5929\u4F53\u4EEA\u53CC\u9640\u87BA\u73AF\u60AC\u6D6E\u81EA\u5F8B\u673A \xB7 0 \u9AA8\u9ABC\u7CBE\u7075\u5806\u53E0 \xB7 \u5916\u73AF\u6A2A\u626B",
      zoneCn: "\u6CA6\u9677\u533A\u5546\u5708\u5DE1\u5F0B / \u529B\u573A\u963B\u622A",
      heightMeters: 1.58,
      hoverAltitudePx: 24,
      muzzleHeightPx: 60,
      muzzleForwardPx: 14,
      glideSpeedPxPerSec: 118,
      shadowRx: 25,
      shadowRy: 9,
      palette15: PAL_SPINDLE_ROBOT,
      states: ["hover_idle", "move_glide", "telegraph_charge", "attack_burst", "hit_spark", "armor_break", "knockback_launch", "shatter_death"],
      modules: [spindle, innerRing, outerRing]
    };
  }
  function buildArkWarBargeMech() {
    const gravRing = createSliceModule("grav_ring", "\u8230\u5E95\u53CD\u91CD\u529B\u63A8\u8FDB\u73AF", 92, 92, 6, 0, 1, "ring_ccw", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - cy;
      const r = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);
      if (r >= 30 && r <= 39 && z >= 1 && z <= 4) {
        const seg = (ang + Math.PI) / (Math.PI * 2) * 6;
        const f = seg - Math.floor(seg);
        if (f > 0.12 && f < 0.9) {
          const isNode = f > 0.44 && f < 0.58 && (z === 2 || z === 3);
          set(isNode ? 5 : 1, isNode ? 1 : 0);
        }
      }
    });
    const mainHull = createSliceModule("ark_hull", "\u53CC\u989A\u88C2\u9996\u65B0\u6708\u8230\u4F53", 132, 108, 34, 8, 1, "hull", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - cy;
      const t = z / 33;
      const zBulge = 0.72 + Math.sin(t * Math.PI) * 0.28;
      const ex = dx / (58 * zBulge);
      const ey = (dy + 6) / (46 * zBulge);
      const inOuter = ex * ex + ey * ey <= 1;
      const frontBay = Math.hypot(dx * 1.15, (dy - 26) * 0.88) < 22;
      const rearCut = Math.hypot(dx * 0.9, dy + 48) < 24;
      if (inOuter && !frontBay && !rearCut) {
        const adx = Math.abs(dx);
        const isEdgeGold = z <= 2 || z >= 31 || ex * ex + ey * ey > 0.82 && z >= 12 && z <= 22;
        const isSpinePlate = adx < 18 && dy < 8 && z >= 22;
        const isWingVent = adx > 26 && adx < 42 && Math.abs(dy + 4) < 8 && z >= 13 && z <= 20;
        const isMandibleTipGlow = dy > 24 && adx > 16 && adx < 28 && z >= 14 && z <= 21;
        set(isWingVent || isMandibleTipGlow ? 4 : isEdgeGold ? 2 : isSpinePlate ? 3 : 1, isWingVent || isMandibleTipGlow ? 1 : 0);
      }
    });
    const prowOrb = createSliceModule("prow_orb", "\u8230\u9996\u60AC\u6D6E\u88C2\u9699\u706B\u6838", 36, 90, 22, 14, 1, "core_eye", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - (cy + 20), dz = z - 10.5;
      const d = Math.hypot(dx, dy, dz * 1.05);
      if (d <= 9.2) {
        const isShell = d > 6.8 && Math.abs(dz) < 3.2;
        set(isShell ? 2 : 4, isShell ? 0 : 1);
      }
    });
    const dorsalDeck = createSliceModule("dorsal_deck", "\u5BBD\u7FFC\u9636\u68AF\u8230\u6865\u80CC\u7532", 88, 72, 24, 40, 1, "hull", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - (cy - 10);
      const t = z / 23;
      const taper = 1 - t * 0.42;
      const rx = 34 * taper;
      const ry = 22 * taper;
      const oct = Math.max(Math.abs(dx) / rx, Math.abs(dy) / ry, (Math.abs(dx) + Math.abs(dy)) / ((rx + ry) * 0.72));
      if (oct <= 1) {
        const isBridgeSlit = dy > ry * 0.45 && Math.abs(dx) <= 12 * taper && z >= 8 && z <= 14;
        const isGoldRib = z <= 2 || z >= 21 || oct > 0.86;
        set(isBridgeSlit ? 4 : isGoldRib ? 2 : z > 15 ? 3 : 1, isBridgeSlit ? 1 : 0);
      }
      const adx = Math.abs(dx);
      if (adx >= 18 && adx <= 36 && dy >= -24 && dy <= -4 && z >= 4) {
        const finCenter = 20 + t * 12;
        if (Math.abs(adx - finCenter) <= 3.2 && dy < -6 - t * 6) {
          set(z >= 19 ? 2 : 1, 0);
        }
      }
    });
    const crownSpire = createSliceModule("crown_spire", "\u8230\u9876\u5E7F\u57DF\u65E5\u5195\u661F\u73AF", 96, 96, 12, 70, 1, "ring_cw", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - (cy - 6);
      const r = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);
      if (r >= 30 && r <= 38 && z >= 2 && z <= 8) {
        const seg = (ang + Math.PI) / (Math.PI * 2) * 4;
        const f = seg - Math.floor(seg);
        if (f > 0.16 && f < 0.86) {
          const isSigil = f > 0.44 && f < 0.56 && z >= 4 && z <= 6;
          set(isSigil ? 4 : z >= 7 ? 2 : 3, isSigil ? 1 : 0);
        }
      }
      if (Math.hypot(dx, dy, (z - 6) * 1.1) <= 6.5) set(4, 1);
    });
    const twinTurrets = createSliceModule("twin_turrets", "\u53CC\u7FFC\u8131\u79BB\u5F0F\u6D6E\u6E38\u70AE\u5854", 152, 68, 22, 24, 1, "turret_twin", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - cy;
      const t = z / 21;
      for (const side of [-1, 1]) {
        const tx = dx - side * 62;
        const ty = dy + 4;
        const r = Math.hypot(tx, ty);
        const rad = 8.8 - Math.abs(t - 0.5) * 4.8;
        if (r <= rad) {
          const isCore = z >= 8 && z <= 13 && ty > 2;
          set(isCore ? 4 : z >= 16 || z <= 4 ? 2 : 1, isCore ? 1 : 0);
        }
        if (ty > 4 && ty < 18 && Math.abs(tx) <= 2.4 && z >= 9 && z <= 13) set(3, 0);
      }
    });
    return {
      id: "alien_mech_ark",
      code: "MECH-01",
      cat: "mech",
      nameCn: "\u6E0A\u5195\xB7\u4F4E\u7A7A\u6D6E\u6E38\u65B9\u821F\u8230",
      subtitleCn: "2.25m \u5916\u661F\u53CC\u989A\u88C2\u9996\u6D6E\u6E38\u65D7\u8230 Boss \xB7 0 \u9AA8\u9ABC\u5BBD\u7FFC\u5806\u53E0 \xB7 \u60AC\u6D6E\u88C2\u9699\u706B\u6838",
      zoneCn: "\u6CA6\u9677\u533A\u5730\u6807\u5E7F\u573A / \u5F02\u754C\u7A7A\u6295\u65D7\u8230 Boss",
      heightMeters: 2.25,
      hoverAltitudePx: 26,
      muzzleHeightPx: 50,
      muzzleForwardPx: 28,
      glideSpeedPxPerSec: 94,
      shadowRx: 54,
      shadowRy: 17,
      palette15: PAL_ARK_MECH,
      states: ["hover_idle", "move_glide", "telegraph_charge", "attack_burst", "phase2_overdrive", "hit_spark", "armor_break", "knockback_launch", "shatter_death"],
      modules: [gravRing, mainHull, prowOrb, dorsalDeck, twinTurrets, crownSpire]
    };
  }
  function buildMonolithSiegeMech() {
    const tiers = [];
    for (let ti = 0; ti < 5; ti++) {
      const scale = ti === 0 ? 0.58 : ti === 4 ? 0.64 : 0.86 + (ti === 2 ? 0.24 : 0.1);
      const mod = createSliceModule(
        `tier_${ti}`,
        `\u78C1\u6D6E\u65B9\u7891\u7B2C ${ti + 1} \u8282`,
        56,
        56,
        20,
        ti * 25,
        1,
        "monolith_tier",
        (x, y, z, cx, cy, set) => {
          const dx = x - cx, dy = y - cy;
          const rx = 18.5 * scale;
          const ry = 18.5 * scale;
          const oct = Math.max(Math.abs(dx) / rx, Math.abs(dy) / ry, (Math.abs(dx) + Math.abs(dy)) / (rx * 1.44));
          if (oct <= 1) {
            const isRune = z >= 7 && z <= 12 && oct > 0.72 && (Math.abs(dx) < 4.5 || Math.abs(dy) < 4.5);
            const isGilt = z <= 2 || z >= 17 || oct > 0.84 && (z <= 4 || z >= 15);
            set(isRune ? 4 : isGilt ? 2 : 1, isRune ? 1 : 0);
          }
        },
        ti
      );
      tiers.push(mod);
    }
    const apexCrown = createSliceModule("apex_crown", "\u5929\u7A79\u661F\u95E8\u51A0\u6838", 42, 42, 24, 128, 1, "monolith_tier", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - cy;
      const t = z / 23;
      const r = Math.hypot(dx, dy);
      const pyrR = (1 - t) * 10.5 + 1.5;
      if (Math.abs(dx) + Math.abs(dy) <= pyrR * 1.35) {
        const isCore = z >= 4 && z <= 14 && r <= 5.5;
        set(isCore ? 4 : z <= 3 ? 2 : 3, isCore ? 1 : 0);
      }
    }, 5);
    const ringA = createSliceModule("rune_ring_a", "\u4E0B\u5C42\u7B26\u6587\u65CB\u73AF", 92, 92, 11, 34, 1, "ring_cw", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - cy;
      const r = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);
      if (r >= 31 && r <= 39.5 && z >= 2 && z <= 8) {
        const seg = (ang + Math.PI) / (Math.PI * 2) * 6;
        const f = seg - Math.floor(seg);
        if (f > 0.14 && f < 0.88) {
          const isSigil = f > 0.44 && f < 0.58 && (z >= 4 && z <= 6);
          set(isSigil ? 4 : z >= 7 ? 2 : 3, isSigil ? 1 : 0);
        }
      }
    });
    const ringB = createSliceModule("rune_ring_b", "\u4E0A\u5C42\u9006\u65CB\u661F\u73AF", 82, 82, 11, 84, 1, "ring_ccw", (x, y, z, cx, cy, set) => {
      const dx = x - cx, dy = y - cy;
      const r = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);
      if (r >= 26 && r <= 34 && z >= 2 && z <= 8) {
        const seg = (ang + Math.PI) / (Math.PI * 2) * 4;
        const f = seg - Math.floor(seg);
        if (f > 0.16 && f < 0.86) {
          const isTip = f > 0.46 && f < 0.56 && (z >= 3 && z <= 7);
          set(isTip ? 4 : z >= 7 ? 2 : 3, isTip ? 1 : 0);
        }
      }
    });
    return {
      id: "alien_mech_monolith",
      code: "MECH-02",
      cat: "mech",
      nameCn: "\u5929\u7A79\xB7\u591A\u73AF\u6D6E\u6E38\u661F\u95E8\u5854",
      subtitleCn: "2.72m \u5916\u661F\u516D\u8282\u78C1\u6D6E\u9ED1\u66DC\u77F3\u661F\u95E8\u5DE8\u5854 + \u53CC\u7B26\u6587\u65CB\u73AF \xB7 0 \u9AA8\u9ABC\u653B\u57CE\u4F53",
      zoneCn: "\u6CA6\u9677\u533A\u6838\u5FC3\u88C2\u9699 / \u533A\u57DF\u9547\u5B88 Boss",
      heightMeters: 2.72,
      hoverAltitudePx: 20,
      muzzleHeightPx: 148,
      muzzleForwardPx: 10,
      glideSpeedPxPerSec: 72,
      shadowRx: 38,
      shadowRy: 13,
      palette15: PAL_MONOLITH_MECH,
      states: ["hover_idle", "move_glide", "telegraph_charge", "attack_burst", "phase2_overdrive", "hit_spark", "armor_break", "knockback_launch", "shatter_death"],
      modules: [...tiers, apexCrown, ringA, ringB]
    };
  }
  var ALIEN_SPRITE_STACK_UNITS = Object.freeze([
    buildStarEyeDrone(),
    buildTriPrismDrone(),
    buildObeliskRobot(),
    buildSpindleRobot(),
    buildArkWarBargeMech(),
    buildMonolithSiegeMech()
  ]);
  var LIGHT_X = -0.46;
  var LIGHT_Y = 0.52;
  var LIGHT_Z = 0.72;
  var LIGHT_INV = 1 / Math.hypot(LIGHT_X, LIGHT_Y, LIGHT_Z);
  var LX = LIGHT_X * LIGHT_INV;
  var LY = LIGHT_Y * LIGHT_INV;
  var LZ = LIGHT_Z * LIGHT_INV;
  var NORM27_X = new Float32Array(27);
  var NORM27_Y = new Float32Array(27);
  var NORM27_Z = new Float32Array(27);
  var NORM27_VALID = new Uint8Array(27);
  for (let ix = -1; ix <= 1; ix++) {
    for (let iy = -1; iy <= 1; iy++) {
      for (let iz = -1; iz <= 1; iz++) {
        const code = (ix + 1) * 9 + (iy + 1) * 3 + (iz + 1);
        const len = Math.hypot(ix, iy, iz);
        if (len > 0.01) {
          NORM27_X[code] = ix / len;
          NORM27_Y[code] = iy / len;
          NORM27_Z[code] = iz / len;
          NORM27_VALID[code] = 1;
        }
      }
    }
  }
  var tierLutScratch = new Uint8Array(27);

  // src/games/voidwalker/engine/fallenCityMowingEngine.ts
  var ISO_Y_SQUASH = 0.5;
  var GRAVITY_Z_PX = 980;
  function hash32(x) {
    let h = (x | 0) ^ 2654435769;
    h = Math.imul(h ^ h >>> 16, 2246822507);
    h = Math.imul(h ^ h >>> 13, 3266489909);
    return (h ^ h >>> 16) >>> 0;
  }
  function nextRand(state) {
    state.s = state.s + 1831565813 | 0;
    let t = Math.imul(state.s ^ state.s >>> 15, 1 | state.s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  function rgbStr(c) {
    return `rgb(${c.r},${c.g},${c.b})`;
  }
  function projectWorldToScreen(wx, wy, wz, camX, camY, viewW, viewH) {
    return {
      sx: wx - camX + viewW * 0.5,
      sy: (wy - camY) * ISO_Y_SQUASH - wz + viewH * 0.5
    };
  }
  function computeAlienMuzzleWorldPos(e, elapsedSec) {
    const bob = Math.sin(elapsedSec * e.bobFreq + e.bobPhase) * 2.6;
    const fwd = e.spec.muzzleForwardPx;
    return {
      mx: e.x + Math.sin(e.yawRad) * fwd,
      my: e.y + Math.cos(e.yawRad) * fwd,
      mz: Math.max(8, e.z + (e.spec.muzzleHeightPx - e.spec.hoverAltitudePx) + bob)
    };
  }
  function attackKindForSpec(spec) {
    if (spec.id === "alien_drone_stareye") return "eye_laser_beam";
    if (spec.id === "alien_drone_triprism") return "tri_plasma_fan";
    if (spec.id === "alien_robot_obelisk") return "orbital_pillar";
    if (spec.id === "alien_robot_spindle") return "repulsor_wave";
    if (spec.id === "alien_mech_ark") return "ark_siege_beam";
    return "monolith_cross_beams";
  }
  function combatStatsForSpec(spec) {
    if (spec.cat === "drone") {
      return { hp: 165, poise: 60, hitRadius: 22, mass: 1, preferredRange: 215 };
    }
    if (spec.cat === "robot") {
      return { hp: 390, poise: 140, hitRadius: 28, mass: 1.65, preferredRange: 255 };
    }
    return { hp: 1650, poise: 460, hitRadius: 52, mass: 4.5, preferredRange: 290 };
  }
  var FallenCityMowingEngine = class {
    arenaHalfW = 1100;
    arenaHalfH = 950;
    hero;
    enemies = [];
    heroVfx = [];
    beams = [];
    bolts = [];
    debris = [];
    sparks = [];
    scorches = [];
    popups = [];
    elapsedSec = 0;
    camX = 0;
    camY = 0;
    shakeAmp = 0;
    shakeX = 0;
    shakeY = 0;
    hitstopTimer = 0;
    targetSwarmSize = 34;
    kills = 0;
    hitsDealt = 0;
    armorBreaks = 0;
    launches = 0;
    destroys = 0;
    lastStepMs = 0;
    rng = { s: 20261225 };
    nextUid = 1;
    spawnAcc = 0;
    vfxCursor = 0;
    beamCursor = 0;
    boltCursor = 0;
    debrisCursor = 0;
    sparkCursor = 0;
    scorchCursor = 0;
    popupCursor = 0;
    orbHitMemory = /* @__PURE__ */ new Map();
    // enemyUid -> lastHitTimeSec
    constructor(seed = 20261225) {
      this.rng.s = hash32(seed);
      this.hero = {
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        facingRad: Math.PI * 0.35,
        hp: 1e3,
        maxHp: 1e3,
        hitFlashTimer: 0,
        invulnTimer: 0,
        dashTimer: 0,
        dashCooldown: 0,
        dashVx: 0,
        dashVy: 0,
        cleaveCooldown: 0.25,
        novaCooldown: 0,
        pillarCooldown: 0,
        orbAngle: 0,
        activeClip: "idle",
        clipTimer: 0,
        aiAutoMow: true
      };
      const defSpec = ALIEN_SPRITE_STACK_UNITS[0];
      for (let i = 0; i < 128; i++) {
        this.enemies.push({
          active: false,
          uid: 0,
          specIndex: 0,
          spec: defSpec,
          cat: "drone",
          x: 0,
          y: 0,
          z: defSpec.hoverAltitudePx,
          vx: 0,
          vy: 0,
          vz: 0,
          yawRad: 0,
          hitRadius: 22,
          mass: 1,
          hp: 100,
          maxHp: 100,
          poise: 50,
          maxPoise: 50,
          armorBroken: false,
          hitFlashTimer: 0,
          staggerTimer: 0,
          launchTumbleAngle: 0,
          launchTumbleVel: 0,
          bounceCount: 0,
          instanceSeed: 0,
          bobPhase: 0,
          bobFreq: 2.6,
          animPhase: 0,
          animSpeed: 1,
          orbitSign: 1,
          preferredRange: 200,
          strafeTimer: 0,
          strafeOffsetAng: 0,
          attackKind: "eye_laser_beam",
          attackPhase: "idle",
          attackTimer: 0,
          attackDuration: 1,
          attackCooldown: 1,
          targetLockX: 0,
          targetLockY: 0,
          lockedYawRad: 0,
          activeBeamId: -1
        });
      }
      for (let i = 0; i < 96; i++) {
        this.heroVfx.push({
          active: false,
          kind: "crescent_arc",
          x: 0,
          y: 0,
          z: 0,
          angle: 0,
          radius: 0,
          maxRadius: 0,
          age: 0,
          duration: 0.3,
          colorCore: "#f6fbff",
          colorMid: "#85e4fa",
          colorEdge: "#8088d8"
        });
      }
      for (let i = 0; i < 48; i++) {
        this.beams.push({
          active: false,
          kind: "eye_laser",
          ownerUid: 0,
          srcX: 0,
          srcY: 0,
          srcZ: 40,
          dstX: 0,
          dstY: 0,
          radius: 24,
          widthPx: 6,
          telegraphAge: 0,
          telegraphDuration: 0.7,
          fireAge: 0,
          fireDuration: 0.28,
          phase: "telegraph",
          hasDamagedHero: false,
          colorCore: "#fff6e0",
          colorMid: "#ff8a58",
          colorWarn: "#f47a74"
        });
      }
      for (let i = 0; i < 180; i++) {
        this.bolts.push({
          active: false,
          x: 0,
          y: 0,
          z: 36,
          vx: 0,
          vy: 0,
          vz: 0,
          radius: 10,
          damage: 22,
          age: 0,
          maxAge: 2.2,
          colorCore: "#e8fff8",
          colorMid: "#5ef0c4"
        });
      }
      for (let i = 0; i < 240; i++) {
        this.debris.push({
          active: false,
          specIndex: 0,
          chunkIdx: 0,
          x: 0,
          y: 0,
          z: 20,
          vx: 0,
          vy: 0,
          vz: 0,
          rot: 0,
          rotVel: 0,
          bounces: 0,
          age: 0,
          maxAge: 2.8
        });
      }
      for (let i = 0; i < 380; i++) {
        this.sparks.push({
          active: false,
          x: 0,
          y: 0,
          z: 20,
          vx: 0,
          vy: 0,
          vz: 0,
          size: 3,
          color: "#fff0c2",
          age: 0,
          maxAge: 0.4,
          gravity: 560
        });
      }
      for (let i = 0; i < 96; i++) {
        this.scorches.push({ active: false, x: 0, y: 0, radius: 24, age: 0, maxAge: 10, tint: "#384158" });
      }
      for (let i = 0; i < 128; i++) {
        this.popups.push({
          active: false,
          x: 0,
          y: 0,
          z: 45,
          text: "0",
          color: "#f2f7ff",
          scale: 1,
          age: 0,
          maxAge: 0.7
        });
      }
      this.seedInitialSwarm(this.targetSwarmSize);
    }
    rand() {
      return nextRand(this.rng);
    }
    seedInitialSwarm(count) {
      this.targetSwarmSize = Math.max(6, Math.min(110, count));
      for (let i = 0; i < Math.min(this.targetSwarmSize, 110); i++) {
        const r = this.rand();
        const specIdx = r < 0.36 ? 0 : r < 0.68 ? 1 : r < 0.84 ? 2 : r < 0.96 ? 3 : r < 0.985 ? 4 : 5;
        const ringAng = i / Math.max(1, count) * Math.PI * 2 + (this.rand() - 0.5) * 0.45;
        const dist = 240 + this.rand() * 360;
        this.spawnEnemyAt(specIdx, this.hero.x + Math.cos(ringAng) * dist, this.hero.y + Math.sin(ringAng) * dist);
      }
    }
    setSwarmDensity(count) {
      this.targetSwarmSize = Math.max(6, Math.min(110, count));
      let cur = this.countActiveEnemies();
      if (cur > this.targetSwarmSize) {
        for (const e of this.enemies) {
          if (!e.active || e.cat === "mech") continue;
          e.active = false;
          cur--;
          if (cur <= this.targetSwarmSize) break;
        }
      } else {
        while (cur < this.targetSwarmSize) {
          this.spawnRandomPerimeterEnemy();
          cur++;
        }
      }
    }
    spawnBossPair() {
      this.spawnEnemyAt(4, this.hero.x - 270, this.hero.y - 160);
      this.spawnEnemyAt(5, this.hero.x + 280, this.hero.y - 150);
    }
    spawnEnemyAt(specIndex, wx, wy) {
      const slot = this.enemies.find((e) => !e.active);
      if (!slot) return null;
      const clampedIdx = (specIndex % ALIEN_SPRITE_STACK_UNITS.length + ALIEN_SPRITE_STACK_UNITS.length) % ALIEN_SPRITE_STACK_UNITS.length;
      const spec = ALIEN_SPRITE_STACK_UNITS[clampedIdx];
      const stats = combatStatsForSpec(spec);
      const seed = hash32(this.nextUid * 7919 + this.rng.s);
      slot.active = true;
      slot.uid = this.nextUid++;
      slot.specIndex = clampedIdx;
      slot.spec = spec;
      slot.cat = spec.cat;
      slot.x = Math.max(-this.arenaHalfW + 80, Math.min(this.arenaHalfW - 80, wx));
      slot.y = Math.max(-this.arenaHalfH + 80, Math.min(this.arenaHalfH - 80, wy));
      slot.z = spec.hoverAltitudePx;
      slot.vx = 0;
      slot.vy = 0;
      slot.vz = 0;
      slot.yawRad = Math.atan2(this.hero.x - slot.x, this.hero.y - slot.y);
      slot.hitRadius = stats.hitRadius;
      slot.mass = stats.mass;
      slot.hp = stats.hp;
      slot.maxHp = stats.hp;
      slot.poise = stats.poise;
      slot.maxPoise = stats.poise;
      slot.armorBroken = false;
      slot.hitFlashTimer = 0;
      slot.staggerTimer = 0;
      slot.launchTumbleAngle = 0;
      slot.launchTumbleVel = 0;
      slot.bounceCount = 0;
      slot.instanceSeed = seed;
      slot.bobPhase = this.rand() * Math.PI * 2;
      slot.bobFreq = 2.1 + this.rand() * 1.5;
      slot.animPhase = this.rand();
      slot.animSpeed = 0.74 + this.rand() * 0.56;
      slot.orbitSign = this.rand() < 0.5 ? -1 : 1;
      slot.preferredRange = stats.preferredRange * (0.76 + this.rand() * 0.48);
      slot.strafeTimer = 0.5 + this.rand() * 2.2;
      slot.strafeOffsetAng = (this.rand() - 0.5) * 0.9;
      slot.attackKind = attackKindForSpec(spec);
      slot.attackPhase = "idle";
      slot.attackTimer = 0;
      slot.attackDuration = 0;
      slot.attackCooldown = 0.65 + this.rand() * 2.8;
      slot.targetLockX = this.hero.x;
      slot.targetLockY = this.hero.y;
      slot.lockedYawRad = slot.yawRad;
      slot.activeBeamId = -1;
      return slot;
    }
    spawnRandomPerimeterEnemy() {
      const r = this.rand();
      const specIdx = r < 0.36 ? 0 : r < 0.68 ? 1 : r < 0.85 ? 2 : r < 0.97 ? 3 : r < 0.985 ? 4 : 5;
      const ang = this.rand() * Math.PI * 2;
      const dist = 420 + this.rand() * 190;
      this.spawnEnemyAt(specIdx, this.hero.x + Math.cos(ang) * dist, this.hero.y + Math.sin(ang) * dist);
    }
    // =========================================================================
    // Pool Allocators (O(1) Ring Buffers — Zero Allocation!)
    // =========================================================================
    allocHeroVfx() {
      const item = this.heroVfx[this.vfxCursor % this.heroVfx.length];
      this.vfxCursor++;
      item.active = true;
      item.age = 0;
      return item;
    }
    allocBeam() {
      const idx = this.beamCursor % this.beams.length;
      this.beamCursor++;
      const item = this.beams[idx];
      item.active = true;
      item.telegraphAge = 0;
      item.fireAge = 0;
      item.phase = "telegraph";
      item.hasDamagedHero = false;
      return { id: idx, item };
    }
    allocBolt() {
      const item = this.bolts[this.boltCursor % this.bolts.length];
      this.boltCursor++;
      item.active = true;
      item.age = 0;
      return item;
    }
    allocDebris() {
      const item = this.debris[this.debrisCursor % this.debris.length];
      this.debrisCursor++;
      item.active = true;
      item.age = 0;
      item.bounces = 0;
      return item;
    }
    allocSpark() {
      const item = this.sparks[this.sparkCursor % this.sparks.length];
      this.sparkCursor++;
      item.active = true;
      item.age = 0;
      return item;
    }
    allocScorch() {
      const item = this.scorches[this.scorchCursor % this.scorches.length];
      this.scorchCursor++;
      item.active = true;
      item.age = 0;
      return item;
    }
    allocPopup() {
      const item = this.popups[this.popupCursor % this.popups.length];
      this.popupCursor++;
      item.active = true;
      item.age = 0;
      return item;
    }
    // =========================================================================
    // CHANNEL A: Hero Skill Actions (Emits ONLY Hero Skill VFX + CombatImpactEvent!)
    // =========================================================================
    triggerHeroCrescentCleave(aimAngle) {
      const h = this.hero;
      let ang = aimAngle;
      if (ang === void 0) {
        const nearest = this.findNearestEnemy(h.x, h.y, 440);
        ang = nearest ? Math.atan2(nearest.y - h.y, nearest.x - h.x) : Math.PI * 0.5 - h.facingRad;
      }
      h.facingRad = Math.atan2(Math.cos(ang), Math.sin(ang));
      h.activeClip = this.rand() < 0.5 ? "split_kick" : "axe_kick";
      h.clipTimer = 0.34;
      h.cleaveCooldown = 0.52;
      const arc = this.allocHeroVfx();
      arc.kind = "crescent_arc";
      arc.x = h.x;
      arc.y = h.y;
      arc.z = 26;
      arc.angle = ang;
      arc.radius = 128;
      arc.maxRadius = 156;
      arc.duration = 0.26;
      arc.colorCore = "#f5fcff";
      arc.colorMid = "#9be8ff";
      arc.colorEdge = "#c090ff";
      let hitCount = 0;
      const reach = 165;
      for (const e of this.enemies) {
        if (!e.active) continue;
        const dx = e.x - h.x;
        const dy = e.y - h.y;
        const dist = Math.hypot(dx, dy);
        if (dist > reach + e.hitRadius) continue;
        const eAng = Math.atan2(dy, dx);
        let dAng = eAng - ang;
        while (dAng > Math.PI) dAng -= Math.PI * 2;
        while (dAng < -Math.PI) dAng += Math.PI * 2;
        if (Math.abs(dAng) > 1.55 && dist > 48) continue;
        const inv = dist > 0.01 ? 1 / dist : 1;
        const isCrit = this.rand() < 0.28 || e.armorBroken;
        this.applyImpactToAlienEntity(e, {
          sourceSkillId: "feisi_crescent_kick",
          damage: isCrit ? 112 : 68,
          poiseDamage: 46,
          dirX: dx * inv,
          dirY: dy * inv,
          knockbackSpeed: 185,
          launchVz: isCrit ? 240 : 0,
          hitWorldX: e.x,
          hitWorldY: e.y,
          hitWorldZ: e.z + 18,
          isCrit
        });
        const fl = this.allocHeroVfx();
        fl.kind = "star_flare";
        fl.x = e.x;
        fl.y = e.y;
        fl.z = e.z + 20;
        fl.angle = ang;
        fl.radius = isCrit ? 34 : 22;
        fl.maxRadius = isCrit ? 48 : 30;
        fl.duration = 0.16;
        fl.colorCore = "#ffffff";
        fl.colorMid = isCrit ? "#ffd880" : "#a6f0ff";
        fl.colorEdge = "#d094ff";
        hitCount++;
      }
      if (hitCount >= 3) {
        this.shakeAmp = Math.max(this.shakeAmp, 3.5);
        this.hitstopTimer = Math.max(this.hitstopTimer, 0.025);
      }
      return hitCount;
    }
    /** Skill 1 (`Space`): Expanding Frost-Mist Nova Ring -> mass Armor-Break (`击破`) + Radial Launch (`击飞`)! */
    triggerHeroFrostNova() {
      const h = this.hero;
      h.novaCooldown = 2.4;
      h.activeClip = "perfume_shield_hold";
      h.clipTimer = 0.42;
      const ring = this.allocHeroVfx();
      ring.kind = "nova_ring";
      ring.x = h.x;
      ring.y = h.y;
      ring.z = 8;
      ring.angle = 0;
      ring.radius = 28;
      ring.maxRadius = 250;
      ring.duration = 0.46;
      ring.colorCore = "#eefbff";
      ring.colorMid = "#72d8ff";
      ring.colorEdge = "#4e8ce6";
      let hitCount = 0;
      for (const e of this.enemies) {
        if (!e.active) continue;
        const dx = e.x - h.x;
        const dy = e.y - h.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 250 + e.hitRadius) continue;
        const inv = dist > 0.01 ? 1 / dist : 1;
        this.applyImpactToAlienEntity(e, {
          sourceSkillId: "feisi_frost_nova",
          damage: 105,
          poiseDamage: 165,
          // Guaranteed Armor-Break (`击破`) on drones & robots!
          dirX: dx * inv,
          dirY: dy * inv,
          knockbackSpeed: 310,
          launchVz: 430,
          // Dramatic parabolic knockback launch (`击飞`)!
          hitWorldX: e.x,
          hitWorldY: e.y,
          hitWorldZ: e.z + 16,
          isCrit: true
        });
        hitCount++;
      }
      this.shakeAmp = Math.max(this.shakeAmp, 6.5);
      if (hitCount > 0) this.hitstopTimer = Math.max(this.hitstopTimer, 0.042);
      return hitCount;
    }
    /** Skill 2 (`Q`): Prism Sky-Lance Pillar + Golden-White Blast Dome -> massive Execution Destroy (`击毁`)! */
    triggerHeroPrismPillar(targetX, targetY) {
      const h = this.hero;
      h.pillarCooldown = 3.2;
      let tx = targetX;
      let ty = targetY;
      if (tx === void 0 || ty === void 0) {
        const cluster = this.findDensestClusterCenter(380);
        tx = cluster.x;
        ty = cluster.y;
      }
      const pillar = this.allocHeroVfx();
      pillar.kind = "prism_pillar";
      pillar.x = tx;
      pillar.y = ty;
      pillar.z = 0;
      pillar.angle = 0;
      pillar.radius = 44;
      pillar.maxRadius = 155;
      pillar.duration = 0.56;
      pillar.colorCore = "#fffdf0";
      pillar.colorMid = "#ffe48a";
      pillar.colorEdge = "#72d8ff";
      const dome = this.allocHeroVfx();
      dome.kind = "blast_dome";
      dome.x = tx;
      dome.y = ty;
      dome.z = 0;
      dome.angle = 0;
      dome.radius = 24;
      dome.maxRadius = 160;
      dome.duration = 0.42;
      dome.colorCore = "#fffce4";
      dome.colorMid = "#ffd468";
      dome.colorEdge = "#f28b52";
      const sc = this.allocScorch();
      sc.x = tx;
      sc.y = ty;
      sc.radius = 86;
      sc.maxAge = 12;
      sc.tint = "#384664";
      let hitCount = 0;
      for (const e of this.enemies) {
        if (!e.active) continue;
        const dx = e.x - tx;
        const dy = e.y - ty;
        const dist = Math.hypot(dx, dy);
        if (dist > 165 + e.hitRadius) continue;
        const inv = dist > 0.01 ? 1 / dist : 1;
        this.applyImpactToAlienEntity(e, {
          sourceSkillId: "feisi_prism_pillar",
          damage: 240,
          poiseDamage: 220,
          dirX: dx * inv,
          dirY: dy * inv,
          knockbackSpeed: 280,
          launchVz: 390,
          hitWorldX: e.x,
          hitWorldY: e.y,
          hitWorldZ: e.z + 20,
          isCrit: true
        });
        hitCount++;
      }
      this.shakeAmp = Math.max(this.shakeAmp, 8);
      if (hitCount > 0) this.hitstopTimer = Math.max(this.hitstopTimer, 0.05);
      return hitCount;
    }
    /** Forces nearby enemies to start staggered beam/pillar/bolt telegraphs so the user can test enemy ballistics on demand! */
    triggerEnemyVolleyTest() {
      let triggered = 0;
      for (const e of this.enemies) {
        if (!e.active || e.attackPhase !== "idle") continue;
        const dist = Math.hypot(e.x - this.hero.x, e.y - this.hero.y);
        if (dist > 520) continue;
        e.attackCooldown = this.rand() * 0.38;
        triggered++;
        if (triggered >= 10) break;
      }
      return triggered;
    }
    // =========================================================================
    // CHANNEL B: Target-Owned Mechanical Reaction & Destruction System (DECOUPLED!)
    //   Decides what happens to THIS alien object based strictly on its OWN
    //   material, poise, mass, palette, and stacked voxel modules!
    // =========================================================================
    applyImpactToAlienEntity(e, impact) {
      if (!e.active) return { hit: false, armorBrokenNow: false, launchedNow: false, destroyedNow: false };
      const pal = e.spec.palette15;
      const sparkCoreCol = rgbStr(pal[14] || pal[11]);
      const sparkEnergyCol = rgbStr(pal[10] || pal[9]);
      const sparkMetalCol = rgbStr(pal[5] || pal[2]);
      const effDmg = Math.round(impact.damage * (e.armorBroken ? 1.5 : 1));
      e.hp -= effDmg;
      e.poise -= impact.poiseDamage;
      e.hitFlashTimer = 0.085;
      this.hitsDealt++;
      const kb = impact.knockbackSpeed / e.mass;
      e.vx += impact.dirX * kb;
      e.vy += impact.dirY * kb;
      e.staggerTimer = Math.max(e.staggerTimer, 0.16 / Math.sqrt(e.mass));
      const sparkCount = impact.isCrit ? 8 : 5;
      for (let i = 0; i < sparkCount; i++) {
        const sp = this.allocSpark();
        const spreadAng = Math.atan2(impact.dirY, impact.dirX) + (this.rand() - 0.5) * 1.45;
        const spd = 95 + this.rand() * 195;
        sp.x = impact.hitWorldX;
        sp.y = impact.hitWorldY;
        sp.z = impact.hitWorldZ;
        sp.vx = Math.cos(spreadAng) * spd;
        sp.vy = Math.sin(spreadAng) * spd;
        sp.vz = 75 + this.rand() * 165;
        sp.size = this.rand() < 0.4 ? 4 : 3;
        sp.color = i === 0 ? sparkCoreCol : i & 1 ? sparkEnergyCol : sparkMetalCol;
        sp.maxAge = 0.24 + this.rand() * 0.22;
        sp.gravity = 560;
      }
      const pop = this.allocPopup();
      pop.x = e.x + (this.rand() - 0.5) * 18;
      pop.y = e.y;
      pop.z = e.z + e.spec.heightMeters * 42;
      pop.text = String(effDmg);
      pop.color = impact.isCrit || e.armorBroken ? "#ffe07a" : "#f0f6ff";
      pop.scale = impact.isCrit ? 1.25 : 1;
      pop.maxAge = 0.65;
      let armorBrokenNow = false;
      if (!e.armorBroken && e.poise <= 0 && e.hp > 0) {
        e.armorBroken = true;
        armorBrokenNow = true;
        this.armorBreaks++;
        e.staggerTimer = Math.max(e.staggerTimer, 0.58);
        if (e.attackPhase === "telegraph") {
          this.cancelEnemyBeam(e);
          e.attackPhase = "idle";
          e.attackCooldown = 1.6 + this.rand() * 1.2;
        }
        const modCount = e.spec.modules.length;
        for (let m = 0; m < Math.min(3, modCount); m++) {
          const db = this.allocDebris();
          const a = m / 3 * Math.PI * 2 + this.rand() * 0.8;
          const spd = 115 + this.rand() * 125;
          db.specIndex = e.specIndex;
          db.chunkIdx = m;
          db.x = e.x;
          db.y = e.y;
          db.z = e.z + 18;
          db.vx = Math.cos(a) * spd + impact.dirX * 65;
          db.vy = Math.sin(a) * spd + impact.dirY * 65;
          db.vz = 175 + this.rand() * 145;
          db.rot = this.rand() * Math.PI * 2;
          db.rotVel = (this.rand() < 0.5 ? -1 : 1) * (5 + this.rand() * 7);
          db.maxAge = 2.2;
        }
        const bPop = this.allocPopup();
        bPop.x = e.x;
        bPop.y = e.y;
        bPop.z = e.z + e.spec.heightMeters * 54;
        bPop.text = "\u51FB\u7834 BREAK!";
        bPop.color = "#76f2ff";
        bPop.scale = 1.3;
        bPop.maxAge = 0.88;
        const brRing = this.allocHeroVfx();
        brRing.kind = "nova_ring";
        brRing.x = e.x;
        brRing.y = e.y;
        brRing.z = e.z + 14;
        brRing.radius = 12;
        brRing.maxRadius = e.hitRadius * 2.4;
        brRing.duration = 0.28;
        brRing.colorCore = sparkCoreCol;
        brRing.colorMid = sparkEnergyCol;
        brRing.colorEdge = sparkMetalCol;
      }
      let launchedNow = false;
      const effLaunchVz = impact.launchVz / e.mass;
      if (effLaunchVz >= 130 && e.hp > 0) {
        e.vz = Math.max(e.vz, effLaunchVz);
        e.launchTumbleVel = (this.rand() < 0.5 ? -1 : 1) * (8.5 + this.rand() * 6);
        e.bounceCount = 0;
        launchedNow = true;
        this.launches++;
        if (e.attackPhase === "telegraph") {
          this.cancelEnemyBeam(e);
          e.attackPhase = "idle";
          e.attackCooldown = 1.4 + this.rand() * 1.1;
        }
      }
      let destroyedNow = false;
      if (e.hp <= 0) {
        destroyedNow = true;
        this.kills++;
        this.destroys++;
        this.cancelEnemyBeam(e);
        e.active = false;
        const dome = this.allocHeroVfx();
        dome.kind = "blast_dome";
        dome.x = e.x;
        dome.y = e.y;
        dome.z = e.z + 10;
        dome.radius = 12;
        dome.maxRadius = e.cat === "mech" ? 115 : e.cat === "robot" ? 62 : 42;
        dome.duration = e.cat === "mech" ? 0.44 : 0.26;
        dome.colorCore = rgbStr(pal[14]);
        dome.colorMid = rgbStr(pal[13]);
        dome.colorEdge = rgbStr(pal[10]);
        const chunkCount = Math.max(4, Math.min(8, e.spec.modules.length + 2));
        for (let m = 0; m < chunkCount; m++) {
          const db = this.allocDebris();
          const a = m / chunkCount * Math.PI * 2 + (this.rand() - 0.5) * 0.5;
          const spd = (e.cat === "mech" ? 160 : 120) + this.rand() * 140;
          db.specIndex = e.specIndex;
          db.chunkIdx = m % e.spec.modules.length;
          db.x = e.x + Math.cos(a) * 8;
          db.y = e.y + Math.sin(a) * 8;
          db.z = e.z + 10 + m % 3 * 10;
          db.vx = Math.cos(a) * spd + impact.dirX * 85;
          db.vy = Math.sin(a) * spd + impact.dirY * 85;
          db.vz = 190 + this.rand() * 190;
          db.rot = this.rand() * Math.PI * 2;
          db.rotVel = (this.rand() < 0.5 ? -1 : 1) * (6 + this.rand() * 8);
          db.maxAge = 2.6 + this.rand() * 0.9;
        }
        const burstN = e.cat === "mech" ? 28 : e.cat === "robot" ? 16 : 10;
        for (let i = 0; i < burstN; i++) {
          const sp = this.allocSpark();
          const a = this.rand() * Math.PI * 2;
          const spd = 70 + this.rand() * 230;
          sp.x = e.x;
          sp.y = e.y;
          sp.z = e.z + 16;
          sp.vx = Math.cos(a) * spd;
          sp.vy = Math.sin(a) * spd;
          sp.vz = 100 + this.rand() * 220;
          sp.size = this.rand() < 0.45 ? 5 : 3;
          sp.color = i % 3 === 0 ? sparkCoreCol : i % 3 === 1 ? sparkEnergyCol : sparkMetalCol;
          sp.maxAge = 0.35 + this.rand() * 0.38;
          sp.gravity = 540;
        }
        const sc = this.allocScorch();
        sc.x = e.x;
        sc.y = e.y;
        sc.radius = e.cat === "mech" ? 68 : e.cat === "robot" ? 38 : 24;
        sc.maxAge = 11;
        sc.tint = "#384158";
        this.shakeAmp = Math.max(this.shakeAmp, e.cat === "mech" ? 9.5 : e.cat === "robot" ? 4.2 : 2.2);
      }
      return { hit: true, armorBrokenNow, launchedNow, destroyedNow };
    }
    cancelEnemyBeam(e) {
      if (e.activeBeamId >= 0 && e.activeBeamId < this.beams.length) {
        const b = this.beams[e.activeBeamId];
        if (b.ownerUid === e.uid) b.active = false;
      }
      e.activeBeamId = -1;
    }
    // =========================================================================
    // 5. Simulation Step (O(N), Zero Allocation, 60fps Budget < 0.5ms!)
    // =========================================================================
    step(dtRaw, input) {
      const t0 = typeof performance !== "undefined" ? performance.now() : 0;
      const dt = Math.min(0.05, Math.max(0, dtRaw));
      if (this.hitstopTimer > 0) {
        this.hitstopTimer = Math.max(0, this.hitstopTimer - dt);
        this.shakeAmp *= Math.exp(-16 * dt);
        this.shakeX = (this.rand() - 0.5) * 2 * this.shakeAmp;
        this.shakeY = (this.rand() - 0.5) * 2 * this.shakeAmp;
        return;
      }
      this.elapsedSec += dt;
      this.stepHero(dt, input);
      this.stepOrbitingOrbs(dt);
      this.stepEnemiesAndBallistics(dt);
      this.stepBeamsAndBolts(dt);
      this.stepPools(dt);
      this.spawnAcc += dt;
      if (this.spawnAcc >= 0.45) {
        this.spawnAcc = 0;
        const cur = this.countActiveEnemies();
        if (cur < this.targetSwarmSize) {
          const toSpawn = Math.min(3, this.targetSwarmSize - cur);
          for (let i = 0; i < toSpawn; i++) this.spawnRandomPerimeterEnemy();
        }
      }
      this.camX += (this.hero.x - this.camX) * Math.min(1, dt * 8.5);
      this.camY += (this.hero.y - this.camY) * Math.min(1, dt * 8.5);
      this.shakeAmp *= Math.exp(-14 * dt);
      if (this.shakeAmp < 0.15) {
        this.shakeAmp = 0;
        this.shakeX = 0;
        this.shakeY = 0;
      } else {
        this.shakeX = (this.rand() - 0.5) * 2 * this.shakeAmp;
        this.shakeY = (this.rand() - 0.5) * 2 * this.shakeAmp;
      }
      if (typeof performance !== "undefined") {
        this.lastStepMs = performance.now() - t0;
      }
    }
    stepHero(dt, input) {
      const h = this.hero;
      h.hitFlashTimer = Math.max(0, h.hitFlashTimer - dt);
      h.invulnTimer = Math.max(0, h.invulnTimer - dt);
      h.dashCooldown = Math.max(0, h.dashCooldown - dt);
      h.cleaveCooldown = Math.max(0, h.cleaveCooldown - dt);
      h.novaCooldown = Math.max(0, h.novaCooldown - dt);
      h.pillarCooldown = Math.max(0, h.pillarCooldown - dt);
      h.clipTimer = Math.max(0, h.clipTimer - dt);
      if (h.hp < h.maxHp) h.hp = Math.min(h.maxHp, h.hp + 18 * dt);
      let mx = input.moveX;
      let my = input.moveY;
      const hasManualMove = Math.abs(mx) > 0.05 || Math.abs(my) > 0.05;
      if (hasManualMove) h.aiAutoMow = false;
      if (h.aiAutoMow) {
        let repelX = 0;
        let repelY = 0;
        let nearCount = 0;
        for (const b of this.beams) {
          if (!b.active) continue;
          const dx = h.x - b.dstX;
          const dy = h.y - b.dstY;
          const d = Math.hypot(dx, dy);
          if (d < b.radius + 70) {
            const inv = d > 0.01 ? 1 / d : 1;
            repelX += dx * inv * 2.4;
            repelY += dy * inv * 2.4;
          }
        }
        for (const e of this.enemies) {
          if (!e.active) continue;
          const dx = h.x - e.x;
          const dy = h.y - e.y;
          const d = Math.hypot(dx, dy);
          if (d < 155) nearCount++;
          if (d < 82) {
            const inv = d > 0.01 ? 1 / d : 1;
            repelX += dx * inv * 1.1;
            repelY += dy * inv * 1.1;
          }
        }
        const target = this.findNearestEnemy(h.x, h.y, 900);
        if (target) {
          const dx = target.x - h.x;
          const dy = target.y - h.y;
          const d = Math.hypot(dx, dy) || 1;
          const approach = d > 135 ? 0.85 : -0.15;
          mx = dx / d * approach - dy / d * 0.72 + repelX;
          my = dy / d * approach + dx / d * 0.72 + repelY;
        } else {
          mx = Math.cos(this.elapsedSec * 0.7);
          my = Math.sin(this.elapsedSec * 0.7);
        }
        if (Math.abs(h.x) > this.arenaHalfW * 0.65) mx -= Math.sign(h.x) * 1.4;
        if (Math.abs(h.y) > this.arenaHalfH * 0.65) my -= Math.sign(h.y) * 1.4;
        if (h.novaCooldown <= 0 && nearCount >= 5) this.triggerHeroFrostNova();
        if (h.pillarCooldown <= 0 && this.countActiveEnemies() >= 6) this.triggerHeroPrismPillar();
      }
      const mLen = Math.hypot(mx, my);
      if (mLen > 0.01) {
        mx /= mLen;
        my /= mLen;
      }
      if (input.wantDash && h.dashCooldown <= 0) {
        h.dashTimer = 0.2;
        h.dashCooldown = 1.05;
        h.invulnTimer = 0.26;
        h.dashVx = (mLen > 0.01 ? mx : Math.sin(h.facingRad)) * 520;
        h.dashVy = (mLen > 0.01 ? my : Math.cos(h.facingRad)) * 520;
      }
      if (h.dashTimer > 0) {
        h.dashTimer = Math.max(0, h.dashTimer - dt);
        h.vx = h.dashVx;
        h.vy = h.dashVy;
      } else {
        const moveSpeed = 235;
        h.vx = mx * moveSpeed;
        h.vy = my * moveSpeed;
      }
      h.x = Math.max(-this.arenaHalfW + 64, Math.min(this.arenaHalfW - 64, h.x + h.vx * dt));
      h.y = Math.max(-this.arenaHalfH + 64, Math.min(this.arenaHalfH - 64, h.y + h.vy * dt));
      if (Math.hypot(h.vx, h.vy) > 16) {
        h.facingRad = Math.atan2(h.vx, h.vy);
        if (h.clipTimer <= 0) h.activeClip = "run";
      } else if (h.clipTimer <= 0) {
        h.activeClip = "idle";
      }
      if (input.wantNova && h.novaCooldown <= 0) this.triggerHeroFrostNova();
      if (input.wantPillar && h.pillarCooldown <= 0) this.triggerHeroPrismPillar();
      if ((input.wantCleave || h.cleaveCooldown <= 0) && h.cleaveCooldown <= 0) {
        const nearest = this.findNearestEnemy(h.x, h.y, 200);
        if (nearest || input.wantCleave) {
          this.triggerHeroCrescentCleave(nearest ? Math.atan2(nearest.y - h.y, nearest.x - h.x) : void 0);
        }
      }
    }
    stepOrbitingOrbs(dt) {
      const h = this.hero;
      h.orbAngle = (h.orbAngle + dt * 3.1) % (Math.PI * 2);
      const orbRadius = 92;
      const orbCount = 6;
      for (let k = 0; k < orbCount; k++) {
        const a = h.orbAngle + k * Math.PI * 2 / orbCount;
        const ox = h.x + Math.cos(a) * orbRadius;
        const oy = h.y + Math.sin(a) * orbRadius;
        for (const e of this.enemies) {
          if (!e.active) continue;
          const dx = e.x - ox;
          const dy = e.y - oy;
          const rr = e.hitRadius + 15;
          if (dx * dx + dy * dy > rr * rr) continue;
          const lastHit = this.orbHitMemory.get(e.uid) ?? -9;
          if (this.elapsedSec - lastHit < 0.34) continue;
          this.orbHitMemory.set(e.uid, this.elapsedSec);
          const hdx = e.x - h.x;
          const hdy = e.y - h.y;
          const hd = Math.hypot(hdx, hdy) || 1;
          this.applyImpactToAlienEntity(e, {
            sourceSkillId: "feisi_orbit_orbs",
            damage: 38,
            poiseDamage: 24,
            dirX: hdx / hd,
            dirY: hdy / hd,
            knockbackSpeed: 120,
            launchVz: 0,
            hitWorldX: ox,
            hitWorldY: oy,
            hitWorldZ: 22,
            isCrit: false
          });
        }
      }
      if (this.orbHitMemory.size > 200) {
        for (const [k, ts] of this.orbHitMemory) {
          if (this.elapsedSec - ts > 1) this.orbHitMemory.delete(k);
        }
      }
    }
    stepEnemiesAndBallistics(dt) {
      const h = this.hero;
      for (let i = 0; i < this.enemies.length; i++) {
        const e = this.enemies[i];
        if (!e.active) continue;
        e.hitFlashTimer = Math.max(0, e.hitFlashTimer - dt);
        e.staggerTimer = Math.max(0, e.staggerTimer - dt);
        e.animPhase = (e.animPhase + dt * e.animSpeed * 0.55) % 1;
        if (e.armorBroken && this.rand() < dt * 7.5) {
          const sp = this.allocSpark();
          sp.x = e.x + (this.rand() - 0.5) * 18;
          sp.y = e.y + (this.rand() - 0.5) * 12;
          sp.z = e.z + 18 + this.rand() * 14;
          sp.vx = (this.rand() - 0.5) * 90;
          sp.vy = (this.rand() - 0.5) * 90;
          sp.vz = 55 + this.rand() * 85;
          sp.size = 3;
          sp.color = "#7ef6ff";
          sp.maxAge = 0.22;
          sp.gravity = 460;
        }
        const restZ = e.spec.hoverAltitudePx;
        const airborne = e.z > restZ + 2 || e.vz > 1;
        if (airborne) {
          e.vz -= GRAVITY_Z_PX * dt;
          e.z += e.vz * dt;
          e.launchTumbleAngle += e.launchTumbleVel * dt;
          if (e.z <= restZ) {
            e.z = restZ;
            if (Math.abs(e.vz) > 155 && e.bounceCount < 1) {
              e.vz = Math.abs(e.vz) * 0.36;
              e.bounceCount++;
              for (let k = 0; k < 5; k++) {
                const sp = this.allocSpark();
                const a = k / 5 * Math.PI * 2 + this.rand();
                sp.x = e.x;
                sp.y = e.y;
                sp.z = 4;
                sp.vx = Math.cos(a) * 95;
                sp.vy = Math.sin(a) * 95;
                sp.vz = 85;
                sp.size = 3;
                sp.color = "#b8c8e2";
                sp.maxAge = 0.24;
                sp.gravity = 520;
              }
            } else {
              e.vz = 0;
              e.launchTumbleAngle = 0;
              e.launchTumbleVel = 0;
            }
          }
        } else {
          e.z = restZ;
          e.launchTumbleAngle *= Math.exp(-12 * dt);
        }
        const dx = h.x - e.x;
        const dy = h.y - e.y;
        const dist = Math.hypot(dx, dy) || 1;
        const toHeroX = dx / dist;
        const toHeroY = dy / dist;
        e.strafeTimer -= dt;
        if (e.strafeTimer <= 0) {
          e.strafeTimer = 1.1 + this.rand() * 2.2;
          e.strafeOffsetAng = (this.rand() - 0.5) * 1.15;
          if (this.rand() < 0.25) e.orbitSign *= -1;
        }
        if (!airborne && e.staggerTimer <= 0 && e.attackPhase !== "telegraph" && e.attackPhase !== "firing") {
          const cruise = e.spec.glideSpeedPxPerSec * (0.88 + (e.animSpeed - 0.74) * 0.45);
          const radialWeight = dist > e.preferredRange + 35 ? 0.92 : dist < e.preferredRange - 55 ? -0.45 : 0.18;
          const tangentWeight = e.orbitSign * 0.55;
          const desiredVx = (toHeroX * radialWeight - toHeroY * tangentWeight) * cruise;
          const desiredVy = (toHeroY * radialWeight + toHeroX * tangentWeight) * cruise;
          e.vx += (desiredVx - e.vx) * Math.min(1, dt * 4.5);
          e.vy += (desiredVy - e.vy) * Math.min(1, dt * 4.5);
          e.yawRad = Math.atan2(dx, dy);
        } else {
          const drag = airborne ? 1.8 : 6.2;
          e.vx *= Math.exp(-drag * dt);
          e.vy *= Math.exp(-drag * dt);
        }
        for (let step = 1; step <= 4; step++) {
          const o = this.enemies[(i + step * 7) % this.enemies.length];
          if (!o.active || o === e) continue;
          const sdx = e.x - o.x;
          const sdy = e.y - o.y;
          const minSep = e.hitRadius + o.hitRadius + 8;
          const d2 = sdx * sdx + sdy * sdy;
          if (d2 > 0.01 && d2 < minSep * minSep) {
            const sd = Math.sqrt(d2);
            const push = (minSep - sd) / minSep * 140 * dt;
            e.x += sdx / sd * push;
            e.y += sdy / sd * push;
          }
        }
        e.x = Math.max(-this.arenaHalfW + 50, Math.min(this.arenaHalfW - 50, e.x + e.vx * dt));
        e.y = Math.max(-this.arenaHalfH + 50, Math.min(this.arenaHalfH - 50, e.y + e.vy * dt));
        if (airborne || e.staggerTimer > 0) continue;
        if (e.attackPhase === "idle") {
          e.attackCooldown -= dt;
          if (e.attackCooldown <= 0 && dist < 440) {
            this.startEnemyTelegraph(e);
          }
        } else if (e.attackPhase === "telegraph") {
          e.attackTimer += dt;
          if (e.attackTimer < e.attackDuration * 0.65) {
            e.targetLockX = h.x;
            e.targetLockY = h.y;
            e.yawRad = Math.atan2(e.targetLockX - e.x, e.targetLockY - e.y);
            e.lockedYawRad = e.yawRad;
            if (e.activeBeamId >= 0) {
              const b = this.beams[e.activeBeamId];
              if (b.active && b.ownerUid === e.uid) {
                b.dstX = e.targetLockX;
                b.dstY = e.targetLockY;
                if (b.kind === "orbital_pillar") {
                  b.srcX = b.dstX;
                  b.srcY = b.dstY;
                  b.srcZ = 380;
                } else if (b.kind === "eye_laser" || b.kind === "siege_beam") {
                  const muz = computeAlienMuzzleWorldPos(e, this.elapsedSec);
                  b.srcX = muz.mx;
                  b.srcY = muz.my;
                  b.srcZ = muz.mz;
                } else if (b.kind === "repulsor_ring") {
                  b.srcX = e.x;
                  b.srcY = e.y;
                  b.dstX = e.x;
                  b.dstY = e.y;
                }
              }
            }
          }
          if (e.attackTimer >= e.attackDuration) {
            this.fireEnemyAttack(e);
          }
        } else if (e.attackPhase === "firing") {
          e.attackTimer += dt;
          if (e.attackTimer >= e.attackDuration) {
            e.attackPhase = "recover";
            e.attackTimer = 0;
            e.attackDuration = 0.55 + this.rand() * 0.45;
          }
        } else if (e.attackPhase === "recover") {
          e.attackTimer += dt;
          if (e.attackTimer >= e.attackDuration) {
            e.attackPhase = "idle";
            e.attackCooldown = (e.cat === "mech" ? 1.8 : 2.1) + this.rand() * 2.4;
          }
        }
      }
    }
    startEnemyTelegraph(e) {
      e.attackPhase = "telegraph";
      e.attackTimer = 0;
      e.targetLockX = this.hero.x;
      e.targetLockY = this.hero.y;
      e.yawRad = Math.atan2(e.targetLockX - e.x, e.targetLockY - e.y);
      e.lockedYawRad = e.yawRad;
      const pal = e.spec.palette15;
      const muz = computeAlienMuzzleWorldPos(e, this.elapsedSec);
      if (e.attackKind === "eye_laser_beam") {
        e.attackDuration = 0.68;
        const { id, item } = this.allocBeam();
        e.activeBeamId = id;
        item.kind = "eye_laser";
        item.ownerUid = e.uid;
        item.srcX = muz.mx;
        item.srcY = muz.my;
        item.srcZ = muz.mz;
        item.dstX = e.targetLockX;
        item.dstY = e.targetLockY;
        item.radius = 22;
        item.widthPx = 6;
        item.telegraphDuration = e.attackDuration;
        item.fireDuration = 0.28;
        item.colorCore = rgbStr(pal[14]);
        item.colorMid = rgbStr(pal[10]);
        item.colorWarn = "#ff7a6b";
      } else if (e.attackKind === "orbital_pillar") {
        e.attackDuration = 0.85;
        const { id, item } = this.allocBeam();
        e.activeBeamId = id;
        item.kind = "orbital_pillar";
        item.ownerUid = e.uid;
        item.srcX = e.targetLockX;
        item.srcY = e.targetLockY;
        item.srcZ = 340;
        item.dstX = e.targetLockX;
        item.dstY = e.targetLockY;
        item.radius = 48;
        item.widthPx = 28;
        item.telegraphDuration = e.attackDuration;
        item.fireDuration = 0.36;
        item.colorCore = "#fff8dc";
        item.colorMid = rgbStr(pal[10]);
        item.colorWarn = "#ebc477";
      } else if (e.attackKind === "repulsor_wave") {
        e.attackDuration = 0.72;
        const { id, item } = this.allocBeam();
        e.activeBeamId = id;
        item.kind = "repulsor_ring";
        item.ownerUid = e.uid;
        item.srcX = e.x;
        item.srcY = e.y;
        item.srcZ = 6;
        item.dstX = e.x;
        item.dstY = e.y;
        item.radius = 155;
        item.widthPx = 10;
        item.telegraphDuration = e.attackDuration;
        item.fireDuration = 0.45;
        item.colorCore = rgbStr(pal[14]);
        item.colorMid = rgbStr(pal[10]);
        item.colorWarn = "#7be6ff";
      } else if (e.attackKind === "ark_siege_beam") {
        e.attackDuration = 0.92;
        const { id, item } = this.allocBeam();
        e.activeBeamId = id;
        item.kind = "siege_beam";
        item.ownerUid = e.uid;
        item.srcX = muz.mx;
        item.srcY = muz.my;
        item.srcZ = muz.mz;
        item.dstX = e.targetLockX;
        item.dstY = e.targetLockY;
        item.radius = 34;
        item.widthPx = 16;
        item.telegraphDuration = e.attackDuration;
        item.fireDuration = 0.42;
        item.colorCore = "#fff6dc";
        item.colorMid = "#ff7252";
        item.colorWarn = "#ff8b60";
      } else if (e.attackKind === "monolith_cross_beams") {
        e.attackDuration = 0.9;
        const { id, item } = this.allocBeam();
        e.activeBeamId = id;
        item.kind = "orbital_pillar";
        item.ownerUid = e.uid;
        item.srcX = e.targetLockX;
        item.srcY = e.targetLockY;
        item.srcZ = 360;
        item.dstX = e.targetLockX;
        item.dstY = e.targetLockY;
        item.radius = 64;
        item.widthPx = 38;
        item.telegraphDuration = e.attackDuration;
        item.fireDuration = 0.44;
        item.colorCore = "#fff8de";
        item.colorMid = "#d48cff";
        item.colorWarn = "#ebc477";
      } else {
        e.attackDuration = 0.52;
      }
    }
    fireEnemyAttack(e) {
      e.attackPhase = "firing";
      e.attackTimer = 0;
      const muz = computeAlienMuzzleWorldPos(e, this.elapsedSec);
      const pal = e.spec.palette15;
      if (e.attackKind === "tri_plasma_fan") {
        e.attackDuration = 0.22;
        const baseAng = Math.atan2(e.targetLockY - muz.my, e.targetLockX - muz.mx);
        const speed = 320;
        const targetDist = Math.max(80, Math.hypot(e.targetLockX - muz.mx, e.targetLockY - muz.my));
        const flightT = targetDist / speed;
        const vzToChest = (24 - muz.mz) / Math.max(0.25, flightT);
        for (const spread of [-0.22, 0, 0.22]) {
          const b = this.allocBolt();
          const a = baseAng + spread;
          b.x = muz.mx;
          b.y = muz.my;
          b.z = muz.mz;
          b.vx = Math.cos(a) * speed;
          b.vy = Math.sin(a) * speed;
          b.vz = vzToChest;
          b.radius = 11;
          b.damage = 22;
          b.maxAge = 2;
          b.colorCore = rgbStr(pal[14]);
          b.colorMid = rgbStr(pal[10]);
        }
        return;
      }
      if (e.activeBeamId >= 0) {
        const b = this.beams[e.activeBeamId];
        if (b.active && b.ownerUid === e.uid) {
          b.phase = "firing";
          b.fireAge = 0;
          if (b.kind === "eye_laser" || b.kind === "siege_beam") {
            b.srcX = muz.mx;
            b.srcY = muz.my;
            b.srcZ = muz.mz;
          }
          e.attackDuration = b.fireDuration;
        }
      } else {
        e.attackDuration = 0.3;
      }
      if (e.attackKind === "ark_siege_beam") {
        const baseAng = Math.atan2(e.targetLockY - e.y, e.targetLockX - e.x);
        const perpX = -Math.sin(baseAng);
        const perpY = Math.cos(baseAng);
        for (const side of [-1, 1]) {
          const b = this.allocBolt();
          b.x = e.x + perpX * side * 52;
          b.y = e.y + perpY * side * 52;
          b.z = e.z + 36;
          const a = Math.atan2(e.targetLockY - b.y, e.targetLockX - b.x);
          b.vx = Math.cos(a) * 340;
          b.vy = Math.sin(a) * 340;
          b.vz = (24 - b.z) / 0.9;
          b.radius = 13;
          b.damage = 30;
          b.maxAge = 2.2;
          b.colorCore = "#fff4d4";
          b.colorMid = "#ff7a4c";
        }
      }
      if (e.attackKind === "monolith_cross_beams") {
        for (let k = 0; k < 3; k++) {
          const ang = k / 3 * Math.PI * 2 + e.instanceSeed * 0.01;
          const { item } = this.allocBeam();
          item.kind = "orbital_pillar";
          item.ownerUid = e.uid;
          item.dstX = e.targetLockX + Math.cos(ang) * 115;
          item.dstY = e.targetLockY + Math.sin(ang) * 115;
          item.srcX = item.dstX;
          item.srcY = item.dstY;
          item.srcZ = 360;
          item.radius = 46;
          item.widthPx = 26;
          item.telegraphDuration = 0.48;
          item.fireDuration = 0.36;
          item.phase = "telegraph";
          item.colorCore = "#fff8de";
          item.colorMid = "#d48cff";
          item.colorWarn = "#ebc477";
        }
      }
    }
    stepBeamsAndBolts(dt) {
      const h = this.hero;
      for (const b of this.beams) {
        if (!b.active) continue;
        if (b.phase === "telegraph") {
          b.telegraphAge += dt;
          if (b.telegraphAge >= b.telegraphDuration) {
            b.phase = "firing";
            b.fireAge = 0;
          }
        } else {
          b.fireAge += dt;
          if (!b.hasDamagedHero && h.invulnTimer <= 0) {
            let hit = false;
            if (b.kind === "orbital_pillar" || b.kind === "eye_laser") {
              hit = Math.hypot(h.x - b.dstX, h.y - b.dstY) <= b.radius + 14;
            } else if (b.kind === "siege_beam") {
              hit = pointToSegmentDist(h.x, h.y, b.srcX, b.srcY, b.dstX, b.dstY) <= b.radius;
            } else if (b.kind === "repulsor_ring") {
              const p = b.fireAge / Math.max(0.05, b.fireDuration);
              const curR = b.radius * p;
              const d = Math.hypot(h.x - b.srcX, h.y - b.srcY);
              hit = Math.abs(d - curR) <= 20;
            }
            if (hit) {
              b.hasDamagedHero = true;
              h.hp = Math.max(100, h.hp - 28);
              h.hitFlashTimer = 0.14;
              h.invulnTimer = 0.32;
              this.shakeAmp = Math.max(this.shakeAmp, 3);
            }
          }
          if (b.fireAge >= b.fireDuration) {
            if (b.kind === "orbital_pillar" || b.kind === "siege_beam") {
              const sc = this.allocScorch();
              sc.x = b.dstX;
              sc.y = b.dstY;
              sc.radius = b.radius * 0.85;
              sc.maxAge = 8;
              sc.tint = "#384158";
            }
            b.active = false;
          }
        }
      }
      for (const bolt of this.bolts) {
        if (!bolt.active) continue;
        bolt.age += dt;
        bolt.x += bolt.vx * dt;
        bolt.y += bolt.vy * dt;
        bolt.z = Math.max(4, bolt.z + bolt.vz * dt);
        if (bolt.age >= bolt.maxAge) {
          bolt.active = false;
          continue;
        }
        if (h.invulnTimer <= 0) {
          const d = Math.hypot(bolt.x - h.x, bolt.y - h.y);
          if (d <= bolt.radius + 16 && bolt.z <= 86) {
            bolt.active = false;
            h.hp = Math.max(100, h.hp - bolt.damage);
            h.hitFlashTimer = 0.12;
            h.invulnTimer = 0.25;
          }
        }
      }
    }
    stepPools(dt) {
      for (const v of this.heroVfx) {
        if (!v.active) continue;
        v.age += dt;
        if (v.age >= v.duration) v.active = false;
      }
      for (const d of this.debris) {
        if (!d.active) continue;
        d.age += dt;
        if (d.age >= d.maxAge) {
          d.active = false;
          continue;
        }
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.vz -= GRAVITY_Z_PX * dt;
        d.z += d.vz * dt;
        d.rot += d.rotVel * dt;
        if (d.z <= 0) {
          d.z = 0;
          if (Math.abs(d.vz) > 95 && d.bounces < 2) {
            d.vz = Math.abs(d.vz) * 0.42;
            d.vx *= 0.68;
            d.vy *= 0.68;
            d.rotVel *= 0.65;
            d.bounces++;
          } else {
            d.vz = 0;
            d.vx *= Math.exp(-8 * dt);
            d.vy *= Math.exp(-8 * dt);
            d.rotVel *= Math.exp(-8 * dt);
          }
        }
      }
      for (const sp of this.sparks) {
        if (!sp.active) continue;
        sp.age += dt;
        if (sp.age >= sp.maxAge) {
          sp.active = false;
          continue;
        }
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vz -= sp.gravity * dt;
        sp.z = Math.max(0, sp.z + sp.vz * dt);
        if (sp.z === 0) {
          sp.vx *= 0.7;
          sp.vy *= 0.7;
          sp.vz = Math.abs(sp.vz) * 0.35;
        }
      }
      for (const sc of this.scorches) {
        if (!sc.active) continue;
        sc.age += dt;
        if (sc.age >= sc.maxAge) sc.active = false;
      }
      for (const p of this.popups) {
        if (!p.active) continue;
        p.age += dt;
        p.z += 36 * dt;
        if (p.age >= p.maxAge) p.active = false;
      }
    }
    findNearestEnemy(x, y, maxRange) {
      let best = null;
      let bestD2 = maxRange * maxRange;
      for (const e of this.enemies) {
        if (!e.active) continue;
        const dx = e.x - x;
        const dy = e.y - y;
        const d2 = dx * dx + dy * dy;
        if (d2 < bestD2) {
          bestD2 = d2;
          best = e;
        }
      }
      return best;
    }
    findDensestClusterCenter(maxRange) {
      let bestX = this.hero.x + Math.sin(this.hero.facingRad) * 140;
      let bestY = this.hero.y + Math.cos(this.hero.facingRad) * 140;
      let bestScore = -1;
      for (const e of this.enemies) {
        if (!e.active) continue;
        if (Math.hypot(e.x - this.hero.x, e.y - this.hero.y) > maxRange) continue;
        let score = 0;
        for (const o of this.enemies) {
          if (!o.active) continue;
          if (Math.hypot(o.x - e.x, o.y - e.y) <= 150) score++;
        }
        if (score > bestScore) {
          bestScore = score;
          bestX = e.x;
          bestY = e.y;
        }
      }
      return { x: bestX, y: bestY };
    }
    countActiveEnemies() {
      let n = 0;
      for (const e of this.enemies) if (e.active) n++;
      return n;
    }
    getTelemetry() {
      let activeEnemies = 0, activeBeams = 0, activeBolts = 0, activeDebris = 0, activeSparks = 0, activeHeroVfx = 0;
      for (const e of this.enemies) if (e.active) activeEnemies++;
      for (const b of this.beams) if (b.active) activeBeams++;
      for (const b of this.bolts) if (b.active) activeBolts++;
      for (const d of this.debris) if (d.active) activeDebris++;
      for (const s of this.sparks) if (s.active) activeSparks++;
      for (const v of this.heroVfx) if (v.active) activeHeroVfx++;
      return {
        elapsedSec: Number(this.elapsedSec.toFixed(2)),
        activeEnemies,
        activeBeams,
        activeBolts,
        activeDebris,
        activeSparks,
        activeHeroVfx,
        kills: this.kills,
        hitsDealt: this.hitsDealt,
        armorBreaks: this.armorBreaks,
        launches: this.launches,
        destroys: this.destroys,
        heroHp: Math.round(this.hero.hp),
        heroX: Math.round(this.hero.x),
        heroY: Math.round(this.hero.y),
        targetSwarmSize: this.targetSwarmSize,
        lastStepMs: Number(this.lastStepMs.toFixed(3))
      };
    }
  };
  function pointToSegmentDist(px, py, ax, ay, bx, by) {
    const vx = bx - ax;
    const vy = by - ay;
    const wx = px - ax;
    const wy = py - ay;
    const len2 = vx * vx + vy * vy;
    if (len2 < 1e-4) return Math.hypot(px - ax, py - ay);
    const t = Math.max(0, Math.min(1, (wx * vx + wy * vy) / len2));
    return Math.hypot(px - (ax + t * vx), py - (ay + t * vy));
  }
  return __toCommonJS(fallenCityMowingEngine_exports);
})();
