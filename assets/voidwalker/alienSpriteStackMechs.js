"use strict";
var __VW_ALIEN_MECHS__ = (() => {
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

  // src/games/voidwalker/engine/alienSpriteStackMechs.ts
  var alienSpriteStackMechs_exports = {};
  __export(alienSpriteStackMechs_exports, {
    ALIEN_MECH_STATE_LABELS: () => ALIEN_MECH_STATE_LABELS,
    ALIEN_SPRITE_STACK_UNITS: () => ALIEN_SPRITE_STACK_UNITS,
    auditAllAlienSpriteStackUnits: () => auditAllAlienSpriteStackUnits,
    computeBt601Luma: () => computeBt601Luma,
    getAlienSpriteStackUnit: () => getAlienSpriteStackUnit,
    isBreakableOuterModule: () => isBreakableOuterModule,
    prebakeAlienUnitSpriteBank: () => prebakeAlienUnitSpriteBank,
    rasterizeAlienDebrisModule: () => rasterizeAlienDebrisModule,
    rasterizeAlienSpriteStackFrame: () => rasterizeAlienSpriteStackFrame
  });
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
  function computeBt601Luma(c) {
    return 0.299 * c.r + 0.587 * c.g + 0.114 * c.b;
  }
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
  function getAlienSpriteStackUnit(id) {
    return ALIEN_SPRITE_STACK_UNITS.find((u) => u.id === id || u.code === id);
  }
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
  function isBreakableOuterModule(mod) {
    return mod.motionRole === "ring_cw" || mod.motionRole === "ring_ccw" || mod.motionRole === "shield_tri" || mod.motionRole === "petal_tri" || mod.motionRole === "turret_twin";
  }
  function rasterizeAlienSpriteStackFrame(unit, pose) {
    const width = unit.cat === "mech" ? 208 : unit.cat === "robot" ? 148 : 124;
    const height = unit.cat === "mech" ? 244 : unit.cat === "robot" ? 180 : 148;
    const pivotX = width >> 1;
    const pivotY = height - 20;
    const indexed = new Uint8Array(width * height);
    const depthBuf = new Int32Array(width * height);
    depthBuf.fill(-999999);
    const t = pose.timeSec;
    const st = pose.state;
    const explode = Math.max(0, Math.min(1, pose.explodeFactor ?? 0));
    const armorBrokenPermanent = !!pose.armorBroken;
    let hoverBob = Math.sin(t * 2.6) * 3;
    let globalScaleExpand = 0;
    let globalOffsetX = 0;
    let flareActive = false;
    let hitFlashActive = !!pose.hitFlash;
    let armorBreakBurstT = 0;
    let launchT = 0;
    let shatterT = 0;
    if (st === "move_glide") {
      hoverBob = Math.sin(t * 4.4) * 2.2 - 1.5;
    } else if (st === "telegraph_charge") {
      const cyc = t % 1.25 / 1.25;
      const ramp = Math.min(1, cyc / 0.72);
      hoverBob = 7.5 * ramp + Math.sin(t * 28) * (ramp > 0.65 ? 0.9 : 0);
      globalScaleExpand = ramp;
      flareActive = ramp > 0.32;
    } else if (st === "attack_burst") {
      const cyc = t % 0.85 / 0.85;
      if (cyc < 0.24) {
        const p = cyc / 0.24;
        hoverBob = unit.id === "alien_mech_monolith" ? -13 * Math.sin(p * Math.PI) : 2;
        globalOffsetX = Math.sin(pose.yawRad) * (p < 0.5 ? 8 : -5);
        flareActive = true;
      } else {
        const r = (cyc - 0.24) / 0.76;
        hoverBob = Math.sin(r * Math.PI) * 2 - 2 * (1 - r);
        globalOffsetX = -Math.sin(pose.yawRad) * 4 * (1 - r);
        flareActive = r < 0.25;
      }
    } else if (st === "phase2_overdrive") {
      hoverBob = 5 + Math.sin(t * 5.2) * 3.5;
      globalScaleExpand = 0.55 + Math.sin(t * 6) * 0.15;
      flareActive = true;
    } else if (st === "hit_spark") {
      const cyc = t % 0.45 / 0.45;
      const kick = Math.max(0, 1 - cyc * 2.4);
      globalOffsetX = -Math.sin(pose.yawRad) * 8 * kick + Math.sin(t * 62) * 2.5 * kick;
      hoverBob = 4 * kick + Math.cos(t * 48) * 1.5 * kick;
      hitFlashActive = cyc < 0.26;
      flareActive = cyc < 0.55;
    } else if (st === "armor_break") {
      const cyc = t % 1.35 / 1.35;
      armorBreakBurstT = Math.min(1, cyc / 0.55);
      const tremor = Math.sin(t * 44) * (1 - Math.min(1, cyc * 1.1)) * 3.2;
      globalOffsetX = tremor;
      hoverBob = -4 + Math.sin(t * 16) * 2.2;
      flareActive = (Math.floor(t * 16) & 1) === 0;
      hitFlashActive = cyc < 0.11;
    } else if (st === "knockback_launch") {
      const cyc = t % 1.2 / 1.2;
      launchT = cyc;
      if (cyc < 0.72) {
        const p = cyc / 0.72;
        hoverBob = Math.sin(p * Math.PI) * (unit.cat === "mech" ? 28 : 44);
      } else {
        const b = (cyc - 0.72) / 0.28;
        hoverBob = Math.sin(b * Math.PI) * 11 - 4 * (1 - b);
      }
      flareActive = cyc < 0.35;
    } else if (st === "shatter_death") {
      shatterT = Math.min(1, t % 1.6 / 1.15);
      hoverBob = -unit.hoverAltitudePx * 0.75 * shatterT * shatterT;
    }
    let slicesDrawn = 0;
    const isoSquashY = 0.5;
    const invIsoSquashY = 2;
    for (let mi = 0; mi < unit.modules.length; mi++) {
      const mod = unit.modules[mi];
      const breakable = isBreakableOuterModule(mod);
      if (armorBrokenPermanent && breakable) continue;
      if (st === "armor_break" && breakable && armorBreakBurstT >= 0.92) continue;
      let modYaw = pose.yawRad;
      let modZOff = 0;
      let modRadialExpand = 0;
      let modExtraX = 0;
      let modExtraY = 0;
      if (mod.motionRole === "ring_cw") {
        const spd = st === "phase2_overdrive" ? 3.8 : st === "telegraph_charge" ? 0.35 : 1.35;
        modYaw += t * spd;
      } else if (mod.motionRole === "ring_ccw") {
        const spd = st === "phase2_overdrive" ? -4.2 : st === "telegraph_charge" ? -0.25 : -1.55;
        modYaw += t * spd;
      } else if (mod.motionRole === "petal_tri" || mod.motionRole === "shield_tri") {
        const spd = st === "phase2_overdrive" ? 2.6 : 0.85;
        modYaw += t * spd;
        modRadialExpand = globalScaleExpand * 6.5 + (st === "attack_burst" ? 3.5 : 0);
      } else if (mod.motionRole === "turret_twin") {
        modYaw += Math.sin(t * 1.6) * 0.24;
        modRadialExpand = globalScaleExpand * 5;
      } else if (mod.motionRole === "monolith_tier") {
        const ti = mod.tierIndex ?? 0;
        modYaw += (ti % 2 === 0 ? 1 : -1) * t * (st === "phase2_overdrive" ? 1.4 : 0.45);
        modZOff += ti * (globalScaleExpand * 5.2 + (st === "attack_burst" ? -2 : 0));
      } else if (mod.motionRole === "core_eye") {
        modZOff += Math.sin(t * 4) * 1.4;
      }
      if (armorBreakBurstT > 0 && breakable) {
        const bAng = mi * 2.1 + 0.65;
        const spread = armorBreakBurstT * 32;
        modExtraX += Math.cos(bAng) * spread;
        modExtraY += Math.sin(bAng) * spread * isoSquashY + armorBreakBurstT * armorBreakBurstT * 14;
        modZOff += (mi % 2 ? 10 : 6) * armorBreakBurstT;
        modYaw += (mi % 2 ? 1 : -1) * armorBreakBurstT * 4.2;
      }
      if (launchT > 0) {
        const spinDir = mi & 1 ? 1 : -1;
        modYaw += launchT * Math.PI * 3 * (1 + mi * 0.12);
        modZOff += Math.sin(launchT * Math.PI) * mi * 2.4;
        modExtraX += Math.sin(launchT * Math.PI) * spinDir * 2.5;
      }
      if (explode > 0) {
        modZOff += mi * (unit.cat === "mech" ? 10 : 12) * explode;
      }
      if (shatterT > 0) {
        const shAng = mi * 1.85 + 0.4;
        const spread = shatterT * 26;
        modExtraX += Math.cos(shAng) * spread;
        modExtraY += Math.sin(shAng) * spread * isoSquashY + shatterT * shatterT * 18;
        modZOff += (mi % 2 ? 1 : -1) * shatterT * 8;
        modYaw += (mi % 2 ? 1 : -1) * shatterT * 2.4;
      }
      const cosA = Math.cos(modYaw);
      const sinA = Math.sin(modYaw);
      for (let code = 0; code < 27; code++) {
        if (!NORM27_VALID[code]) {
          tierLutScratch[code] = 1;
          continue;
        }
        const nxL = NORM27_X[code];
        const nyL = NORM27_Y[code];
        const nz = NORM27_Z[code];
        const nx = nxL * cosA - nyL * sinA;
        const ny = nxL * sinA + nyL * cosA;
        const ndl = nx * LX + ny * LY + nz * LZ;
        tierLutScratch[code] = ndl > 0.3 ? 2 : ndl < -0.18 ? 0 : 1;
      }
      const cx = (mod.gridW - 1) * 0.5;
      const cy = (mod.gridD - 1) * 0.5;
      const gw = mod.gridW;
      const gd = mod.gridD;
      const sliceStride = gw * gd;
      const voxels = mod.voxels;
      const emissive = mod.emissive;
      const normCode = mod.normCode;
      const sliceRadius = mod.sliceRadius;
      const hasExpand = modRadialExpand > 0.05;
      const screenCenterX = pivotX + globalOffsetX + modExtraX;
      const baseScreenY = pivotY + modExtraY;
      const pulseBase = Math.floor(t * 8);
      for (let z = 0; z < mod.sliceCount; z++) {
        const sr = sliceRadius[z];
        if (sr <= 0) continue;
        slicesDrawn++;
        const worldZ = unit.hoverAltitudePx + hoverBob + (mod.baseZ + z) * mod.sliceStepPx + modZOff + z * explode * 0.55;
        const screenCenterY = baseScreenY - worldZ;
        const boundR = sr + modRadialExpand + 1;
        const zOff = z * sliceStride;
        const minSx = Math.max(0, Math.floor(screenCenterX - boundR));
        const maxSx = Math.min(width - 1, Math.ceil(screenCenterX + boundR));
        const minSy = Math.max(0, Math.floor(screenCenterY - boundR * isoSquashY - 1));
        const maxSy = Math.min(height - 1, Math.ceil(screenCenterY + boundR * isoSquashY + 1));
        const zDepthBase = worldZ * 100;
        const pulseOff = pulseBase + z & 1 ? 2 : 1;
        for (let sy = minSy; sy <= maxSy; sy++) {
          const relY = (sy - screenCenterY) * invIsoSquashY;
          const depthKey = zDepthBase + relY * 12 | 0;
          const dstRow = sy * width;
          const rySin = relY * sinA;
          const ryCos = relY * cosA;
          for (let sx = minSx; sx <= maxSx; sx++) {
            const pIdx = dstRow + sx;
            if (depthKey < depthBuf[pIdx]) continue;
            const relX = sx - screenCenterX;
            let lx = relX * cosA + rySin;
            let ly = -relX * sinA + ryCos;
            if (hasExpand) {
              const rr = Math.hypot(lx, ly);
              if (rr > 2) {
                const shrink = Math.max(0, rr - modRadialExpand) / rr;
                lx *= shrink;
                ly *= shrink;
              }
            }
            const fx = lx + cx + 0.5;
            const fy = ly + cy + 0.5;
            if (fx < 0 || fx >= gw || fy < 0 || fy >= gd) continue;
            const vx = fx | 0;
            const vy = fy | 0;
            const vIdx = zOff + vy * gw + vx;
            const mat = voxels[vIdx];
            if (mat === 0) continue;
            depthBuf[pIdx] = depthKey;
            if (hitFlashActive) {
              const tTier = tierLutScratch[normCode[vIdx]];
              indexed[pIdx] = tTier === 0 ? 12 : 15;
            } else if (emissive[vIdx] !== 0) {
              const baseSlot = flareActive || armorBrokenPermanent ? 13 : mat === 5 ? 13 : 10;
              const cIdx = baseSlot + pulseOff;
              indexed[pIdx] = cIdx > 15 ? 15 : cIdx;
            } else {
              const clampedMat = mat > 3 ? 3 : mat;
              indexed[pIdx] = (clampedMat - 1) * 3 + 1 + tierLutScratch[normCode[vIdx]];
            }
          }
        }
      }
    }
    let opaquePixels = 0;
    let minY = height;
    let maxY = -1;
    for (let y = 0; y < height; y++) {
      const row = y * width;
      for (let x = 0; x < width; x++) {
        const idx = row + x;
        if (indexed[idx] === 0) continue;
        const up = y > 0 ? indexed[idx - width] : 0;
        const dn = y + 1 < height ? indexed[idx + width] : 0;
        const lt = x > 0 ? indexed[idx - 1] : 0;
        const rt = x + 1 < width ? indexed[idx + 1] : 0;
        if (!up && !dn && !lt && !rt) {
          indexed[idx] = 0;
          continue;
        }
        opaquePixels++;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
    let orphanSpecklePx = 0;
    for (let y = 0; y < height; y++) {
      const row = y * width;
      for (let x = 0; x < width; x++) {
        const idx = row + x;
        if (indexed[idx] === 0) continue;
        const up = y > 0 ? indexed[idx - width] : 0;
        const dn = y + 1 < height ? indexed[idx + width] : 0;
        const lt = x > 0 ? indexed[idx - 1] : 0;
        const rt = x + 1 < width ? indexed[idx + 1] : 0;
        if (!up && !dn && !lt && !rt) orphanSpecklePx++;
      }
    }
    return {
      width,
      height,
      pivotX,
      pivotY,
      indexed,
      opaquePixels,
      bboxH: maxY >= minY ? maxY - minY + 1 : 0,
      botRelPivot: maxY >= 0 ? maxY - pivotY : 0,
      orphanSpecklePx,
      slicesDrawn
    };
  }
  function rasterizeAlienDebrisModule(unit, moduleIndex, yawRad) {
    const mod = unit.modules[moduleIndex % unit.modules.length];
    const maxDim = Math.max(mod.gridW, mod.gridD);
    const width = Math.min(96, Math.max(32, maxDim + 8));
    const height = Math.min(96, Math.max(32, Math.ceil(maxDim * 0.55) + mod.sliceCount + 10));
    const pivotX = width >> 1;
    const pivotY = height - Math.max(8, Math.ceil(maxDim * 0.25));
    const indexed = new Uint8Array(width * height);
    const depthBuf = new Int32Array(width * height);
    depthBuf.fill(-999999);
    const cosA = Math.cos(yawRad);
    const sinA = Math.sin(yawRad);
    for (let code = 0; code < 27; code++) {
      if (!NORM27_VALID[code]) {
        tierLutScratch[code] = 1;
        continue;
      }
      const nx = NORM27_X[code] * cosA - NORM27_Y[code] * sinA;
      const ny = NORM27_X[code] * sinA + NORM27_Y[code] * cosA;
      const ndl = nx * LX + ny * LY + NORM27_Z[code] * LZ;
      tierLutScratch[code] = ndl > 0.3 ? 2 : ndl < -0.18 ? 0 : 1;
    }
    const cx = (mod.gridW - 1) * 0.5;
    const cy = (mod.gridD - 1) * 0.5;
    const gw = mod.gridW;
    const gd = mod.gridD;
    const sliceStride = gw * gd;
    const zStep = mod.sliceCount > 24 ? 2 : 1;
    let slicesDrawn = 0;
    for (let z = 0; z < mod.sliceCount; z += zStep) {
      const sr = mod.sliceRadius[z];
      if (sr <= 0) continue;
      slicesDrawn++;
      const worldZ = z / zStep;
      const screenCenterY = pivotY - worldZ;
      const boundR = Math.min(width * 0.48, sr + 1);
      const zOff = z * sliceStride;
      const minSx = Math.max(0, Math.floor(pivotX - boundR));
      const maxSx = Math.min(width - 1, Math.ceil(pivotX + boundR));
      const minSy = Math.max(0, Math.floor(screenCenterY - boundR * 0.5 - 1));
      const maxSy = Math.min(height - 1, Math.ceil(screenCenterY + boundR * 0.5 + 1));
      for (let sy = minSy; sy <= maxSy; sy++) {
        const relY = (sy - screenCenterY) * 2;
        const depthKey = worldZ * 100 + relY * 12 | 0;
        const dstRow = sy * width;
        const rySin = relY * sinA;
        const ryCos = relY * cosA;
        for (let sx = minSx; sx <= maxSx; sx++) {
          const pIdx = dstRow + sx;
          if (depthKey < depthBuf[pIdx]) continue;
          const relX = sx - pivotX;
          const fx = relX * cosA + rySin + cx + 0.5;
          const fy = -relX * sinA + ryCos + cy + 0.5;
          if (fx < 0 || fx >= gw || fy < 0 || fy >= gd) continue;
          const vIdx = zOff + (fy | 0) * gw + (fx | 0);
          const mat = mod.voxels[vIdx];
          if (mat === 0) continue;
          depthBuf[pIdx] = depthKey;
          if (mod.emissive[vIdx] !== 0) {
            indexed[pIdx] = 14;
          } else {
            const clampedMat = mat > 3 ? 3 : mat;
            indexed[pIdx] = (clampedMat - 1) * 3 + 1 + tierLutScratch[mod.normCode[vIdx]];
          }
        }
      }
    }
    let opaquePixels = 0;
    for (let y = 0; y < height; y++) {
      const row = y * width;
      for (let x = 0; x < width; x++) {
        const idx = row + x;
        if (indexed[idx] === 0) continue;
        const up = y > 0 ? indexed[idx - width] : 0;
        const dn = y + 1 < height ? indexed[idx + width] : 0;
        const lt = x > 0 ? indexed[idx - 1] : 0;
        const rt = x + 1 < width ? indexed[idx + 1] : 0;
        if (!up && !dn && !lt && !rt) {
          indexed[idx] = 0;
          continue;
        }
        opaquePixels++;
      }
    }
    return { width, height, pivotX, pivotY, indexed, opaquePixels, bboxH: height, botRelPivot: 0, orphanSpecklePx: 0, slicesDrawn };
  }
  function prebakeAlienUnitSpriteBank(unit, createCanvas) {
    const dirCount = 8;
    const normalPhases = 2;
    const brokenPhases = 1;
    const chargePhases = 1;
    const brokenRow = normalPhases;
    const chargeRow = brokenRow + brokenPhases;
    const hitRow = chargeRow + chargePhases;
    const totalRows = hitRow + 1;
    const frames = [];
    let minX = 9999, minY = 9999, maxX = -1, maxY = -1;
    let origPivotX = 0, origPivotY = 0;
    const pushFr = (fr, col, row) => {
      origPivotX = fr.pivotX;
      origPivotY = fr.pivotY;
      const w = fr.width, h = fr.height, buf = fr.indexed;
      for (let y = 0; y < h; y++) {
        const rOff = y * w;
        for (let x = 0; x < w; x++) {
          if (buf[rOff + x] !== 0) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      frames.push({ fr, col, row });
    };
    for (let d = 0; d < dirCount; d++) {
      const yawRad = d / dirCount * Math.PI * 2;
      for (let p = 0; p < normalPhases; p++) {
        pushFr(rasterizeAlienSpriteStackFrame(unit, { state: "move_glide", timeSec: p * 1.1, yawRad }), d, p);
      }
      pushFr(rasterizeAlienSpriteStackFrame(unit, { state: "move_glide", timeSec: 0.3, yawRad, armorBroken: true }), d, brokenRow);
      pushFr(rasterizeAlienSpriteStackFrame(unit, { state: "telegraph_charge", timeSec: 0.85, yawRad }), d, chargeRow);
      pushFr(rasterizeAlienSpriteStackFrame(unit, { state: "hover_idle", timeSec: 0, yawRad, hitFlash: true }), d, hitRow);
    }
    const cropX = Math.max(0, minX - 2);
    const cropY = Math.max(0, minY - 2);
    const cellW = Math.max(16, maxX - minX + 5);
    const cellH = Math.max(16, maxY - minY + 5);
    const pivotX = origPivotX - cropX;
    const pivotY = origPivotY - cropY;
    const sheet = createCanvas(cellW * dirCount, cellH * totalRows);
    const ctx = sheet.getContext("2d");
    const scratch = createCanvas(cellW, cellH);
    const sctx = scratch.getContext("2d");
    const imgData = sctx.createImageData(cellW, cellH);
    const out32 = new Uint32Array(imgData.data.buffer);
    const isLe = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
    const pal32 = new Uint32Array(16);
    for (let i = 0; i < unit.palette15.length && i < 15; i++) {
      const c = unit.palette15[i];
      pal32[i + 1] = isLe ? (255 << 24 | c.b << 16 | c.g << 8 | c.r) >>> 0 : (c.r << 24 | c.g << 16 | c.b << 8 | 255) >>> 0;
    }
    for (const { fr, col, row } of frames) {
      out32.fill(0);
      const fw = fr.width, fh = fr.height, src = fr.indexed;
      for (let y = 0; y < cellH; y++) {
        const sy = cropY + y;
        if (sy < 0 || sy >= fh) continue;
        const sRow = sy * fw;
        const dRow = y * cellW;
        for (let x = 0; x < cellW; x++) {
          const sx = cropX + x;
          if (sx < 0 || sx >= fw) continue;
          const p = src[sRow + sx];
          if (p !== 0) out32[dRow + x] = pal32[p];
        }
      }
      sctx.putImageData(imgData, 0, 0);
      ctx.drawImage(scratch, col * cellW, row * cellH);
    }
    const debrisChunks = [];
    for (let mi = 0; mi < unit.modules.length; mi++) {
      const dr = rasterizeAlienDebrisModule(unit, mi, mi * 0.9);
      if (dr.opaquePixels < 12) continue;
      const dCvs = createCanvas(dr.width, dr.height);
      const dCtx = dCvs.getContext("2d");
      const dImg = dCtx.createImageData(dr.width, dr.height);
      const d32 = new Uint32Array(dImg.data.buffer);
      for (let i = 0; i < dr.indexed.length; i++) {
        const p = dr.indexed[i];
        d32[i] = p === 0 ? 0 : pal32[p];
      }
      dCtx.putImageData(dImg, 0, 0);
      debrisChunks.push({
        canvas: dCvs,
        pivotX: dr.pivotX,
        pivotY: dr.pivotY,
        isOuterArmor: isBreakableOuterModule(unit.modules[mi])
      });
    }
    return {
      unit,
      cellW,
      cellH,
      pivotX,
      pivotY,
      dirCount,
      normalPhases,
      brokenPhases,
      chargePhases,
      brokenRow,
      chargeRow,
      hitRow,
      sheet,
      debrisChunks
    };
  }
  function auditAllAlienSpriteStackUnits() {
    const results = [];
    let allPass = true;
    for (const unit of ALIEN_SPRITE_STACK_UNITS) {
      let deadBlackCount = 0;
      let minLuma = 255;
      for (const c of unit.palette15) {
        if (c.r === 0 && c.g === 0 && c.b === 0) deadBlackCount++;
        const l = computeBt601Luma(c);
        if (l < minLuma) minLuma = l;
      }
      let maxOrphanSpeckles = 0;
      let minOpaqueAcross8Dirs = Infinity;
      let hoverGroundClearanceOk = true;
      for (let d = 0; d < 8; d++) {
        const r = rasterizeAlienSpriteStackFrame(unit, {
          state: "hover_idle",
          timeSec: d * 0.15,
          yawRad: d / 8 * Math.PI * 2
        });
        if (r.orphanSpecklePx > maxOrphanSpeckles) maxOrphanSpeckles = r.orphanSpecklePx;
        if (r.opaquePixels < minOpaqueAcross8Dirs) minOpaqueAcross8Dirs = r.opaquePixels;
        if (r.botRelPivot > 0) hoverGroundClearanceOk = false;
      }
      const ok = unit.palette15.length <= 15 && deadBlackCount === 0 && minLuma >= 44 && maxOrphanSpeckles === 0 && hoverGroundClearanceOk && minOpaqueAcross8Dirs >= 200;
      if (!ok) allPass = false;
      results.push({
        id: unit.id,
        cat: unit.cat,
        colorCount: unit.palette15.length,
        deadBlackCount,
        minLuma: Number(minLuma.toFixed(1)),
        maxOrphanSpeckles,
        hoverGroundClearanceOk,
        minOpaqueAcross8Dirs
      });
    }
    return { pass: allPass, results };
  }
  return __toCommonJS(alienSpriteStackMechs_exports);
})();
