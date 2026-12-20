import{r as c,j as e,R as Le}from"./vendor-react-BqH9RPIO.js";import{g as Re,S as de,c as Pe,e as is,r as ze,d as ls,a as os,f as J,h as cs,i as Te,s as ds,b as hs}from"./shanghaiUrbanProps-D0xzHsxo.js";import{g as ps,b as R,c as He,a as ms,r as Ee,d as ws,e as O,S as xs}from"./shanghaiAnfuBespokeAssets-BkYG6un9.js";import"./pixelStyleContract-Cc8IBXiu.js";function gs(){if(typeof window>"u")return"sh1";const a=new URLSearchParams(window.location.search).get("pack");return(a==null?void 0:a.toLowerCase())==="anfu"?"anfu":"sh1"}function us(){if(typeof window>"u")return"store_anfu300_duozhuayu";const a=new URLSearchParams(window.location.search).get("item");return a&&xs.includes(a)?a:"store_anfu300_duozhuayu"}function Ie(a){return a.roadSignRule?a.roadSignRule.roadAxis==="EW"?{label:"GB 17733-2008 东西蓝牌",shortLabel:"GB 17733 东西蓝牌",color:"#a8d8ff",bg:"rgba(18, 46, 86, 0.92)",border:"rgba(92, 168, 255, 0.62)"}:{label:"GB 17733-2008 南北绿牌",shortLabel:"GB 17733 南北绿牌",color:"#a6f4c5",bg:"rgba(16, 56, 38, 0.92)",border:"rgba(84, 214, 146, 0.6)"}:a.trashRule?{label:"GB/T 19095 四分类",shortLabel:"GB/T 19095 四分类",color:"#cbe8ff",bg:"rgba(20, 44, 58, 0.92)",border:"rgba(116, 198, 238, 0.54)"}:a.category==="municipal_standard"?{label:"上海市政标准 · 蓝白波浪护栏",shortLabel:"市政标准 · 蓝白护栏",color:"#b8dcff",bg:"rgba(20, 40, 62, 0.92)",border:"rgba(122, 180, 240, 0.5)"}:a.category==="storefront"?{label:"安福路沿街门店 · G10 一物一造",shortLabel:"沿街门店 · 独模",color:"#ffe2a8",bg:"rgba(54, 42, 22, 0.9)",border:"rgba(238, 201, 141, 0.56)"}:{label:"门前专属物件 · G10 一物一造",shortLabel:"门前专属 · 独模",color:"#a3f3ff",bg:"rgba(16, 40, 54, 0.9)",border:"rgba(126, 244, 255, 0.45)"}}const fs={recyclable_blue:{label:"可回收(蓝)",swatch:"#2b6cb8"},hazardous_red:{label:"有害(红)",swatch:"#c9413b"},wet_brown:{label:"湿垃圾(棕)",swatch:"#8b5e3c"},dry_charcoal:{label:"干垃圾(炭灰 L≥42)",swatch:"#4a4f58"}};function bs(a){return a.startsWith("https://")||a.startsWith("http://")}const vs=[{id:"daylight",icon:"☀",label:"晴日"},{id:"dusk",icon:"🌇",label:"黄昏长影"},{id:"night",icon:"🌙",label:"夜间霓虹"}],js=[{id:"intact",label:"完好"},{id:"damaged",label:"受击"},{id:"wrecked",label:"损毁"}],ys=[{value:1,label:"1× 现世原生",shortLabel:"1× 原生"},{value:2,label:"2× 精审",shortLabel:"2× 精审"},{value:3,label:"3× 微距像素",shortLabel:"3× 微距"}],ks=[0,45,135,225,315],Ns={heavy:{label:"重掩体",color:"#ffe2a8",bg:"rgba(54, 42, 22, 0.9)",border:"rgba(238, 201, 141, 0.56)"},medium:{label:"中掩体",color:"#a3f3ff",bg:"rgba(16, 40, 54, 0.9)",border:"rgba(126, 244, 255, 0.45)"},light:{label:"轻掩体",color:"#b7f2c9",bg:"rgba(18, 44, 34, 0.9)",border:"rgba(134, 232, 168, 0.44)"},none:{label:"景物",color:"#b8c8d4",bg:"rgba(22, 30, 40, 0.9)",border:"rgba(148, 174, 194, 0.34)"}};function ge(){if(typeof window<"u"&&window.location.pathname.endsWith("hero-4dir.html"))return window.location.pathname;const a="/";return a.includes("/dice")?`${a}hero-4dir.html`:typeof window<"u"&&window.location.pathname.endsWith("lab.html")&&(window.location.hostname==="127.0.0.1"||window.location.hostname==="localhost")?`${a}hero-4dir.html`:a}function Fe(a){const x=(a%360+360)%360;return Math.round(x)}function ae(a){return`${a[0].toFixed(2)}×${a[1].toFixed(2)}×${a[2].toFixed(2)}m`}let ue=null;const Ss=44,Ms=116,_e=22,As=114;function Cs(){if(typeof document>"u")return null;if(ue)return ue;const a=Ss,x=Ms,u=new Uint8Array(a*x),p=(l,m,r,C,b)=>{const A=Math.max(1,Math.round(l)),h=Math.max(1,Math.round(m)),M=Math.min(a-2,Math.round(l+r)),g=Math.min(x-2,Math.round(m+C));for(let P=h;P<g;P++){const H=P*a;for(let W=A;W<M;W++)u[H+W]=b}},o=_e;p(o-7,68,5,46,2),p(o+2,68,5,46,2),p(o-6,70,2,40,3),p(o+3,70,2,40,3),p(o-8,108,6,6,2),p(o+2,108,6,6,2),p(o-9,28,18,40,3),p(o+1,28,8,40,2),p(o-11,52,22,18,2),p(o-9,52,10,16,3),p(o-8,27,16,5,4),p(o-10,30,6,8,4),p(o-13,32,4,28,3),p(o+9,32,4,28,2),p(o-2,22,4,6,5),p(o-6,7,12,16,5),p(o-7,2,14,9,2),p(o-6,3,8,5,3),p(o+4,10,4,20,2);const t=new Uint8Array(u);for(let l=1;l<x-1;l++){const m=l*a;for(let r=1;r<a-1;r++)u[m+r]===0&&(u[m+r-1]!==0||u[m+r+1]!==0||u[m-a+r]!==0||u[m+a+r]!==0)&&(t[m+r]=1)}const k=[[0,0,0],[164,148,118],[54,68,94],[78,98,130],[238,201,141],[232,208,188]],w=document.createElement("canvas");w.width=a,w.height=x;const f=w.getContext("2d");if(f){const l=f.createImageData(a,x),m=l.data;for(let r=0;r<t.length;r++){const C=t[r];if(C===0)continue;const b=k[C],A=r*4;m[A]=b[0],m[A+1]=b[1],m[A+2]=b[2],m[A+3]=255}f.putImageData(l,0,0)}return ue=w,w}const fe={daylight:{skyTop:"#516375",skyBottom:"#718496",horizonLine:"#8fa1b2",paverA:"#7a848e",paverB:"#838d97",paverAccent:"#8d7d77",grout:"#646e78",curbTop:"#96a0a8",curbFace:"#68737e",asphalt:"#59636e",pedestalRing:"rgba(238, 201, 141, 0.42)",rulerMuted:"rgba(232, 240, 248, 0.34)",rulerText:"#eef4fa",ambientLabel:"上海晴日 · 45° 西北日光"},dusk:{skyTop:"#35384f",skyBottom:"#6a525e",horizonLine:"#b8846a",paverA:"#5f6272",paverB:"#686b7c",paverAccent:"#776268",grout:"#4b4e5e",curbTop:"#807988",curbFace:"#505262",asphalt:"#454859",pedestalRing:"rgba(244, 190, 122, 0.48)",rulerMuted:"rgba(252, 224, 190, 0.34)",rulerText:"#fce7ce",ambientLabel:"魔都黄昏 · 长影暖斜光 + 霓虹初亮"},night:{skyTop:"#182032",skyBottom:"#26324a",horizonLine:"#4a688c",paverA:"#333e52",paverB:"#3a465c",paverAccent:"#463f54",grout:"#283244",curbTop:"#4c5b75",curbFace:"#2e384b",asphalt:"#252e3f",pedestalRing:"rgba(126, 244, 255, 0.44)",rulerMuted:"rgba(170, 228, 252, 0.32)",rulerText:"#c8ecff",ambientLabel:"夜间霓虹 · 冷靛夜色 + 实景自发光"}};function $e(a,x,u,p,o,t,k,w,f=62){const l=fe[o],m=Math.max(44,Math.round(p-120*Math.min(1.35,.8+t*.2))),r=a.createLinearGradient(0,0,0,m);r.addColorStop(0,l.skyTop),r.addColorStop(1,l.skyBottom),a.fillStyle=r,a.fillRect(0,0,x,m),a.fillStyle=o==="night"?"#202b40":o==="dusk"?"#4d4357":"#637688";const C=56;for(let S=0;S<x+C;S+=C){const I=S*37%100/100,B=Math.round(14+I*32);a.fillRect(S,m-B,C-6,B)}a.fillStyle=l.horizonLine,a.fillRect(0,m-1,x,1);const b=16*t,A=10*t,h=Math.min(u-12,Math.round(p+26*t));a.fillStyle=l.grout,a.fillRect(0,m,x,Math.max(0,h-m));for(let S=0,I=m;I<h;S++,I+=A){const B=(S&1)===1?-(b>>1):0,ne=Math.min(A-1,h-I);if(!(ne<=0))for(let X=0,E=B;E<x;X++,E+=b){const he=S===2&&(X&3)===0;a.fillStyle=he?l.paverAccent:(S+X&1)===0?l.paverA:l.paverB,a.fillRect(E,I,b-1,ne)}}if(h<u){a.fillStyle=l.curbTop,a.fillRect(0,h,x,Math.max(2,2*t)),a.fillStyle=l.curbFace,a.fillRect(0,h+Math.max(2,2*t),x,Math.max(2,2*t)),a.fillStyle=l.asphalt;const S=h+Math.max(4,4*t);S<u&&a.fillRect(0,S,x,u-S)}const M=Math.round(f*t),g=Math.round(Math.max(16,Math.round(f*.25))*t);a.save(),a.strokeStyle=l.pedestalRing,a.lineWidth=1,a.setLineDash([4,3]),a.beginPath(),a.ellipse(k,p,M,g,0,0,Math.PI*2),a.stroke(),a.setLineDash([]);const P=(w-90)*Math.PI/180,H=Math.round(k+Math.cos(P)*M),W=Math.round(p+Math.sin(P)*g);a.fillStyle="#eec98d",a.fillRect(H-2,W-2,5,5),a.restore()}function Be(a,x,u,p,o,t,k){const w=fe[p],f=J.metricAnchor.verticalPxPerMeter,l=J.metricAnchor.humanHeightPx,m=Math.max(36,Math.min(t-Math.round(28*o),64)),r=[{meters:0,label:"0m"},{meters:1,label:"1m"},{meters:J.metricAnchor.humanHeightMeters,label:"1.72m",isHuman:!0},{meters:2,label:"2m"},{meters:3,label:"3m"}];k>3.15&&k<=3.85?r.push({meters:3.5,label:"3.5m"}):k>3.85&&(r.push({meters:4,label:"4m"}),k>4.15&&r.push({meters:4.5,label:"4.5m"}),k>4.75&&r.push({meters:5,label:"5m"}));const C=r[r.length-1].meters,b=Math.max(12,Math.round(u-C*f*o));a.save(),a.strokeStyle=w.rulerMuted,a.lineWidth=1,a.beginPath(),a.moveTo(m+.5,u),a.lineTo(m+.5,b),a.stroke(),a.font="600 10.5px ui-monospace, SFMono-Regular, Menlo, monospace",a.textBaseline="middle";for(const h of r){const M=Math.round(u-(h.isHuman?l:h.meters*f)*o);M<34||(a.strokeStyle=h.isHuman?"rgba(238, 201, 141, 0.78)":w.rulerMuted,a.setLineDash(h.isHuman?[5,3]:[2,4]),a.beginPath(),a.moveTo(m,M+.5),a.lineTo(x-10,M+.5),a.stroke(),a.setLineDash([]),a.fillStyle=h.isHuman?"#eec98d":w.rulerText,a.fillRect(m-4,M,8,h.isHuman?2:1),a.textAlign="right",a.fillStyle=h.isHuman?"#ffe2a8":w.rulerText,a.fillText(h.label,m-6,M))}const A=Cs();if(A){const h=A.width*o,M=A.height*o,g=Math.round(t-_e*o),P=Math.round(u-As*o);a.fillStyle=p==="night"?"rgba(24, 34, 52, 0.52)":"rgba(42, 54, 72, 0.36)",a.beginPath(),a.ellipse(t,u,Math.round(11*o),Math.round(3.5*o),0,0,Math.PI*2),a.fill(),a.imageSmoothingEnabled=!1,a.drawImage(A,g,P,h,M),a.textAlign="center",a.font='600 10px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif',a.fillStyle="#ffe2a8",a.fillText("#113 · 1.72m",t,Math.min(u+14,u+12*o))}a.restore()}const Rs=Le.memo(({id:a,env:x,damage:u})=>{const p=c.useRef(null);return c.useEffect(()=>{const o=p.current;if(!o)return;const t=o.getContext("2d");if(!t)return;const k=56,w=56;o.width=k,o.height=w,t.clearRect(0,0,k,w),t.imageSmoothingEnabled=!1;const f=x==="night"?"#1c2638":x==="dusk"?"#39364a":"#4a5a6a";t.fillStyle=f,t.fillRect(0,0,k,w);const l=ze(a,{yawDeg:45,env:x,damage:u});if(!l.canvas||l.width<=0||l.height<=0)return;const m=4,r=Math.min((k-m*2)/l.width,(w-m*2)/l.height,1),C=Math.max(1,Math.round(l.width*r)),b=Math.max(1,Math.round(l.height*r)),A=Math.round((k-C)/2),h=Math.round(w-b-3);t.imageSmoothingEnabled=!1,t.drawImage(l.canvas,A,h,C,b)},[a,x,u]),e.jsx("canvas",{ref:p,className:"shw-thumb-canvas",width:56,height:56,"aria-hidden":"true"})}),Ps=Le.memo(({id:a,env:x})=>{const u=c.useRef(null);return c.useEffect(()=>{const p=u.current;if(!p)return;const o=p.getContext("2d");if(!o)return;const t=56,k=56;p.width=t,p.height=k,o.clearRect(0,0,t,k),o.imageSmoothingEnabled=!1;const w=x==="night"?"#1c2638":x==="dusk"?"#39364a":"#4a5a6a";o.fillStyle=w,o.fillRect(0,0,t,k);const f=Ee(a,{yawDeg:45,env:x});if(f.width<=0||f.height<=0)return;let l=f.canvas;if(!l&&typeof document<"u"&&f.rgba.length===f.width*f.height*4){const M=document.createElement("canvas");M.width=f.width,M.height=f.height;const g=M.getContext("2d");if(g){const P=g.createImageData(f.width,f.height);P.data.set(f.rgba),g.putImageData(P,0,0),l=M}}if(!l)return;const m=3,r=Math.min((t-m*2)/f.width,(k-m*2)/f.height,1),C=Math.max(1,Math.round(f.width*r)),b=Math.max(1,Math.round(f.height*r)),A=Math.round((t-C)/2),h=Math.round(k-b-2);o.imageSmoothingEnabled=!1,o.drawImage(l,A,h,C,b)},[a,x]),e.jsx("canvas",{ref:u,className:"shw-thumb-canvas",width:56,height:56,"aria-hidden":"true"})}),Ts=`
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
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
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
  max-width: 100%;
  overflow-wrap: break-word;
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
  min-width: 0;
  color: #f2e8d6;
  font-weight: 600;
  text-align: right;
  word-break: break-word;
  overflow-wrap: anywhere;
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
.shw-pack-tabs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
  width: 100%;
}
.shw-pack-tab {
  min-width: 0;
  padding: 8px 6px;
  border: 1px solid #2a3a48;
  background: #0d1620;
  color: #b4c4cf;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: 0.02em;
  cursor: pointer;
  text-align: center;
  word-break: keep-all;
  overflow-wrap: break-word;
  transition: border-color 0.14s ease, background 0.14s ease, color 0.14s ease;
}
.shw-pack-tab:hover {
  border-color: rgba(238, 201, 141, 0.55);
  color: #f6e7cb;
}
.shw-pack-tab.active {
  border-color: #eec98d;
  background: linear-gradient(180deg, rgba(52, 40, 22, 0.96) 0%, rgba(28, 23, 15, 0.96) 100%);
  color: #ffe4b0;
  font-weight: 700;
  box-shadow: inset 0 0 0 1px rgba(238, 201, 141, 0.28);
}
.shw-hash-inline {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10.5px;
  color: #a8f2ff;
  letter-spacing: 0.04em;
  word-break: break-all;
  overflow-wrap: anywhere;
}
.shw-bespoke-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 8px;
  width: 100%;
  min-width: 0;
}
.shw-bespoke-info {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1 1 200px;
}
.shw-dossier-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 7px 8px;
  background: #0b121b;
  border: 1px solid #223240;
}
.shw-dossier-addr {
  font-size: 12px;
  font-weight: 650;
  color: #f5e9d4;
  line-height: 1.4;
  word-break: break-word;
}
.shw-dossier-submeta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  min-width: 0;
}
.shw-dossier-district {
  font-size: 10.5px;
  line-height: 1.4;
  color: #96abb8;
  word-break: break-word;
  overflow-wrap: anywhere;
}
.shw-dossier-subhead {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-top: 2px;
  padding-top: 6px;
  border-top: 1px solid rgba(238, 201, 141, 0.14);
  font-size: 11px;
  font-weight: 650;
  color: #d7bc8a;
  letter-spacing: 0.04em;
}
.shw-trash-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 2px;
}
.shw-trash-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 6px;
  background: #091018;
  border: 1px solid #253646;
  font-size: 10px;
  color: #d6e2ea;
  max-width: 100%;
}
.shw-trash-dot {
  width: 8px;
  height: 8px;
  flex-shrink: 0;
  border: 1px solid rgba(255, 255, 255, 0.28);
}
.shw-source-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.shw-source-card {
  padding: 6px 8px;
  background: #0a121b;
  border: 1px solid #213140;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.shw-source-link {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  color: #9be8ff;
  text-decoration: none;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.35;
  overflow-wrap: anywhere;
  word-break: break-word;
}
.shw-source-link:hover {
  color: #d2f6ff;
  text-decoration: underline;
}
.shw-source-domain {
  display: inline-flex;
  align-items: center;
  padding: 1px 5px;
  font-size: 10px;
  font-weight: 650;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  color: #a9f4ff;
  background: rgba(16, 40, 56, 0.9);
  border: 1px solid rgba(126, 244, 255, 0.36);
  max-width: 100%;
  overflow-wrap: anywhere;
}
.shw-source-fact {
  font-size: 11px;
  line-height: 1.45;
  color: #cad6df;
  overflow-wrap: anywhere;
  word-break: break-word;
}
.shw-unknowns-box {
  padding: 8px 9px;
  background: linear-gradient(180deg, rgba(58, 39, 14, 0.62) 0%, rgba(38, 25, 10, 0.7) 100%);
  border: 1px solid rgba(244, 180, 74, 0.58);
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}
.shw-unknowns-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11px;
  font-weight: 700;
  color: #ffd485;
  letter-spacing: 0.03em;
}
.shw-unknowns-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.shw-unknowns-item {
  display: flex;
  align-items: flex-start;
  gap: 5px;
  font-size: 11px;
  line-height: 1.45;
  color: #fce5b8;
  overflow-wrap: anywhere;
  word-break: break-word;
}
.shw-unknowns-divider {
  border-top: 1px dashed rgba(244, 180, 74, 0.34);
  padding-top: 5px;
  margin-top: 2px;
  display: flex;
  flex-direction: column;
  gap: 4px;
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
    grid-template-columns: repeat(2, minmax(0, 1fr));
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
    height: 344px;
    flex: none;
  }
  .shw-pack-tab {
    font-size: 11.5px;
    padding: 8px 6px;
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
`,Bs=({backLabel:a="← 返回",onBack:x,onEnterAnfu:u,onEnterJingan:p,onOpenHexCity:o})=>{const[t,k]=c.useState(()=>gs()),[w,f]=c.useState("tesla_model_y_sh"),[l,m]=c.useState(()=>us()),[r,C]=c.useState("daylight"),[b,A]=c.useState("intact"),[h,M]=c.useState(45),[g,P]=c.useState(1),[H,W]=c.useState(!0),[S,I]=c.useState(!1),[B,ne]=c.useState(0),[X,E]=c.useState(0),[he,be]=c.useState(!1),ve=c.useRef(null),je=c.useRef(null),te=c.useRef({w:680,h:460}),re=c.useRef(null),ie=c.useRef(h);ie.current=h;const T=c.useRef([]),Ge=c.useRef(1),[ye,De]=c.useState(0),F=c.useMemo(()=>Re(w),[w]),y=c.useMemo(()=>ps(l),[l]),_=c.useMemo(()=>Ie(y),[y]),pe=c.useMemo(()=>{if(t!=="sh1")return null;const s={};for(const n of de)s[n]=Pe(n,{yawDeg:45,env:r,damage:"intact"});return s},[t,r]),N=c.useMemo(()=>t!=="sh1"?null:Pe(w,{yawDeg:h,env:r,damage:b}),[t,w,h,r,b]),Q=c.useMemo(()=>!pe||!N?null:{...pe,[w]:N},[pe,w,N]),Oe=c.useMemo(()=>Q?de.reduce((s,n)=>s+(Q[n].pass?1:0),0):de.length,[Q]),me=c.useMemo(()=>{if(t!=="anfu")return null;const s={};for(const n of R)s[n.bespokeId]=He(n.bespokeId,{yawDeg:45,env:r});return s},[t,r]),v=c.useMemo(()=>t!=="anfu"?null:He(l,{yawDeg:h,env:r}),[t,l,h,r]),q=c.useMemo(()=>!me||!v?null:{...me,[l]:v},[me,l,v]),We=c.useMemo(()=>q?R.reduce((s,n)=>s+(q[n.bespokeId].pass?1:0),0):R.length,[q]),K=c.useMemo(()=>{if(t!=="anfu")return null;const s={};for(const n of R)s[n.bespokeId]=ms(n.bespokeId);return s},[t]),Y=c.useMemo(()=>K?new Set(Object.values(K)).size:0,[K]),ke=(K==null?void 0:K[l])??(v==null?void 0:v.geometryHash)??"",Ze=c.useMemo(()=>is(),[t,w,h,r,b,B,ye]),Ne=c.useCallback(s=>{var n;if(k(s),T.current=[],E(0),typeof window<"u"&&((n=window.history)!=null&&n.replaceState))try{const i=new URLSearchParams(window.location.search);s==="anfu"?i.set("pack","anfu"):(i.delete("pack"),i.delete("item"));const d=i.toString();window.history.replaceState(null,"",`${window.location.pathname}${d?`?${d}`:""}${window.location.hash}`)}catch{}},[]),Se=c.useCallback(s=>{const n=R.findIndex($=>$.bespokeId===l),i=R.length,d=((n>=0?n:0)+s+i)%i,j=R[d];j&&m(j.bespokeId)},[l]);c.useEffect(()=>{T.current=[],E(0)},[w,t]),c.useEffect(()=>{const s=ve.current;if(!s)return;const n=()=>{const i=s.getBoundingClientRect(),d=Math.max(260,Math.round(i.width)),j=Math.max(240,Math.round(i.height));(te.current.w!==d||te.current.h!==j)&&(te.current={w:d,h:j},De($=>$+1))};if(n(),typeof ResizeObserver<"u"){const i=new ResizeObserver(n);return i.observe(s),()=>i.disconnect()}return window.addEventListener("resize",n),()=>window.removeEventListener("resize",n)},[]);const le=c.useCallback(s=>{const n=je.current;if(!n)return;const i=n.getContext("2d");if(!i)return;const{w:d,h:j}=te.current,$=Math.min(2,Math.max(1,Math.round(window.devicePixelRatio||1))),Z=Math.round(d*$),ee=Math.round(j*$);if((n.width!==Z||n.height!==ee)&&(n.width=Z,n.height=ee),i.setTransform($,0,0,$,0,0),i.imageSmoothingEnabled=!1,t==="anfu"){const U=Ee(l,{yawDeg:s,env:r});let V=Math.min(j-34,Math.round(j*(g===3?.84:g===2?.8:.75)));g===1&&U.anchorY>V-42&&(V=Math.min(j-22,Math.round(j*.89)));let D=Math.round(d*(H?d<460?.58:.56:.5));if(g===1){const ce=Math.max(0,U.width-U.anchorX);D+ce>d-12&&(D=Math.max(Math.round(d*.5),Math.round(d-12-ce)))}const ns=Math.max(62,Math.min(180,Math.round(U.width*.46)));if($e(i,d,j,V,r,g,D,s,ns),H){const ce=d<460?14:26,ts=D-Math.round((U.anchorX+ce)*g),rs=Math.max(d<460?58:82,Math.min(D-44,ts));Be(i,d,V,r,g,rs,y.dimensionsMeters[2])}i.imageSmoothingEnabled=!1,ws(i,l,D,V,{yawDeg:s,env:r,scale:g});return}const G=Math.min(j-34,Math.round(j*(g===3?.84:g===2?.8:.75))),z=Math.round(d*(H?d<460?.6:.56:.5));$e(i,d,j,G,r,g,z,s);const se=ze(w,{yawDeg:s,env:r,damage:b,variantSeed:B});if(H){const U=d<460?18:30,V=z-Math.round((se.anchorX+U)*g),D=Math.max(d<460?64:88,Math.min(z-44,V));Be(i,d,G,r,g,D,F.dimensionsMeters[2])}i.imageSmoothingEnabled=!1,ls(i,w,z,G,{yawDeg:s,env:r,damage:b,variantSeed:B,scale:g}),T.current.length>0&&(i.save(),i.translate(z,G),i.scale(g,g),i.imageSmoothingEnabled=!1,os(i,T.current),i.restore())},[t,w,l,r,b,g,H,B,F.dimensionsMeters,y.dimensionsMeters]),Me=c.useRef(le);Me.current=le,c.useEffect(()=>{le(h)},[le,h,ye,X]),c.useEffect(()=>{const s=t==="sh1"&&T.current.some(Z=>!Z.settled);if(!S&&!s)return;let n=0,i=performance.now(),d=ie.current,j=Math.round(d/5)*5;const $=Z=>{const ee=Math.min(.05,Math.max(.001,(Z-i)/1e3));i=Z;let G=!1;if(S){d=(d+ee*42)%360,ie.current=d;const z=Fe(Math.round(d/5)*5);z!==j&&(j=z,M(z)),G=!0}t==="sh1"&&T.current.length>0&&T.current.some(se=>!se.settled)&&(ds(T.current,ee),T.current.some(se=>!se.settled)&&(G=!0)),Me.current(S?d:ie.current),G&&(n=window.requestAnimationFrame($))};return n=window.requestAnimationFrame($),()=>window.cancelAnimationFrame(n)},[t,S,X]);const Ue=()=>{A(b==="intact"?"damaged":"wrecked");const n=Ge.current++,i=hs(w,0,0,n);T.current=i,E(d=>d+1)},Ve=()=>{T.current=[],E(0)},Xe=()=>{if(u){u();return}const s=ge();window.location.href=`${s}?autostart=1&scene=hexcity&agentScene=anfu_300_322&hero=113`},qe=()=>{if(p){p();return}const s=ge();window.location.href=`${s}?autostart=1&scene=jingan&hero=113`},Ke=()=>{if(o){o();return}const s=ge();window.location.href=`${s}?hexcity=1`},Je=s=>{try{s.currentTarget.setPointerCapture(s.pointerId)}catch{}S&&I(!1),re.current={pointerId:s.pointerId,lastX:s.clientX},be(!0)},Qe=s=>{const n=re.current;if(!n||n.pointerId!==s.pointerId)return;const i=s.clientX-n.lastX;n.lastX=s.clientX,M(d=>Fe(d+i*.72))},Ae=s=>{var n;((n=re.current)==null?void 0:n.pointerId)===s.pointerId&&(re.current=null,be(!1))},Ye=c.useMemo(()=>[...J.slices].sort((s,n)=>s.order-n.order),[]),Ce=c.useMemo(()=>cs.map(s=>Re(s)),[]),es=(F.dimensionsMeters[2]/J.metricAnchor.humanHeightMeters).toFixed(2),ss=(y.dimensionsMeters[2]/J.metricAnchor.humanHeightMeters).toFixed(2),we=t==="anfu"?R.length:de.length,xe=t==="anfu"?We:Oe,as=t==="anfu"?y.cnName:F.cnName,L=O.streetCrossSection,oe=O.municipalStandards;return e.jsxs("div",{className:"shw-root","data-testid":"shanghai-workbench","data-pack":t,children:[e.jsx("style",{children:Ts}),e.jsxs("header",{className:"shw-topbar",children:[e.jsxs("div",{className:"shw-topbar-left",children:[e.jsx("button",{type:"button",className:"shw-back-btn",onClick:x,children:a}),e.jsxs("div",{className:"shw-title-wrap",children:[e.jsx("h1",{className:"shw-title",children:t==="anfu"?"安福路 300–322 号 · 一物一造实景专库与 Gate 0 检视台":"上海现代商业区 · Phase SH-1 Gate 0 资产检视台"}),e.jsx("div",{className:"shw-subtitle",children:t==="anfu"?`${O.districtZh} · 实景档案溯源 (G9) · ${Y}/${R.length} 独立指纹防克隆 (G10) · 1.72m = 112px`:"1:1 人高尺度 (1.72m = 112px) · 1×1 Zero-Mixels · ≤15色 · 0%死黑外描边 · 三相光影与挑檐 AO"})]})]}),e.jsxs("div",{className:"shw-topbar-actions",children:[e.jsxs("div",{className:`shw-gate-pill ${xe===we?"":"fail"}`,"data-testid":"shanghai-gate0-summary",children:[e.jsx("span",{children:xe===we?"✓":"!"}),e.jsxs("span",{children:[xe,"/",we," GATE 0 PASS"]})]}),e.jsx("button",{type:"button",className:"shw-cta-gold","data-testid":"shanghai-enter-anfu",onClick:Xe,children:"进入安福路 300–322 实景漫游"}),e.jsx("button",{type:"button",className:"shw-cta-cyan","data-testid":"shanghai-enter-jingan",onClick:qe,children:"进入静安实景切片 (1×1)"}),e.jsx("button",{type:"button",className:"shw-cta-cyan","data-testid":"shanghai-open-hexcity",onClick:Ke,children:"六角拼城工坊"})]})]}),e.jsxs("div",{className:"shw-body",children:[e.jsxs("aside",{className:"shw-panel shw-panel-left","aria-label":"上海资产库目录",children:[e.jsxs("div",{className:"shw-pack-tabs",role:"tablist","aria-label":"上海资产专库切换",children:[e.jsxs("button",{type:"button",role:"tab","aria-selected":t==="sh1",className:`shw-pack-tab ${t==="sh1"?"active":""}`,"data-testid":"shanghai-tab-sh1",onClick:()=>Ne("sh1"),children:["SH-1 通用五件套 (",Te.length,")"]}),e.jsxs("button",{type:"button",role:"tab","aria-selected":t==="anfu",className:`shw-pack-tab ${t==="anfu"?"active":""}`,"data-testid":"shanghai-tab-anfu",onClick:()=>Ne("anfu"),children:["安福路一物一造专库 (",R.length,")"]})]}),t==="sh1"&&Q?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"Phase SH-1 旗舰资产 (5 件)"}),e.jsx("span",{className:"shw-card-sub",children:"1:1 现世比例"})]}),e.jsx("div",{className:"shw-prop-list",children:Te.map(s=>{const n=s.id,i=w===n,d=Ns[s.coverTier],j=Q[n];return e.jsxs("button",{type:"button",className:"shw-prop-card","data-testid":`shanghai-prop-${s.id}`,"aria-pressed":i,onClick:()=>f(n),children:[e.jsx(Rs,{id:n,env:r,damage:i?b:"intact"}),e.jsxs("div",{className:"shw-prop-meta",children:[e.jsxs("div",{className:"shw-prop-name",children:[i?"✦ ":"",s.cnName]}),e.jsx("div",{className:"shw-prop-sub",children:s.subtitleZh}),e.jsxs("div",{className:"shw-prop-tags",children:[e.jsx("span",{className:"shw-dim-tag",children:ae(s.dimensionsMeters)}),e.jsx("span",{className:"shw-badge",style:{color:d.color,background:d.bg,borderColor:d.border},children:d.label}),e.jsx("span",{className:"shw-badge",style:{color:j.pass?"#9ff6c6":"#ffb0a5",background:j.pass?"rgba(16,44,32,0.85)":"rgba(58,20,20,0.85)",borderColor:j.pass?"rgba(110,232,166,0.45)":"rgba(255,130,120,0.5)"},children:j.pass?"PASS":"FAIL"})]})]})]},s.id)})})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"上海 4 大实景切片路线图"}),e.jsx("span",{className:"shw-card-sub",children:"45° 梯度演进"})]}),e.jsx("div",{className:"shw-roadmap-list",children:Ye.map(s=>{const n=s.status==="live_sh1";return e.jsxs("div",{className:`shw-slice-row ${n?"live":""}`,children:[e.jsx("span",{style:{color:n?"#ffe3ae":"#b7c7d2",fontWeight:n?650:500,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:s.cnName.startsWith("图")?s.cnName:`图 ${s.order} · ${s.cnName}`}),e.jsx("span",{className:"shw-badge",style:{color:n?"#19120a":"#8ea3b0",background:n?"#eec98d":"#101924",borderColor:n?"#f7dba3":"#2a3a48"},children:n?"LIVE SH-1":s.tierBadge||"SH-2"})]},s.id)})})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsxs("span",{children:["Phase SH-2 资产储备 (",Ce.length," 件)"]}),e.jsx("span",{className:"shw-card-sub",children:"已入 Spec 规范"})]}),e.jsx("div",{className:"shw-sh2-grid",children:Ce.map(s=>e.jsx("span",{className:"shw-sh2-chip",title:`${s.cnName} (${ae(s.dimensionsMeters)})`,children:s.cnName},s.id))})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"shw-card","data-testid":"shanghai-anfu-list",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsxs("span",{children:["安福路一物一造专库 (",R.length," 件)"]}),e.jsxs("span",{className:"shw-card-sub",children:[Y,"/",R.length," 独模指纹"]})]}),e.jsx("div",{className:"shw-prop-list",children:R.map(s=>{const n=l===s.bespokeId,i=Ie(s),d=q==null?void 0:q[s.bespokeId],j=d?d.pass:!0;return e.jsxs("button",{type:"button",className:"shw-prop-card","data-testid":`shanghai-bespoke-${s.bespokeId}`,"aria-pressed":n,onClick:()=>m(s.bespokeId),children:[e.jsx(Ps,{id:s.bespokeId,env:r}),e.jsxs("div",{className:"shw-prop-meta",children:[e.jsxs("div",{className:"shw-prop-name",children:[n?"✦ ":"",s.cnName]}),e.jsx("div",{className:"shw-prop-sub",children:s.addressOrLocationZh}),e.jsxs("div",{className:"shw-prop-tags",children:[e.jsx("span",{className:"shw-badge",style:{color:i.color,background:i.bg,borderColor:i.border},children:i.shortLabel}),e.jsx("span",{className:"shw-dim-tag",children:ae(s.dimensionsMeters)}),e.jsx("span",{className:"shw-badge",style:{color:j?"#9ff6c6":"#ffb0a5",background:j?"rgba(16,44,32,0.85)":"rgba(58,20,20,0.85)",borderColor:j?"rgba(110,232,166,0.45)":"rgba(255,130,120,0.5)"},children:j?"GATE 0 PASS":"GATE 0 FAIL"})]})]})]},s.bespokeId)})})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"安福路实景剖面与市政规范"}),e.jsx("span",{className:"shw-card-sub",children:"G9 · G10"})]}),e.jsxs("div",{className:"shw-metric-list",children:[e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"街道 / 走向"}),e.jsxs("span",{className:"shw-metric-val",children:[L.streetNameZh," (","东西向 · 蓝牌",")"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"红线 / 车行 / 步道"}),e.jsxs("span",{className:"shw-metric-val",children:[L.redlineWidthMeters[0],"–",L.redlineWidthMeters[1],"m /"," ",L.carriagewayWidthMeters[0],"–",L.carriagewayWidthMeters[1],"m /"," ",L.sidewalkWidthMeters[0],"–",L.sidewalkWidthMeters[1],"m"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"行道树 / 沿街层数"}),e.jsxs("span",{className:"shw-metric-val",children:[L.dominantStreetTreeSpecies," · ",L.buildingHeightFloors[0],"–",L.buildingHeightFloors[1],"F"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"路牌标准"}),e.jsx("span",{className:"shw-metric-val",children:oe.roadSignStandard})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"垃圾分类 / 护栏"}),e.jsxs("span",{className:"shw-metric-val",children:[oe.trashSortStandard," · ",oe.guardrailHeightMeters[0].toFixed(2),"–",oe.guardrailHeightMeters[1].toFixed(2),"m"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"防克隆哈希审计"}),e.jsxs("span",{className:`shw-metric-val ${Y===R.length?"ok":"warn"}`,children:[Y,"/",R.length," 独立体素指纹"]})]})]})]})]})]}),e.jsxs("section",{className:"shw-stage-wrap","aria-label":"Gate 0 交互检视舞台",children:[e.jsxs("div",{className:"shw-stage-toolbar",children:[e.jsx("div",{className:"shw-seg-group","aria-label":"三相环境光影切换",children:vs.map(s=>e.jsxs("button",{type:"button",className:`shw-btn ${r===s.id?"active":""}`,"data-testid":`shanghai-env-${s.id}`,onClick:()=>C(s.id),children:[e.jsx("span",{children:s.icon}),e.jsx("span",{children:s.label})]},s.id))}),e.jsxs("div",{className:"shw-seg-group","aria-label":"倍率与标尺控制",children:[ys.map(s=>e.jsx("button",{type:"button",className:`shw-btn cyan ${g===s.value?"active":""}`,"data-testid":`shanghai-zoom-${s.value}`,onClick:()=>P(s.value),children:s.label},s.value)),e.jsx("button",{type:"button",className:`shw-btn ${H?"active":""}`,"data-testid":"shanghai-toggle-ruler",onClick:()=>W(s=>!s),children:H?"✓ 显示 1.72m 真人标尺":"显示 1.72m 真人标尺"})]})]}),e.jsxs("div",{className:"shw-canvas-box",ref:ve,children:[e.jsx("canvas",{ref:je,className:"shw-canvas","data-testid":"shanghai-stage-canvas",style:{cursor:he?"grabbing":"grab"},onPointerDown:Je,onPointerMove:Qe,onPointerUp:Ae,onPointerCancel:Ae}),e.jsxs("div",{className:"shw-canvas-overlay",children:[e.jsxs("div",{className:"shw-hud-chip",children:[as," · ",fe[r].ambientLabel]}),e.jsxs("div",{className:"shw-hud-chip",style:{color:"#a8f2ff"},children:["拖拽 360° 旋转 · 偏航 ",h,"° · ",g,"× 整数近邻采样"]})]})]}),e.jsxs("div",{className:"shw-stage-controls",children:[e.jsxs("div",{className:"shw-control-row",children:[e.jsxs("div",{className:"shw-slider-wrap",children:[e.jsx("span",{style:{fontSize:11,color:"#9ab0bc",whiteSpace:"nowrap"},children:"360° 转台"}),e.jsx("input",{type:"range",min:0,max:355,step:5,value:h>355?355:h,"aria-label":"资产 360 度偏航角度","data-testid":"shanghai-yaw-slider",className:"shw-slider",onChange:s=>{S&&I(!1),M(Number(s.target.value))}}),e.jsxs("span",{className:"shw-deg-readout",children:[h,"°"]})]}),e.jsxs("div",{className:"shw-seg-group",children:[ks.map(s=>e.jsxs("button",{type:"button",className:`shw-btn ${h===s?"active":""}`,"data-testid":`shanghai-yaw-${s}`,onClick:()=>{S&&I(!1),M(s)},children:[s,"°"]},s)),e.jsx("button",{type:"button",className:`shw-btn cyan ${S?"active":""}`,"data-testid":"shanghai-auto-rotate",onClick:()=>I(s=>!s),children:S?"⏸ 停止旋转":"⟳ 自动旋转"})]})]}),t==="sh1"?e.jsxs("div",{className:"shw-control-row",children:[e.jsxs("div",{className:"shw-seg-group","aria-label":"损毁阶段状态",children:[e.jsx("span",{style:{fontSize:11,color:"#9ab0bc",marginRight:2},children:"损毁阶段"}),js.map(s=>e.jsx("button",{type:"button",className:`shw-btn ${b===s.id?"active":""}`,"data-testid":`shanghai-dmg-${s.id}`,onClick:()=>A(s.id),children:s.label},s.id)),e.jsxs("button",{type:"button",className:"shw-btn","data-testid":"shanghai-variant-cycle",onClick:()=>ne(s=>(s+1)%2),children:["涂装 #",B+1]})]}),e.jsxs("div",{className:"shw-seg-group",children:[e.jsx("button",{type:"button",className:"shw-btn danger","data-testid":"shanghai-trigger-spill",onClick:Ue,children:"💥 测试击碎 / 撞翻掉落"}),T.current.length>0&&e.jsxs("button",{type:"button",className:"shw-btn",onClick:Ve,children:["清理掉落 (",T.current.length,")"]})]})]}):e.jsxs("div",{className:"shw-bespoke-bar",children:[e.jsxs("div",{className:"shw-bespoke-info",children:[e.jsx("span",{className:"shw-badge",style:{color:_.color,background:_.bg,borderColor:_.border},children:_.shortLabel}),e.jsx("span",{style:{fontSize:11,color:"#d7e2ea",wordBreak:"break-word",overflowWrap:"anywhere"},children:y.addressOrLocationZh}),e.jsxs("span",{className:"shw-hash-inline",title:"G10 3D 体素防克隆唯一指纹 (FNV-1a 64-bit)",children:["#",ke]})]}),e.jsxs("div",{className:"shw-seg-group",children:[e.jsx("button",{type:"button",className:"shw-btn","data-testid":"shanghai-bespoke-prev",onClick:()=>Se(-1),children:"◀ 上一件"}),e.jsx("button",{type:"button",className:"shw-btn","data-testid":"shanghai-bespoke-next",onClick:()=>Se(1),children:"下一件 ▶"})]})]})]})]}),e.jsx("aside",{className:"shw-panel shw-panel-right","aria-label":"Gate 0 自动化审查面板",children:t==="sh1"&&N?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"Gate 0 自动化像素规范审查"}),e.jsx("span",{className:"shw-card-sub",children:"实时采样"})]}),e.jsxs("div",{className:`shw-stamp ${N.pass?"":"fail"}`,"data-testid":"shanghai-gate0-status",children:[e.jsxs("div",{children:[e.jsx("div",{className:"shw-stamp-title",children:N.pass?"✓ GATE 0 PASS":"✕ GATE 0 FAIL"}),e.jsxs("div",{style:{fontSize:10.5,opacity:.85,marginTop:2},children:[F.id," · ",h,"° · ",r," · ",b]})]}),e.jsxs("span",{style:{fontSize:11,fontWeight:700,fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace"},children:["HP ",F.baseHp]})]}),e.jsxs("div",{className:"shw-metric-list",children:[e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"色板数"}),e.jsxs("span",{className:`shw-metric-val ${N.uniqueColorCount<=N.maxAllowedColors?"ok":"warn"}`,children:[N.uniqueColorCount," / ",N.maxAllowedColors," 色"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"外死黑边"}),e.jsxs("span",{className:`shw-metric-val ${N.deadBlackOutlinePct===0&&N.minOutlineLuma>=36?"ok":"warn"}`,children:[N.deadBlackOutlinePct.toFixed(1),"% (最低亮度 L = ",Math.round(N.minOutlineLuma)," >= 36)"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"像素步进"}),e.jsxs("span",{className:`shw-metric-val ${N.nonBinaryAlphaPixels===0?"ok":"warn"}`,children:["1×1 Zero-Mixels · 二值透明 ","{0, 255}"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"挑檐 Soffit AO"}),e.jsxs("span",{className:`shw-metric-val ${N.soffitAoVoxelCount>0?"ok":""}`,children:[N.soffitAoVoxelCount," 体素"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"缓存渲染耗时"}),e.jsxs("span",{className:"shw-metric-val ok",children:[N.cachedDrawMs.toFixed(3)," ms · 缓存 ",Ze.cachedSprites," 帧"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"真实物理尺寸"}),e.jsxs("span",{className:"shw-metric-val",children:[ae(F.dimensionsMeters)," (",es,"×人高)"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"1:1 像素规格"}),e.jsxs("span",{className:"shw-metric-val",children:["精灵 ",N.widthPx,"×",N.heightPx,"px · 有效 ",N.visiblePixels,"px"]})]})]})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"实渲染色板与 BT.601 亮度 (L)"}),e.jsxs("span",{className:"shw-card-sub",children:[N.paletteHexes.length," 色"]})]}),e.jsx("div",{className:"shw-swatch-grid",children:N.paletteHexes.map((s,n)=>{const i=N.paletteLumas[n]??0;return e.jsxs("div",{className:"shw-swatch-cell",title:`${s} · BT.601 L = ${i.toFixed(1)}`,children:[e.jsx("span",{className:"shw-swatch-box",style:{background:s}}),e.jsxs("span",{className:"shw-swatch-luma",children:["L",Math.round(i)]})]},`${s}-${n}`)})})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"核心识别细节"}),e.jsxs("span",{className:"shw-card-sub",children:[F.iconicDetailsZh.length," 项"]})]}),e.jsx("ul",{className:"shw-detail-list",children:F.iconicDetailsZh.map((s,n)=>e.jsxs("li",{className:"shw-detail-item",children:[e.jsx("span",{style:{color:"#eec98d",flexShrink:0},children:"✦"}),e.jsx("span",{children:s})]},n))})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"战斗受击掉落清单"}),e.jsxs("span",{className:"shw-card-sub",children:[F.spillDebris.length," 类物件"]})]}),e.jsx("div",{className:"shw-debris-list",children:F.spillDebris.map(s=>e.jsxs("div",{className:"shw-debris-row",children:[e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6,minWidth:0},children:[e.jsx("span",{style:{width:10,height:10,background:s.colorHex,border:"1px solid rgba(255,255,255,0.28)",flexShrink:0}}),e.jsx("span",{style:{color:"#e8e0d0",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:s.cnName})]}),e.jsxs("span",{style:{color:"#9bb0bd",fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",whiteSpace:"nowrap",fontVariantNumeric:"tabular-nums"},children:[s.countMin===s.countMax?`${s.countMin}件`:`${s.countMin}–${s.countMax}件`," ·"," ",s.sizePx[0],"×",s.sizePx[1],"px"]})]},s.id))})]})]}):v?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"Gate 0 实时审计 · G10 防克隆指纹"}),e.jsx("span",{className:"shw-card-sub",children:"实时采样"})]}),e.jsxs("div",{className:`shw-stamp ${v.pass?"":"fail"}`,"data-testid":"shanghai-gate0-status",children:[e.jsxs("div",{style:{minWidth:0},children:[e.jsx("div",{className:"shw-stamp-title",children:v.pass?"✓ GATE 0 PASS":"✕ GATE 0 FAIL"}),e.jsxs("div",{style:{fontSize:10.5,opacity:.88,marginTop:2,wordBreak:"break-word"},children:[y.bespokeId," · ",h,"° · ",r]})]}),e.jsx("span",{style:{fontSize:10.5,fontWeight:700,whiteSpace:"nowrap",fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace"},children:y.massProducedMunicipal?"市政标准件":"G10 独模"})]}),e.jsxs("div",{className:"shw-metric-list",children:[e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"色板数"}),e.jsxs("span",{className:`shw-metric-val ${v.uniqueColorCount<=v.maxAllowedColors?"ok":"warn"}`,children:[v.uniqueColorCount," / ",v.maxAllowedColors," 色"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"外死黑边"}),e.jsxs("span",{className:`shw-metric-val ${v.deadBlackOutlinePct===0&&v.minOutlineLuma>=36?"ok":"warn"}`,children:[v.deadBlackOutlinePct.toFixed(1),"% (最低 L ="," ",Math.round(v.minOutlineLuma)," >= 36)"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"像素步进"}),e.jsxs("span",{className:`shw-metric-val ${v.nonBinaryAlphaPixels===0?"ok":"warn"}`,children:["1×1 Zero-Mixels · 二值透明 ","{0, 255}"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"挑檐 Soffit AO"}),e.jsxs("span",{className:`shw-metric-val ${v.soffitAoVoxelCount>0?"ok":""}`,children:[v.soffitAoVoxelCount," 体素"]})]}),e.jsxs("div",{className:"shw-metric-row","data-testid":"shanghai-bespoke-geometry-hash",children:[e.jsx("span",{className:"shw-metric-key",children:"geometryHash 指纹"}),e.jsxs("span",{className:"shw-metric-val ok",children:[e.jsx("span",{className:"shw-hash-inline",children:ke}),e.jsxs("span",{style:{display:"block",fontSize:10,color:"#9ff6c6",fontWeight:500},children:["全库 ",Y,"/",R.length," 唯一",y.massProducedMunicipal?" · 市政可沿街排布":" · 禁止克隆复用"]})]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"缓存渲染耗时"}),e.jsxs("span",{className:"shw-metric-val ok",children:[v.cachedDrawMs.toFixed(3)," ms"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"真实物理尺寸"}),e.jsxs("span",{className:"shw-metric-val",children:[ae(y.dimensionsMeters)," (",ss,"×人高)"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"1:1 像素规格"}),e.jsxs("span",{className:"shw-metric-val",children:["精灵 ",v.widthPx,"×",v.heightPx,"px · 有效"," ",v.visiblePixels,"px"]})]})]})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"实渲染色板与 BT.601 亮度 (L)"}),e.jsxs("span",{className:"shw-card-sub",children:[v.paletteHexes.length," / ",v.maxAllowedColors," 色"]})]}),e.jsx("div",{className:"shw-swatch-grid",children:v.paletteHexes.map((s,n)=>{const i=v.paletteLumas[n]??0;return e.jsxs("div",{className:"shw-swatch-cell",title:`${s} · BT.601 L = ${i.toFixed(1)}`,children:[e.jsx("span",{className:"shw-swatch-box",style:{background:s}}),e.jsxs("span",{className:"shw-swatch-luma",children:["L",Math.round(i)]})]},`${s}-${n}`)})})]}),e.jsxs("div",{className:"shw-card","data-testid":"shanghai-dossier-panel",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"实景调研出处与逐条还原核对表"}),e.jsx("span",{className:"shw-card-sub",children:"G9 溯源"})]}),e.jsxs("div",{className:"shw-dossier-meta",children:[e.jsxs("div",{className:"shw-dossier-addr",children:["📍 ",y.addressOrLocationZh]}),e.jsx("div",{className:"shw-dossier-district",children:O.districtZh}),e.jsxs("div",{className:"shw-dossier-submeta",children:[e.jsx("span",{className:"shw-badge",style:{color:_.color,background:_.bg,borderColor:_.border,whiteSpace:"normal"},children:_.label}),e.jsxs("span",{className:"shw-badge",style:{color:"#a8d8ff",background:"#101924",borderColor:"#2a3b4a"},children:["调研基准 ",O.researchedAt]})]}),y.roadSignRule&&e.jsxs("div",{style:{fontSize:10.5,color:"#c6dce8",lineHeight:1.45,paddingTop:4,borderTop:"1px dashed rgba(148, 174, 194, 0.2)"},children:["国标 ",e.jsx("strong",{style:{color:"#f4e8d2"},children:y.roadSignRule.standardCode})," · ",y.roadSignRule.roadNameZh," (",y.roadSignRule.roadNamePinyin,")"," · ","门牌 ",y.roadSignRule.houseNumberRange]}),y.trashRule&&e.jsxs("div",{style:{paddingTop:4,borderTop:"1px dashed rgba(148, 174, 194, 0.2)"},children:[e.jsxs("div",{style:{fontSize:10.5,color:"#c6dce8",marginBottom:4},children:["标准 ",e.jsx("strong",{style:{color:"#f4e8d2"},children:y.trashRule.standardCode})]}),e.jsx("div",{className:"shw-trash-chips",children:y.trashRule.categories.map(s=>{const n=fs[s];return e.jsxs("span",{className:"shw-trash-chip",children:[e.jsx("span",{className:"shw-trash-dot",style:{background:n.swatch}}),e.jsx("span",{children:n.label})]},s)})})]})]}),e.jsxs("div",{className:"shw-dossier-subhead",children:[e.jsx("span",{children:"逐条还原核对表"}),e.jsxs("span",{className:"shw-card-sub",children:[y.fidelityChecklistZh.length," 项"]})]}),e.jsx("ul",{className:"shw-detail-list",children:y.fidelityChecklistZh.map((s,n)=>e.jsxs("li",{className:"shw-detail-item",children:[e.jsx("span",{style:{color:"#9ff6c6",flexShrink:0,fontWeight:700},children:"✓"}),e.jsx("span",{style:{overflowWrap:"anywhere",wordBreak:"break-word"},children:s})]},n))}),e.jsxs("div",{className:"shw-dossier-subhead",children:[e.jsx("span",{children:"实景调研出处 (Sources)"}),e.jsxs("span",{className:"shw-card-sub",children:[y.sources.length," 条"]})]}),e.jsx("div",{className:"shw-source-list",children:y.sources.map((s,n)=>e.jsxs("div",{className:"shw-source-card",children:[bs(s.url)?e.jsxs("a",{href:s.url,target:"_blank",rel:"noopener noreferrer",className:"shw-source-link",children:[e.jsx("span",{className:"shw-source-domain",children:s.domain}),e.jsxs("span",{children:[s.title," ↗"]})]}):e.jsxs("div",{className:"shw-source-link",children:[e.jsx("span",{className:"shw-source-domain",children:s.domain}),e.jsx("span",{children:s.title})]}),e.jsx("div",{className:"shw-source-fact",children:s.factExtractedZh})]},`${s.domain}-${n}`))}),e.jsxs("div",{className:"shw-unknowns-box","data-testid":"shanghai-dossier-unknowns",children:[e.jsxs("div",{className:"shw-unknowns-head",children:[e.jsx("span",{children:"⚠ 待实地补采/核验项 (诚实披露)"}),e.jsxs("span",{style:{fontSize:10,color:"#f3c373",fontWeight:600},children:[y.unknownsToFieldCheckZh.length," 项"]})]}),e.jsx("ul",{className:"shw-unknowns-list",children:y.unknownsToFieldCheckZh.map((s,n)=>e.jsxs("li",{className:"shw-unknowns-item",children:[e.jsx("span",{style:{color:"#f5b44a",flexShrink:0},children:"•"}),e.jsx("span",{children:s})]},n))}),O.globalUnknownsToFieldCheckZh.length>0&&e.jsxs("div",{className:"shw-unknowns-divider",children:[e.jsxs("div",{style:{fontSize:10,fontWeight:650,color:"#f0c06e"},children:["街区级待补采项 (",O.globalUnknownsToFieldCheckZh.length," 项)"]}),e.jsx("ul",{className:"shw-unknowns-list",children:O.globalUnknownsToFieldCheckZh.map((s,n)=>e.jsxs("li",{className:"shw-unknowns-item",style:{opacity:.9},children:[e.jsx("span",{style:{color:"#f5b44a",flexShrink:0},children:"◦"}),e.jsx("span",{children:s})]},n))})]})]})]})]}):null})]})]})};export{Bs as ShanghaiAssetWorkbench};
