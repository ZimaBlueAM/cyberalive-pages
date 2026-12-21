import{r as d,j as t}from"./vendor-react-BqH9RPIO.js";import{h as U,g as St,f as ye,l as Nt,i as Ct,j as Mt,k as Rt,m as Et,n as zt,o as Ge,p as Qe,q as _t,d as Pt,e as Tt,t as It,u as et}from"./hexCityRenderer-Cuvigt40.js";import"./companyRenderer-C8oLzNws.js";import"./companySkillTrace-mACjodc_.js";import"./PlayerProfileModal-Bp0PZXzu.js";import"./firearmStanceSpec-soaMLg6d.js";import"./firearmBallisticsVfx-XzvcEDcR.js";import"./humanJointLimits-DxniCCnH.js";import"./realtimeHandDrawnGlb-DyFgp5lO.js";import"./vendor-three-CBpdY6ZV.js";import"./firearmVirtualHandsOverlay-DXVb6JDU.js";import"./pixelStyleContract-BD0-uvQh.js";import"./worldMetricScale-z-dpUvSJ.js";import"./nisekoPropArt-Bo3cQG0A.js";import"./nisekoAtlas-CgH0_iFd.js";import"./cohabitationNicheEmergence-DPuNQyrb.js";import"./shanghaiUrbanProps--OAb7Vzz.js";const $t=["cbd_ring","canal_venice","cyber_grid","garden_metro"],Ot=["lujiazui_day","neon_dusk","jade_canal"],At={lujiazui_day:"晴日陆家嘴",neon_dusk:"赛博黄昏",jade_canal:"玉带水城"},Lt=[0,24,60,100],Ht=64,Bt=122,rt=32,Ae=114,Wt=[[[0,0,0],[46,58,84],[62,78,108],[88,110,146],[238,208,152],[244,218,196],[122,236,250]],[[0,0,0],[76,42,54],[138,56,70],[186,74,88],[236,226,208],[242,214,190],[242,196,106]],[[0,0,0],[54,44,78],[78,66,110],[110,94,150],[214,118,138],[226,218,240],[104,234,220]],[[0,0,0],[42,62,56],[64,96,86],[94,138,122],[206,222,214],[244,186,94],[250,222,146]]],tt=new Map;function Xt(h,b,N){const w=`${h}:${b}:${N?1:0}`,S=tt.get(w);if(S)return S;const u=Ht,M=Bt,f=new Uint8Array(u*M),r=(x,g,m,B,Z)=>{const V=Math.max(1,Math.round(x)),L=Math.max(1,Math.round(g)),ve=Math.min(u-2,Math.round(x+m)),me=Math.min(M-2,Math.round(g+B));for(let le=L;le<me;le++){const de=le*u;for(let ee=V;ee<ve;ee++)f[de+ee]=Z}},y=[0,1,0,-1][b&3],i=(b&1)===1?-2:0,D=h>=2,p=rt;if(D){const x=p-10+y*6,g=p+4-y*6;r(x,74+i,7,38,2),r(g,74+i,7,38,2),r(x+1,76+i,3,30,3),r(g+1,76+i,3,30,3),r(p-16,30+i,32,46,3),r(p+3,30+i,13,46,2),r(p-18,30+i,12,16,4),r(p+6,30+i,12,14,4),r(p-5,42+i,10,12,5),r(p-10,12+i,20,18,2),r(p-8,13+i,10,14,3),r(p-6,18+i,12,4,6),r(p-12,6+i,4,9,4),r(p+8,6+i,4,9,4)}else{const x=p-8+y*5,g=p+2-y*5;r(x,74+i,6,38,2),r(x+1,74+i,3,34,3),r(g,74+i,6,38,2),r(g+1,74+i,3,34,3),r(p-12,34+i,24,44,3),r(p+2,34+i,10,44,2),r(p-10,36+i,12,10,4),r(p-14-y*2,62+i,28,16,2),r(p-12-y*2,62+i,14,14,3),r(p-16,38+i+y*2,5,24,3),r(p+11,38+i-y*2,5,24,2),r(p-8,10+i,16,18,5),r(p-9,5+i,18,10,2),r(p-8,6+i,10,6,3),r(p-8,27+i,16,6,4);for(let m=0;m<32;m++)r(p+12+Math.round(m*.36),54+i-Math.round(m*1.15),3,3,6)}if(N)for(let x=0;x<M;x++){const g=x*u;for(let m=0;m<u>>1;m++){const B=f[g+m];f[g+m]=f[g+(u-1-m)],f[g+(u-1-m)]=B}}const K=new Uint8Array(f);for(let x=1;x<M-1;x++){const g=x*u;for(let m=1;m<u-1;m++)f[g+m]===0&&(f[g+m-1]!==0||f[g+m+1]!==0||f[g-u+m]!==0||f[g+u+m]!==0)&&(K[g+m]=1)}const R=document.createElement("canvas");R.width=u,R.height=M;const E=R.getContext("2d");if(E){E.fillStyle="rgba(40, 55, 80, 0.44)",E.fillRect(p-16,Ae-2,32,6),E.fillRect(p-12,Ae-4,24,10);const x=E.getImageData(0,0,u,M),g=x.data,m=Wt[h];for(let B=0;B<K.length;B++){const Z=K[B];if(Z===0)continue;const V=m[Z],L=B*4;g[L]=V[0],g[L+1]=V[1],g[L+2]=V[2],g[L+3]=255}E.putImageData(x,0,0)}return tt.set(w,R),R}function Dt(h){const b=new Map,N=new Set;for(const w of h.parcels){const S=ye[w.archetypeId];(!S||S.walkableCenter)&&N.add(w.key)}if(N.size===0)for(const w of h.parcels)N.add(w.key);for(const w of h.parcels){if(!N.has(w.key))continue;const S=[];for(let u=0;u<6;u++){const[M,f]=et[u],r=h.parcelByKey[U(w.q+M,w.r+f)];if(!r||!N.has(r.key))continue;const y=w.edges[u];(y==="AVENUE"||y==="ALLEY"||y==="PLAZA"||y==="PARK")&&S.push(r)}if(S.length===0)for(let u=0;u<6;u++){const[M,f]=et[u],r=h.parcelByKey[U(w.q+M,w.r+f)];r&&N.has(r.key)&&S.push(r)}b.set(w.key,S)}return b}function Kt(h,b){const N=Dt(h),w=h.parcels.filter(r=>N.has(r.key)),S=w.length>0?w:h.parcels,u=[];if(b<=0||S.length===0)return{agents:u,adj:N};let M=(h.seed^1369945033)>>>0;const f=()=>(M=Math.imul(M,1664525)+1013904223>>>0,M/4294967296);for(let r=0;r<b;r++){const y=S[Math.floor(f()*S.length)],i=N.get(y.key)??[],D=i.length>0?i[Math.floor(f()*i.length)]:y,p=Math.round((f()-.5)*68),K=Math.round((f()-.5)*68),R=f(),E=y.cx+(D.cx-y.cx)*R+p,x=y.cy+(D.cy-y.cy)*R+K;u.push({x:E,y:x,vx:0,vy:0,speed:82+f()*68,fromKey:y.key,toKey:D.key,kind:r%4,phase:f()*4,facingLeft:D.cx<y.cx,laneOffsetX:p,laneOffsetY:K})}return{agents:u,adj:N}}const Yt=[{radius:2,label:"R2 · 19格",count:19},{radius:3,label:"R3 · 37格",count:37},{radius:4,label:"R4 · 61格",count:61}],nt={road:"交通干道",canal:"水系运河",cbd:"金融摩天",commercial:"商业街区",park:"生态绿廊",landmark:"地标核芯"},qt=["东 E","东北 NE","西北 NW","西 W","西南 SW","东南 SE"];function Ft(h){return h==="cbd_ring"||h==="canal_venice"||h==="cyber_grid"||h==="garden_metro"?h:"cbd_ring"}function Zt(h){return h==="lujiazui_day"||h==="neon_dusk"||h==="jade_canal"?h:"lujiazui_day"}function Jt(h){const b=Number(h);return b===2||b===3||b===4?b:3}function st(h){if(h&&/^\d{1,8}$/.test(h)){const b=Number(h);if(b>0&&b<=16777215)return b}return 202612}function at(){return 1e5+Math.floor(Math.random()*899999)}function Ut(h,b){return Math.max(Math.abs(h),Math.abs(b),Math.abs(h+b))}function ge(h,b,N){return h<b?b:h>N?N:h}const Vt=`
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
.hcw-topbar-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.hcw-shanghai-btn {
  height: 36px;
  padding: 0 11px;
  border: 1px solid rgba(126, 244, 255, 0.42);
  background: rgba(14, 34, 46, 0.9);
  color: #a8f3ff;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
}
.hcw-shanghai-btn:hover {
  border-color: #7ef4ff;
  background: rgba(20, 48, 64, 0.95);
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
  .hcw-topbar-actions {
    width: 100%;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 6px;
  }
  .hcw-shanghai-btn {
    height: 32px;
    padding: 0 9px;
    font-size: 11.5px;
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
`,gn=({onBack:h,onEnterArena:b,onOpenShanghai:N})=>{const w=d.useMemo(()=>typeof window>"u"?new URLSearchParams:new URLSearchParams(window.location.search),[]),[S,u]=d.useState(()=>st(w.get("map")??w.get("seed"))),[M,f]=d.useState(()=>String(st(w.get("map")??w.get("seed")))),[r,y]=d.useState(()=>Ft(w.get("archetype"))),[i,D]=d.useState(()=>Zt(w.get("hexTheme"))),[p,K]=d.useState(()=>Jt(w.get("hexRadius"))),[R,E]=d.useState([]),[x,g]=d.useState("blueprint"),[m,B]=d.useState(!0),[Z,V]=d.useState(!1),[L,ve]=d.useState(U(0,0)),[me,le]=d.useState(null),[de,ee]=d.useState({x:0,y:0}),[je,ke]=d.useState(1),[be,he]=d.useState({x:1300,y:1300,zoom:.56}),[te,ot]=d.useState(24),Se=d.useRef(be);Se.current=be;const Ne=d.useRef(null),[Le,He]=d.useState(null),[it,pe]=d.useState(!1),[Ce,Me]=d.useState(""),[Be,xe]=d.useState(null),We=d.useRef(null),Xe=d.useRef(null),[P,ct]=d.useState({w:720,h:520}),ne=d.useRef(null),Re=d.useRef(0),Y=d.useRef(new Map),_=d.useRef(null),se=d.useRef(null),O=d.useCallback((e,n=2200)=>{He(e),window.clearTimeout(Re.current),Re.current=window.setTimeout(()=>He(null),n)},[]);d.useEffect(()=>()=>window.clearTimeout(Re.current),[]),d.useEffect(()=>{var n;if(typeof window>"u"||!((n=window.history)!=null&&n.replaceState))return;const e=new URLSearchParams(window.location.search);e.get("hexcity")==="1"&&(e.set("map",String(S)),e.set("archetype",r),e.set("hexTheme",i),e.set("hexRadius",String(p)),window.history.replaceState(null,"",`${window.location.pathname}?${e.toString()}${window.location.hash}`))},[S,r,i,p]);const l=d.useMemo(()=>St({seed:S,radius:p,archetype:r,theme:i,originX:1300,originY:1300,locks:R}),[S,p,r,i,R]);d.useEffect(()=>{he(e=>({...e,x:l.spawnPoint.x,y:l.spawnPoint.y}))},[l.seed,l.archetype,l.radius,l.spawnPoint.x,l.spawnPoint.y]);const a=d.useMemo(()=>L&&l.parcelByKey[L]?l.parcelByKey[L]:l.parcelByKey[U(0,0)]??l.parcels[0]??null,[l,L]),H=a?ye[a.archetypeId]:void 0,lt=d.useMemo(()=>{if(!a)return 0;let e=0;for(let n=0;n<l.buildings.length;n++)l.buildings[n].parcelKey===a.key&&e++;return e},[l.buildings,a]),Ee=d.useMemo(()=>a?Nt(l,a.q,a.r):[],[l,a]),De=d.useMemo(()=>{const e=new Set;for(const n of R)e.add(U(n.q,n.r));return e},[R]);d.useEffect(()=>{const e=We.current;if(!e)return;const n=()=>{const C=e.getBoundingClientRect(),s=Math.max(240,Math.round(C.width)),v=Math.max(220,Math.round(C.height));ct(k=>k.w===s&&k.h===v?k:{w:s,h:v})};n();const o=typeof ResizeObserver<"u"?new ResizeObserver(n):null;return o==null||o.observe(e),window.addEventListener("resize",n),()=>{o==null||o.disconnect(),window.removeEventListener("resize",n)}},[]),d.useEffect(()=>{const e=Xe.current;if(!e)return;const n=Math.min(2,window.devicePixelRatio||1),o=Math.round(P.w*n),C=Math.round(P.h*n);(e.width!==o||e.height!==C)&&(e.width=o,e.height=C);const s=e.getContext("2d");if(!s)return;if(x==="blueprint"){s.save(),s.setTransform(n,0,0,n,0,0),s.imageSmoothingEnabled=!1;const T=Ct(s,l,P.w,P.h,{selectedKey:(a==null?void 0:a.key)??null,hoveredKey:me,showSockets:m,showCoords:Z,panX:de.x,panY:de.y,zoom:je});ne.current=T.hitTest,s.restore();return}const{agents:v,adj:k}=Kt(l,te),re=new Array(v.length+1);re[0]={x:l.spawnPoint.x,y:l.spawnPoint.y,hp:180};for(let T=0;T<v.length;T++)re[T+1]={x:v[T].x,y:v[T].y,hp:180};const fe=[];let Pe=0,oe=0,Ye=performance.now(),we=0,qe=!1;const Fe=(T,Te)=>{const Ze=Math.min(.05,Math.max(.001,(T-Ye)*.001));if(Ye=T,Te&&v.length>0){const W=l.fixtures;for(let z=0;z<v.length;z++){const c=v[z],j=l.parcelByKey[c.toKey];if(j){const J=j.cx+c.laneOffsetX,F=j.cy+c.laneOffsetY,A=J-c.x,X=F-c.y,I=Math.hypot(A,X);if(I<18){const $=k.get(j.key)??[];if($.length>0){let Q=$[(z+oe+(c.phase|0))%$.length];$.length>1&&Q.key===c.fromKey&&(Q=$[(z+oe+1)%$.length]),c.fromKey=j.key,c.toKey=Q.key}}else{const $=Math.min(I,c.speed*Ze);c.vx=A/I*c.speed,c.vy=X/I*c.speed,c.x+=A/I*$,c.y+=X/I*$,Math.abs(A)>4&&(c.facingLeft=A<0),c.phase=(c.phase+Ze*5.6)%4}}for(let J=0;J<W.length;J++){const F=W[J],A=F.w*.5+18,X=F.h*.5+16,I=c.x-F.x,$=c.y-F.y;if(Math.abs(I)<A&&Math.abs($)<X){const Q=A-Math.abs(I),Oe=X-Math.abs($);Q<Oe?c.x+=I>=0?Q:-Q:c.y+=$>=0?Oe:-Oe}}const q=re[z+1];q.x=c.x,q.y=c.y}}const G=Se.current,ie=G.zoom,Je=P.w/(2*ie),Ue=P.h/(2*ie),ce={left:G.x-Je,top:G.y-Ue,right:G.x+Je,bottom:G.y+Ue},kt=performance.now();if(s.save(),s.setTransform(n,0,0,n,0,0),s.imageSmoothingEnabled=!1,s.fillStyle="#0c131d",s.fillRect(0,0,P.w,P.h),s.save(),s.translate(P.w*.5,P.h*.5),s.scale(ie,ie),s.translate(-G.x,-G.y),Pt(s,l,ce),v.length>0){fe.length=0;const W=80,z=140;for(let c=0;c<v.length;c++){const j=v[c];j.x>=ce.left-W&&j.x<=ce.right+W&&j.y>=ce.top-z&&j.y<=ce.bottom+z&&fe.push(j)}fe.sort((c,j)=>c.y-j.y);for(let c=0;c<fe.length;c++){const j=fe[c],q=Xt(j.kind,Math.floor(j.phase)&3,j.facingLeft);s.drawImage(q,Math.round(j.x-rt),Math.round(j.y-Ae))}}if(Tt(s,l,ce,re),a){s.strokeStyle="rgba(238, 201, 141, 0.72)",s.lineWidth=Math.max(2,3/ie),s.beginPath();const W=l.hexRadiusPx;for(let z=0;z<6;z++){const c=(z*60+30)*Math.PI/180,j=a.cx+Math.cos(c)*W,q=a.cy+Math.sin(c)*W;z===0?s.moveTo(j,q):s.lineTo(j,q)}s.closePath(),s.stroke()}const Ie=Math.round(l.spawnPoint.x),$e=Math.round(l.spawnPoint.y);s.fillStyle="rgba(126, 244, 255, 0.24)",s.beginPath(),s.arc(Ie,$e,32,0,Math.PI*2),s.fill(),s.strokeStyle="#7ef4ff",s.lineWidth=Math.max(2,2.5/ie),s.beginPath(),s.arc(Ie,$e,20,0,Math.PI*2),s.stroke(),s.fillStyle="#ffe5a8",s.fillRect(Ie-5,$e-5,10,10),s.restore(),s.restore();const Ve=performance.now()-kt;Pe=oe===0?Ve:Pe*.85+Ve*.15,Ne.current&&(oe===0||oe%6===0)&&(Ne.current.textContent=`12色共享板 · 1×1统一颗粒 · 实体 ${v.length} · 渲染 ${Pe.toFixed(2)}ms`),oe++,ne.current=(W,z)=>{const c=Se.current,j=c.x+(W-P.w*.5)/c.zoom,q=c.y+(z-P.h*.5)/c.zoom;let J=null,F=(l.hexRadiusPx*1.02)**2;for(let A=0;A<l.parcels.length;A++){const X=l.parcels[A],I=(X.cx-j)**2+(X.cy-q)**2;I<F&&(F=I,J=X)}return J}};if(Fe(performance.now(),!1),te>0){const T=Te=>{qe||(Fe(Te,!document.hidden),we=requestAnimationFrame(T))};we=requestAnimationFrame(T)}return()=>{qe=!0,we&&cancelAnimationFrame(we)}},[l,P,x,a,me,m,Z,de,je,te,te===0?be:null]);const ue=(e,n)=>{const o=Math.max(1,Math.min(16777215,Math.floor(e)));u(o),f(String(o)),n&&E([])},dt=()=>{const e=at();ue(e,!0),O(`已随机生成新六角城 #${e}`)},ht=()=>{if(R.length===0)return;const e=at();ue(e,!1),O(`已保留 ${R.length} 处锁定地块，重摇其余地块 (#${e})`)},pt=e=>{y(e),E([])},xt=e=>{K(e),E(n=>n.filter(o=>Ut(o.q,o.r)<=e))},ze=e=>{const n=U(e.q,e.r);E(o=>{const C=o.findIndex(s=>U(s.q,s.r)===n);if(C>=0){const s=o.slice();return s[C]=e,s}return[...o,e]})},ut=()=>{if(!a)return;const e=a.key;De.has(e)?(E(n=>n.filter(o=>U(o.q,o.r)!==e)),O(`已解锁地块 (${a.q}, ${a.r})`)):(ze({q:a.q,r:a.r,archetypeId:a.archetypeId,rotation:a.rotation}),O(`已锁定地块 (${a.q}, ${a.r})`))},ft=()=>{if(!a)return;const e=(a.rotation+5)%6;ze({q:a.q,r:a.r,archetypeId:a.archetypeId,rotation:e}),O(`地块 (${a.q}, ${a.r}) 顺时针旋转 60° 并锁定`)},gt=(e,n)=>{if(!a)return;ze({q:a.q,r:a.r,archetypeId:e,rotation:n});const o=ye[e];O(`已替换为「${(o==null?void 0:o.nameZh)??e}」并锁定`)},mt=async()=>{const e=Ge(l);try{await navigator.clipboard.writeText(e),O("蓝图 JSON 已复制到剪贴板")}catch{Me(e),xe(null),pe(!0),O("请从弹窗中复制蓝图 JSON")}},bt=()=>{const e=It(Ce.trim());if(!e){xe("蓝图 JSON 格式无效或包含未知地块，请检查后重试。");return}u(e.seed),f(String(e.seed)),e.archetype&&y(e.archetype),e.theme&&D(e.theme),e.radius&&K(ge(e.radius,2,4)),E(e.locks?[...e.locks]:[]),pe(!1),xe(null),O(`已成功导入六角蓝图 #${e.seed}`)},wt=()=>{x==="blueprint"?(ee({x:0,y:0}),ke(1)):he({x:l.spawnPoint.x,y:l.spawnPoint.y,zoom:.56})},_e=e=>{x==="blueprint"?ke(n=>ge(Number((n*e).toFixed(3)),.55,2.6)):he(n=>({...n,zoom:ge(Number((n.zoom*e).toFixed(3)),.22,1.5)}))},yt=e=>{const n=e.currentTarget.getBoundingClientRect(),o=e.clientX-n.left,C=e.clientY-n.top;Y.current.set(e.pointerId,{x:o,y:C});try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}if(Y.current.size===2){const s=Array.from(Y.current.values()),v=Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y);se.current={dist:Math.max(10,v),startZoom:x==="blueprint"?je:be.zoom},_.current=null;return}_.current={pointerId:e.pointerId,startX:o,startY:C,lastX:o,lastY:C,moved:!1}},vt=e=>{const n=e.currentTarget.getBoundingClientRect(),o=e.clientX-n.left,C=e.clientY-n.top;if(Y.current.has(e.pointerId)&&Y.current.set(e.pointerId,{x:o,y:C}),Y.current.size===2&&se.current){const s=Array.from(Y.current.values()),k=Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y)/se.current.dist;x==="blueprint"?ke(ge(se.current.startZoom*k,.55,2.6)):he(re=>({...re,zoom:ge(se.current.startZoom*k,.22,1.5)}));return}if(_.current&&_.current.pointerId===e.pointerId){const s=o-_.current.lastX,v=C-_.current.lastY;Math.hypot(o-_.current.startX,C-_.current.startY)>=6&&(_.current.moved=!0),_.current.lastX=o,_.current.lastY=C,_.current.moved&&(x==="blueprint"?ee(k=>({x:k.x+s,y:k.y+v})):he(k=>({...k,x:k.x-s/k.zoom,y:k.y-v/k.zoom})));return}if(x==="blueprint"&&ne.current){const s=ne.current(o,C),v=s?s.key:null;le(k=>k===v?k:v)}},Ke=e=>{const n=e.currentTarget.getBoundingClientRect(),o=e.clientX-n.left,C=e.clientY-n.top;Y.current.delete(e.pointerId),Y.current.size<2&&(se.current=null);const s=_.current;if(s&&s.pointerId===e.pointerId){const v=!s.moved;if(_.current=null,v&&ne.current){const k=ne.current(o,C);k&&ve(k.key)}}},jt=e=>{e.preventDefault();const n=e.deltaY<0?1.12:1/1.12;_e(n)},ae=a?De.has(a.key):!1;return t.jsxs("div",{className:"hcw-root","data-testid":"hexcity-workbench",children:[t.jsx("style",{children:Vt}),t.jsxs("header",{className:"hcw-topbar",children:[t.jsxs("div",{className:"hcw-topbar-left",children:[t.jsx("button",{type:"button",className:"hcw-back-btn",onClick:h,children:"← 返回"}),t.jsxs("div",{className:"hcw-title-wrap",children:[t.jsx("h1",{className:"hcw-title",children:"六角规整地块 · 模块化拼城工坊"}),t.jsxs("div",{className:"hcw-subtitle",children:["1:1 人高尺度 (1.72m = 112px) · ",Mt.length," 套六边接口模块 · 确定性 WFC 拼装"]})]})]}),t.jsxs("div",{className:"hcw-metrics","aria-label":"城市拓扑指标",children:[t.jsxs("div",{className:"hcw-metric-pill gold",children:[t.jsx("span",{children:"地块"}),t.jsxs("strong",{children:[l.metrics.parcelCount,"格"]})]}),t.jsxs("div",{className:"hcw-metric-pill",children:[t.jsx("span",{children:"接口匹配"}),t.jsxs("strong",{children:[Math.round(l.metrics.edgeSocketMatchRate*100),"%"]})]}),t.jsxs("div",{className:"hcw-metric-pill",children:[t.jsx("span",{children:"连通率"}),t.jsxs("strong",{children:[Math.round(l.metrics.connectedWalkableRate*100),"%"]})]}),t.jsxs("div",{className:"hcw-metric-pill",children:[t.jsx("span",{children:"求解"}),t.jsxs("strong",{children:[l.metrics.solveMs.toFixed(1),"ms"]})]})]}),t.jsxs("div",{className:"hcw-topbar-actions",children:[t.jsx("button",{type:"button",className:"hcw-shanghai-btn","data-testid":"hexcity-open-shanghai",onClick:()=>{N?N():window.location.href=`${window.location.pathname}?shanghai=1`},children:"上海现代资产台"}),t.jsx("button",{type:"button",className:"hcw-enter-btn","data-testid":"hexcity-enter-arena",onClick:()=>b({seed:S,archetype:r,theme:i,radius:p}),children:"进入此城漫游实战 →"})]})]}),t.jsxs("div",{className:"hcw-body",children:[t.jsxs("aside",{className:"hcw-panel hcw-panel-left","aria-label":"城市生成控制栏",children:[t.jsxs("div",{className:"hcw-card",children:[t.jsxs("div",{className:"hcw-card-head",children:[t.jsx("span",{children:"随机拼城与种子"}),t.jsxs("span",{className:"hcw-card-sub",children:["已锁定 ",R.length," 格"]})]}),t.jsxs("div",{style:{display:"grid",gridTemplateColumns:"minmax(0, 1fr) 74px",gap:6},children:[t.jsx("input",{type:"text",inputMode:"numeric",className:"hcw-input","aria-label":"城市种子编号",value:M,onChange:e=>{const n=e.target.value.replace(/\D+/g,"").slice(0,7);f(n)},onKeyDown:e=>{if(e.key==="Enter"){const n=Number(M);n>0&&ue(n,!1)}},onBlur:()=>{const e=Number(M);e>0&&e!==S?ue(e,!1):f(String(S))},placeholder:"输入种子..."}),t.jsx("button",{type:"button",className:"hcw-btn",onClick:()=>{const e=Number(M);e>0&&ue(e,!1)},children:"应用种子"})]}),t.jsx("button",{type:"button",className:"hcw-btn gold","data-testid":"hexcity-roll-seed",style:{width:"100%",height:36},onClick:dt,children:"🎲 一键随机拼城"}),t.jsxs("div",{className:"hcw-grid-2",children:[t.jsx("button",{type:"button",className:"hcw-btn","data-testid":"hexcity-reroll-unlocked",disabled:R.length===0,onClick:ht,children:"↻ 仅重摇未锁"}),t.jsxs("button",{type:"button",className:"hcw-btn",disabled:R.length===0,onClick:()=>{E([]),O("已清空全部地块锁定")},children:["清空锁定 (",R.length,")"]})]})]}),t.jsxs("div",{className:"hcw-card",children:[t.jsxs("div",{className:"hcw-card-head",children:[t.jsx("span",{children:"四大都市蓝图模板"}),t.jsx("span",{className:"hcw-card-sub",children:"宏观分区先验"})]}),t.jsx("div",{className:"hcw-grid-2",children:$t.map(e=>{const n=Rt[e],o=r===e;return t.jsxs("button",{type:"button",className:"hcw-arch-btn","data-testid":`hexcity-arch-${e}`,"aria-pressed":o,onClick:()=>pt(e),children:[t.jsxs("span",{className:"hcw-arch-name",children:[o?"✦ ":"",n.nameZh]}),t.jsx("span",{className:"hcw-arch-sub",children:n.subtitleZh})]},e)})})]}),t.jsxs("div",{className:"hcw-card",children:[t.jsxs("div",{className:"hcw-card-head",children:[t.jsx("span",{children:"六角城盘半径"}),t.jsx("span",{className:"hcw-card-sub",children:"单格 10m 跨度"})]}),t.jsx("div",{className:"hcw-grid-3",children:Yt.map(e=>t.jsx("button",{type:"button",className:`hcw-btn ${p===e.radius?"active":""}`,"data-testid":`hexcity-radius-${e.radius}`,onClick:()=>xt(e.radius),children:e.label},e.radius))})]}),t.jsxs("div",{className:"hcw-card",children:[t.jsxs("div",{className:"hcw-card-head",children:[t.jsx("span",{children:"12 色共享城区主题"}),t.jsx("span",{className:"hcw-card-sub",children:"明度分层 · 零死黑"})]}),t.jsx("div",{className:"hcw-grid-3",style:{gap:4},children:Ot.map(e=>{const n=Et[e],o=i===e;return t.jsxs("button",{type:"button",className:`hcw-btn ${o?"active":""}`,"data-testid":`hexcity-theme-${e}`,title:n.nameZh,onClick:()=>D(e),style:{padding:"0 4px",gap:4,fontSize:11},children:[t.jsx("span",{className:"hcw-dot",style:{width:7,height:7,background:n.swatch,border:"1px solid rgba(255,255,255,0.35)"}}),t.jsx("span",{children:At[e]})]},e)})}),t.jsx("div",{"aria-label":"当前主题 12 色共享色板",style:{display:"grid",gridTemplateColumns:"repeat(12, minmax(0, 1fr))",gap:2,height:10,padding:2,background:"#080e15",border:"1px solid #22303c"},children:zt[i].slice(0,12).map((e,n)=>t.jsx("span",{title:`Slot ${n}: ${e}`,style:{display:"block",width:"100%",height:"100%",background:e}},`${i}-sw-${n}`))})]}),t.jsxs("div",{className:"hcw-card",children:[t.jsxs("div",{className:"hcw-card-head",children:[t.jsx("span",{children:"蓝图序列化与分享"}),t.jsxs("span",{className:"hcw-card-sub",children:["建筑 ",l.metrics.buildingCount," 栋"]})]}),t.jsxs("div",{className:"hcw-grid-2",children:[t.jsx("button",{type:"button",className:"hcw-btn","data-testid":"hexcity-copy-json",onClick:mt,children:"复制蓝图 JSON"}),t.jsx("button",{type:"button",className:"hcw-btn","data-testid":"hexcity-open-import",onClick:()=>{Me(Ge(l)),xe(null),pe(!0)},children:"导入 / 查看 JSON"})]})]})]}),t.jsxs("section",{className:"hcw-stage-wrap","aria-label":"六角城市画布视口",children:[t.jsxs("div",{className:"hcw-stage-toolbar",children:[t.jsxs("div",{className:"hcw-seg-group",children:[t.jsx("button",{type:"button",className:`hcw-btn ${x==="blueprint"?"active":""}`,"data-testid":"hexcity-view-blueprint",onClick:()=>g("blueprint"),children:"⬡ 六角蓝图拼装"}),t.jsx("button",{type:"button",className:`hcw-btn cyan ${x==="street"?"active":""}`,"data-testid":"hexcity-view-street",onClick:()=>g("street"),children:"🏙 2.5D 街区实景漫游"})]}),t.jsxs("div",{className:"hcw-seg-group",children:[x==="blueprint"&&t.jsxs(t.Fragment,{children:[t.jsx("button",{type:"button",className:`hcw-btn ${m?"active":""}`,onClick:()=>B(e=>!e),children:"六边接口"}),t.jsx("button",{type:"button",className:`hcw-btn ${Z?"active":""}`,onClick:()=>V(e=>!e),children:"坐标"})]}),x==="street"&&t.jsxs("div",{className:"hcw-seg-group","aria-label":"同屏实体压测",children:[t.jsx("span",{style:{fontSize:11,color:"#9ab0bc",marginRight:2,whiteSpace:"nowrap"},children:"同屏实体压测"}),Lt.map(e=>t.jsx("button",{type:"button",className:`hcw-btn cyan ${te===e?"active":""}`,"data-testid":`hexcity-crowd-${e}`,onClick:()=>ot(e),style:{padding:"0 7px",minWidth:32,fontVariantNumeric:"tabular-nums"},children:e},e))]}),t.jsx("button",{type:"button",className:"hcw-btn","aria-label":"缩小画布",onClick:()=>_e(1/1.18),children:"−"}),t.jsx("button",{type:"button",className:"hcw-btn","aria-label":"放大画布",onClick:()=>_e(1.18),children:"+"}),t.jsx("button",{type:"button",className:"hcw-btn",onClick:wt,children:"居中"})]})]}),t.jsxs("div",{className:"hcw-canvas-box",ref:We,children:[t.jsx("canvas",{ref:Xe,className:"hcw-canvas",style:{cursor:x==="blueprint"?"pointer":"grab"},onPointerDown:yt,onPointerMove:vt,onPointerUp:Ke,onPointerCancel:Ke,onWheel:jt}),t.jsxs("div",{className:"hcw-canvas-hud",children:[x==="street"?t.jsxs("div",{ref:Ne,className:"hcw-canvas-hint","data-testid":"hexcity-street-telemetry",style:{color:"#a8f2ff",borderColor:"rgba(126, 244, 255, 0.42)",fontVariantNumeric:"tabular-nums"},children:["12色共享板 · 1×1统一颗粒 · 实体 ",te," · 渲染 0.00ms"]}):t.jsx("div",{className:"hcw-canvas-hint",children:"轻点任意六角地块检视 / 旋转 / 替换 · 拖拽平移 · 滚轮/双指缩放"}),a&&t.jsxs("div",{className:"hcw-canvas-hint",style:{color:"#ffe3ad",fontVariantNumeric:"tabular-nums"},children:["已选 (",a.q,", ",a.r,") · ",(H==null?void 0:H.nameZh)??a.archetypeId]})]})]})]}),t.jsx("aside",{className:"hcw-panel hcw-panel-right","aria-label":"六角地块检视器",children:a?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"hcw-card",children:[t.jsxs("div",{className:"hcw-card-head",children:[t.jsxs("span",{children:["地块检视 (",a.q,", ",a.r,")"]}),t.jsxs("span",{className:"hcw-card-sub",children:["第 ",a.ring," 环",a.superBlockId?" · 超大融合街区":""]})]}),t.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[t.jsxs("div",{style:{minWidth:0},children:[t.jsx("div",{style:{fontSize:15,fontWeight:650,color:"#ffe4b0",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:(H==null?void 0:H.nameZh)??a.archetypeId}),t.jsxs("div",{style:{fontSize:11,color:"#8da3b0",marginTop:2},children:[H?nt[H.category]:"模块地块"," · 旋转"," ",a.rotation*60,"° · ",lt," 栋建筑",H!=null&&H.walkableCenter?" · 中心可通行":""]})]}),t.jsx("span",{style:{padding:"2px 7px",fontSize:11,border:ae?"1px solid #eec98d":"1px solid #2b3c4a",background:ae?"#2a2318":"#0d151e",color:ae?"#ffe2a8":"#8da2ae",whiteSpace:"nowrap"},children:ae?"🔒 已锁定":"自由求解"})]}),t.jsxs("div",{className:"hcw-grid-2",children:[t.jsx("button",{type:"button",className:`hcw-btn ${ae?"active":""}`,"data-testid":"hexcity-lock-toggle",onClick:ut,children:ae?"🔓 解除锁定":"🔒 锁定地块"}),t.jsx("button",{type:"button",className:"hcw-btn","data-testid":"hexcity-rotate-cw",onClick:ft,children:"⟳ 顺时针旋转 60°"})]})]}),t.jsxs("div",{className:"hcw-card",children:[t.jsxs("div",{className:"hcw-card-head",children:[t.jsx("span",{children:"六边旋转后接口拓扑"}),t.jsx("span",{className:"hcw-card-sub",children:Qe.join(" / ")})]}),t.jsx("div",{className:"hcw-socket-grid",children:a.edges.map((e,n)=>{const o=_t[e];return t.jsxs("div",{className:"hcw-socket-chip",children:[t.jsx("span",{style:{color:"#8ba0ad",fontVariantNumeric:"tabular-nums"},children:qt[n]}),t.jsxs("span",{className:"hcw-socket-tag",style:{color:"#efe7d8"},children:[t.jsx("span",{className:"hcw-dot",style:{background:o.color}}),t.jsxs("span",{children:[o.code," · ",o.nameZh]})]})]},Qe[n])})})]}),t.jsxs("div",{className:"hcw-card",style:{flex:1,minHeight:0},children:[t.jsxs("div",{className:"hcw-card-head",children:[t.jsx("span",{children:"兼容模块快换"}),t.jsxs("span",{className:"hcw-card-sub",children:["可用 ",Ee.length," 项"]})]}),t.jsxs("div",{className:"hcw-compat-list",children:[Ee.slice(0,24).map(e=>{const n=ye[e.archetypeId],o=e.archetypeId===a.archetypeId&&e.rotation===a.rotation;return t.jsxs("button",{type:"button",className:`hcw-compat-item ${o?"current":""}`,onClick:()=>gt(e.archetypeId,e.rotation),children:[t.jsxs("div",{style:{minWidth:0},children:[t.jsxs("div",{style:{fontSize:12.5,fontWeight:600,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:[o?"✦ ":"",(n==null?void 0:n.nameZh)??e.archetypeId]}),t.jsxs("div",{style:{fontSize:10.5,color:"#8ba0ad",marginTop:1},children:[n?nt[n.category]:""," · 旋转 ",e.rotation*60,"°"]})]}),t.jsxs("span",{style:{flexShrink:0,padding:"2px 6px",fontSize:10.5,fontVariantNumeric:"tabular-nums",border:e.matchCount>=6?"1px solid rgba(238, 201, 141, 0.55)":"1px solid rgba(126, 244, 255, 0.35)",color:e.matchCount>=6?"#ffe2a8":"#9eeeff"},children:[e.matchCount,"/6 契合"]})]},`${e.archetypeId}:${e.rotation}`)}),Ee.length===0&&t.jsx("div",{style:{fontSize:12,color:"#8ba0ad",padding:"8px 4px"},children:"当前相邻边约束较紧，可先解锁周围地块后再自由替换。"})]})]})]}):t.jsx("div",{className:"hcw-card",children:t.jsx("div",{style:{fontSize:12.5,color:"#9ab0bc"},children:"点击画布中的任意六角地块以检视其接口与建筑。"})})})]}),it&&t.jsx("div",{role:"dialog","aria-modal":"true","aria-label":"导入或导出六角拼城蓝图 JSON",onClick:()=>pe(!1),style:{position:"fixed",inset:0,zIndex:85,background:"rgba(3, 6, 10, 0.82)",backdropFilter:"blur(5px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16},children:t.jsxs("div",{onClick:e=>e.stopPropagation(),style:{width:"min(520px, 100%)",background:"linear-gradient(180deg, #131d27 0%, #0a1017 100%)",border:"1px solid rgba(238, 201, 141, 0.45)",padding:16,display:"flex",flexDirection:"column",gap:10},children:[t.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[t.jsx("span",{style:{fontSize:14.5,fontWeight:650,color:"#ffe3ad"},children:"六角蓝图 JSON 导入 / 导出"}),t.jsx("button",{type:"button",className:"hcw-btn",onClick:()=>pe(!1),children:"关闭"})]}),t.jsx("textarea",{value:Ce,onChange:e=>{Me(e.target.value),xe(null)},rows:9,"aria-label":"六角蓝图 JSON 内容",style:{width:"100%",padding:10,background:"#080e14",border:"1px solid #304250",color:"#e8e0d0",fontSize:12,fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",resize:"vertical",userSelect:"text",WebkitUserSelect:"text"}}),Be&&t.jsx("div",{style:{fontSize:12,color:"#ff9b95"},children:Be}),t.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8},children:[t.jsx("button",{type:"button",className:"hcw-btn",onClick:async()=>{try{await navigator.clipboard.writeText(Ce),O("已复制 JSON 内容")}catch{O("请手动全选复制上方 JSON")}},children:"复制内容"}),t.jsx("button",{type:"button",className:"hcw-btn gold",onClick:bt,children:"应用此蓝图"})]})]})}),Le&&t.jsxs("div",{className:"hcw-toast",role:"status","aria-live":"polite",children:["✦ ",Le]})]})};export{gn as HexCityBuilderWorkbench};
