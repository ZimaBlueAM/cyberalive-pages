import{r,j as e,R as Ne}from"./vendor-react-BqH9RPIO.js";import{g as ne,S as G,a as ie,b as Me,r as le,d as ke,c as Re,e as U,f as Ae,h as Pe,s as Ce,i as He}from"./shanghaiUrbanProps-qMl-FMyS.js";import"./pixelStyleContract-Cc8IBXiu.js";const Te=[{id:"daylight",icon:"☀",label:"晴日"},{id:"dusk",icon:"🌇",label:"黄昏长影"},{id:"night",icon:"🌙",label:"夜间霓虹"}],Ee=[{id:"intact",label:"完好"},{id:"damaged",label:"受击"},{id:"wrecked",label:"损毁"}],$e=[{value:1,label:"1× 现世原生",shortLabel:"1× 原生"},{value:2,label:"2× 精审",shortLabel:"2× 精审"},{value:3,label:"3× 微距像素",shortLabel:"3× 微距"}],Ie=[0,45,135,225,315],ze={heavy:{label:"重掩体",color:"#ffe2a8",bg:"rgba(54, 42, 22, 0.9)",border:"rgba(238, 201, 141, 0.56)"},medium:{label:"中掩体",color:"#a3f3ff",bg:"rgba(16, 40, 54, 0.9)",border:"rgba(126, 244, 255, 0.45)"},light:{label:"轻掩体",color:"#b7f2c9",bg:"rgba(18, 44, 34, 0.9)",border:"rgba(134, 232, 168, 0.44)"},none:{label:"景物",color:"#b8c8d4",bg:"rgba(22, 30, 40, 0.9)",border:"rgba(148, 174, 194, 0.34)"}};function re(){if(typeof window<"u"&&window.location.pathname.endsWith("hero-4dir.html"))return window.location.pathname;const s="/";return s.includes("/dice")?`${s}hero-4dir.html`:typeof window<"u"&&window.location.pathname.endsWith("lab.html")&&(window.location.hostname==="127.0.0.1"||window.location.hostname==="localhost")?`${s}hero-4dir.html`:s}function oe(s){const f=(s%360+360)%360;return Math.round(f)}function K(s){return`${s[0].toFixed(2)}×${s[1].toFixed(2)}×${s[2].toFixed(2)}m`}let J=null;const Fe=44,_e=116,ce=22,Le=114;function De(){if(typeof document>"u")return null;if(J)return J;const s=Fe,f=_e,w=new Uint8Array(s*f),o=(h,i,c,u,N)=>{const m=Math.max(1,Math.round(h)),S=Math.max(1,Math.round(i)),b=Math.min(s-2,Math.round(h+c)),A=Math.min(f-2,Math.round(i+u));for(let k=S;k<A;k++){const L=k*s;for(let j=m;j<b;j++)w[L+j]=N}},t=ce;o(t-7,68,5,46,2),o(t+2,68,5,46,2),o(t-6,70,2,40,3),o(t+3,70,2,40,3),o(t-8,108,6,6,2),o(t+2,108,6,6,2),o(t-9,28,18,40,3),o(t+1,28,8,40,2),o(t-11,52,22,18,2),o(t-9,52,10,16,3),o(t-8,27,16,5,4),o(t-10,30,6,8,4),o(t-13,32,4,28,3),o(t+9,32,4,28,2),o(t-2,22,4,6,5),o(t-6,7,12,16,5),o(t-7,2,14,9,2),o(t-6,3,8,5,3),o(t+4,10,4,20,2);const p=new Uint8Array(w);for(let h=1;h<f-1;h++){const i=h*s;for(let c=1;c<s-1;c++)w[i+c]===0&&(w[i+c-1]!==0||w[i+c+1]!==0||w[i-s+c]!==0||w[i+s+c]!==0)&&(p[i+c]=1)}const g=[[0,0,0],[164,148,118],[54,68,94],[78,98,130],[238,201,141],[232,208,188]],y=document.createElement("canvas");y.width=s,y.height=f;const d=y.getContext("2d");if(d){const h=d.createImageData(s,f),i=h.data;for(let c=0;c<p.length;c++){const u=p[c];if(u===0)continue;const N=g[u],m=c*4;i[m]=N[0],i[m+1]=N[1],i[m+2]=N[2],i[m+3]=255}d.putImageData(h,0,0)}return J=y,y}const Q={daylight:{skyTop:"#516375",skyBottom:"#718496",horizonLine:"#8fa1b2",paverA:"#7a848e",paverB:"#838d97",paverAccent:"#8d7d77",grout:"#646e78",curbTop:"#96a0a8",curbFace:"#68737e",asphalt:"#59636e",pedestalRing:"rgba(238, 201, 141, 0.42)",rulerMuted:"rgba(232, 240, 248, 0.34)",rulerText:"#eef4fa",ambientLabel:"上海晴日 · 45° 西北日光"},dusk:{skyTop:"#35384f",skyBottom:"#6a525e",horizonLine:"#b8846a",paverA:"#5f6272",paverB:"#686b7c",paverAccent:"#776268",grout:"#4b4e5e",curbTop:"#807988",curbFace:"#505262",asphalt:"#454859",pedestalRing:"rgba(244, 190, 122, 0.48)",rulerMuted:"rgba(252, 224, 190, 0.34)",rulerText:"#fce7ce",ambientLabel:"魔都黄昏 · 长影暖斜光 + 霓虹初亮"},night:{skyTop:"#182032",skyBottom:"#26324a",horizonLine:"#4a688c",paverA:"#333e52",paverB:"#3a465c",paverAccent:"#463f54",grout:"#283244",curbTop:"#4c5b75",curbFace:"#2e384b",asphalt:"#252e3f",pedestalRing:"rgba(126, 244, 255, 0.44)",rulerMuted:"rgba(170, 228, 252, 0.32)",rulerText:"#c8ecff",ambientLabel:"夜间霓虹 · 冷靛夜色 + 实景自发光"}};function Oe(s,f,w,o,t,p,g,y){const d=Q[t],h=Math.max(44,Math.round(o-120*Math.min(1.35,.8+p*.2))),i=s.createLinearGradient(0,0,0,h);i.addColorStop(0,d.skyTop),i.addColorStop(1,d.skyBottom),s.fillStyle=i,s.fillRect(0,0,f,h),s.fillStyle=t==="night"?"#202b40":t==="dusk"?"#4d4357":"#637688";const c=56;for(let j=0;j<f+c;j+=c){const C=j*37%100/100,I=Math.round(14+C*32);s.fillRect(j,h-I,c-6,I)}s.fillStyle=d.horizonLine,s.fillRect(0,h-1,f,1);const u=16*p,N=10*p,m=Math.min(w-12,Math.round(o+26*p));s.fillStyle=d.grout,s.fillRect(0,h,f,Math.max(0,m-h));for(let j=0,C=h;C<m;j++,C+=N){const I=(j&1)===1?-(u>>1):0,D=Math.min(N-1,m-C);if(!(D<=0))for(let z=0,F=I;F<f;z++,F+=u){const _=j===2&&(z&3)===0;s.fillStyle=_?d.paverAccent:(j+z&1)===0?d.paverA:d.paverB,s.fillRect(F,C,u-1,D)}}if(m<w){s.fillStyle=d.curbTop,s.fillRect(0,m,f,Math.max(2,2*p)),s.fillStyle=d.curbFace,s.fillRect(0,m+Math.max(2,2*p),f,Math.max(2,2*p)),s.fillStyle=d.asphalt;const j=m+Math.max(4,4*p);j<w&&s.fillRect(0,j,f,w-j)}const S=Math.round(62*p),b=Math.round(16*p);s.save(),s.strokeStyle=d.pedestalRing,s.lineWidth=1,s.setLineDash([4,3]),s.beginPath(),s.ellipse(g,o,S,b,0,0,Math.PI*2),s.stroke(),s.setLineDash([]);const A=(y-90)*Math.PI/180,k=Math.round(g+Math.cos(A)*S),L=Math.round(o+Math.sin(A)*b);s.fillStyle="#eec98d",s.fillRect(k-2,L-2,5,5),s.restore()}function Be(s,f,w,o,t,p,g){const y=Q[o],d=U.metricAnchor.verticalPxPerMeter,h=U.metricAnchor.humanHeightPx,i=Math.max(36,Math.min(p-Math.round(28*t),64)),c=[{meters:0,label:"0m"},{meters:1,label:"1m"},{meters:U.metricAnchor.humanHeightMeters,label:"1.72m",isHuman:!0},{meters:2,label:"2m"},{meters:3,label:"3m"}];g>3.15&&c.push({meters:3.5,label:"3.5m"});const u=c[c.length-1].meters,N=Math.max(12,Math.round(w-u*d*t));s.save(),s.strokeStyle=y.rulerMuted,s.lineWidth=1,s.beginPath(),s.moveTo(i+.5,w),s.lineTo(i+.5,N),s.stroke(),s.font="600 10.5px ui-monospace, SFMono-Regular, Menlo, monospace",s.textBaseline="middle";for(const S of c){const b=Math.round(w-(S.isHuman?h:S.meters*d)*t);b<10||(s.strokeStyle=S.isHuman?"rgba(238, 201, 141, 0.78)":y.rulerMuted,s.setLineDash(S.isHuman?[5,3]:[2,4]),s.beginPath(),s.moveTo(i,b+.5),s.lineTo(f-10,b+.5),s.stroke(),s.setLineDash([]),s.fillStyle=S.isHuman?"#eec98d":y.rulerText,s.fillRect(i-4,b,8,S.isHuman?2:1),s.textAlign="right",s.fillStyle=S.isHuman?"#ffe2a8":y.rulerText,s.fillText(S.label,i-6,b))}const m=De();if(m){const S=m.width*t,b=m.height*t,A=Math.round(p-ce*t),k=Math.round(w-Le*t);s.fillStyle=o==="night"?"rgba(24, 34, 52, 0.52)":"rgba(42, 54, 72, 0.36)",s.beginPath(),s.ellipse(p,w,Math.round(11*t),Math.round(3.5*t),0,0,Math.PI*2),s.fill(),s.imageSmoothingEnabled=!1,s.drawImage(m,A,k,S,b),s.textAlign="center",s.font='600 10px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif',s.fillStyle="#ffe2a8",s.fillText("#113 · 1.72m",p,Math.min(w+14,w+12*t))}s.restore()}const Ge=Ne.memo(({id:s,env:f,damage:w})=>{const o=r.useRef(null);return r.useEffect(()=>{const t=o.current;if(!t)return;const p=t.getContext("2d");if(!p)return;const g=56,y=56;t.width=g,t.height=y,p.clearRect(0,0,g,y),p.imageSmoothingEnabled=!1;const d=f==="night"?"#1c2638":f==="dusk"?"#39364a":"#4a5a6a";p.fillStyle=d,p.fillRect(0,0,g,y);const h=le(s,{yawDeg:45,env:f,damage:w});if(!h.canvas||h.width<=0||h.height<=0)return;const i=4,c=Math.min((g-i*2)/h.width,(y-i*2)/h.height,1),u=Math.max(1,Math.round(h.width*c)),N=Math.max(1,Math.round(h.height*c)),m=Math.round((g-u)/2),S=Math.round(y-N-3);p.imageSmoothingEnabled=!1,p.drawImage(h.canvas,m,S,u,N)},[s,f,w]),e.jsx("canvas",{ref:o,className:"shw-thumb-canvas",width:56,height:56,"aria-hidden":"true"})}),Ue=`
.shw-root {
  position: fixed;
  inset: 0;
  z-index: 62;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 100vw;
  height: var(--app-h, 100dvh);
  background: radial-gradient(circle at 18% 0%, #162232 0%, #0a1018 52%, #070b11 100%);
  color: #efe7d8;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
  box-sizing: border-box;
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
}
.shw-root *, .shw-root *::before, .shw-root *::after {
  box-sizing: border-box;
}
.shw-topbar {
  flex-shrink: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  padding: max(10px, env(safe-area-inset-top)) 14px 10px;
  background: linear-gradient(180deg, rgba(16, 24, 34, 0.97) 0%, rgba(10, 15, 22, 0.97) 100%);
  border-bottom: 1px solid rgba(238, 201, 141, 0.25);
}
.shw-topbar-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1 1 280px;
}
.shw-back-btn {
  height: 34px;
  padding: 0 11px;
  border: 1px solid rgba(238, 201, 141, 0.36);
  background: rgba(18, 27, 38, 0.92);
  color: #f0d7a6;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
}
.shw-back-btn:hover {
  border-color: #eec98d;
  background: rgba(42, 35, 25, 0.94);
}
.shw-title-wrap {
  min-width: 0;
}
.shw-title {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.25;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: #f7ead1;
  font-family: "Songti SC", "STSong", "SimSun", serif;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.shw-subtitle {
  font-size: 11px;
  color: #8ba0ad;
  letter-spacing: 0.03em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.shw-topbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.shw-gate-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 11px;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.05em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  border: 1px solid rgba(110, 232, 166, 0.56);
  background: rgba(16, 46, 34, 0.9);
  color: #a9f7cb;
}
.shw-gate-pill.fail {
  border-color: rgba(255, 132, 120, 0.65);
  background: rgba(62, 20, 20, 0.9);
  color: #ffb8b0;
}
.shw-cta-gold {
  height: 34px;
  padding: 0 13px;
  border: 1px solid #f7dba3;
  background: linear-gradient(180deg, #f3d297 0%, #d8ac64 100%);
  color: #19120a;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 4px 16px rgba(238, 201, 141, 0.22);
}
.shw-cta-gold:hover {
  filter: brightness(1.06);
}
.shw-cta-cyan {
  height: 34px;
  padding: 0 12px;
  border: 1px solid rgba(126, 244, 255, 0.45);
  background: rgba(14, 34, 46, 0.92);
  color: #a9f4ff;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  cursor: pointer;
  white-space: nowrap;
}
.shw-cta-cyan:hover {
  border-color: #7ef4ff;
  background: rgba(20, 48, 64, 0.96);
}
.shw-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 304px minmax(0, 1fr) 334px;
  overflow: hidden;
}
.shw-panel {
  min-width: 0;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: rgba(10, 16, 24, 0.9);
  -webkit-overflow-scrolling: touch;
}
.shw-panel-left {
  border-right: 1px solid rgba(238, 201, 141, 0.16);
}
.shw-panel-right {
  border-left: 1px solid rgba(238, 201, 141, 0.16);
}
.shw-card {
  padding: 10px 11px;
  background: rgba(14, 22, 32, 0.88);
  border: 1px solid rgba(238, 201, 141, 0.16);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.shw-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11.5px;
  font-weight: 650;
  letter-spacing: 0.05em;
  color: #dfc18a;
}
.shw-card-sub {
  font-size: 10.5px;
  color: #8499a6;
  font-weight: 400;
  white-space: nowrap;
}
.shw-prop-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.shw-prop-card {
  width: 100%;
  padding: 7px 8px;
  border: 1px solid #263644;
  background: #0e1722;
  color: #dde5eb;
  cursor: pointer;
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr);
  gap: 9px;
  align-items: center;
  text-align: left;
}
.shw-prop-card:hover {
  border-color: rgba(238, 201, 141, 0.55);
  background: #17212d;
}
.shw-prop-card[aria-pressed="true"] {
  border-color: #eec98d;
  background: linear-gradient(180deg, rgba(46, 37, 24, 0.95) 0%, rgba(24, 21, 16, 0.95) 100%);
  box-shadow: inset 0 0 0 1px rgba(238, 201, 141, 0.25);
}
.shw-thumb-canvas {
  width: 56px;
  height: 56px;
  display: block;
  border: 1px solid rgba(238, 201, 141, 0.22);
  image-rendering: pixelated;
  flex-shrink: 0;
}
.shw-prop-meta {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.shw-prop-name {
  font-size: 12.5px;
  font-weight: 650;
  color: #f7ead1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.shw-prop-sub {
  font-size: 10.5px;
  color: #8ea3b0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.shw-prop-tags {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}
.shw-dim-tag {
  font-size: 10px;
  color: #b7c8d3;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-variant-numeric: tabular-nums;
}
.shw-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 5px;
  font-size: 10px;
  font-weight: 600;
  border: 1px solid transparent;
  white-space: nowrap;
}
.shw-roadmap-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.shw-slice-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 5px 7px;
  background: #0b121b;
  border: 1px solid #22303e;
  font-size: 11px;
}
.shw-slice-row.live {
  border-color: rgba(238, 201, 141, 0.55);
  background: rgba(42, 34, 21, 0.65);
}
.shw-sh2-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.shw-sh2-chip {
  padding: 2px 6px;
  font-size: 10px;
  color: #93a7b4;
  background: #0b131c;
  border: 1px solid #223240;
  white-space: nowrap;
}
.shw-stage-wrap {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: #0a1018;
  overflow: hidden;
}
.shw-stage-toolbar {
  flex-shrink: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 8px;
  padding: 8px 10px;
  background: rgba(9, 15, 22, 0.94);
  border-bottom: 1px solid rgba(238, 201, 141, 0.14);
}
.shw-seg-group {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}
.shw-btn {
  height: 30px;
  padding: 0 9px;
  border: 1px solid #2a3a48;
  background: #101923;
  color: #cfd8de;
  font-size: 11.5px;
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}
.shw-btn:hover:not(:disabled) {
  border-color: rgba(238, 201, 141, 0.55);
  color: #fff0d1;
}
.shw-btn.active {
  border-color: #eec98d;
  background: #272219;
  color: #ffe2a8;
  font-weight: 600;
}
.shw-btn.cyan.active {
  border-color: rgba(126, 244, 255, 0.72);
  background: #102533;
  color: #a9f4ff;
}
.shw-btn.danger {
  border-color: rgba(246, 152, 118, 0.62);
  background: rgba(58, 26, 20, 0.92);
  color: #ffd3c2;
  font-weight: 650;
}
.shw-btn.danger:hover {
  border-color: #ffae90;
  background: rgba(78, 34, 24, 0.95);
}
.shw-canvas-box {
  position: relative;
  flex: 1;
  min-height: 260px;
  width: 100%;
  overflow: hidden;
  touch-action: none;
}
.shw-canvas {
  display: block;
  width: 100%;
  height: 100%;
  image-rendering: pixelated;
  touch-action: none;
}
.shw-canvas-overlay {
  position: absolute;
  left: 10px;
  top: 10px;
  right: 10px;
  pointer-events: none;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 6px;
  flex-wrap: wrap;
}
.shw-hud-chip {
  padding: 4px 8px;
  background: rgba(8, 13, 20, 0.78);
  border: 1px solid rgba(238, 201, 141, 0.24);
  font-size: 11px;
  color: #dde8f0;
  backdrop-filter: blur(4px);
  font-variant-numeric: tabular-nums;
}
.shw-stage-controls {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 9px 11px;
  background: rgba(9, 15, 22, 0.96);
  border-top: 1px solid rgba(238, 201, 141, 0.16);
}
.shw-control-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 8px;
}
.shw-slider-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1 1 180px;
  min-width: 0;
}
.shw-slider {
  flex: 1;
  min-width: 80px;
  accent-color: #eec98d;
  cursor: pointer;
}
.shw-deg-readout {
  min-width: 40px;
  text-align: right;
  font-size: 12px;
  font-weight: 700;
  color: #ffe2a8;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-variant-numeric: tabular-nums;
}
.shw-stamp {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border: 1px solid rgba(110, 232, 166, 0.56);
  background: linear-gradient(180deg, rgba(17, 50, 36, 0.92) 0%, rgba(11, 32, 24, 0.92) 100%);
  color: #b4f9d2;
}
.shw-stamp.fail {
  border-color: rgba(255, 126, 114, 0.65);
  background: linear-gradient(180deg, rgba(64, 22, 22, 0.92) 0%, rgba(42, 14, 14, 0.92) 100%);
  color: #ffc2bb;
}
.shw-stamp-title {
  font-size: 13.5px;
  font-weight: 750;
  letter-spacing: 0.08em;
}
.shw-metric-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.shw-metric-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 7px;
  background: #0b121b;
  border: 1px solid #202f3d;
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}
.shw-metric-key {
  color: #93a8b5;
  flex-shrink: 0;
}
.shw-metric-val {
  color: #f2e8d6;
  font-weight: 600;
  text-align: right;
  word-break: break-word;
}
.shw-metric-val.ok {
  color: #9ff6c6;
}
.shw-metric-val.warn {
  color: #ffae9a;
}
.shw-swatch-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 4px;
}
.shw-swatch-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 3px;
  background: #091018;
  border: 1px solid #22303e;
}
.shw-swatch-box {
  width: 100%;
  height: 16px;
  border: 1px solid rgba(255, 255, 255, 0.16);
}
.shw-swatch-luma {
  font-size: 9.5px;
  color: #9cb0bc;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-variant-numeric: tabular-nums;
}
.shw-detail-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.shw-detail-item {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: 11.5px;
  line-height: 1.45;
  color: #d7e1e7;
}
.shw-debris-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.shw-debris-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 7px;
  background: #0b121b;
  border: 1px solid #21303d;
  font-size: 11px;
}
@media (max-width: 1180px) and (min-width: 1024px) {
  .shw-body {
    grid-template-columns: 266px minmax(0, 1fr) 294px;
  }
}
@media (max-width: 1023px) {
  .shw-root {
    overflow-y: auto;
    overflow-x: hidden;
    -webkit-overflow-scrolling: touch;
  }
  .shw-topbar {
    padding: max(8px, env(safe-area-inset-top)) 10px 8px;
    gap: 6px;
  }
  .shw-topbar-left {
    flex: 1 1 100%;
    gap: 8px;
  }
  .shw-back-btn {
    height: 30px;
    padding: 0 9px;
    font-size: 11.5px;
  }
  .shw-title {
    font-size: 13.5px;
  }
  .shw-subtitle {
    display: none;
  }
  .shw-topbar-actions {
    width: 100%;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: 5px;
  }
  .shw-gate-pill {
    height: 30px;
    padding: 0 7px;
    font-size: 10.5px;
  }
  .shw-cta-gold, .shw-cta-cyan {
    height: 30px;
    padding: 0 8px;
    font-size: 11px;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .shw-body {
    flex: none;
    display: flex;
    flex-direction: column;
    overflow: visible;
  }
  .shw-stage-wrap {
    order: 1;
    flex-shrink: 0;
    border-bottom: 1px solid rgba(238, 201, 141, 0.18);
  }
  .shw-canvas-box {
    height: 336px;
    flex: none;
  }
  .shw-panel-left {
    order: 2;
    border-right: none;
    border-bottom: 1px solid rgba(238, 201, 141, 0.18);
    overflow: visible;
    padding: 10px;
  }
  .shw-panel-right {
    order: 3;
    border-left: none;
    overflow: visible;
    padding: 10px 10px max(20px, calc(env(safe-area-inset-bottom) + 12px));
  }
  .shw-stage-toolbar {
    padding: 6px 8px;
    gap: 5px;
  }
  .shw-stage-controls {
    padding: 8px;
  }
  .shw-btn {
    height: 28px;
    padding: 0 7px;
    font-size: 11px;
  }
}
`,Ze=({backLabel:s="← 返回",onBack:f,onEnterJingan:w,onOpenHexCity:o})=>{const[t,p]=r.useState("tesla_model_y_sh"),[g,y]=r.useState("daylight"),[d,h]=r.useState("intact"),[i,c]=r.useState(45),[u,N]=r.useState(1),[m,S]=r.useState(!0),[b,A]=r.useState(!1),[k,L]=r.useState(0),[j,C]=r.useState(0),[I,D]=r.useState(!1),z=r.useRef(null),F=r.useRef(null),_=r.useRef({w:680,h:460}),V=r.useRef(null),W=r.useRef(i);W.current=i;const R=r.useRef([]),de=r.useRef(1),[Y,he]=r.useState(0),P=r.useMemo(()=>ne(t),[t]),ee=r.useMemo(()=>{const a={};for(const n of G)a[n]=ie(n,{yawDeg:45,env:g,damage:"intact"});return a},[g]),v=r.useMemo(()=>ie(t,{yawDeg:i,env:g,damage:d}),[t,i,g,d]),Z=r.useMemo(()=>({...ee,[t]:v}),[ee,t,v]),q=r.useMemo(()=>G.reduce((a,n)=>a+(Z[n].pass?1:0),0),[Z]),pe=r.useMemo(()=>Me(),[t,i,g,d,k,Y]);r.useEffect(()=>{R.current=[],C(0)},[t]),r.useEffect(()=>{const a=z.current;if(!a)return;const n=()=>{const l=a.getBoundingClientRect(),x=Math.max(260,Math.round(l.width)),M=Math.max(240,Math.round(l.height));(_.current.w!==x||_.current.h!==M)&&(_.current={w:x,h:M},he(T=>T+1))};if(n(),typeof ResizeObserver<"u"){const l=new ResizeObserver(n);return l.observe(a),()=>l.disconnect()}return window.addEventListener("resize",n),()=>window.removeEventListener("resize",n)},[]);const X=r.useCallback(a=>{const n=F.current;if(!n)return;const l=n.getContext("2d");if(!l)return;const{w:x,h:M}=_.current,T=Math.min(2,Math.max(1,Math.round(window.devicePixelRatio||1))),$=Math.round(x*T),O=Math.round(M*T);(n.width!==$||n.height!==O)&&(n.width=$,n.height=O),l.setTransform(T,0,0,T,0,0),l.imageSmoothingEnabled=!1;const E=Math.min(M-34,Math.round(M*(u===3?.84:u===2?.8:.75))),H=Math.round(x*(m?x<460?.6:.56:.5));Oe(l,x,M,E,g,u,H,a);const B=le(t,{yawDeg:a,env:g,damage:d,variantSeed:k});if(m){const ye=x<460?18:30,je=H-Math.round((B.anchorX+ye)*u),Se=Math.max(x<460?64:88,Math.min(H-44,je));Be(l,x,E,g,u,Se,P.dimensionsMeters[2])}l.imageSmoothingEnabled=!1,ke(l,t,H,E,{yawDeg:a,env:g,damage:d,variantSeed:k,scale:u}),R.current.length>0&&(l.save(),l.translate(H,E),l.scale(u,u),l.imageSmoothingEnabled=!1,Re(l,R.current),l.restore())},[t,g,d,u,m,k,P.dimensionsMeters]),ae=r.useRef(X);ae.current=X,r.useEffect(()=>{X(i)},[X,i,Y,j]),r.useEffect(()=>{const a=R.current.some($=>!$.settled);if(!b&&!a)return;let n=0,l=performance.now(),x=W.current,M=Math.round(x/5)*5;const T=$=>{const O=Math.min(.05,Math.max(.001,($-l)/1e3));l=$;let E=!1;if(b){x=(x+O*42)%360,W.current=x;const H=oe(Math.round(x/5)*5);H!==M&&(M=H,c(H)),E=!0}R.current.length>0&&R.current.some(B=>!B.settled)&&(Ce(R.current,O),R.current.some(B=>!B.settled)&&(E=!0)),ae.current(b?x:W.current),E&&(n=window.requestAnimationFrame(T))};return n=window.requestAnimationFrame(T),()=>window.cancelAnimationFrame(n)},[b,j]);const ge=()=>{h(d==="intact"?"damaged":"wrecked");const n=de.current++,l=He(t,0,0,n);R.current=l,C(x=>x+1)},me=()=>{R.current=[],C(0)},we=()=>{if(w){w();return}const a=re();window.location.href=`${a}?autostart=1&scene=jingan&hero=113`},xe=()=>{if(o){o();return}const a=re();window.location.href=`${a}?hexcity=1`},fe=a=>{try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}b&&A(!1),V.current={pointerId:a.pointerId,lastX:a.clientX},D(!0)},ue=a=>{const n=V.current;if(!n||n.pointerId!==a.pointerId)return;const l=a.clientX-n.lastX;n.lastX=a.clientX,c(x=>oe(x+l*.72))},se=a=>{var n;((n=V.current)==null?void 0:n.pointerId)===a.pointerId&&(V.current=null,D(!1))},be=r.useMemo(()=>[...U.slices].sort((a,n)=>a.order-n.order),[]),te=r.useMemo(()=>Ae.map(a=>ne(a)),[]),ve=(P.dimensionsMeters[2]/U.metricAnchor.humanHeightMeters).toFixed(2);return e.jsxs("div",{className:"shw-root","data-testid":"shanghai-workbench",children:[e.jsx("style",{children:Ue}),e.jsxs("header",{className:"shw-topbar",children:[e.jsxs("div",{className:"shw-topbar-left",children:[e.jsx("button",{type:"button",className:"shw-back-btn",onClick:f,children:s}),e.jsxs("div",{className:"shw-title-wrap",children:[e.jsx("h1",{className:"shw-title",children:"上海现代商业区 · Phase SH-1 Gate 0 资产检视台"}),e.jsx("div",{className:"shw-subtitle",children:"1:1 人高尺度 (1.72m = 112px) · 1×1 Zero-Mixels · ≤15色 · 0%死黑外描边 · 三相光影与挑檐 AO"})]})]}),e.jsxs("div",{className:"shw-topbar-actions",children:[e.jsxs("div",{className:`shw-gate-pill ${q===G.length?"":"fail"}`,"data-testid":"shanghai-gate0-summary",children:[e.jsx("span",{children:q===G.length?"✓":"!"}),e.jsxs("span",{children:[q,"/",G.length," GATE 0 PASS"]})]}),e.jsx("button",{type:"button",className:"shw-cta-gold","data-testid":"shanghai-enter-jingan",onClick:we,children:"进入静安实景切片 (1×1)"}),e.jsx("button",{type:"button",className:"shw-cta-cyan","data-testid":"shanghai-open-hexcity",onClick:xe,children:"六角拼城工坊"})]})]}),e.jsxs("div",{className:"shw-body",children:[e.jsxs("aside",{className:"shw-panel shw-panel-left","aria-label":"上海 Phase SH-1 资产目录",children:[e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"Phase SH-1 旗舰资产 (5 件)"}),e.jsx("span",{className:"shw-card-sub",children:"1:1 现世比例"})]}),e.jsx("div",{className:"shw-prop-list",children:Pe.map(a=>{const n=a.id,l=t===n,x=ze[a.coverTier],M=Z[n];return e.jsxs("button",{type:"button",className:"shw-prop-card","data-testid":`shanghai-prop-${a.id}`,"aria-pressed":l,onClick:()=>p(n),children:[e.jsx(Ge,{id:n,env:g,damage:l?d:"intact"}),e.jsxs("div",{className:"shw-prop-meta",children:[e.jsxs("div",{className:"shw-prop-name",children:[l?"✦ ":"",a.cnName]}),e.jsx("div",{className:"shw-prop-sub",children:a.subtitleZh}),e.jsxs("div",{className:"shw-prop-tags",children:[e.jsx("span",{className:"shw-dim-tag",children:K(a.dimensionsMeters)}),e.jsx("span",{className:"shw-badge",style:{color:x.color,background:x.bg,borderColor:x.border},children:x.label}),e.jsx("span",{className:"shw-badge",style:{color:M.pass?"#9ff6c6":"#ffb0a5",background:M.pass?"rgba(16,44,32,0.85)":"rgba(58,20,20,0.85)",borderColor:M.pass?"rgba(110,232,166,0.45)":"rgba(255,130,120,0.5)"},children:M.pass?"PASS":"FAIL"})]})]})]},a.id)})})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"上海 4 大实景切片路线图"}),e.jsx("span",{className:"shw-card-sub",children:"45° 梯度演进"})]}),e.jsx("div",{className:"shw-roadmap-list",children:be.map(a=>{const n=a.status==="live_sh1";return e.jsxs("div",{className:`shw-slice-row ${n?"live":""}`,children:[e.jsx("span",{style:{color:n?"#ffe3ae":"#b7c7d2",fontWeight:n?650:500,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:a.cnName.startsWith("图")?a.cnName:`图 ${a.order} · ${a.cnName}`}),e.jsx("span",{className:"shw-badge",style:{color:n?"#19120a":"#8ea3b0",background:n?"#eec98d":"#101924",borderColor:n?"#f7dba3":"#2a3a48"},children:n?"LIVE SH-1":a.tierBadge||"SH-2"})]},a.id)})})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsxs("span",{children:["Phase SH-2 资产储备 (",te.length," 件)"]}),e.jsx("span",{className:"shw-card-sub",children:"已入 Spec 规范"})]}),e.jsx("div",{className:"shw-sh2-grid",children:te.map(a=>e.jsx("span",{className:"shw-sh2-chip",title:`${a.cnName} (${K(a.dimensionsMeters)})`,children:a.cnName},a.id))})]})]}),e.jsxs("section",{className:"shw-stage-wrap","aria-label":"Gate 0 交互检视舞台",children:[e.jsxs("div",{className:"shw-stage-toolbar",children:[e.jsx("div",{className:"shw-seg-group","aria-label":"三相环境光影切换",children:Te.map(a=>e.jsxs("button",{type:"button",className:`shw-btn ${g===a.id?"active":""}`,"data-testid":`shanghai-env-${a.id}`,onClick:()=>y(a.id),children:[e.jsx("span",{children:a.icon}),e.jsx("span",{children:a.label})]},a.id))}),e.jsxs("div",{className:"shw-seg-group","aria-label":"倍率与标尺控制",children:[$e.map(a=>e.jsx("button",{type:"button",className:`shw-btn cyan ${u===a.value?"active":""}`,"data-testid":`shanghai-zoom-${a.value}`,onClick:()=>N(a.value),children:a.label},a.value)),e.jsx("button",{type:"button",className:`shw-btn ${m?"active":""}`,"data-testid":"shanghai-toggle-ruler",onClick:()=>S(a=>!a),children:m?"✓ 显示 1.72m 真人标尺":"显示 1.72m 真人标尺"})]})]}),e.jsxs("div",{className:"shw-canvas-box",ref:z,children:[e.jsx("canvas",{ref:F,className:"shw-canvas","data-testid":"shanghai-stage-canvas",style:{cursor:I?"grabbing":"grab"},onPointerDown:fe,onPointerMove:ue,onPointerUp:se,onPointerCancel:se}),e.jsxs("div",{className:"shw-canvas-overlay",children:[e.jsxs("div",{className:"shw-hud-chip",children:[P.cnName," · ",Q[g].ambientLabel]}),e.jsxs("div",{className:"shw-hud-chip",style:{color:"#a8f2ff"},children:["拖拽 360° 旋转 · 偏航 ",i,"° · ",u,"× 整数近邻采样"]})]})]}),e.jsxs("div",{className:"shw-stage-controls",children:[e.jsxs("div",{className:"shw-control-row",children:[e.jsxs("div",{className:"shw-slider-wrap",children:[e.jsx("span",{style:{fontSize:11,color:"#9ab0bc",whiteSpace:"nowrap"},children:"360° 转台"}),e.jsx("input",{type:"range",min:0,max:355,step:5,value:i>355?355:i,"aria-label":"资产 360 度偏航角度","data-testid":"shanghai-yaw-slider",className:"shw-slider",onChange:a=>{b&&A(!1),c(Number(a.target.value))}}),e.jsxs("span",{className:"shw-deg-readout",children:[i,"°"]})]}),e.jsxs("div",{className:"shw-seg-group",children:[Ie.map(a=>e.jsxs("button",{type:"button",className:`shw-btn ${i===a?"active":""}`,"data-testid":`shanghai-yaw-${a}`,onClick:()=>{b&&A(!1),c(a)},children:[a,"°"]},a)),e.jsx("button",{type:"button",className:`shw-btn cyan ${b?"active":""}`,"data-testid":"shanghai-auto-rotate",onClick:()=>A(a=>!a),children:b?"⏸ 停止旋转":"⟳ 自动旋转"})]})]}),e.jsxs("div",{className:"shw-control-row",children:[e.jsxs("div",{className:"shw-seg-group","aria-label":"损毁阶段状态",children:[e.jsx("span",{style:{fontSize:11,color:"#9ab0bc",marginRight:2},children:"损毁阶段"}),Ee.map(a=>e.jsx("button",{type:"button",className:`shw-btn ${d===a.id?"active":""}`,"data-testid":`shanghai-dmg-${a.id}`,onClick:()=>h(a.id),children:a.label},a.id)),e.jsxs("button",{type:"button",className:"shw-btn","data-testid":"shanghai-variant-cycle",onClick:()=>L(a=>(a+1)%2),children:["涂装 #",k+1]})]}),e.jsxs("div",{className:"shw-seg-group",children:[e.jsx("button",{type:"button",className:"shw-btn danger","data-testid":"shanghai-trigger-spill",onClick:ge,children:"💥 测试击碎 / 撞翻掉落"}),R.current.length>0&&e.jsxs("button",{type:"button",className:"shw-btn",onClick:me,children:["清理掉落 (",R.current.length,")"]})]})]})]})]}),e.jsxs("aside",{className:"shw-panel shw-panel-right","aria-label":"Gate 0 自动化审查面板",children:[e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"Gate 0 自动化像素规范审查"}),e.jsx("span",{className:"shw-card-sub",children:"实时采样"})]}),e.jsxs("div",{className:`shw-stamp ${v.pass?"":"fail"}`,"data-testid":"shanghai-gate0-status",children:[e.jsxs("div",{children:[e.jsx("div",{className:"shw-stamp-title",children:v.pass?"✓ GATE 0 PASS":"✕ GATE 0 FAIL"}),e.jsxs("div",{style:{fontSize:10.5,opacity:.85,marginTop:2},children:[P.id," · ",i,"° · ",g," · ",d]})]}),e.jsxs("span",{style:{fontSize:11,fontWeight:700,fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace"},children:["HP ",P.baseHp]})]}),e.jsxs("div",{className:"shw-metric-list",children:[e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"色板数"}),e.jsxs("span",{className:`shw-metric-val ${v.uniqueColorCount<=v.maxAllowedColors?"ok":"warn"}`,children:[v.uniqueColorCount," / ",v.maxAllowedColors," 色"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"外死黑边"}),e.jsxs("span",{className:`shw-metric-val ${v.deadBlackOutlinePct===0&&v.minOutlineLuma>=36?"ok":"warn"}`,children:[v.deadBlackOutlinePct.toFixed(1),"% (最低亮度 L = ",Math.round(v.minOutlineLuma)," >= 36)"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"像素步进"}),e.jsxs("span",{className:`shw-metric-val ${v.nonBinaryAlphaPixels===0?"ok":"warn"}`,children:["1×1 Zero-Mixels · 二值透明 ","{0, 255}"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"挑檐 Soffit AO"}),e.jsxs("span",{className:`shw-metric-val ${v.soffitAoVoxelCount>0?"ok":""}`,children:[v.soffitAoVoxelCount," 体素"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"缓存渲染耗时"}),e.jsxs("span",{className:"shw-metric-val ok",children:[v.cachedDrawMs.toFixed(3)," ms · 缓存 ",pe.cachedSprites," 帧"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"真实物理尺寸"}),e.jsxs("span",{className:"shw-metric-val",children:[K(P.dimensionsMeters)," (",ve,"×人高)"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"1:1 像素规格"}),e.jsxs("span",{className:"shw-metric-val",children:["精灵 ",v.widthPx,"×",v.heightPx,"px · 有效 ",v.visiblePixels,"px"]})]})]})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"实渲染色板与 BT.601 亮度 (L)"}),e.jsxs("span",{className:"shw-card-sub",children:[v.paletteHexes.length," 色"]})]}),e.jsx("div",{className:"shw-swatch-grid",children:v.paletteHexes.map((a,n)=>{const l=v.paletteLumas[n]??0;return e.jsxs("div",{className:"shw-swatch-cell",title:`${a} · BT.601 L = ${l.toFixed(1)}`,children:[e.jsx("span",{className:"shw-swatch-box",style:{background:a}}),e.jsxs("span",{className:"shw-swatch-luma",children:["L",Math.round(l)]})]},`${a}-${n}`)})})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"核心识别细节"}),e.jsxs("span",{className:"shw-card-sub",children:[P.iconicDetailsZh.length," 项"]})]}),e.jsx("ul",{className:"shw-detail-list",children:P.iconicDetailsZh.map((a,n)=>e.jsxs("li",{className:"shw-detail-item",children:[e.jsx("span",{style:{color:"#eec98d",flexShrink:0},children:"✦"}),e.jsx("span",{children:a})]},n))})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"战斗受击掉落清单"}),e.jsxs("span",{className:"shw-card-sub",children:[P.spillDebris.length," 类物件"]})]}),e.jsx("div",{className:"shw-debris-list",children:P.spillDebris.map(a=>e.jsxs("div",{className:"shw-debris-row",children:[e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6,minWidth:0},children:[e.jsx("span",{style:{width:10,height:10,background:a.colorHex,border:"1px solid rgba(255,255,255,0.28)",flexShrink:0}}),e.jsx("span",{style:{color:"#e8e0d0",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:a.cnName})]}),e.jsxs("span",{style:{color:"#9bb0bd",fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",whiteSpace:"nowrap",fontVariantNumeric:"tabular-nums"},children:[a.countMin===a.countMax?`${a.countMin}件`:`${a.countMin}–${a.countMax}件`," ·"," ",a.sizePx[0],"×",a.sizePx[1],"px"]})]},a.id))})]})]})]})]})};export{Ze as ShanghaiAssetWorkbench};
