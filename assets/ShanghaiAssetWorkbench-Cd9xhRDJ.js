import{r,j as e,R as Ge}from"./vendor-react-BW9RLkHH.js";import{H as Ve,ad as ye,an as qe,ao as Rs,ae as ss,J as Ls,ai as Ps,ap as se,aq as Ts,ar as Ke,ah as $s,aj as Hs}from"./shanghaiUrbanProps-EyECL7KQ.js";import{g as Is,b as Fs,i as Te,j as Gs,k as I,l as Ye,a as Es,m as _s,G as as,n as Bs,o as zs,r as ts,d as Ds,c as ns,h as Os,p as Zs,q as Y,t as J,u as Ws,v as Us,S as Xs,w as Vs,s as qs}from"./shanghaiAnfuBespokeAssets-CcZxval9.js";import"./worldMetricScale-ChTU0YQq.js";import"./pwaPrewarmer-3oz8B5p_.js";import"./authenticFirearmGripSpecs-2CZaii7m.js";import"./street-volumes-DS_PGw_h.js";import"./pixelStyleContract-CnU8PuQi.js";import"./vendor-fflate-BClsrfVq.js";function Ks(){var x;if(typeof window>"u")return"sh1";const a=(x=new URLSearchParams(window.location.search).get("pack"))==null?void 0:x.toLowerCase();return a==="anfu"?"anfu":a==="global"||a==="lifestyle"?"global":"sh1"}function Ys(){if(typeof window>"u")return"item_macbook_pro_14";const a=new URLSearchParams(window.location.search).get("item");return a&&as.includes(a)?a:"seat_paris_davioud_bench"}function Js(){if(typeof window>"u")return"store_anfu300_duozhuayu";const a=new URLSearchParams(window.location.search).get("item");return a&&Xs.includes(a)?a:"store_anfu300_duozhuayu"}function Je(a){return a.roadSignRule?a.roadSignRule.roadAxis==="EW"?{label:"GB 17733-2008 东西蓝牌",shortLabel:"GB 17733 东西蓝牌",color:"#a8d8ff",bg:"rgba(18, 46, 86, 0.92)",border:"rgba(92, 168, 255, 0.62)"}:{label:"GB 17733-2008 南北绿牌",shortLabel:"GB 17733 南北绿牌",color:"#a6f4c5",bg:"rgba(16, 56, 38, 0.92)",border:"rgba(84, 214, 146, 0.6)"}:a.trashRule?{label:"GB/T 19095 四分类",shortLabel:"GB/T 19095 四分类",color:"#cbe8ff",bg:"rgba(20, 44, 58, 0.92)",border:"rgba(116, 198, 238, 0.54)"}:a.category==="municipal_standard"?{label:"上海市政标准 · 蓝白波浪护栏",shortLabel:"市政标准 · 蓝白护栏",color:"#b8dcff",bg:"rgba(20, 40, 62, 0.92)",border:"rgba(122, 180, 240, 0.5)"}:a.category==="storefront"?{label:"安福路沿街门店 · G10 一物一造",shortLabel:"沿街门店 · 独模",color:"#ffe2a8",bg:"rgba(54, 42, 22, 0.9)",border:"rgba(238, 201, 141, 0.56)"}:{label:"门前专属物件 · G10 一物一造",shortLabel:"门前专属 · 独模",color:"#a3f3ff",bg:"rgba(16, 40, 54, 0.9)",border:"rgba(126, 244, 255, 0.45)"}}const Qs={recyclable_blue:{label:"可回收(蓝)",swatch:"#2b6cb8"},hazardous_red:{label:"有害(红)",swatch:"#c9413b"},wet_brown:{label:"湿垃圾(棕)",swatch:"#8b5e3c"},dry_charcoal:{label:"干垃圾(炭灰 L≥42)",swatch:"#4a4f58"}};function ea(a){return a.startsWith("https://")||a.startsWith("http://")}const sa=[{id:"daylight",icon:"☀",label:"晴日"},{id:"dusk",icon:"🌇",label:"黄昏长影"},{id:"night",icon:"🌙",label:"夜间霓虹"}],aa=[{id:"intact",label:"完好"},{id:"damaged",label:"受击"},{id:"wrecked",label:"损毁"}],ta=[{value:1,label:"1× 现世原生",shortLabel:"1× 原生"},{value:2,label:"2× 精审",shortLabel:"2× 精审"},{value:3,label:"3× 微距像素",shortLabel:"3× 微距"}],na=[0,45,135,225,315],Qe={heavy:{label:"重掩体",color:"#ffe2a8",bg:"rgba(54, 42, 22, 0.9)",border:"rgba(238, 201, 141, 0.56)"},medium:{label:"中掩体",color:"#a3f3ff",bg:"rgba(16, 40, 54, 0.9)",border:"rgba(126, 244, 255, 0.45)"},light:{label:"轻掩体",color:"#b7f2c9",bg:"rgba(18, 44, 34, 0.9)",border:"rgba(134, 232, 168, 0.44)"},none:{label:"景物",color:"#b8c8d4",bg:"rgba(22, 30, 40, 0.9)",border:"rgba(148, 174, 194, 0.34)"}};function $e(){if(typeof window<"u"&&window.location.pathname.endsWith("hero-4dir.html"))return window.location.pathname;const a="/";return a.includes("/dice")?`${a}hero-4dir.html`:typeof window<"u"&&window.location.pathname.endsWith("lab.html")&&(window.location.hostname==="127.0.0.1"||window.location.hostname==="localhost")?`${a}hero-4dir.html`:a}function es(a){const x=(a%360+360)%360;return Math.round(x)}function Q(a){return`${a[0].toFixed(2)}×${a[1].toFixed(2)}×${a[2].toFixed(2)}m`}let He=null;const ia=44,ra=116,is=22,la=114;function oa(){if(typeof document>"u")return null;if(He)return He;const a=ia,x=ra,j=new Uint8Array(a*x),m=(c,d,h,P,M)=>{const A=Math.max(1,Math.round(c)),y=Math.max(1,Math.round(d)),L=Math.min(a-2,Math.round(c+h)),p=Math.min(x-2,Math.round(d+P));for(let $=y;$<p;$++){const C=$*a;for(let D=A;D<L;D++)j[C+D]=M}},o=is;m(o-7,68,5,46,2),m(o+2,68,5,46,2),m(o-6,70,2,40,3),m(o+3,70,2,40,3),m(o-8,108,6,6,2),m(o+2,108,6,6,2),m(o-9,28,18,40,3),m(o+1,28,8,40,2),m(o-11,52,22,18,2),m(o-9,52,10,16,3),m(o-8,27,16,5,4),m(o-10,30,6,8,4),m(o-13,32,4,28,3),m(o+9,32,4,28,2),m(o-2,22,4,6,5),m(o-6,7,12,16,5),m(o-7,2,14,9,2),m(o-6,3,8,5,3),m(o+4,10,4,20,2);const n=new Uint8Array(j);for(let c=1;c<x-1;c++){const d=c*a;for(let h=1;h<a-1;h++)j[d+h]===0&&(j[d+h-1]!==0||j[d+h+1]!==0||j[d-a+h]!==0||j[d+a+h]!==0)&&(n[d+h]=1)}const v=[[0,0,0],[164,148,118],[54,68,94],[78,98,130],[238,201,141],[232,208,188]],w=document.createElement("canvas");w.width=a,w.height=x;const g=w.getContext("2d");if(g){const c=g.createImageData(a,x),d=c.data;for(let h=0;h<n.length;h++){const P=n[h];if(P===0)continue;const M=v[P],A=h*4;d[A]=M[0],d[A+1]=M[1],d[A+2]=M[2],d[A+3]=255}g.putImageData(c,0,0)}return He=w,w}const Ee={daylight:{skyTop:"#516375",skyBottom:"#718496",horizonLine:"#8fa1b2",paverA:"#7a848e",paverB:"#838d97",paverAccent:"#8d7d77",grout:"#646e78",curbTop:"#96a0a8",curbFace:"#68737e",asphalt:"#59636e",pedestalRing:"rgba(238, 201, 141, 0.42)",rulerMuted:"rgba(232, 240, 248, 0.34)",rulerText:"#eef4fa",ambientLabel:"上海晴日 · 45° 西北日光"},dusk:{skyTop:"#35384f",skyBottom:"#6a525e",horizonLine:"#b8846a",paverA:"#5f6272",paverB:"#686b7c",paverAccent:"#776268",grout:"#4b4e5e",curbTop:"#807988",curbFace:"#505262",asphalt:"#454859",pedestalRing:"rgba(244, 190, 122, 0.48)",rulerMuted:"rgba(252, 224, 190, 0.34)",rulerText:"#fce7ce",ambientLabel:"魔都黄昏 · 长影暖斜光 + 霓虹初亮"},night:{skyTop:"#182032",skyBottom:"#26324a",horizonLine:"#4a688c",paverA:"#333e52",paverB:"#3a465c",paverAccent:"#463f54",grout:"#283244",curbTop:"#4c5b75",curbFace:"#2e384b",asphalt:"#252e3f",pedestalRing:"rgba(126, 244, 255, 0.44)",rulerMuted:"rgba(170, 228, 252, 0.32)",rulerText:"#c8ecff",ambientLabel:"夜间霓虹 · 冷靛夜色 + 实景自发光"}};function Ie(a,x,j,m,o,n,v,w,g=62){const c=Ee[o],d=Math.max(44,Math.round(m-120*Math.min(1.35,.8+n*.2))),h=a.createLinearGradient(0,0,0,d);h.addColorStop(0,c.skyTop),h.addColorStop(1,c.skyBottom),a.fillStyle=h,a.fillRect(0,0,x,d),a.fillStyle=o==="night"?"#202b40":o==="dusk"?"#4d4357":"#637688";const P=56;for(let u=0;u<x+P;u+=P){const O=u*37%100/100,f=Math.round(14+O*32);a.fillRect(u,d-f,P-6,f)}a.fillStyle=c.horizonLine,a.fillRect(0,d-1,x,1);const M=16*n,A=10*n,y=Math.min(j-12,Math.round(m+26*n));a.fillStyle=c.grout,a.fillRect(0,d,x,Math.max(0,y-d));for(let u=0,O=d;O<y;u++,O+=A){const f=(u&1)===1?-(M>>1):0,pe=Math.min(A-1,y-O);if(!(pe<=0))for(let G=0,re=f;re<x;G++,re+=M){const Z=u===2&&(G&3)===0;a.fillStyle=Z?c.paverAccent:(u+G&1)===0?c.paverA:c.paverB,a.fillRect(re,O,M-1,pe)}}if(y<j){a.fillStyle=c.curbTop,a.fillRect(0,y,x,Math.max(2,2*n)),a.fillStyle=c.curbFace,a.fillRect(0,y+Math.max(2,2*n),x,Math.max(2,2*n)),a.fillStyle=c.asphalt;const u=y+Math.max(4,4*n);u<j&&a.fillRect(0,u,x,j-u)}const L=Math.round(g*n),p=Math.round(Math.max(16,Math.round(g*.25))*n);a.save(),a.strokeStyle=c.pedestalRing,a.lineWidth=1,a.setLineDash([4,3]),a.beginPath(),a.ellipse(v,m,L,p,0,0,Math.PI*2),a.stroke(),a.setLineDash([]);const $=(w-90)*Math.PI/180,C=Math.round(v+Math.cos($)*L),D=Math.round(m+Math.sin($)*p);a.fillStyle="#eec98d",a.fillRect(C-2,D-2,5,5),a.restore()}function Fe(a,x,j,m,o,n,v){const w=Ee[m],g=se.metricAnchor.verticalPxPerMeter,c=se.metricAnchor.humanHeightPx,d=Math.max(36,Math.min(n-Math.round(28*o),64)),h=[{meters:0,label:"0m"},{meters:1,label:"1m"},{meters:se.metricAnchor.humanHeightMeters,label:"1.72m",isHuman:!0},{meters:2,label:"2m"},{meters:3,label:"3m"}];v>3.15&&v<=3.85?h.push({meters:3.5,label:"3.5m"}):v>3.85&&(h.push({meters:4,label:"4m"}),v>4.15&&h.push({meters:4.5,label:"4.5m"}),v>4.75&&h.push({meters:5,label:"5m"}));const P=h[h.length-1].meters,M=Math.max(12,Math.round(j-P*g*o));a.save(),a.strokeStyle=w.rulerMuted,a.lineWidth=1,a.beginPath(),a.moveTo(d+.5,j),a.lineTo(d+.5,M),a.stroke(),a.font="600 10.5px ui-monospace, SFMono-Regular, Menlo, monospace",a.textBaseline="middle";for(const y of h){const L=Math.round(j-(y.isHuman?c:y.meters*g)*o);L<34||(a.strokeStyle=y.isHuman?"rgba(238, 201, 141, 0.78)":w.rulerMuted,a.setLineDash(y.isHuman?[5,3]:[2,4]),a.beginPath(),a.moveTo(d,L+.5),a.lineTo(x-10,L+.5),a.stroke(),a.setLineDash([]),a.fillStyle=y.isHuman?"#eec98d":w.rulerText,a.fillRect(d-4,L,8,y.isHuman?2:1),a.textAlign="right",a.fillStyle=y.isHuman?"#ffe2a8":w.rulerText,a.fillText(y.label,d-6,L))}const A=oa();if(A){const y=A.width*o,L=A.height*o,p=Math.round(n-is*o),$=Math.round(j-la*o);a.fillStyle=m==="night"?"rgba(24, 34, 52, 0.52)":"rgba(42, 54, 72, 0.36)",a.beginPath(),a.ellipse(n,j,Math.round(11*o),Math.round(3.5*o),0,0,Math.PI*2),a.fill(),a.imageSmoothingEnabled=!1,a.drawImage(A,p,$,y,L),a.textAlign="center",a.font='600 10px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif',a.fillStyle="#ffe2a8",a.fillText("#113 · 1.72m",n,Math.min(j+14,j+12*o))}a.restore()}const ca=Ge.memo(({id:a,env:x,damage:j})=>{const m=r.useRef(null);return r.useEffect(()=>{const o=m.current;if(!o)return;const n=o.getContext("2d");if(!n)return;const v=56,w=56;o.width=v,o.height=w,n.clearRect(0,0,v,w),n.imageSmoothingEnabled=!1;const g=x==="night"?"#1c2638":x==="dusk"?"#39364a":"#4a5a6a";n.fillStyle=g,n.fillRect(0,0,v,w);const c=ss(a,{yawDeg:45,env:x,damage:j});if(!c.canvas||c.width<=0||c.height<=0)return;const d=4,h=Math.min((v-d*2)/c.width,(w-d*2)/c.height,1),P=Math.max(1,Math.round(c.width*h)),M=Math.max(1,Math.round(c.height*h)),A=Math.round((v-P)/2),y=Math.round(w-M-3);n.imageSmoothingEnabled=!1,n.drawImage(c.canvas,A,y,P,M)},[a,x,j]),e.jsx("canvas",{ref:m,className:"shw-thumb-canvas",width:56,height:56,"aria-hidden":"true"})}),da=Ge.memo(({id:a,env:x})=>{const j=r.useRef(null);return r.useEffect(()=>{const m=j.current;if(!m)return;const o=m.getContext("2d");if(!o)return;const n=56,v=56;m.width=n,m.height=v,o.clearRect(0,0,n,v),o.imageSmoothingEnabled=!1;const w=x==="night"?"#1c2638":x==="dusk"?"#39364a":"#4a5a6a";o.fillStyle=w,o.fillRect(0,0,n,v);const g=ts(a,{yawDeg:45,env:x});if(g.width<=0||g.height<=0)return;let c=g.canvas;if(!c&&typeof document<"u"&&g.rgba.length===g.width*g.height*4){const L=document.createElement("canvas");L.width=g.width,L.height=g.height;const p=L.getContext("2d");if(p){const $=p.createImageData(g.width,g.height);$.data.set(g.rgba),p.putImageData($,0,0),c=L}}if(!c)return;const d=3,h=Math.min((n-d*2)/g.width,(v-d*2)/g.height,1),P=Math.max(1,Math.round(g.width*h)),M=Math.max(1,Math.round(g.height*h)),A=Math.round((n-P)/2),y=Math.round(v-M-2);o.imageSmoothingEnabled=!1,o.drawImage(c,A,y,P,M)},[a,x]),e.jsx("canvas",{ref:j,className:"shw-thumb-canvas",width:56,height:56,"aria-hidden":"true"})}),ha=Ge.memo(({id:a,env:x,damage:j,variantSeed:m})=>{const o=r.useRef(null);return r.useEffect(()=>{const n=o.current;if(!n)return;const v=n.getContext("2d");if(!v)return;const w=56,g=56;n.width=w,n.height=g,v.clearRect(0,0,w,g),v.imageSmoothingEnabled=!1;const c=x==="night"?"#1c2638":x==="dusk"?"#39364a":"#4a5a6a";v.fillStyle=c,v.fillRect(0,0,w,g);const d=ns(a,{yawDeg:45,env:x,damage:j,variantSeed:m});if(d.width<=0||d.height<=0)return;let h=d.canvas;if(!h&&typeof document<"u"&&d.rgba.length===d.width*d.height*4){const $=document.createElement("canvas");$.width=d.width,$.height=d.height;const C=$.getContext("2d");if(C){const D=C.createImageData(d.width,d.height);D.data.set(d.rgba),C.putImageData(D,0,0),h=$}}if(!h)return;const P=3,M=Math.min((w-P*2)/d.width,(g-P*2)/d.height,1),A=Math.max(1,Math.round(d.width*M)),y=Math.max(1,Math.round(d.height*M)),L=Math.round((w-A)/2),p=Math.round(g-y-2);v.imageSmoothingEnabled=!1,v.drawImage(h,L,p,A,y)},[a,x,j,m]),e.jsx("canvas",{ref:o,className:"shw-thumb-canvas",width:56,height:56,"aria-hidden":"true"})}),pa=`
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
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5px;
  width: 100%;
}
.shw-filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.shw-filter-pill {
  padding: 3px 6px;
  border: 1px solid #263848;
  background: #0b131c;
  color: #9cb0be;
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.shw-filter-pill:hover {
  border-color: rgba(238, 201, 141, 0.52);
  color: #f4e4c8;
}
.shw-filter-pill.active {
  border-color: #eec98d;
  background: rgba(54, 42, 22, 0.92);
  color: #ffe4b0;
}
.shw-filter-pill.cyan.active {
  border-color: #7ef4ff;
  background: rgba(16, 42, 56, 0.92);
  color: #b4f5ff;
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
`,ya=({backLabel:a="← 返回",onBack:x,onEnterAnfu:j,onEnterJingan:m,onOpenHexCity:o})=>{const[n,v]=r.useState(()=>Ks()),[w,g]=r.useState("tesla_model_y_sh"),[c,d]=r.useState(()=>Js()),[h,P]=r.useState(()=>Ys()),[M,A]=r.useState("all"),[y,L]=r.useState("all"),[p,$]=r.useState("daylight"),[C,D]=r.useState("intact"),[u,O]=r.useState(45),[f,pe]=r.useState(1),[G,re]=r.useState(!0),[Z,me]=r.useState(!1),[E,rs]=r.useState(0),[_e,we]=r.useState(0),[ls,Be]=r.useState(!1),ze=r.useRef(null),De=r.useRef(null),xe=r.useRef({w:680,h:460}),ge=r.useRef(null),ue=r.useRef(u);ue.current=u;const H=r.useRef([]),os=r.useRef(1),[Ne,cs]=r.useState(0),W=r.useMemo(()=>Ve(w),[w]),S=r.useMemo(()=>Is(c),[c]),T=r.useMemo(()=>Fs(h),[h]),le=r.useMemo(()=>Te(T.city),[T.city]),ke=r.useMemo(()=>Gs({city:M,category:y}),[M,y]),q=r.useMemo(()=>Je(S),[S]),Se=r.useMemo(()=>{if(n!=="sh1")return null;const s={};for(const t of ye)s[t]=qe(t,{yawDeg:45,env:p,damage:"intact"});return s},[n,p]),R=r.useMemo(()=>n!=="sh1"?null:qe(w,{yawDeg:u,env:p,damage:C}),[n,w,u,p,C]),oe=r.useMemo(()=>!Se||!R?null:{...Se,[w]:R},[Se,w,R]),ds=r.useMemo(()=>oe?ye.reduce((s,t)=>s+(oe[t].pass?1:0),0):ye.length,[oe]),Me=r.useMemo(()=>{if(n!=="anfu")return null;const s={};for(const t of I)s[t.bespokeId]=Ye(t.bespokeId,{yawDeg:45,env:p});return s},[n,p]),k=r.useMemo(()=>n!=="anfu"?null:Ye(c,{yawDeg:u,env:p}),[n,c,u,p]),ae=r.useMemo(()=>!Me||!k?null:{...Me,[c]:k},[Me,c,k]),hs=r.useMemo(()=>ae?I.reduce((s,t)=>s+(ae[t.bespokeId].pass?1:0),0):I.length,[ae]),te=r.useMemo(()=>{if(n!=="anfu")return null;const s={};for(const t of I)s[t.bespokeId]=Es(t.bespokeId);return s},[n]),ce=r.useMemo(()=>te?new Set(Object.values(te)).size:0,[te]),Oe=(te==null?void 0:te[c])??(k==null?void 0:k.geometryHash)??"",N=r.useMemo(()=>n!=="global"?null:_s(h,{yawDeg:u,env:p,damage:C,variantSeed:E}),[n,h,u,p,C,E]),ne=r.useMemo(()=>{if(n!=="global")return null;const s={};for(const t of as)s[t]=Bs(t);return s},[n]),Ce=r.useMemo(()=>ne?new Set(Object.values(ne)).size:0,[ne]),ps=(ne==null?void 0:ne[h])??(N==null?void 0:N.geometryHash)??"",ms=r.useMemo(()=>zs(),[n,h,u,p,C,E,Ne]),ws=r.useMemo(()=>Rs(),[n,w,u,p,C,E,Ne]),Ae=r.useCallback(s=>{var t;if(v(s),H.current=[],we(0),typeof window<"u"&&((t=window.history)!=null&&t.replaceState))try{const i=new URLSearchParams(window.location.search);s==="anfu"||s==="global"?i.set("pack",s):(i.delete("pack"),i.delete("item"));const l=i.toString();window.history.replaceState(null,"",`${window.location.pathname}${l?`?${l}`:""}${window.location.hash}`)}catch{}},[]),Ze=r.useCallback(s=>{const t=I.findIndex(U=>U.bespokeId===c),i=I.length,l=((t>=0?t:0)+s+i)%i,b=I[l];b&&d(b.bespokeId)},[c]);r.useEffect(()=>{H.current=[],we(0)},[w,h,n]),r.useEffect(()=>{const s=ze.current;if(!s)return;const t=()=>{const i=s.getBoundingClientRect(),l=Math.max(260,Math.round(i.width)),b=Math.max(240,Math.round(i.height));(xe.current.w!==l||xe.current.h!==b)&&(xe.current={w:l,h:b},cs(U=>U+1))};if(t(),typeof ResizeObserver<"u"){const i=new ResizeObserver(t);return i.observe(s),()=>i.disconnect()}return window.addEventListener("resize",t),()=>window.removeEventListener("resize",t)},[]);const be=r.useCallback(s=>{const t=De.current;if(!t)return;const i=t.getContext("2d");if(!i)return;const{w:l,h:b}=xe.current,U=Math.min(2,Math.max(1,Math.round(window.devicePixelRatio||1))),ee=Math.round(l*U),ie=Math.round(b*U);if((t.width!==ee||t.height!==ie)&&(t.width=ee,t.height=ie),i.setTransform(U,0,0,U,0,0),i.imageSmoothingEnabled=!1,n==="anfu"){const _=ts(c,{yawDeg:s,env:p});let F=Math.min(b-34,Math.round(b*(f===3?.84:f===2?.8:.75)));f===1&&_.anchorY>F-42&&(F=Math.min(b-22,Math.round(b*.89)));let z=Math.round(l*(G?l<460?.58:.56:.5));if(f===1){const B=Math.max(0,_.width-_.anchorX);z+B>l-12&&(z=Math.max(Math.round(l*.5),Math.round(l-12-B)))}const je=Math.max(62,Math.min(180,Math.round(_.width*.46)));if(Ie(i,l,b,F,p,f,z,s,je),G){const B=l<460?14:26,Pe=z-Math.round((_.anchorX+B)*f),he=Math.max(l<460?58:82,Math.min(z-44,Pe));Fe(i,l,F,p,f,he,S.dimensionsMeters[2])}i.imageSmoothingEnabled=!1,Ds(i,c,z,F,{yawDeg:s,env:p,scale:f});return}if(n==="global"){const _=ns(h,{yawDeg:s,env:p,damage:C,variantSeed:E});let F=Math.min(b-34,Math.round(b*(f===3?.84:f===2?.8:.76)));f===1&&_.anchorY>F-38&&(F=Math.min(b-22,Math.round(b*.88)));const z=T.voxelScaleMode==="micro_hero",je=G&&!z;let B=Math.round(l*(je?l<460?.6:.56:.5));if(f===1){const ve=Math.max(0,_.width-_.anchorX);B+ve>l-12&&(B=Math.max(Math.round(l*.5),Math.round(l-12-ve)))}const Pe=Math.max(48,Math.min(168,Math.round(_.width*.46)));if(Ie(i,l,b,F,p,f,B,s,Pe),je){const ve=l<460?16:28,Cs=B-Math.round((_.anchorX+ve)*f),As=Math.max(l<460?60:84,Math.min(B-44,Cs));Fe(i,l,F,p,f,As,T.dimensionsMeters[2])}else G&&z&&(i.save(),i.font='600 11px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif',i.fillStyle="#ffe2a8",i.textAlign="center",i.fillText(`单品微距精雕 (${T.microMagnification}×) · 实测 ${Q(T.dimensionsMeters)}`,B,Math.min(b-12,F+20)),i.restore());const he=z&&f===1?2:f;i.imageSmoothingEnabled=!1,Os(i,h,B,F,{yawDeg:s,env:p,damage:C,variantSeed:E,scale:he}),H.current.length>0&&(i.save(),i.translate(B,F),i.scale(he,he),i.imageSmoothingEnabled=!1,Zs(i,H.current),i.restore());return}const K=Math.min(b-34,Math.round(b*(f===3?.84:f===2?.8:.75))),V=Math.round(l*(G?l<460?.6:.56:.5));Ie(i,l,b,K,p,f,V,s);const de=ss(w,{yawDeg:s,env:p,damage:C,variantSeed:E});if(G){const _=l<460?18:30,F=V-Math.round((de.anchorX+_)*f),z=Math.max(l<460?64:88,Math.min(V-44,F));Fe(i,l,K,p,f,z,W.dimensionsMeters[2])}i.imageSmoothingEnabled=!1,Ls(i,w,V,K,{yawDeg:s,env:p,damage:C,variantSeed:E,scale:f}),H.current.length>0&&(i.save(),i.translate(V,K),i.scale(f,f),i.imageSmoothingEnabled=!1,Ps(i,H.current),i.restore())},[n,w,c,h,p,C,f,G,E,W.dimensionsMeters,S.dimensionsMeters,T.dimensionsMeters,T.voxelScaleMode,T.microMagnification]),We=r.useRef(be);We.current=be,r.useEffect(()=>{be(u)},[be,u,Ne,_e]),r.useEffect(()=>{const s=(n==="sh1"||n==="global")&&H.current.some(ee=>!ee.settled);if(!Z&&!s)return;let t=0,i=performance.now(),l=ue.current,b=Math.round(l/5)*5;const U=ee=>{const ie=Math.min(.05,Math.max(.001,(ee-i)/1e3));i=ee;let K=!1;if(Z){l=(l+ie*42)%360,ue.current=l;const V=es(Math.round(l/5)*5);V!==b&&(b=V,O(V)),K=!0}(n==="sh1"||n==="global")&&H.current.length>0&&H.current.some(de=>!de.settled)&&(n==="global"?Vs(H.current,ie):$s(H.current,ie),H.current.some(de=>!de.settled)&&(K=!0)),We.current(Z?l:ue.current),K&&(t=window.requestAnimationFrame(U))};return t=window.requestAnimationFrame(U),()=>window.cancelAnimationFrame(t)},[n,Z,_e]);const xs=()=>{D(C==="intact"?"damaged":"wrecked");const t=os.current++,i=n==="global"?qs(h,0,0,t):Hs(w,0,0,t);H.current=i,we(l=>l+1)},gs=()=>{H.current=[],we(0)},us=()=>{if(j){j();return}const s=$e();window.location.href=`${s}?autostart=1&scene=hexcity&agentScene=anfu_iso&hero=113`},bs=()=>{if(m){m();return}const s=$e();window.location.href=`${s}?autostart=1&scene=jingan&hero=113`},fs=()=>{if(o){o();return}const s=$e();window.location.href=`${s}?hexcity=1`},js=s=>{try{s.currentTarget.setPointerCapture(s.pointerId)}catch{}Z&&me(!1),ge.current={pointerId:s.pointerId,lastX:s.clientX},Be(!0)},vs=s=>{const t=ge.current;if(!t||t.pointerId!==s.pointerId)return;const i=s.clientX-t.lastX;t.lastX=s.clientX,O(l=>es(l+i*.72))},Ue=s=>{var t;((t=ge.current)==null?void 0:t.pointerId)===s.pointerId&&(ge.current=null,Be(!1))},ys=r.useMemo(()=>[...se.slices].sort((s,t)=>s.order-t.order),[]),Xe=r.useMemo(()=>Ts.map(s=>Ve(s)),[]),Ns=(W.dimensionsMeters[2]/se.metricAnchor.humanHeightMeters).toFixed(2),ks=(S.dimensionsMeters[2]/se.metricAnchor.humanHeightMeters).toFixed(2),Ss=(T.dimensionsMeters[2]/se.metricAnchor.humanHeightMeters).toFixed(2),Re=n==="global"?Y.length:n==="anfu"?I.length:ye.length,Le=n==="global"?N!=null&&N.pass?Y.length:Y.length-1:n==="anfu"?hs:ds,Ms=n==="global"?T.cnName:n==="anfu"?S.cnName:W.cnName,X=J.streetCrossSection,fe=J.municipalStandards;return e.jsxs("div",{className:"shw-root","data-testid":"shanghai-workbench","data-pack":n,children:[e.jsx("style",{children:pa}),e.jsxs("header",{className:"shw-topbar",children:[e.jsxs("div",{className:"shw-topbar-left",children:[e.jsx("button",{type:"button",className:"shw-back-btn",onClick:x,children:a}),e.jsxs("div",{className:"shw-title-wrap",children:[e.jsx("h1",{className:"shw-title",children:n==="global"?"全球主流城市 · 生活化物件与单品专库 (32 件 Gate 0)":n==="anfu"?"安福路 300–322 号 · 一物一造实景专库与 Gate 0 检视台":"上海现代商业区 · Phase SH-1 Gate 0 资产检视台"}),e.jsx("div",{className:"shw-subtitle",children:n==="global"?`6 大主流都市实景调研 (上海/东京/巴黎/纽约/伦敦/首尔) + 随身数码单品 · ${Ce}/${Y.length} 独立体素指纹 (G10) · 2:1 等距无黑边`:n==="anfu"?`${J.districtZh} · 实景档案溯源 (G9) · ${ce}/${I.length} 独立指纹防克隆 (G10) · 1.72m = 112px`:"1:1 人高尺度 (1.72m = 112px) · 1×1 Zero-Mixels · ≤15色 · 0%死黑外描边 · 三相光影与挑檐 AO"})]})]}),e.jsxs("div",{className:"shw-topbar-actions",children:[e.jsxs("div",{className:`shw-gate-pill ${Le===Re?"":"fail"}`,"data-testid":"shanghai-gate0-summary",children:[e.jsx("span",{children:Le===Re?"✓":"!"}),e.jsxs("span",{children:[Le,"/",Re," GATE 0 PASS"]})]}),e.jsx("button",{type:"button",className:"shw-cta-gold","data-testid":"shanghai-enter-anfu",onClick:us,children:"进入安福路 2:1 等距实景"}),e.jsx("button",{type:"button",className:"shw-cta-cyan","data-testid":"shanghai-enter-jingan",onClick:bs,children:"进入静安实景切片 (1×1)"}),e.jsx("button",{type:"button",className:"shw-cta-cyan","data-testid":"shanghai-open-hexcity",onClick:fs,children:"六角拼城工坊"})]})]}),e.jsxs("div",{className:"shw-body",children:[e.jsxs("aside",{className:"shw-panel shw-panel-left","aria-label":"上海资产库目录",children:[e.jsxs("div",{className:"shw-pack-tabs",role:"tablist","aria-label":"资产专库切换",children:[e.jsxs("button",{type:"button",role:"tab","aria-selected":n==="sh1",className:`shw-pack-tab ${n==="sh1"?"active":""}`,"data-testid":"shanghai-tab-sh1",onClick:()=>Ae("sh1"),children:["SH-1 (",Ke.length,")"]}),e.jsxs("button",{type:"button",role:"tab","aria-selected":n==="anfu",className:`shw-pack-tab ${n==="anfu"?"active":""}`,"data-testid":"shanghai-tab-anfu",onClick:()=>Ae("anfu"),children:["安福独模 (",I.length,")"]}),e.jsxs("button",{type:"button",role:"tab","aria-selected":n==="global",className:`shw-pack-tab ${n==="global"?"active":""}`,"data-testid":"shanghai-tab-global",onClick:()=>Ae("global"),children:["全球生活 (",Y.length,")"]})]}),n==="global"?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"按全球主流城市筛选"}),e.jsx("span",{className:"shw-card-sub",children:"6 城 + 单品"})]}),e.jsxs("div",{className:"shw-filter-pills",children:[e.jsxs("button",{type:"button",className:`shw-filter-pill ${M==="all"?"active":""}`,onClick:()=>A("all"),children:["全部 (",Y.length,")"]}),Ws.map(s=>{const t=Te(s);return e.jsx("button",{type:"button",className:`shw-filter-pill ${M===s?"active":""}`,onClick:()=>A(s),children:t.cnName},s)})]}),e.jsxs("div",{className:"shw-card-head",style:{marginTop:4},children:[e.jsx("span",{children:"按生活品类筛选"}),e.jsxs("span",{className:"shw-card-sub",children:[ke.length," 件"]})]}),e.jsxs("div",{className:"shw-filter-pills",children:[e.jsx("button",{type:"button",className:`shw-filter-pill cyan ${y==="all"?"active":""}`,onClick:()=>L("all"),children:"全品类"}),Us.map(s=>e.jsxs("button",{type:"button",className:`shw-filter-pill cyan ${y===s.id?"active":""}`,onClick:()=>L(s.id),children:[s.icon," ",s.cnName]},s.id))]})]}),e.jsxs("div",{className:"shw-card","data-testid":"shanghai-global-list",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsxs("span",{children:["全球生活化物件 (",ke.length," 件)"]}),e.jsxs("span",{className:"shw-card-sub",children:[Ce,"/",Y.length," G10 独模"]})]}),e.jsx("div",{className:"shw-prop-list",children:ke.map(s=>{const t=h===s.id,i=Qe[s.coverTier],l=Te(s.city);return e.jsxs("button",{type:"button",className:"shw-prop-card","data-testid":`shanghai-global-${s.id}`,"aria-pressed":t,onClick:()=>P(s.id),children:[e.jsx(ha,{id:s.id,env:p,damage:t?C:"intact",variantSeed:t?E:0}),e.jsxs("div",{className:"shw-prop-meta",children:[e.jsxs("div",{className:"shw-prop-name",children:[t?"✦ ":"",s.cnName]}),e.jsx("div",{className:"shw-prop-sub",children:s.subtitleZh}),e.jsxs("div",{className:"shw-prop-tags",children:[e.jsx("span",{className:"shw-badge",style:{color:"#a8e4ff",background:"rgba(16, 40, 56, 0.9)",borderColor:"rgba(126, 224, 255, 0.42)"},children:l.cnName}),e.jsx("span",{className:"shw-dim-tag",children:Q(s.dimensionsMeters)}),e.jsx("span",{className:"shw-badge",style:{color:i.color,background:i.bg,borderColor:i.border},children:s.voxelScaleMode==="micro_hero"?`微距 ${s.microMagnification}×`:i.label})]})]})]},s.id)})})]})]}):n==="sh1"&&oe?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"Phase SH-1 旗舰资产 (5 件)"}),e.jsx("span",{className:"shw-card-sub",children:"1:1 现世比例"})]}),e.jsx("div",{className:"shw-prop-list",children:Ke.map(s=>{const t=s.id,i=w===t,l=Qe[s.coverTier],b=oe[t];return e.jsxs("button",{type:"button",className:"shw-prop-card","data-testid":`shanghai-prop-${s.id}`,"aria-pressed":i,onClick:()=>g(t),children:[e.jsx(ca,{id:t,env:p,damage:i?C:"intact"}),e.jsxs("div",{className:"shw-prop-meta",children:[e.jsxs("div",{className:"shw-prop-name",children:[i?"✦ ":"",s.cnName]}),e.jsx("div",{className:"shw-prop-sub",children:s.subtitleZh}),e.jsxs("div",{className:"shw-prop-tags",children:[e.jsx("span",{className:"shw-dim-tag",children:Q(s.dimensionsMeters)}),e.jsx("span",{className:"shw-badge",style:{color:l.color,background:l.bg,borderColor:l.border},children:l.label}),e.jsx("span",{className:"shw-badge",style:{color:b.pass?"#9ff6c6":"#ffb0a5",background:b.pass?"rgba(16,44,32,0.85)":"rgba(58,20,20,0.85)",borderColor:b.pass?"rgba(110,232,166,0.45)":"rgba(255,130,120,0.5)"},children:b.pass?"PASS":"FAIL"})]})]})]},s.id)})})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"上海 4 大实景切片路线图"}),e.jsx("span",{className:"shw-card-sub",children:"45° 梯度演进"})]}),e.jsx("div",{className:"shw-roadmap-list",children:ys.map(s=>{const t=s.status==="live_sh1";return e.jsxs("div",{className:`shw-slice-row ${t?"live":""}`,children:[e.jsx("span",{style:{color:t?"#ffe3ae":"#b7c7d2",fontWeight:t?650:500,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:s.cnName.startsWith("图")?s.cnName:`图 ${s.order} · ${s.cnName}`}),e.jsx("span",{className:"shw-badge",style:{color:t?"#19120a":"#8ea3b0",background:t?"#eec98d":"#101924",borderColor:t?"#f7dba3":"#2a3a48"},children:t?"LIVE SH-1":s.tierBadge||"SH-2"})]},s.id)})})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsxs("span",{children:["Phase SH-2 资产储备 (",Xe.length," 件)"]}),e.jsx("span",{className:"shw-card-sub",children:"已入 Spec 规范"})]}),e.jsx("div",{className:"shw-sh2-grid",children:Xe.map(s=>e.jsx("span",{className:"shw-sh2-chip",title:`${s.cnName} (${Q(s.dimensionsMeters)})`,children:s.cnName},s.id))})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"shw-card","data-testid":"shanghai-anfu-list",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsxs("span",{children:["安福路一物一造专库 (",I.length," 件)"]}),e.jsxs("span",{className:"shw-card-sub",children:[ce,"/",I.length," 独模指纹"]})]}),e.jsx("div",{className:"shw-prop-list",children:I.map(s=>{const t=c===s.bespokeId,i=Je(s),l=ae==null?void 0:ae[s.bespokeId],b=l?l.pass:!0;return e.jsxs("button",{type:"button",className:"shw-prop-card","data-testid":`shanghai-bespoke-${s.bespokeId}`,"aria-pressed":t,onClick:()=>d(s.bespokeId),children:[e.jsx(da,{id:s.bespokeId,env:p}),e.jsxs("div",{className:"shw-prop-meta",children:[e.jsxs("div",{className:"shw-prop-name",children:[t?"✦ ":"",s.cnName]}),e.jsx("div",{className:"shw-prop-sub",children:s.addressOrLocationZh}),e.jsxs("div",{className:"shw-prop-tags",children:[e.jsx("span",{className:"shw-badge",style:{color:i.color,background:i.bg,borderColor:i.border},children:i.shortLabel}),e.jsx("span",{className:"shw-dim-tag",children:Q(s.dimensionsMeters)}),e.jsx("span",{className:"shw-badge",style:{color:b?"#9ff6c6":"#ffb0a5",background:b?"rgba(16,44,32,0.85)":"rgba(58,20,20,0.85)",borderColor:b?"rgba(110,232,166,0.45)":"rgba(255,130,120,0.5)"},children:b?"GATE 0 PASS":"GATE 0 FAIL"})]})]})]},s.bespokeId)})})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"安福路实景剖面与市政规范"}),e.jsx("span",{className:"shw-card-sub",children:"G9 · G10"})]}),e.jsxs("div",{className:"shw-metric-list",children:[e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"街道 / 走向"}),e.jsxs("span",{className:"shw-metric-val",children:[X.streetNameZh," (","东西向 · 蓝牌",")"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"红线 / 车行 / 步道"}),e.jsxs("span",{className:"shw-metric-val",children:[X.redlineWidthMeters[0],"–",X.redlineWidthMeters[1],"m /"," ",X.carriagewayWidthMeters[0],"–",X.carriagewayWidthMeters[1],"m /"," ",X.sidewalkWidthMeters[0],"–",X.sidewalkWidthMeters[1],"m"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"行道树 / 沿街层数"}),e.jsxs("span",{className:"shw-metric-val",children:[X.dominantStreetTreeSpecies," · ",X.buildingHeightFloors[0],"–",X.buildingHeightFloors[1],"F"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"路牌标准"}),e.jsx("span",{className:"shw-metric-val",children:fe.roadSignStandard})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"垃圾分类 / 护栏"}),e.jsxs("span",{className:"shw-metric-val",children:[fe.trashSortStandard," · ",fe.guardrailHeightMeters[0].toFixed(2),"–",fe.guardrailHeightMeters[1].toFixed(2),"m"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"防克隆哈希审计"}),e.jsxs("span",{className:`shw-metric-val ${ce===I.length?"ok":"warn"}`,children:[ce,"/",I.length," 独立体素指纹"]})]})]})]})]})]}),e.jsxs("section",{className:"shw-stage-wrap","aria-label":"Gate 0 交互检视舞台",children:[e.jsxs("div",{className:"shw-stage-toolbar",children:[e.jsx("div",{className:"shw-seg-group","aria-label":"三相环境光影切换",children:sa.map(s=>e.jsxs("button",{type:"button",className:`shw-btn ${p===s.id?"active":""}`,"data-testid":`shanghai-env-${s.id}`,onClick:()=>$(s.id),children:[e.jsx("span",{children:s.icon}),e.jsx("span",{children:s.label})]},s.id))}),e.jsxs("div",{className:"shw-seg-group","aria-label":"倍率与标尺控制",children:[ta.map(s=>e.jsx("button",{type:"button",className:`shw-btn cyan ${f===s.value?"active":""}`,"data-testid":`shanghai-zoom-${s.value}`,onClick:()=>pe(s.value),children:s.label},s.value)),e.jsx("button",{type:"button",className:`shw-btn ${G?"active":""}`,"data-testid":"shanghai-toggle-ruler",onClick:()=>re(s=>!s),children:G?"✓ 显示 1.72m 真人标尺":"显示 1.72m 真人标尺"})]})]}),e.jsxs("div",{className:"shw-canvas-box",ref:ze,children:[e.jsx("canvas",{ref:De,className:"shw-canvas","data-testid":"shanghai-stage-canvas",style:{cursor:ls?"grabbing":"grab"},onPointerDown:js,onPointerMove:vs,onPointerUp:Ue,onPointerCancel:Ue}),e.jsxs("div",{className:"shw-canvas-overlay",children:[e.jsxs("div",{className:"shw-hud-chip",children:[Ms," · ",Ee[p].ambientLabel]}),e.jsxs("div",{className:"shw-hud-chip",style:{color:"#a8f2ff"},children:["拖拽 360° 旋转 · 偏航 ",u,"° · ",f,"× 整数近邻采样"]})]})]}),e.jsxs("div",{className:"shw-stage-controls",children:[e.jsxs("div",{className:"shw-control-row",children:[e.jsxs("div",{className:"shw-slider-wrap",children:[e.jsx("span",{style:{fontSize:11,color:"#9ab0bc",whiteSpace:"nowrap"},children:"360° 转台"}),e.jsx("input",{type:"range",min:0,max:355,step:5,value:u>355?355:u,"aria-label":"资产 360 度偏航角度","data-testid":"shanghai-yaw-slider",className:"shw-slider",onChange:s=>{Z&&me(!1),O(Number(s.target.value))}}),e.jsxs("span",{className:"shw-deg-readout",children:[u,"°"]})]}),e.jsxs("div",{className:"shw-seg-group",children:[na.map(s=>e.jsxs("button",{type:"button",className:`shw-btn ${u===s?"active":""}`,"data-testid":`shanghai-yaw-${s}`,onClick:()=>{Z&&me(!1),O(s)},children:[s,"°"]},s)),e.jsx("button",{type:"button",className:`shw-btn cyan ${Z?"active":""}`,"data-testid":"shanghai-auto-rotate",onClick:()=>me(s=>!s),children:Z?"⏸ 停止旋转":"⟳ 自动旋转"})]})]}),n==="sh1"||n==="global"?e.jsxs("div",{className:"shw-control-row",children:[e.jsxs("div",{className:"shw-seg-group","aria-label":"损毁阶段状态",children:[e.jsx("span",{style:{fontSize:11,color:"#9ab0bc",marginRight:2},children:"损毁阶段"}),aa.map(s=>e.jsx("button",{type:"button",className:`shw-btn ${C===s.id?"active":""}`,"data-testid":`shanghai-dmg-${s.id}`,onClick:()=>D(s.id),children:s.label},s.id)),e.jsx("button",{type:"button",className:"shw-btn","data-testid":"shanghai-variant-cycle",onClick:()=>rs(s=>(s+1)%2),children:n==="global"?`涂装：${T.variantLabelsZh[E]??`#${E+1}`}`:`涂装 #${E+1}`})]}),e.jsxs("div",{className:"shw-seg-group",children:[e.jsx("button",{type:"button",className:"shw-btn danger","data-testid":"shanghai-trigger-spill",onClick:xs,children:"💥 测试击碎 / 撞翻掉落"}),H.current.length>0&&e.jsxs("button",{type:"button",className:"shw-btn",onClick:gs,children:["清理掉落 (",H.current.length,")"]})]})]}):e.jsxs("div",{className:"shw-bespoke-bar",children:[e.jsxs("div",{className:"shw-bespoke-info",children:[e.jsx("span",{className:"shw-badge",style:{color:q.color,background:q.bg,borderColor:q.border},children:q.shortLabel}),e.jsx("span",{style:{fontSize:11,color:"#d7e2ea",wordBreak:"break-word",overflowWrap:"anywhere"},children:S.addressOrLocationZh}),e.jsxs("span",{className:"shw-hash-inline",title:"G10 3D 体素防克隆唯一指纹 (FNV-1a 64-bit)",children:["#",Oe]})]}),e.jsxs("div",{className:"shw-seg-group",children:[e.jsx("button",{type:"button",className:"shw-btn","data-testid":"shanghai-bespoke-prev",onClick:()=>Ze(-1),children:"◀ 上一件"}),e.jsx("button",{type:"button",className:"shw-btn","data-testid":"shanghai-bespoke-next",onClick:()=>Ze(1),children:"下一件 ▶"})]})]})]})]}),e.jsx("aside",{className:"shw-panel shw-panel-right","aria-label":"Gate 0 自动化审查面板",children:n==="global"&&N?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"Gate 0 像素规范 · G10 防克隆指纹"}),e.jsx("span",{className:"shw-card-sub",children:"2:1 等距"})]}),e.jsxs("div",{className:`shw-stamp ${N.pass?"":"fail"}`,"data-testid":"shanghai-gate0-status",children:[e.jsxs("div",{style:{minWidth:0},children:[e.jsx("div",{className:"shw-stamp-title",children:N.pass?"✓ GATE 0 PASS":"✕ GATE 0 FAIL"}),e.jsxs("div",{style:{fontSize:10.5,opacity:.85,marginTop:2,wordBreak:"break-word"},children:[T.id," · ",u,"° · ",p," · ",C]})]}),e.jsxs("span",{style:{fontSize:11,fontWeight:700,whiteSpace:"nowrap",fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace"},children:["HP ",T.baseHp]})]}),e.jsxs("div",{className:"shw-metric-list",children:[e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"色板数"}),e.jsxs("span",{className:`shw-metric-val ${N.uniqueColorCount<=N.maxAllowedColors?"ok":"warn"}`,children:[N.uniqueColorCount," / ",N.maxAllowedColors," 色"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"外死黑边"}),e.jsxs("span",{className:`shw-metric-val ${N.deadBlackOutlinePct===0&&N.minOutlineLuma>=44?"ok":"warn"}`,children:[N.deadBlackOutlinePct.toFixed(1),"% (最低 L ="," ",Math.round(N.minOutlineLuma)," >= 44)"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"挑檐 Soffit AO"}),e.jsxs("span",{className:`shw-metric-val ${N.soffitAoVoxelCount>0?"ok":""}`,children:[N.soffitAoVoxelCount," 体素 · 接地影 ",N.groundContactShadowPx,"px"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"不抢主角饱和度"}),e.jsxs("span",{className:`shw-metric-val ${N.meanSaturationPct<=58?"ok":"warn"}`,children:["均值 ",N.meanSaturationPct.toFixed(1),"% (<= 58%)"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"geometryHash 指纹"}),e.jsxs("span",{className:"shw-metric-val ok",children:[e.jsx("span",{className:"shw-hash-inline",children:ps}),e.jsxs("span",{style:{display:"block",fontSize:10,color:"#9ff6c6",fontWeight:500},children:["全库 ",Ce,"/",Y.length," 唯一"]})]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"缓存渲染耗时"}),e.jsxs("span",{className:"shw-metric-val ok",children:[N.cachedDrawMs.toFixed(3)," ms · 缓存 ",ms.cachedSprites," 帧"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"真实物理尺寸"}),e.jsxs("span",{className:"shw-metric-val",children:[Q(T.dimensionsMeters)," (",Ss,"×人高)"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"精灵规格"}),e.jsxs("span",{className:"shw-metric-val",children:[N.widthPx,"×",N.heightPx,"px · 有效"," ",N.visiblePixels,"px"]})]})]})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"实渲染色板与 BT.601 亮度 (L)"}),e.jsxs("span",{className:"shw-card-sub",children:[N.paletteHexes.length," 色"]})]}),e.jsx("div",{className:"shw-swatch-grid",children:N.paletteHexes.map((s,t)=>{const i=N.paletteLumas[t]??0;return e.jsxs("div",{className:"shw-swatch-cell",title:`${s} · BT.601 L = ${i.toFixed(1)}`,children:[e.jsx("span",{className:"shw-swatch-box",style:{background:s}}),e.jsxs("span",{className:"shw-swatch-luma",children:["L",Math.round(i)]})]},`${s}-${t}`)})})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"核心识别细节与实测说明"}),e.jsxs("span",{className:"shw-card-sub",children:[T.iconicDetailsZh.length," 项"]})]}),e.jsx("ul",{className:"shw-detail-list",children:T.iconicDetailsZh.map((s,t)=>e.jsxs("li",{className:"shw-detail-item",children:[e.jsx("span",{style:{color:"#eec98d",flexShrink:0},children:"✦"}),e.jsx("span",{children:s})]},t))}),e.jsxs("div",{style:{fontSize:10.5,color:"#9ab4c4",lineHeight:1.45,marginTop:4},children:["📐 ",T.researchNotesZh]})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsxs("span",{children:["城市市政调研档案 · ",le.cnName]}),e.jsx("span",{className:"shw-card-sub",children:"G9 溯源"})]}),e.jsx("div",{style:{fontSize:11,color:"#e6dcc8",fontWeight:600},children:le.regionZh}),e.jsxs("div",{style:{fontSize:10.5,color:"#a8d8ee",lineHeight:1.45},children:["🎨 ",le.signatureColorLawZh]}),e.jsx("ul",{className:"shw-detail-list",children:le.municipalStandardsZh.map((s,t)=>e.jsxs("li",{className:"shw-detail-item",children:[e.jsx("span",{style:{color:"#9ff6c6",flexShrink:0},children:"✓"}),e.jsx("span",{children:s})]},t))}),e.jsx("div",{className:"shw-source-list",children:le.sources.map((s,t)=>e.jsxs("div",{className:"shw-source-card",children:[e.jsxs("div",{className:"shw-source-link",children:[e.jsx("span",{className:"shw-source-domain",children:s.domain}),e.jsx("span",{children:s.title})]}),e.jsx("div",{className:"shw-source-fact",children:s.factExtractedZh})]},`${s.domain}-${t}`))})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"受击掉落子物件清单"}),e.jsxs("span",{className:"shw-card-sub",children:[T.spillDebris.length," 类"]})]}),e.jsx("div",{className:"shw-debris-list",children:T.spillDebris.map(s=>e.jsxs("div",{className:"shw-debris-row",children:[e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6,minWidth:0},children:[e.jsx("span",{style:{width:10,height:10,background:s.colorHex,border:"1px solid rgba(255,255,255,0.28)",flexShrink:0}}),e.jsx("span",{style:{color:"#e8e0d0",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:s.cnName})]}),e.jsx("span",{style:{color:"#9bb0bd",fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",whiteSpace:"nowrap"},children:s.countMin===s.countMax?`${s.countMin}件`:`${s.countMin}–${s.countMax}件`})]},s.id))})]})]}):n==="sh1"&&R?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"Gate 0 自动化像素规范审查"}),e.jsx("span",{className:"shw-card-sub",children:"实时采样"})]}),e.jsxs("div",{className:`shw-stamp ${R.pass?"":"fail"}`,"data-testid":"shanghai-gate0-status",children:[e.jsxs("div",{children:[e.jsx("div",{className:"shw-stamp-title",children:R.pass?"✓ GATE 0 PASS":"✕ GATE 0 FAIL"}),e.jsxs("div",{style:{fontSize:10.5,opacity:.85,marginTop:2},children:[W.id," · ",u,"° · ",p," · ",C]})]}),e.jsxs("span",{style:{fontSize:11,fontWeight:700,fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace"},children:["HP ",W.baseHp]})]}),e.jsxs("div",{className:"shw-metric-list",children:[e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"色板数"}),e.jsxs("span",{className:`shw-metric-val ${R.uniqueColorCount<=R.maxAllowedColors?"ok":"warn"}`,children:[R.uniqueColorCount," / ",R.maxAllowedColors," 色"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"外死黑边"}),e.jsxs("span",{className:`shw-metric-val ${R.deadBlackOutlinePct===0&&R.minOutlineLuma>=36?"ok":"warn"}`,children:[R.deadBlackOutlinePct.toFixed(1),"% (最低亮度 L = ",Math.round(R.minOutlineLuma)," >= 36)"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"像素步进"}),e.jsxs("span",{className:`shw-metric-val ${R.nonBinaryAlphaPixels===0?"ok":"warn"}`,children:["1×1 Zero-Mixels · 二值透明 ","{0, 255}"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"挑檐 Soffit AO"}),e.jsxs("span",{className:`shw-metric-val ${R.soffitAoVoxelCount>0?"ok":""}`,children:[R.soffitAoVoxelCount," 体素"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"缓存渲染耗时"}),e.jsxs("span",{className:"shw-metric-val ok",children:[R.cachedDrawMs.toFixed(3)," ms · 缓存 ",ws.cachedSprites," 帧"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"真实物理尺寸"}),e.jsxs("span",{className:"shw-metric-val",children:[Q(W.dimensionsMeters)," (",Ns,"×人高)"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"1:1 像素规格"}),e.jsxs("span",{className:"shw-metric-val",children:["精灵 ",R.widthPx,"×",R.heightPx,"px · 有效 ",R.visiblePixels,"px"]})]})]})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"实渲染色板与 BT.601 亮度 (L)"}),e.jsxs("span",{className:"shw-card-sub",children:[R.paletteHexes.length," 色"]})]}),e.jsx("div",{className:"shw-swatch-grid",children:R.paletteHexes.map((s,t)=>{const i=R.paletteLumas[t]??0;return e.jsxs("div",{className:"shw-swatch-cell",title:`${s} · BT.601 L = ${i.toFixed(1)}`,children:[e.jsx("span",{className:"shw-swatch-box",style:{background:s}}),e.jsxs("span",{className:"shw-swatch-luma",children:["L",Math.round(i)]})]},`${s}-${t}`)})})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"核心识别细节"}),e.jsxs("span",{className:"shw-card-sub",children:[W.iconicDetailsZh.length," 项"]})]}),e.jsx("ul",{className:"shw-detail-list",children:W.iconicDetailsZh.map((s,t)=>e.jsxs("li",{className:"shw-detail-item",children:[e.jsx("span",{style:{color:"#eec98d",flexShrink:0},children:"✦"}),e.jsx("span",{children:s})]},t))})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"战斗受击掉落清单"}),e.jsxs("span",{className:"shw-card-sub",children:[W.spillDebris.length," 类物件"]})]}),e.jsx("div",{className:"shw-debris-list",children:W.spillDebris.map(s=>e.jsxs("div",{className:"shw-debris-row",children:[e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6,minWidth:0},children:[e.jsx("span",{style:{width:10,height:10,background:s.colorHex,border:"1px solid rgba(255,255,255,0.28)",flexShrink:0}}),e.jsx("span",{style:{color:"#e8e0d0",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:s.cnName})]}),e.jsxs("span",{style:{color:"#9bb0bd",fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",whiteSpace:"nowrap",fontVariantNumeric:"tabular-nums"},children:[s.countMin===s.countMax?`${s.countMin}件`:`${s.countMin}–${s.countMax}件`," ·"," ",s.sizePx[0],"×",s.sizePx[1],"px"]})]},s.id))})]})]}):k?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"Gate 0 实时审计 · G10 防克隆指纹"}),e.jsx("span",{className:"shw-card-sub",children:"实时采样"})]}),e.jsxs("div",{className:`shw-stamp ${k.pass?"":"fail"}`,"data-testid":"shanghai-gate0-status",children:[e.jsxs("div",{style:{minWidth:0},children:[e.jsx("div",{className:"shw-stamp-title",children:k.pass?"✓ GATE 0 PASS":"✕ GATE 0 FAIL"}),e.jsxs("div",{style:{fontSize:10.5,opacity:.88,marginTop:2,wordBreak:"break-word"},children:[S.bespokeId," · ",u,"° · ",p]})]}),e.jsx("span",{style:{fontSize:10.5,fontWeight:700,whiteSpace:"nowrap",fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace"},children:S.massProducedMunicipal?"市政标准件":"G10 独模"})]}),e.jsxs("div",{className:"shw-metric-list",children:[e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"色板数"}),e.jsxs("span",{className:`shw-metric-val ${k.uniqueColorCount<=k.maxAllowedColors?"ok":"warn"}`,children:[k.uniqueColorCount," / ",k.maxAllowedColors," 色"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"外死黑边"}),e.jsxs("span",{className:`shw-metric-val ${k.deadBlackOutlinePct===0&&k.minOutlineLuma>=36?"ok":"warn"}`,children:[k.deadBlackOutlinePct.toFixed(1),"% (最低 L ="," ",Math.round(k.minOutlineLuma)," >= 36)"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"像素步进"}),e.jsxs("span",{className:`shw-metric-val ${k.nonBinaryAlphaPixels===0?"ok":"warn"}`,children:["1×1 Zero-Mixels · 二值透明 ","{0, 255}"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"挑檐 Soffit AO"}),e.jsxs("span",{className:`shw-metric-val ${k.soffitAoVoxelCount>0?"ok":""}`,children:[k.soffitAoVoxelCount," 体素"]})]}),e.jsxs("div",{className:"shw-metric-row","data-testid":"shanghai-bespoke-geometry-hash",children:[e.jsx("span",{className:"shw-metric-key",children:"geometryHash 指纹"}),e.jsxs("span",{className:"shw-metric-val ok",children:[e.jsx("span",{className:"shw-hash-inline",children:Oe}),e.jsxs("span",{style:{display:"block",fontSize:10,color:"#9ff6c6",fontWeight:500},children:["全库 ",ce,"/",I.length," 唯一",S.massProducedMunicipal?" · 市政可沿街排布":" · 禁止克隆复用"]})]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"缓存渲染耗时"}),e.jsxs("span",{className:"shw-metric-val ok",children:[k.cachedDrawMs.toFixed(3)," ms"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"真实物理尺寸"}),e.jsxs("span",{className:"shw-metric-val",children:[Q(S.dimensionsMeters)," (",ks,"×人高)"]})]}),e.jsxs("div",{className:"shw-metric-row",children:[e.jsx("span",{className:"shw-metric-key",children:"1:1 像素规格"}),e.jsxs("span",{className:"shw-metric-val",children:["精灵 ",k.widthPx,"×",k.heightPx,"px · 有效"," ",k.visiblePixels,"px"]})]})]})]}),e.jsxs("div",{className:"shw-card",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"实渲染色板与 BT.601 亮度 (L)"}),e.jsxs("span",{className:"shw-card-sub",children:[k.paletteHexes.length," / ",k.maxAllowedColors," 色"]})]}),e.jsx("div",{className:"shw-swatch-grid",children:k.paletteHexes.map((s,t)=>{const i=k.paletteLumas[t]??0;return e.jsxs("div",{className:"shw-swatch-cell",title:`${s} · BT.601 L = ${i.toFixed(1)}`,children:[e.jsx("span",{className:"shw-swatch-box",style:{background:s}}),e.jsxs("span",{className:"shw-swatch-luma",children:["L",Math.round(i)]})]},`${s}-${t}`)})})]}),e.jsxs("div",{className:"shw-card","data-testid":"shanghai-dossier-panel",children:[e.jsxs("div",{className:"shw-card-head",children:[e.jsx("span",{children:"实景调研出处与逐条还原核对表"}),e.jsx("span",{className:"shw-card-sub",children:"G9 溯源"})]}),e.jsxs("div",{className:"shw-dossier-meta",children:[e.jsxs("div",{className:"shw-dossier-addr",children:["📍 ",S.addressOrLocationZh]}),e.jsx("div",{className:"shw-dossier-district",children:J.districtZh}),e.jsxs("div",{className:"shw-dossier-submeta",children:[e.jsx("span",{className:"shw-badge",style:{color:q.color,background:q.bg,borderColor:q.border,whiteSpace:"normal"},children:q.label}),e.jsxs("span",{className:"shw-badge",style:{color:"#a8d8ff",background:"#101924",borderColor:"#2a3b4a"},children:["调研基准 ",J.researchedAt]})]}),S.roadSignRule&&e.jsxs("div",{style:{fontSize:10.5,color:"#c6dce8",lineHeight:1.45,paddingTop:4,borderTop:"1px dashed rgba(148, 174, 194, 0.2)"},children:["国标 ",e.jsx("strong",{style:{color:"#f4e8d2"},children:S.roadSignRule.standardCode})," · ",S.roadSignRule.roadNameZh," (",S.roadSignRule.roadNamePinyin,")"," · ","门牌 ",S.roadSignRule.houseNumberRange]}),S.trashRule&&e.jsxs("div",{style:{paddingTop:4,borderTop:"1px dashed rgba(148, 174, 194, 0.2)"},children:[e.jsxs("div",{style:{fontSize:10.5,color:"#c6dce8",marginBottom:4},children:["标准 ",e.jsx("strong",{style:{color:"#f4e8d2"},children:S.trashRule.standardCode})]}),e.jsx("div",{className:"shw-trash-chips",children:S.trashRule.categories.map(s=>{const t=Qs[s];return e.jsxs("span",{className:"shw-trash-chip",children:[e.jsx("span",{className:"shw-trash-dot",style:{background:t.swatch}}),e.jsx("span",{children:t.label})]},s)})})]})]}),e.jsxs("div",{className:"shw-dossier-subhead",children:[e.jsx("span",{children:"逐条还原核对表"}),e.jsxs("span",{className:"shw-card-sub",children:[S.fidelityChecklistZh.length," 项"]})]}),e.jsx("ul",{className:"shw-detail-list",children:S.fidelityChecklistZh.map((s,t)=>e.jsxs("li",{className:"shw-detail-item",children:[e.jsx("span",{style:{color:"#9ff6c6",flexShrink:0,fontWeight:700},children:"✓"}),e.jsx("span",{style:{overflowWrap:"anywhere",wordBreak:"break-word"},children:s})]},t))}),e.jsxs("div",{className:"shw-dossier-subhead",children:[e.jsx("span",{children:"实景调研出处 (Sources)"}),e.jsxs("span",{className:"shw-card-sub",children:[S.sources.length," 条"]})]}),e.jsx("div",{className:"shw-source-list",children:S.sources.map((s,t)=>e.jsxs("div",{className:"shw-source-card",children:[ea(s.url)?e.jsxs("a",{href:s.url,target:"_blank",rel:"noopener noreferrer",className:"shw-source-link",children:[e.jsx("span",{className:"shw-source-domain",children:s.domain}),e.jsxs("span",{children:[s.title," ↗"]})]}):e.jsxs("div",{className:"shw-source-link",children:[e.jsx("span",{className:"shw-source-domain",children:s.domain}),e.jsx("span",{children:s.title})]}),e.jsx("div",{className:"shw-source-fact",children:s.factExtractedZh})]},`${s.domain}-${t}`))}),e.jsxs("div",{className:"shw-unknowns-box","data-testid":"shanghai-dossier-unknowns",children:[e.jsxs("div",{className:"shw-unknowns-head",children:[e.jsx("span",{children:"⚠ 待实地补采/核验项 (诚实披露)"}),e.jsxs("span",{style:{fontSize:10,color:"#f3c373",fontWeight:600},children:[S.unknownsToFieldCheckZh.length," 项"]})]}),e.jsx("ul",{className:"shw-unknowns-list",children:S.unknownsToFieldCheckZh.map((s,t)=>e.jsxs("li",{className:"shw-unknowns-item",children:[e.jsx("span",{style:{color:"#f5b44a",flexShrink:0},children:"•"}),e.jsx("span",{children:s})]},t))}),J.globalUnknownsToFieldCheckZh.length>0&&e.jsxs("div",{className:"shw-unknowns-divider",children:[e.jsxs("div",{style:{fontSize:10,fontWeight:650,color:"#f0c06e"},children:["街区级待补采项 (",J.globalUnknownsToFieldCheckZh.length," 项)"]}),e.jsx("ul",{className:"shw-unknowns-list",children:J.globalUnknownsToFieldCheckZh.map((s,t)=>e.jsxs("li",{className:"shw-unknowns-item",style:{opacity:.9},children:[e.jsx("span",{style:{color:"#f5b44a",flexShrink:0},children:"◦"}),e.jsx("span",{children:s})]},t))})]})]})]})]}):null})]})]})};export{ya as ShanghaiAssetWorkbench};
