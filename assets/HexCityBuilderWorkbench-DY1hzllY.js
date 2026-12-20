import{r as l,j as t}from"./vendor-react-BqH9RPIO.js";import{h as U,g as kt,H as ye,l as St,b as Nt,e as Ct,f as Mt,i as Rt,j as Et,k as Ve,m as Ge,n as zt,d as _t,a as Pt,p as Tt,o as Qe}from"./hexCityRenderer-UISzHMz9.js";import"./nisekoPropArt-BjkWN-q0.js";import"./weaponCombatProfiles-D1bjtczQ.js";import"./cohabitationNicheEmergence-BLYj43gn.js";import"./firearmVirtualHandsOverlay-Bx231_sA.js";import"./realtimeHandDrawnGlb-D4xlrYwd.js";import"./vendor-three-BQElM7yb.js";import"./worldMetricScale-B1soEC71.js";const It=["cbd_ring","canal_venice","cyber_grid","garden_metro"],Ot=["lujiazui_day","neon_dusk","jade_canal"],$t={lujiazui_day:"晴日陆家嘴",neon_dusk:"赛博黄昏",jade_canal:"玉带水城"},At=[0,24,60,100],Lt=64,Ht=122,at=32,$e=114,Bt=[[[0,0,0],[46,58,84],[62,78,108],[88,110,146],[238,208,152],[244,218,196],[122,236,250]],[[0,0,0],[76,42,54],[138,56,70],[186,74,88],[236,226,208],[242,214,190],[242,196,106]],[[0,0,0],[54,44,78],[78,66,110],[110,94,150],[214,118,138],[226,218,240],[104,234,220]],[[0,0,0],[42,62,56],[64,96,86],[94,138,122],[206,222,214],[244,186,94],[250,222,146]]],et=new Map;function Wt(d,m,y){const b=`${d}:${m}:${y?1:0}`,R=et.get(b);if(R)return R;const x=Lt,M=Ht,f=new Uint8Array(x*M),o=(j,g,w,L,te)=>{const X=Math.max(1,Math.round(j)),Z=Math.max(1,Math.round(g)),ge=Math.min(x-2,Math.round(j+w)),ve=Math.min(M-2,Math.round(g+L));for(let V=Z;V<ve;V++){const me=V*x;for(let G=X;G<ge;G++)f[me+G]=te}},u=[0,1,0,-1][m&3],h=(m&1)===1?-2:0,T=d>=2,p=at;if(T){const j=p-10+u*6,g=p+4-u*6;o(j,74+h,7,38,2),o(g,74+h,7,38,2),o(j+1,76+h,3,30,3),o(g+1,76+h,3,30,3),o(p-16,30+h,32,46,3),o(p+3,30+h,13,46,2),o(p-18,30+h,12,16,4),o(p+6,30+h,12,14,4),o(p-5,42+h,10,12,5),o(p-10,12+h,20,18,2),o(p-8,13+h,10,14,3),o(p-6,18+h,12,4,6),o(p-12,6+h,4,9,4),o(p+8,6+h,4,9,4)}else{const j=p-8+u*5,g=p+2-u*5;o(j,74+h,6,38,2),o(j+1,74+h,3,34,3),o(g,74+h,6,38,2),o(g+1,74+h,3,34,3),o(p-12,34+h,24,44,3),o(p+2,34+h,10,44,2),o(p-10,36+h,12,10,4),o(p-14-u*2,62+h,28,16,2),o(p-12-u*2,62+h,14,14,3),o(p-16,38+h+u*2,5,24,3),o(p+11,38+h-u*2,5,24,2),o(p-8,10+h,16,18,5),o(p-9,5+h,18,10,2),o(p-8,6+h,10,6,3),o(p-8,27+h,16,6,4);for(let w=0;w<32;w++)o(p+12+Math.round(w*.36),54+h-Math.round(w*1.15),3,3,6)}if(y)for(let j=0;j<M;j++){const g=j*x;for(let w=0;w<x>>1;w++){const L=f[g+w];f[g+w]=f[g+(x-1-w)],f[g+(x-1-w)]=L}}const E=new Uint8Array(f);for(let j=1;j<M-1;j++){const g=j*x;for(let w=1;w<x-1;w++)f[g+w]===0&&(f[g+w-1]!==0||f[g+w+1]!==0||f[g-x+w]!==0||f[g+x+w]!==0)&&(E[g+w]=1)}const z=document.createElement("canvas");z.width=x,z.height=M;const S=z.getContext("2d");if(S){S.fillStyle="rgba(40, 55, 80, 0.44)",S.fillRect(p-16,$e-2,32,6),S.fillRect(p-12,$e-4,24,10);const j=S.getImageData(0,0,x,M),g=j.data,w=Bt[d];for(let L=0;L<E.length;L++){const te=E[L];if(te===0)continue;const X=w[te],Z=L*4;g[Z]=X[0],g[Z+1]=X[1],g[Z+2]=X[2],g[Z+3]=255}S.putImageData(j,0,0)}return et.set(b,z),z}function Xt(d){const m=new Map,y=new Set;for(const b of d.parcels){const R=ye[b.archetypeId];(!R||R.walkableCenter)&&y.add(b.key)}if(y.size===0)for(const b of d.parcels)y.add(b.key);for(const b of d.parcels){if(!y.has(b.key))continue;const R=[];for(let x=0;x<6;x++){const[M,f]=Qe[x],o=d.parcelByKey[U(b.q+M,b.r+f)];if(!o||!y.has(o.key))continue;const u=b.edges[x];(u==="AVENUE"||u==="ALLEY"||u==="PLAZA"||u==="PARK")&&R.push(o)}if(R.length===0)for(let x=0;x<6;x++){const[M,f]=Qe[x],o=d.parcelByKey[U(b.q+M,b.r+f)];o&&y.has(o.key)&&R.push(o)}m.set(b.key,R)}return m}function Dt(d,m){const y=Xt(d),b=d.parcels.filter(o=>y.has(o.key)),R=b.length>0?b:d.parcels,x=[];if(m<=0||R.length===0)return{agents:x,adj:y};let M=(d.seed^1369945033)>>>0;const f=()=>(M=Math.imul(M,1664525)+1013904223>>>0,M/4294967296);for(let o=0;o<m;o++){const u=R[Math.floor(f()*R.length)],h=y.get(u.key)??[],T=h.length>0?h[Math.floor(f()*h.length)]:u,p=Math.round((f()-.5)*68),E=Math.round((f()-.5)*68),z=f(),S=u.cx+(T.cx-u.cx)*z+p,j=u.cy+(T.cy-u.cy)*z+E;x.push({x:S,y:j,vx:0,vy:0,speed:82+f()*68,fromKey:u.key,toKey:T.key,kind:o%4,phase:f()*4,facingLeft:T.cx<u.cx,laneOffsetX:p,laneOffsetY:E})}return{agents:x,adj:y}}const Kt=[{radius:2,label:"R2 · 19格",count:19},{radius:3,label:"R3 · 37格",count:37},{radius:4,label:"R4 · 61格",count:61}],tt={road:"交通干道",canal:"水系运河",cbd:"金融摩天",commercial:"商业街区",park:"生态绿廊",landmark:"地标核芯"},Yt=["东 E","东北 NE","西北 NW","西 W","西南 SW","东南 SE"];function qt(d){return d==="cbd_ring"||d==="canal_venice"||d==="cyber_grid"||d==="garden_metro"?d:"cbd_ring"}function Ft(d){return d==="lujiazui_day"||d==="neon_dusk"||d==="jade_canal"?d:"lujiazui_day"}function Zt(d){const m=Number(d);return m===2||m===3||m===4?m:3}function nt(d){if(d&&/^\d{1,8}$/.test(d)){const m=Number(d);if(m>0&&m<=16777215)return m}return 202612}function st(){return 1e5+Math.floor(Math.random()*899999)}function Jt(d,m){return Math.max(Math.abs(d),Math.abs(m),Math.abs(d+m))}function fe(d,m,y){return d<m?m:d>y?y:d}const Ut=`
.hcw-root {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 100vw;
  height: var(--app-h, 100dvh);
  background: radial-gradient(circle at 20% 0%, #152131 0%, #0a1018 52%, #070b11 100%);
  color: #efe7d8;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
  box-sizing: border-box;
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
}
.hcw-root *, .hcw-root *::before, .hcw-root *::after {
  box-sizing: border-box;
}
.hcw-topbar {
  flex-shrink: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  padding: max(10px, env(safe-area-inset-top)) 14px 10px;
  background: linear-gradient(180deg, rgba(16, 24, 34, 0.96) 0%, rgba(10, 15, 22, 0.96) 100%);
  border-bottom: 1px solid rgba(238, 201, 141, 0.24);
}
.hcw-topbar-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.hcw-back-btn {
  height: 34px;
  padding: 0 11px;
  border: 1px solid rgba(238, 201, 141, 0.34);
  background: rgba(18, 27, 38, 0.9);
  color: #f0d7a6;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
}
.hcw-back-btn:hover {
  border-color: #eec98d;
  background: rgba(42, 35, 25, 0.92);
}
.hcw-title-wrap {
  min-width: 0;
}
.hcw-title {
  margin: 0;
  font-size: 16px;
  line-height: 1.25;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: #f7ead1;
  font-family: "Songti SC", "STSong", "SimSun", serif;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.hcw-subtitle {
  font-size: 11px;
  color: #8ba0ad;
  letter-spacing: 0.04em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.hcw-metrics {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.hcw-metric-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 9px;
  background: rgba(14, 22, 32, 0.92);
  border: 1px solid rgba(130, 165, 190, 0.24);
  font-size: 11.5px;
  color: #9cb2be;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hcw-metric-pill strong {
  color: #7ef4ff;
  font-weight: 650;
}
.hcw-metric-pill.gold strong {
  color: #ffe2a8;
}
.hcw-enter-btn {
  height: 36px;
  padding: 0 16px;
  border: 1px solid #f7dba3;
  background: linear-gradient(180deg, #f3d297 0%, #d8ac64 100%);
  color: #19120a;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  box-shadow: 0 4px 16px rgba(238, 201, 141, 0.25);
}
.hcw-enter-btn:hover {
  filter: brightness(1.06);
}
.hcw-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr) 328px;
  overflow: hidden;
}
.hcw-panel {
  min-width: 0;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 11px;
  background: rgba(10, 16, 24, 0.88);
  -webkit-overflow-scrolling: touch;
}
.hcw-panel-left {
  border-right: 1px solid rgba(238, 201, 141, 0.16);
}
.hcw-panel-right {
  border-left: 1px solid rgba(238, 201, 141, 0.16);
}
.hcw-card {
  padding: 10px 11px;
  background: rgba(14, 22, 32, 0.86);
  border: 1px solid rgba(238, 201, 141, 0.16);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.hcw-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: #dfc18a;
}
.hcw-card-sub {
  font-size: 10.5px;
  color: #8297a4;
  font-weight: 400;
}
.hcw-stage-wrap {
  position: relative;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: radial-gradient(circle at 50% 45%, #121d2b 0%, #091019 100%);
  overflow: hidden;
}
.hcw-stage-toolbar {
  flex-shrink: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 8px;
  padding: 8px 12px;
  background: rgba(9, 15, 22, 0.9);
  border-bottom: 1px solid rgba(238, 201, 141, 0.14);
}
.hcw-seg-group {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}
.hcw-btn {
  height: 32px;
  padding: 0 10px;
  border: 1px solid #2a3a48;
  background: #101923;
  color: #cfd8de;
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}
.hcw-btn:hover:not(:disabled) {
  border-color: rgba(238, 201, 141, 0.55);
  color: #fff0d1;
}
.hcw-btn:disabled {
  opacity: 0.38;
  cursor: not-allowed;
}
.hcw-btn.active {
  border-color: #eec98d;
  background: #272219;
  color: #ffe2a8;
  font-weight: 600;
}
.hcw-btn.cyan.active {
  border-color: rgba(126, 244, 255, 0.72);
  background: #102533;
  color: #a9f4ff;
}
.hcw-btn.gold {
  border-color: rgba(238, 201, 141, 0.6);
  background: rgba(48, 39, 25, 0.92);
  color: #ffe3ae;
  font-weight: 600;
}
.hcw-canvas-box {
  position: relative;
  flex: 1;
  min-height: 240px;
  width: 100%;
  overflow: hidden;
  touch-action: none;
}
.hcw-canvas {
  display: block;
  width: 100%;
  height: 100%;
  image-rendering: pixelated;
  touch-action: none;
}
.hcw-canvas-hud {
  position: absolute;
  left: 10px;
  bottom: 10px;
  right: 10px;
  pointer-events: none;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 8px;
}
.hcw-canvas-hint {
  padding: 5px 9px;
  background: rgba(7, 12, 18, 0.8);
  border: 1px solid rgba(238, 201, 141, 0.22);
  font-size: 11px;
  color: #a4b7c2;
  backdrop-filter: blur(4px);
}
.hcw-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}
.hcw-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}
.hcw-arch-btn {
  text-align: left;
  padding: 8px 9px;
  border: 1px solid #283744;
  background: #0f1822;
  color: #d6dfe4;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.hcw-arch-btn[aria-pressed="true"] {
  border-color: #eec98d;
  background: linear-gradient(180deg, rgba(48, 39, 26, 0.95) 0%, rgba(28, 24, 18, 0.95) 100%);
  color: #ffe4b0;
}
.hcw-arch-name {
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.hcw-arch-sub {
  font-size: 10.5px;
  color: #8ba0ad;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.hcw-input {
  width: 100%;
  height: 32px;
  padding: 0 9px;
  border: 1px solid #304250;
  background: #091017;
  color: #f2e8d6;
  font-size: 12.5px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  user-select: text;
  -webkit-user-select: text;
}
.hcw-socket-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 5px;
}
.hcw-socket-chip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 5px;
  padding: 5px 7px;
  background: #0b121a;
  border: 1px solid #253441;
  font-size: 11px;
  min-width: 0;
}
.hcw-socket-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.hcw-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  flex-shrink: 0;
}
.hcw-compat-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
  max-height: 280px;
  overflow-y: auto;
}
.hcw-compat-item {
  width: 100%;
  text-align: left;
  padding: 7px 9px;
  border: 1px solid #273644;
  background: #0d1620;
  color: #d6dfe5;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.hcw-compat-item:hover {
  border-color: #eec98d;
  background: #231e16;
  color: #ffe3ae;
}
.hcw-compat-item.current {
  border-color: #7ef4ff;
  background: #102431;
}
.hcw-toast {
  position: fixed;
  bottom: max(18px, calc(env(safe-area-inset-bottom) + 12px));
  left: 50%;
  transform: translateX(-50%);
  z-index: 95;
  padding: 8px 16px;
  background: rgba(14, 22, 32, 0.96);
  border: 1px solid #eec98d;
  color: #ffe5b3;
  font-size: 12.5px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.72);
  white-space: nowrap;
  max-width: calc(100vw - 24px);
  overflow: hidden;
  text-overflow: ellipsis;
}
@media (max-width: 1023px) {
  .hcw-root {
    overflow-y: auto;
    overflow-x: hidden;
    -webkit-overflow-scrolling: touch;
  }
  .hcw-topbar {
    padding: max(8px, env(safe-area-inset-top)) 10px 8px;
    gap: 6px;
  }
  .hcw-title {
    font-size: 14px;
  }
  .hcw-subtitle {
    display: none;
  }
  .hcw-enter-btn {
    height: 32px;
    padding: 0 11px;
    font-size: 12px;
  }
  .hcw-metrics {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 4px;
  }
  .hcw-metric-pill {
    justify-content: center;
    padding: 0 4px;
    height: 26px;
    font-size: 10.5px;
    overflow: hidden;
  }
  .hcw-body {
    flex: none;
    display: flex;
    flex-direction: column;
    overflow: visible;
  }
  .hcw-stage-wrap {
    order: 1;
    height: 360px;
    flex-shrink: 0;
    border-bottom: 1px solid rgba(238, 201, 141, 0.18);
  }
  .hcw-panel-right {
    order: 2;
    border-left: none;
    border-bottom: 1px solid rgba(238, 201, 141, 0.18);
    overflow: visible;
    padding: 10px;
  }
  .hcw-panel-left {
    order: 3;
    border-right: none;
    overflow: visible;
    padding: 10px 10px max(18px, calc(env(safe-area-inset-bottom) + 12px));
  }
  .hcw-stage-toolbar {
    padding: 6px 8px;
  }
  .hcw-btn {
    height: 30px;
    padding: 0 8px;
    font-size: 11.5px;
  }
  .hcw-compat-list {
    max-height: 220px;
  }
}
`,on=({onBack:d,onEnterArena:m})=>{const y=l.useMemo(()=>typeof window>"u"?new URLSearchParams:new URLSearchParams(window.location.search),[]),[b,R]=l.useState(()=>nt(y.get("map")??y.get("seed"))),[x,M]=l.useState(()=>String(nt(y.get("map")??y.get("seed")))),[f,o]=l.useState(()=>qt(y.get("archetype"))),[u,h]=l.useState(()=>Ft(y.get("hexTheme"))),[T,p]=l.useState(()=>Zt(y.get("hexRadius"))),[E,z]=l.useState([]),[S,j]=l.useState("blueprint"),[g,w]=l.useState(!0),[L,te]=l.useState(!1),[X,Z]=l.useState(U(0,0)),[ge,ve]=l.useState(null),[V,me]=l.useState({x:0,y:0}),[G,je]=l.useState(1),[be,de]=l.useState({x:1300,y:1300,zoom:.56}),[ne,rt]=l.useState(24),ke=l.useRef(be);ke.current=be;const Se=l.useRef(null),[Ae,Le]=l.useState(null),[ot,he]=l.useState(!1),[Ne,Ce]=l.useState(""),[He,pe]=l.useState(null),Be=l.useRef(null),We=l.useRef(null),[I,ct]=l.useState({w:720,h:520}),se=l.useRef(null),Me=l.useRef(0),Y=l.useRef(new Map),P=l.useRef(null),ae=l.useRef(null),H=l.useCallback((e,n=2200)=>{Le(e),window.clearTimeout(Me.current),Me.current=window.setTimeout(()=>Le(null),n)},[]);l.useEffect(()=>()=>window.clearTimeout(Me.current),[]),l.useEffect(()=>{var n;if(typeof window>"u"||!((n=window.history)!=null&&n.replaceState))return;const e=new URLSearchParams(window.location.search);e.get("hexcity")==="1"&&(e.set("map",String(b)),e.set("archetype",f),e.set("hexTheme",u),e.set("hexRadius",String(T)),window.history.replaceState(null,"",`${window.location.pathname}?${e.toString()}${window.location.hash}`))},[b,f,u,T]);const i=l.useMemo(()=>kt({seed:b,radius:T,archetype:f,theme:u,originX:1300,originY:1300,locks:E}),[b,T,f,u,E]);l.useEffect(()=>{de(e=>({...e,x:i.spawnPoint.x,y:i.spawnPoint.y}))},[i.seed,i.archetype,i.radius,i.spawnPoint.x,i.spawnPoint.y]);const a=l.useMemo(()=>X&&i.parcelByKey[X]?i.parcelByKey[X]:i.parcelByKey[U(0,0)]??i.parcels[0]??null,[i,X]),W=a?ye[a.archetypeId]:void 0,it=l.useMemo(()=>{if(!a)return 0;let e=0;for(let n=0;n<i.buildings.length;n++)i.buildings[n].parcelKey===a.key&&e++;return e},[i.buildings,a]),Re=l.useMemo(()=>a?St(i,a.q,a.r):[],[i,a]),Xe=l.useMemo(()=>{const e=new Set;for(const n of E)e.add(U(n.q,n.r));return e},[E]);l.useEffect(()=>{const e=Be.current;if(!e)return;const n=()=>{const C=e.getBoundingClientRect(),s=Math.max(240,Math.round(C.width)),v=Math.max(220,Math.round(C.height));ct(N=>N.w===s&&N.h===v?N:{w:s,h:v})};n();const r=typeof ResizeObserver<"u"?new ResizeObserver(n):null;return r==null||r.observe(e),window.addEventListener("resize",n),()=>{r==null||r.disconnect(),window.removeEventListener("resize",n)}},[]),l.useEffect(()=>{const e=We.current;if(!e)return;const n=Math.min(2,window.devicePixelRatio||1),r=Math.round(I.w*n),C=Math.round(I.h*n);(e.width!==r||e.height!==C)&&(e.width=r,e.height=C);const s=e.getContext("2d");if(!s)return;if(S==="blueprint"){s.save(),s.setTransform(n,0,0,n,0,0),s.imageSmoothingEnabled=!1;const O=Nt(s,i,I.w,I.h,{selectedKey:(a==null?void 0:a.key)??null,hoveredKey:ge,showSockets:g,showCoords:L,panX:V.x,panY:V.y,zoom:G});se.current=O.hitTest,s.restore();return}const{agents:v,adj:N}=Dt(i,ne),oe=new Array(v.length+1);oe[0]={x:i.spawnPoint.x,y:i.spawnPoint.y,hp:180};for(let O=0;O<v.length;O++)oe[O+1]={x:v[O].x,y:v[O].y,hp:180};const ue=[];let _e=0,ce=0,Ke=performance.now(),we=0,Ye=!1;const qe=(O,Pe)=>{const Fe=Math.min(.05,Math.max(.001,(O-Ke)*.001));if(Ke=O,Pe&&v.length>0){const D=i.fixtures;for(let _=0;_<v.length;_++){const c=v[_],k=i.parcelByKey[c.toKey];if(k){const J=k.cx+c.laneOffsetX,F=k.cy+c.laneOffsetY,B=J-c.x,K=F-c.y,$=Math.hypot(B,K);if($<18){const A=N.get(k.key)??[];if(A.length>0){let ee=A[(_+ce+(c.phase|0))%A.length];A.length>1&&ee.key===c.fromKey&&(ee=A[(_+ce+1)%A.length]),c.fromKey=k.key,c.toKey=ee.key}}else{const A=Math.min($,c.speed*Fe);c.vx=B/$*c.speed,c.vy=K/$*c.speed,c.x+=B/$*A,c.y+=K/$*A,Math.abs(B)>4&&(c.facingLeft=B<0),c.phase=(c.phase+Fe*5.6)%4}}for(let J=0;J<D.length;J++){const F=D[J],B=F.w*.5+18,K=F.h*.5+16,$=c.x-F.x,A=c.y-F.y;if(Math.abs($)<B&&Math.abs(A)<K){const ee=B-Math.abs($),Oe=K-Math.abs(A);ee<Oe?c.x+=$>=0?ee:-ee:c.y+=A>=0?Oe:-Oe}}const q=oe[_+1];q.x=c.x,q.y=c.y}}const Q=ke.current,ie=Q.zoom,Ze=I.w/(2*ie),Je=I.h/(2*ie),le={left:Q.x-Ze,top:Q.y-Je,right:Q.x+Ze,bottom:Q.y+Je},jt=performance.now();if(s.save(),s.setTransform(n,0,0,n,0,0),s.imageSmoothingEnabled=!1,s.fillStyle="#0c131d",s.fillRect(0,0,I.w,I.h),s.save(),s.translate(I.w*.5,I.h*.5),s.scale(ie,ie),s.translate(-Q.x,-Q.y),_t(s,i,le),v.length>0){ue.length=0;const D=80,_=140;for(let c=0;c<v.length;c++){const k=v[c];k.x>=le.left-D&&k.x<=le.right+D&&k.y>=le.top-_&&k.y<=le.bottom+_&&ue.push(k)}ue.sort((c,k)=>c.y-k.y);for(let c=0;c<ue.length;c++){const k=ue[c],q=Wt(k.kind,Math.floor(k.phase)&3,k.facingLeft);s.drawImage(q,Math.round(k.x-at),Math.round(k.y-$e))}}if(Pt(s,i,le,oe),a){s.strokeStyle="rgba(238, 201, 141, 0.72)",s.lineWidth=Math.max(2,3/ie),s.beginPath();const D=i.hexRadiusPx;for(let _=0;_<6;_++){const c=(_*60+30)*Math.PI/180,k=a.cx+Math.cos(c)*D,q=a.cy+Math.sin(c)*D;_===0?s.moveTo(k,q):s.lineTo(k,q)}s.closePath(),s.stroke()}const Te=Math.round(i.spawnPoint.x),Ie=Math.round(i.spawnPoint.y);s.fillStyle="rgba(126, 244, 255, 0.24)",s.beginPath(),s.arc(Te,Ie,32,0,Math.PI*2),s.fill(),s.strokeStyle="#7ef4ff",s.lineWidth=Math.max(2,2.5/ie),s.beginPath(),s.arc(Te,Ie,20,0,Math.PI*2),s.stroke(),s.fillStyle="#ffe5a8",s.fillRect(Te-5,Ie-5,10,10),s.restore(),s.restore();const Ue=performance.now()-jt;_e=ce===0?Ue:_e*.85+Ue*.15,Se.current&&(ce===0||ce%6===0)&&(Se.current.textContent=`12色共享板 · 1×1统一颗粒 · 实体 ${v.length} · 渲染 ${_e.toFixed(2)}ms`),ce++,se.current=(D,_)=>{const c=ke.current,k=c.x+(D-I.w*.5)/c.zoom,q=c.y+(_-I.h*.5)/c.zoom;let J=null,F=(i.hexRadiusPx*1.02)**2;for(let B=0;B<i.parcels.length;B++){const K=i.parcels[B],$=(K.cx-k)**2+(K.cy-q)**2;$<F&&(F=$,J=K)}return J}};if(qe(performance.now(),!1),ne>0){const O=Pe=>{Ye||(qe(Pe,!document.hidden),we=requestAnimationFrame(O))};we=requestAnimationFrame(O)}return()=>{Ye=!0,we&&cancelAnimationFrame(we)}},[i,I,S,a,ge,g,L,V,G,ne,ne===0?be:null]);const xe=(e,n)=>{const r=Math.max(1,Math.min(16777215,Math.floor(e)));R(r),M(String(r)),n&&z([])},lt=()=>{const e=st();xe(e,!0),H(`已随机生成新六角城 #${e}`)},dt=()=>{if(E.length===0)return;const e=st();xe(e,!1),H(`已保留 ${E.length} 处锁定地块，重摇其余地块 (#${e})`)},ht=e=>{o(e),z([])},pt=e=>{p(e),z(n=>n.filter(r=>Jt(r.q,r.r)<=e))},Ee=e=>{const n=U(e.q,e.r);z(r=>{const C=r.findIndex(s=>U(s.q,s.r)===n);if(C>=0){const s=r.slice();return s[C]=e,s}return[...r,e]})},xt=()=>{if(!a)return;const e=a.key;Xe.has(e)?(z(n=>n.filter(r=>U(r.q,r.r)!==e)),H(`已解锁地块 (${a.q}, ${a.r})`)):(Ee({q:a.q,r:a.r,archetypeId:a.archetypeId,rotation:a.rotation}),H(`已锁定地块 (${a.q}, ${a.r})`))},ut=()=>{if(!a)return;const e=(a.rotation+5)%6;Ee({q:a.q,r:a.r,archetypeId:a.archetypeId,rotation:e}),H(`地块 (${a.q}, ${a.r}) 顺时针旋转 60° 并锁定`)},ft=(e,n)=>{if(!a)return;Ee({q:a.q,r:a.r,archetypeId:e,rotation:n});const r=ye[e];H(`已替换为「${(r==null?void 0:r.nameZh)??e}」并锁定`)},gt=async()=>{const e=Ve(i);try{await navigator.clipboard.writeText(e),H("蓝图 JSON 已复制到剪贴板")}catch{Ce(e),pe(null),he(!0),H("请从弹窗中复制蓝图 JSON")}},mt=()=>{const e=Tt(Ne.trim());if(!e){pe("蓝图 JSON 格式无效或包含未知地块，请检查后重试。");return}R(e.seed),M(String(e.seed)),e.archetype&&o(e.archetype),e.theme&&h(e.theme),e.radius&&p(fe(e.radius,2,4)),z(e.locks?[...e.locks]:[]),he(!1),pe(null),H(`已成功导入六角蓝图 #${e.seed}`)},bt=()=>{S==="blueprint"?(me({x:0,y:0}),je(1)):de({x:i.spawnPoint.x,y:i.spawnPoint.y,zoom:.56})},ze=e=>{S==="blueprint"?je(n=>fe(Number((n*e).toFixed(3)),.55,2.6)):de(n=>({...n,zoom:fe(Number((n.zoom*e).toFixed(3)),.22,1.5)}))},wt=e=>{const n=e.currentTarget.getBoundingClientRect(),r=e.clientX-n.left,C=e.clientY-n.top;Y.current.set(e.pointerId,{x:r,y:C});try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}if(Y.current.size===2){const s=Array.from(Y.current.values()),v=Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y);ae.current={dist:Math.max(10,v),startZoom:S==="blueprint"?G:be.zoom},P.current=null;return}P.current={pointerId:e.pointerId,startX:r,startY:C,lastX:r,lastY:C,moved:!1}},yt=e=>{const n=e.currentTarget.getBoundingClientRect(),r=e.clientX-n.left,C=e.clientY-n.top;if(Y.current.has(e.pointerId)&&Y.current.set(e.pointerId,{x:r,y:C}),Y.current.size===2&&ae.current){const s=Array.from(Y.current.values()),N=Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y)/ae.current.dist;S==="blueprint"?je(fe(ae.current.startZoom*N,.55,2.6)):de(oe=>({...oe,zoom:fe(ae.current.startZoom*N,.22,1.5)}));return}if(P.current&&P.current.pointerId===e.pointerId){const s=r-P.current.lastX,v=C-P.current.lastY;Math.hypot(r-P.current.startX,C-P.current.startY)>=6&&(P.current.moved=!0),P.current.lastX=r,P.current.lastY=C,P.current.moved&&(S==="blueprint"?me(N=>({x:N.x+s,y:N.y+v})):de(N=>({...N,x:N.x-s/N.zoom,y:N.y-v/N.zoom})));return}if(S==="blueprint"&&se.current){const s=se.current(r,C),v=s?s.key:null;ve(N=>N===v?N:v)}},De=e=>{const n=e.currentTarget.getBoundingClientRect(),r=e.clientX-n.left,C=e.clientY-n.top;Y.current.delete(e.pointerId),Y.current.size<2&&(ae.current=null);const s=P.current;if(s&&s.pointerId===e.pointerId){const v=!s.moved;if(P.current=null,v&&se.current){const N=se.current(r,C);N&&Z(N.key)}}},vt=e=>{e.preventDefault();const n=e.deltaY<0?1.12:1/1.12;ze(n)},re=a?Xe.has(a.key):!1;return t.jsxs("div",{className:"hcw-root","data-testid":"hexcity-workbench",children:[t.jsx("style",{children:Ut}),t.jsxs("header",{className:"hcw-topbar",children:[t.jsxs("div",{className:"hcw-topbar-left",children:[t.jsx("button",{type:"button",className:"hcw-back-btn",onClick:d,children:"← 返回"}),t.jsxs("div",{className:"hcw-title-wrap",children:[t.jsx("h1",{className:"hcw-title",children:"六角规整地块 · 模块化拼城工坊"}),t.jsxs("div",{className:"hcw-subtitle",children:["1:1 人高尺度 (1.72m = 112px) · ",Ct.length," 套六边接口模块 · 确定性 WFC 拼装"]})]})]}),t.jsxs("div",{className:"hcw-metrics","aria-label":"城市拓扑指标",children:[t.jsxs("div",{className:"hcw-metric-pill gold",children:[t.jsx("span",{children:"地块"}),t.jsxs("strong",{children:[i.metrics.parcelCount,"格"]})]}),t.jsxs("div",{className:"hcw-metric-pill",children:[t.jsx("span",{children:"接口匹配"}),t.jsxs("strong",{children:[Math.round(i.metrics.edgeSocketMatchRate*100),"%"]})]}),t.jsxs("div",{className:"hcw-metric-pill",children:[t.jsx("span",{children:"连通率"}),t.jsxs("strong",{children:[Math.round(i.metrics.connectedWalkableRate*100),"%"]})]}),t.jsxs("div",{className:"hcw-metric-pill",children:[t.jsx("span",{children:"求解"}),t.jsxs("strong",{children:[i.metrics.solveMs.toFixed(1),"ms"]})]})]}),t.jsx("button",{type:"button",className:"hcw-enter-btn","data-testid":"hexcity-enter-arena",onClick:()=>m({seed:b,archetype:f,theme:u,radius:T}),children:"进入此城漫游实战 →"})]}),t.jsxs("div",{className:"hcw-body",children:[t.jsxs("aside",{className:"hcw-panel hcw-panel-left","aria-label":"城市生成控制栏",children:[t.jsxs("div",{className:"hcw-card",children:[t.jsxs("div",{className:"hcw-card-head",children:[t.jsx("span",{children:"随机拼城与种子"}),t.jsxs("span",{className:"hcw-card-sub",children:["已锁定 ",E.length," 格"]})]}),t.jsxs("div",{style:{display:"grid",gridTemplateColumns:"minmax(0, 1fr) 74px",gap:6},children:[t.jsx("input",{type:"text",inputMode:"numeric",className:"hcw-input","aria-label":"城市种子编号",value:x,onChange:e=>{const n=e.target.value.replace(/\D+/g,"").slice(0,7);M(n)},onKeyDown:e=>{if(e.key==="Enter"){const n=Number(x);n>0&&xe(n,!1)}},onBlur:()=>{const e=Number(x);e>0&&e!==b?xe(e,!1):M(String(b))},placeholder:"输入种子..."}),t.jsx("button",{type:"button",className:"hcw-btn",onClick:()=>{const e=Number(x);e>0&&xe(e,!1)},children:"应用种子"})]}),t.jsx("button",{type:"button",className:"hcw-btn gold","data-testid":"hexcity-roll-seed",style:{width:"100%",height:36},onClick:lt,children:"🎲 一键随机拼城"}),t.jsxs("div",{className:"hcw-grid-2",children:[t.jsx("button",{type:"button",className:"hcw-btn","data-testid":"hexcity-reroll-unlocked",disabled:E.length===0,onClick:dt,children:"↻ 仅重摇未锁"}),t.jsxs("button",{type:"button",className:"hcw-btn",disabled:E.length===0,onClick:()=>{z([]),H("已清空全部地块锁定")},children:["清空锁定 (",E.length,")"]})]})]}),t.jsxs("div",{className:"hcw-card",children:[t.jsxs("div",{className:"hcw-card-head",children:[t.jsx("span",{children:"四大都市蓝图模板"}),t.jsx("span",{className:"hcw-card-sub",children:"宏观分区先验"})]}),t.jsx("div",{className:"hcw-grid-2",children:It.map(e=>{const n=Mt[e],r=f===e;return t.jsxs("button",{type:"button",className:"hcw-arch-btn","data-testid":`hexcity-arch-${e}`,"aria-pressed":r,onClick:()=>ht(e),children:[t.jsxs("span",{className:"hcw-arch-name",children:[r?"✦ ":"",n.nameZh]}),t.jsx("span",{className:"hcw-arch-sub",children:n.subtitleZh})]},e)})})]}),t.jsxs("div",{className:"hcw-card",children:[t.jsxs("div",{className:"hcw-card-head",children:[t.jsx("span",{children:"六角城盘半径"}),t.jsx("span",{className:"hcw-card-sub",children:"单格 10m 跨度"})]}),t.jsx("div",{className:"hcw-grid-3",children:Kt.map(e=>t.jsx("button",{type:"button",className:`hcw-btn ${T===e.radius?"active":""}`,"data-testid":`hexcity-radius-${e.radius}`,onClick:()=>pt(e.radius),children:e.label},e.radius))})]}),t.jsxs("div",{className:"hcw-card",children:[t.jsxs("div",{className:"hcw-card-head",children:[t.jsx("span",{children:"12 色共享城区主题"}),t.jsx("span",{className:"hcw-card-sub",children:"明度分层 · 零死黑"})]}),t.jsx("div",{className:"hcw-grid-3",style:{gap:4},children:Ot.map(e=>{const n=Rt[e],r=u===e;return t.jsxs("button",{type:"button",className:`hcw-btn ${r?"active":""}`,"data-testid":`hexcity-theme-${e}`,title:n.nameZh,onClick:()=>h(e),style:{padding:"0 4px",gap:4,fontSize:11},children:[t.jsx("span",{className:"hcw-dot",style:{width:7,height:7,background:n.swatch,border:"1px solid rgba(255,255,255,0.35)"}}),t.jsx("span",{children:$t[e]})]},e)})}),t.jsx("div",{"aria-label":"当前主题 12 色共享色板",style:{display:"grid",gridTemplateColumns:"repeat(12, minmax(0, 1fr))",gap:2,height:10,padding:2,background:"#080e15",border:"1px solid #22303c"},children:Et[u].slice(0,12).map((e,n)=>t.jsx("span",{title:`Slot ${n}: ${e}`,style:{display:"block",width:"100%",height:"100%",background:e}},`${u}-sw-${n}`))})]}),t.jsxs("div",{className:"hcw-card",children:[t.jsxs("div",{className:"hcw-card-head",children:[t.jsx("span",{children:"蓝图序列化与分享"}),t.jsxs("span",{className:"hcw-card-sub",children:["建筑 ",i.metrics.buildingCount," 栋"]})]}),t.jsxs("div",{className:"hcw-grid-2",children:[t.jsx("button",{type:"button",className:"hcw-btn","data-testid":"hexcity-copy-json",onClick:gt,children:"复制蓝图 JSON"}),t.jsx("button",{type:"button",className:"hcw-btn","data-testid":"hexcity-open-import",onClick:()=>{Ce(Ve(i)),pe(null),he(!0)},children:"导入 / 查看 JSON"})]})]})]}),t.jsxs("section",{className:"hcw-stage-wrap","aria-label":"六角城市画布视口",children:[t.jsxs("div",{className:"hcw-stage-toolbar",children:[t.jsxs("div",{className:"hcw-seg-group",children:[t.jsx("button",{type:"button",className:`hcw-btn ${S==="blueprint"?"active":""}`,"data-testid":"hexcity-view-blueprint",onClick:()=>j("blueprint"),children:"⬡ 六角蓝图拼装"}),t.jsx("button",{type:"button",className:`hcw-btn cyan ${S==="street"?"active":""}`,"data-testid":"hexcity-view-street",onClick:()=>j("street"),children:"🏙 2.5D 街区实景漫游"})]}),t.jsxs("div",{className:"hcw-seg-group",children:[S==="blueprint"&&t.jsxs(t.Fragment,{children:[t.jsx("button",{type:"button",className:`hcw-btn ${g?"active":""}`,onClick:()=>w(e=>!e),children:"六边接口"}),t.jsx("button",{type:"button",className:`hcw-btn ${L?"active":""}`,onClick:()=>te(e=>!e),children:"坐标"})]}),S==="street"&&t.jsxs("div",{className:"hcw-seg-group","aria-label":"同屏实体压测",children:[t.jsx("span",{style:{fontSize:11,color:"#9ab0bc",marginRight:2,whiteSpace:"nowrap"},children:"同屏实体压测"}),At.map(e=>t.jsx("button",{type:"button",className:`hcw-btn cyan ${ne===e?"active":""}`,"data-testid":`hexcity-crowd-${e}`,onClick:()=>rt(e),style:{padding:"0 7px",minWidth:32,fontVariantNumeric:"tabular-nums"},children:e},e))]}),t.jsx("button",{type:"button",className:"hcw-btn","aria-label":"缩小画布",onClick:()=>ze(1/1.18),children:"−"}),t.jsx("button",{type:"button",className:"hcw-btn","aria-label":"放大画布",onClick:()=>ze(1.18),children:"+"}),t.jsx("button",{type:"button",className:"hcw-btn",onClick:bt,children:"居中"})]})]}),t.jsxs("div",{className:"hcw-canvas-box",ref:Be,children:[t.jsx("canvas",{ref:We,className:"hcw-canvas",style:{cursor:S==="blueprint"?"pointer":"grab"},onPointerDown:wt,onPointerMove:yt,onPointerUp:De,onPointerCancel:De,onWheel:vt}),t.jsxs("div",{className:"hcw-canvas-hud",children:[S==="street"?t.jsxs("div",{ref:Se,className:"hcw-canvas-hint","data-testid":"hexcity-street-telemetry",style:{color:"#a8f2ff",borderColor:"rgba(126, 244, 255, 0.42)",fontVariantNumeric:"tabular-nums"},children:["12色共享板 · 1×1统一颗粒 · 实体 ",ne," · 渲染 0.00ms"]}):t.jsx("div",{className:"hcw-canvas-hint",children:"轻点任意六角地块检视 / 旋转 / 替换 · 拖拽平移 · 滚轮/双指缩放"}),a&&t.jsxs("div",{className:"hcw-canvas-hint",style:{color:"#ffe3ad",fontVariantNumeric:"tabular-nums"},children:["已选 (",a.q,", ",a.r,") · ",(W==null?void 0:W.nameZh)??a.archetypeId]})]})]})]}),t.jsx("aside",{className:"hcw-panel hcw-panel-right","aria-label":"六角地块检视器",children:a?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"hcw-card",children:[t.jsxs("div",{className:"hcw-card-head",children:[t.jsxs("span",{children:["地块检视 (",a.q,", ",a.r,")"]}),t.jsxs("span",{className:"hcw-card-sub",children:["第 ",a.ring," 环",a.superBlockId?" · 超大融合街区":""]})]}),t.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[t.jsxs("div",{style:{minWidth:0},children:[t.jsx("div",{style:{fontSize:15,fontWeight:650,color:"#ffe4b0",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:(W==null?void 0:W.nameZh)??a.archetypeId}),t.jsxs("div",{style:{fontSize:11,color:"#8da3b0",marginTop:2},children:[W?tt[W.category]:"模块地块"," · 旋转"," ",a.rotation*60,"° · ",it," 栋建筑",W!=null&&W.walkableCenter?" · 中心可通行":""]})]}),t.jsx("span",{style:{padding:"2px 7px",fontSize:11,border:re?"1px solid #eec98d":"1px solid #2b3c4a",background:re?"#2a2318":"#0d151e",color:re?"#ffe2a8":"#8da2ae",whiteSpace:"nowrap"},children:re?"🔒 已锁定":"自由求解"})]}),t.jsxs("div",{className:"hcw-grid-2",children:[t.jsx("button",{type:"button",className:`hcw-btn ${re?"active":""}`,"data-testid":"hexcity-lock-toggle",onClick:xt,children:re?"🔓 解除锁定":"🔒 锁定地块"}),t.jsx("button",{type:"button",className:"hcw-btn","data-testid":"hexcity-rotate-cw",onClick:ut,children:"⟳ 顺时针旋转 60°"})]})]}),t.jsxs("div",{className:"hcw-card",children:[t.jsxs("div",{className:"hcw-card-head",children:[t.jsx("span",{children:"六边旋转后接口拓扑"}),t.jsx("span",{className:"hcw-card-sub",children:Ge.join(" / ")})]}),t.jsx("div",{className:"hcw-socket-grid",children:a.edges.map((e,n)=>{const r=zt[e];return t.jsxs("div",{className:"hcw-socket-chip",children:[t.jsx("span",{style:{color:"#8ba0ad",fontVariantNumeric:"tabular-nums"},children:Yt[n]}),t.jsxs("span",{className:"hcw-socket-tag",style:{color:"#efe7d8"},children:[t.jsx("span",{className:"hcw-dot",style:{background:r.color}}),t.jsxs("span",{children:[r.code," · ",r.nameZh]})]})]},Ge[n])})})]}),t.jsxs("div",{className:"hcw-card",style:{flex:1,minHeight:0},children:[t.jsxs("div",{className:"hcw-card-head",children:[t.jsx("span",{children:"兼容模块快换"}),t.jsxs("span",{className:"hcw-card-sub",children:["可用 ",Re.length," 项"]})]}),t.jsxs("div",{className:"hcw-compat-list",children:[Re.slice(0,24).map(e=>{const n=ye[e.archetypeId],r=e.archetypeId===a.archetypeId&&e.rotation===a.rotation;return t.jsxs("button",{type:"button",className:`hcw-compat-item ${r?"current":""}`,onClick:()=>ft(e.archetypeId,e.rotation),children:[t.jsxs("div",{style:{minWidth:0},children:[t.jsxs("div",{style:{fontSize:12.5,fontWeight:600,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:[r?"✦ ":"",(n==null?void 0:n.nameZh)??e.archetypeId]}),t.jsxs("div",{style:{fontSize:10.5,color:"#8ba0ad",marginTop:1},children:[n?tt[n.category]:""," · 旋转 ",e.rotation*60,"°"]})]}),t.jsxs("span",{style:{flexShrink:0,padding:"2px 6px",fontSize:10.5,fontVariantNumeric:"tabular-nums",border:e.matchCount>=6?"1px solid rgba(238, 201, 141, 0.55)":"1px solid rgba(126, 244, 255, 0.35)",color:e.matchCount>=6?"#ffe2a8":"#9eeeff"},children:[e.matchCount,"/6 契合"]})]},`${e.archetypeId}:${e.rotation}`)}),Re.length===0&&t.jsx("div",{style:{fontSize:12,color:"#8ba0ad",padding:"8px 4px"},children:"当前相邻边约束较紧，可先解锁周围地块后再自由替换。"})]})]})]}):t.jsx("div",{className:"hcw-card",children:t.jsx("div",{style:{fontSize:12.5,color:"#9ab0bc"},children:"点击画布中的任意六角地块以检视其接口与建筑。"})})})]}),ot&&t.jsx("div",{role:"dialog","aria-modal":"true","aria-label":"导入或导出六角拼城蓝图 JSON",onClick:()=>he(!1),style:{position:"fixed",inset:0,zIndex:85,background:"rgba(3, 6, 10, 0.82)",backdropFilter:"blur(5px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16},children:t.jsxs("div",{onClick:e=>e.stopPropagation(),style:{width:"min(520px, 100%)",background:"linear-gradient(180deg, #131d27 0%, #0a1017 100%)",border:"1px solid rgba(238, 201, 141, 0.45)",padding:16,display:"flex",flexDirection:"column",gap:10},children:[t.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[t.jsx("span",{style:{fontSize:14.5,fontWeight:650,color:"#ffe3ad"},children:"六角蓝图 JSON 导入 / 导出"}),t.jsx("button",{type:"button",className:"hcw-btn",onClick:()=>he(!1),children:"关闭"})]}),t.jsx("textarea",{value:Ne,onChange:e=>{Ce(e.target.value),pe(null)},rows:9,"aria-label":"六角蓝图 JSON 内容",style:{width:"100%",padding:10,background:"#080e14",border:"1px solid #304250",color:"#e8e0d0",fontSize:12,fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",resize:"vertical",userSelect:"text",WebkitUserSelect:"text"}}),He&&t.jsx("div",{style:{fontSize:12,color:"#ff9b95"},children:He}),t.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8},children:[t.jsx("button",{type:"button",className:"hcw-btn",onClick:async()=>{try{await navigator.clipboard.writeText(Ne),H("已复制 JSON 内容")}catch{H("请手动全选复制上方 JSON")}},children:"复制内容"}),t.jsx("button",{type:"button",className:"hcw-btn gold",onClick:mt,children:"应用此蓝图"})]})]})}),Ae&&t.jsxs("div",{className:"hcw-toast",role:"status","aria-live":"polite",children:["✦ ",Ae]})]})};export{on as HexCityBuilderWorkbench};
