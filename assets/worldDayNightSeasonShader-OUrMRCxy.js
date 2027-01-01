var _t=Object.defineProperty;var St=(h,e,t)=>e in h?_t(h,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):h[e]=t;var g=(h,e,t)=>St(h,typeof e!="symbol"?e+"":e,t);const gt=[4,9,23],ft=.89,it=.17,mt=.915,dt=.86,vt=.99,Nt=4.35,wt={rgb:gt,alpha:ft},xt=`#version 300 es
precision highp float;
uniform vec4 lights[32];
uniform vec2 size;
out vec2 delta;
flat out float clear;
void main(){
  // Clip to each emitter. Empty space incurs no per-light pixel work.
  vec4 light=lights[gl_InstanceID];
  delta=vec2((gl_VertexID&1)==1?1.0:-1.0,gl_VertexID>=2?1.0:-1.0);
  vec2 p=(light.xy+delta*abs(light.zw))/size;
  gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);
  clear=light.z<0.?${mt}:light.w<0.?${vt}:${dt};
}`,Mt=`#version 300 es
precision highp float;
in vec2 delta;
flat in float clear;
out vec4 colour;
void main(){
  float illumination=1.-smoothstep(${it},1.,length(delta));
  colour=vec4(0.,0.,0.,clear*illumination);
}`;function Et(h){const e=Math.min(1,Math.max(0,(h-it)/(1-it)));return 1-e*e*(3-2*e)}const Tt=(h,e)=>h<0?mt:e<0?vt:dt;class Ct{constructor(){g(this,"count",0);g(this,"panes",[]);g(this,"cover",[])}reset(){this.count=0,this.cover.length=0}block(e,t,s,o,a,i){const n=this.cover;n.push(i);for(let l=0;l<i;l++)n.push(o[l]*e.a,a[l]*e.d);for(let l=0;l<i;l++){const r=(l+1)%i;n.push(4,t[l]*e.a,s[l]*e.d,t[r]*e.a,s[r]*e.d,o[r]*e.a,a[r]*e.d,o[l]*e.a,a[l]*e.d)}}add(e,t,s,o,a,i){if(o<=0||a<=0)return;const n=this.count++,l=this.panes[n]??(this.panes[n]={mask:e,x:t,y:s,w:o,h:a,alpha:i});l.mask=e,l.x=t,l.y=s,l.w=o,l.h=a,l.alpha=i}}class It{constructor(){g(this,"surface");g(this,"stamp");g(this,"points",new Float32Array(128));g(this,"used",-1);g(this,"n",0);g(this,"changed",!1);g(this,"kx",1);g(this,"ky",1);g(this,"w",0);g(this,"h",0);g(this,"planes",[]);g(this,"apertures",new Ct);g(this,"spill")}begin(e,t){const s=Math.min(.3334,384/Math.max(1,e,t)),o=Math.min(384,Math.max(1,Math.ceil(e*s))),a=Math.min(384,Math.max(1,Math.ceil(t*s)));this.changed=this.w!==o||this.h!==a,this.w=o,this.h=a,this.kx=o/e,this.ky=a/t,this.n=0}add(e,t,s,o){const a=Math.round(e*this.kx*4)*.25,i=Math.round(t*this.ky*4)*.25,n=Math.round(s*this.kx*4)*.25,l=Math.round(o*this.ky*4)*.25;if(!n||!l||a+Math.abs(n)<=0||i+Math.abs(l)<=0||a-Math.abs(n)>=this.w||i-Math.abs(l)>=this.h)return;const r=this.n++*4;if(r===this.points.length){const f=new Float32Array(2*r);f.set(this.points),this.points=f}const c=this.points;(c[r]!==a||c[r+1]!==i||c[r+2]!==n||c[r+3]!==l)&&(this.changed=!0,c[r]=a,c[r+1]=i,c[r+2]=n,c[r+3]=l)}raster(e){if(!this.stamp){const t=document.createElement("canvas");t.width=t.height=128;const s=t.getContext("2d");if(!s)return!1;const o=s.createRadialGradient(64,64,0,64,64,64);for(let a=0;a<=32;a++)o.addColorStop(a/32,"rgba(0,0,0,"+Et(a/32)+")");s.fillStyle=o,s.fillRect(0,0,128,128),this.stamp=t}e.save(),e.globalCompositeOperation="copy",e.fillStyle="rgba("+gt.join(",")+","+ft+")",e.fillRect(0,0,this.w,this.h),e.globalCompositeOperation="destination-out";for(let t=0;t<this.n*4;t+=4){const s=this.points,o=Math.abs(s[t+2]),a=Math.abs(s[t+3]);e.globalAlpha=Tt(s[t+2],s[t+3]),e.drawImage(this.stamp,s[t]-o,s[t+1]-a,o*2,a*2)}return e.restore(),!0}syncPlanes(e){const t=(e==null?void 0:e.length)??0;this.planes.length!==t&&(this.planes.length=t,this.changed=!0);for(let s=0;s<t;s++){const o=Math.round(e[s]*(s%2?this.ky:this.kx)*4)*.25;this.planes[s]!==o&&(this.planes[s]=o,this.changed=!0)}}moonlight(e){const t=this.planes;if(t.length){e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=.52,e.fillStyle="#000",e.beginPath();for(let s=0;s+7<t.length;s+=8)e.moveTo(t[s],t[s+1]),e.lineTo(t[s+2],t[s+3]),e.lineTo(t[s+4],t[s+5]),e.lineTo(t[s+6],t[s+7]),e.closePath();e.fill(),e.restore()}}syncGlass(e){const t=this.apertures,s=(e==null?void 0:e.count)??0,o=e==null?void 0:e.cover,a=(o==null?void 0:o.length)??0;(t.count!==s||t.cover.length!==a)&&(this.changed=!0),t.count=0,t.cover.length=a;for(let i=0;i<a;i++){const n=o[i];t.cover[i]!==n&&(this.changed=!0,t.cover[i]=n)}for(let i=0;i<s;i++){const n=e.panes[i],l=t.panes[i],r=n.x*this.kx,c=n.y*this.ky,f=n.w*this.kx,m=n.h*this.ky;(!l||l.mask!==n.mask||l.x!==r||l.y!==c||l.w!==f||l.h!==m||l.alpha!==n.alpha)&&(this.changed=!0),t.add(n.mask,r,c,f,m,n.alpha)}}glass(e){const t=this.apertures;if(t.count){e.save(),e.globalCompositeOperation="source-over",e.imageSmoothingEnabled=!0;for(let s=0;s<t.count;s++){const o=t.panes[s];e.globalAlpha=o.alpha,e.drawImage(o.mask,o.x,o.y,o.w,o.h)}e.restore()}}expose(e){if(!this.planes.length&&!this.apertures.count)return;const t=this.spill??(this.spill=document.createElement("canvas").getContext("2d")??void 0);if(!t)return;const s=t.canvas;s.width!==this.w||s.height!==this.h?(s.width=this.w,s.height=this.h):t.clearRect(0,0,this.w,this.h),this.moonlight(t),this.glass(t);const o=this.apertures.cover;if(o.length){t.save(),t.scale(this.kx,this.ky),t.globalCompositeOperation="destination-out",t.fillStyle=t.strokeStyle="#000",t.lineWidth=1.2/Math.max(this.kx,this.ky);for(let a=0;a<o.length;){const i=o[a++],n=a+i*2;for(t.beginPath(),t.moveTo(o[a],o[a+1]),a+=2;a<n;a+=2)t.lineTo(o[a],o[a+1]);t.closePath(),t.fill(),t.stroke()}t.restore()}e.save(),e.globalCompositeOperation="destination-out",e.drawImage(s,0,0),e.restore()}image(e,t,s){var i;if(this.syncGlass(s),this.syncPlanes(t),!this.surface){if(typeof document>"u")return;this.surface=document.createElement("canvas").getContext("2d")??void 0}const o=this.surface;if(!o)return;const a=o.canvas;if((a.width!==this.w||a.height!==this.h)&&(a.width=this.w,a.height=this.h,this.changed=!0),this.changed||this.n!==this.used||(i=o.isContextLost)!=null&&i.call(o)){if(!(this.n>1&&(e!=null&&e.paintStreetMask(o,this.points,this.n)))&&!this.raster(o))return;this.expose(o),this.used=this.n,this.changed=!1}return a}}const v=(h,e,t)=>h<e?e:h>t?t:h,u=(h,e,t)=>h+(e-h)*t;function C(h,e,t){const s=v((t-h)/Math.max(1e-5,e-h),0,1);return s*s*(3-2*s)}function ct(h){const e=h>>>0,t=Math.imul(e,747796405)+2891336453>>>0,s=Math.imul((t>>>(t>>>28)+4^t)>>>0,277803737)>>>0;return(s>>>22^s)>>>0}function j(h,e){const t=Math.floor(h)|0,s=Math.floor(e)|0;return(ct((t>>>0)+ct((s>>>0^2654435769)>>>0)>>>0)>>>8)*(1/16777216)}function Z(h,e){const t=Math.floor(h),s=Math.floor(e),o=h-t,a=e-s,i=o*o*(3-2*o),n=a*a*(3-2*a),l=j(t,s),r=j(t+1,s),c=j(t,s+1),f=j(t+1,s+1);return u(u(l,r,i),u(c,f,i),n)}function pt(h,e){const t=Math.floor(h*.5)*2,s=Math.floor(e*.5)*2,o=Z(t*.0024,s*.0024),a=Z(t*.0062+11.3,s*.0062-7.1);return v(o*.72+a*.28,0,1)}const Lt=[0/16,8/16,2/16,10/16,12/16,4/16,14/16,6/16,3/16,11/16,1/16,9/16,15/16,7/16,13/16,5/16];function Pt(h,e){const t=Math.floor(h*.5)&3,s=Math.floor(e*.5)&3;return Lt[s<<2|t]}function Vt(h,e,t){const s=e==="niseko"||e==="school"||e==="wilds"||e==="lujiazui",o=s?.5:e==="jingan"?.74:.02,a=s?1.05:e==="jingan"?1.35:1;let i=o,n=a;if((t==null?void 0:t.dayPhase)!==void 0)i=(t.dayPhase%1+1)%1;else if(t!=null&&t.autoCycle){const d=Math.max(0,h-2.5)*(t.cycleSpeed??1);i=((o+d/56)%1+1)%1}if((t==null?void 0:t.seasonPhase)!==void 0)n=(t.seasonPhase%4+4)%4;else if(t!=null&&t.autoCycle){const d=Math.max(0,h-2.5)*(t.cycleSpeed??1);n=((a+d/64)%4+4)%4}const l=-Math.cos(i*Math.PI*2),r=v(C(-.18,.45,l),0,1),c=v((1-r)*.58,0,.62),f=Math.floor((n%4+4)%4),m=f===0?"spring":f===1?"summer":f===2?"autumn":"winter",p=r>=.96&&n>=.85&&n<=1.22;return{dayPhase:i,seasonPhase:n,seasonName:m,solarIlluminance:r,ambientDarkness:c,isNeutralDaylightSummer:p}}function Dt(h,e,t){const s=pt(h,e),o=((t+(s-.5)*.28)%4+4)%4;return o<1.3?0:o<2.55?v((o-1.3)/1.25*1.02,0,1.05):o<3.6?v(1.05+(o-2.55)/.55*.4,1.05,1.45):v((1-(o-3.6)/.4)*1.4,0,1.4)}const ut=`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  const vec2 VERTS[6] = vec2[6](
    vec2(-1.0, -1.0),
    vec2( 1.0, -1.0),
    vec2(-1.0,  1.0),
    vec2(-1.0,  1.0),
    vec2( 1.0, -1.0),
    vec2( 1.0,  1.0)
  );
  vec2 pos = VERTS[gl_VertexID];
  v_uv = vec2(pos.x * 0.5 + 0.5, 0.5 - pos.y * 0.5);
  gl_Position = vec4(pos, 0.0, 1.0);
}
`,At=`#version 300 es
precision highp float;
precision highp int;

uniform sampler2D u_sceneTex;
uniform vec2 u_camOffset;
uniform vec2 u_viewWorldSize;
uniform float u_dayPhase;
uniform float u_seasonPhase;
uniform float u_dayNightStrength;
uniform float u_seasonStrength;
uniform int u_lightCount;
uniform vec4 u_lights[16];      // (worldX, worldY, radius, alphaPower)
uniform vec3 u_lightColors[16]; // RGB [0..1]

in vec2 v_uv;
out vec4 fragColor;

uint pcgHash(uint v) {
  uint state = v * 747796405u + 2891336453u;
  uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
  return (word >> 22u) ^ word;
}

float hash12(vec2 p) {
  uvec2 q = uvec2(ivec2(floor(p)));
  return float(pcgHash(q.x + pcgHash(q.y ^ 0x9e3779b9u)) >> 8u) * (1.0 / 16777216.0);
}

float valueNoise2D(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm2D(vec2 worldPos) {
  vec2 q = floor(worldPos * 0.5) * 2.0;
  float n1 = valueNoise2D(q * 0.0024);
  float n2 = valueNoise2D(q * 0.0062 + vec2(11.3, -7.1));
  return clamp(n1 * 0.72 + n2 * 0.28, 0.0, 1.0);
}

float bayer4x4(vec2 worldPos) {
  ivec2 g = ivec2(floor(worldPos * 0.5)) & 3;
  int idx = (g.y << 2) | g.x;
  const float M[16] = float[16](
     0.0/16.0,  8.0/16.0,  2.0/16.0, 10.0/16.0,
    12.0/16.0,  4.0/16.0, 14.0/16.0,  6.0/16.0,
     3.0/16.0, 11.0/16.0,  1.0/16.0,  9.0/16.0,
    15.0/16.0,  7.0/16.0, 13.0/16.0,  5.0/16.0
  );
  return M[idx];
}

void main() {
  vec4 src = texture(u_sceneTex, v_uv);
  vec3 col = src.rgb;
  vec2 worldPos = u_camOffset + v_uv * u_viewWorldSize;
  float noiseVal = fbm2D(worldPos);
  float bayer = bayer4x4(worldPos);

  // 1. Spatial-Noise Biome Seasonal Transition ("季节遍地" Shader — coherent 0.28 biome spread, zero neon RGB guessing!)
  if (u_seasonStrength > 0.001) {
    float greenExcess = col.g - max(col.r, col.b);
    float warmLeafExcess = min(col.r, col.g) - col.b;
    float organicChlorophyll = smoothstep(-0.015, 0.055, col.r - col.b);
    float vegMask = (smoothstep(0.035, 0.14, greenExcess) + 0.30 * smoothstep(0.09, 0.22, warmLeafExcess) * step(col.b + 0.06, col.g)) * organicChlorophyll;
    vegMask = clamp(vegMask, 0.0, 1.0) * u_seasonStrength;

    if (vegMask > 0.01) {
      float localS = mod(u_seasonPhase + (noiseVal - 0.5) * 0.28 + 4.0, 4.0);
      float luma = dot(col, vec3(0.299, 0.587, 0.114));

      vec3 springCol = vec3(col.r * 0.92 + 0.03, min(1.0, col.g * 1.08 + 0.02), col.b * 0.94);
      vec3 summerCol = col;

      float maplePatch = smoothstep(0.34, 0.68, valueNoise2D(floor(worldPos * 0.5) * 0.012 + vec2(3.7, 9.2)));
      vec3 ginkgoGold = vec3(1.22, 0.92, 0.40) * luma + vec3(0.06, 0.03, 0.0);
      vec3 mapleCrimson = vec3(1.28, 0.52, 0.34) * luma + vec3(0.07, 0.01, 0.01);
      vec3 autumnCol = clamp(mix(ginkgoGold, mapleCrimson, maplePatch), 0.0, 1.0);

      // Smooth wind-swept alpine snow drifts (subtle soft edge, ZERO coarse screen-door dot grid!)
      vec3 coldSage = mix(vec3(luma), col, 0.36) * vec3(0.84, 0.93, 1.05);
      float driftNoise = valueNoise2D(floor(worldPos * 0.5) * 0.026 + vec2(-5.4, 14.1));
      float snowField = noiseVal * 0.54 + driftNoise * 0.46 + (luma - 0.38) * 0.35;
      float snowMask = smoothstep(0.44 + (bayer - 0.5) * 0.06, 0.58 + (bayer - 0.5) * 0.06, snowField);
      vec3 snowRime = vec3(0.87, 0.92, 0.98) * (0.74 + 0.26 * luma);
      vec3 winterCol = mix(coldSage, snowRime, snowMask);

      vec3 targetSeason = summerCol;
      if (localS < 1.0) {
        targetSeason = mix(springCol, summerCol, smoothstep(0.15, 0.85, localS));
      } else if (localS < 2.0) {
        targetSeason = mix(summerCol, autumnCol, smoothstep(0.18, 0.86, localS - 1.0));
      } else if (localS < 3.0) {
        targetSeason = mix(autumnCol, winterCol, smoothstep(0.18, 0.86, localS - 2.0));
      } else {
        targetSeason = mix(winterCol, springCol, smoothstep(0.18, 0.88, localS - 3.0));
      }
      col = mix(col, targetSeason, vegMask);
    }
  }

  // 2. Clean Day-Night Kelvin Sky & Smooth Stepped Firelight / Lantern Illumination (ZERO screen-door dots, ZERO neon red-car bug!)
  if (u_dayNightStrength > 0.001) {
    float sunAlt = -cos(u_dayPhase * 6.2831853);
    float dayFactor = smoothstep(-0.22, 0.42, sunAlt);
    float twilightFactor = exp(-pow(sunAlt / 0.34, 2.0));

    vec3 nightTint = vec3(0.38, 0.46, 0.68);
    vec3 sunsetTint = vec3(1.06, 0.80, 0.66);
    vec3 skyTint = mix(nightTint, vec3(1.0), dayFactor);
    skyTint = mix(skyTint, sunsetTint, twilightFactor * 0.54);

    vec3 lightAccum = vec3(0.0);
    for (int i = 0; i < 16; i++) {
      if (i >= u_lightCount) break;
      vec4 L = u_lights[i];
      vec2 d = (worldPos - L.xy) * vec2(1.0, 1.32);
      float dist = length(d);
      if (dist < L.z) {
        float u = 1.0 - dist / L.z;
        float smoothFall = u * u * (3.0 - 2.0 * u) * L.w;
        float stepped = floor(smoothFall * 14.0 + (bayer - 0.5) * 0.25) / 14.0;
        lightAccum += u_lightColors[i] * max(0.0, stepped);
      }
    }

    vec3 compressedLight = lightAccum / (vec3(1.0) + 0.68 * lightAccum);
    float nightMask = (1.0 - dayFactor) * u_dayNightStrength;
    float localWarmPunch = clamp(dot(compressedLight, vec3(0.55, 0.35, 0.15)) * 1.65, 0.0, 0.88) * nightMask;
    vec3 localSky = mix(mix(vec3(1.0), skyTint, u_dayNightStrength), vec3(0.95, 0.90, 0.82), localWarmPunch);
    // Multiplicative surface illumination (col * ...) so dark outlines/boots stay dark instead of turning milky-gray!
    vec3 litCol = col * localSky + compressedLight * (0.20 + 0.62 * nightMask) * (col * 0.82 + 0.12);
    col = clamp(litCol, 0.0, 1.0);
  }

  fragColor = vec4(col, src.a);
}
`,kt=`#version 300 es
precision highp float;

uniform vec2 u_camOffset;
uniform vec2 u_viewWorldSize;
uniform float u_dayPhase;
uniform float u_dayNightStrength;
uniform int u_lightCount;
uniform vec4 u_lights[8];
uniform vec3 u_lightColors[8];

in vec2 v_uv;
out vec4 fragColor;

void main() {
  float sunAlt = -cos(u_dayPhase * 6.2831853);
  float dayFactor = smoothstep(-0.22, 0.42, sunAlt);
  float twilightFactor = exp(-pow(sunAlt / 0.34, 2.0));
  float nightMask = (1.0 - dayFactor) * u_dayNightStrength;

  vec2 worldPos = u_camOffset + v_uv * u_viewWorldSize;

  vec3 lightAccum = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    if (i >= u_lightCount) break;
    vec4 L = u_lights[i];
    vec2 d = (worldPos - L.xy) * vec2(1.0, 1.32);
    float dist = length(d);
    if (dist < L.z) {
      float u = 1.0 - dist / L.z;
      float smoothFall = u * u * (3.0 - 2.0 * u) * L.w;
      float stepped = floor(smoothFall * 12.0) / 12.0;
      lightAccum += u_lightColors[i] * max(0.0, stepped);
    }
  }

  vec3 comp = lightAccum / (vec3(1.0) + 0.72 * lightAccum);
  float reveal = clamp(dot(comp, vec3(0.50, 0.35, 0.15)) * 1.55, 0.0, 0.92);

  // Dusk golden-violet tint -> Midnight deep indigo veil punched open by warm ground firelight/lantern pools!
  vec3 nightVeil = vec3(0.07, 0.10, 0.20);
  vec3 duskVeil = vec3(0.24, 0.13, 0.16);
  vec3 veilRgb = mix(nightVeil, duskVeil, clamp(twilightFactor * 0.85, 0.0, 1.0));
  float veilAlpha = clamp((nightMask * 0.56 + twilightFactor * 0.14 * u_dayNightStrength) * (1.0 - reveal), 0.0, 0.64);

  // Warm golden ground pool where physical fire/lantern hits the floor (premultiplied RGBA for direct GPU composite!)
  float glowAlpha = clamp(reveal * (0.22 + 0.34 * nightMask), 0.0, 0.48);
  float outAlpha = clamp(veilAlpha + glowAlpha * 0.65, 0.0, 0.68);
  vec3 premulRgb = clamp(veilRgb * veilAlpha + comp * glowAlpha, 0.0, 1.0);

  fragColor = vec4(premulRgb, outAlpha);
}
`;function st(h){return h/(1+.68*h)}function bt(h,e,t,s){const o=v(s.dayNightStrength??1,0,1),a=v(s.seasonStrength??1,0,1);if(o<=.001&&a<=.001)return;const i=-Math.cos(s.dayPhase*Math.PI*2),n=C(-.22,.42,i),l=Math.exp(-Math.pow(i/.34,2)),r=u(u(.38,1,n),1.06,l*.54),c=u(u(.46,1,n),.8,l*.54),f=u(u(.68,1,n),.66,l*.54),m=(1-n)*o,p=u(1,r,o),d=u(1,c,o),k=u(1,f,o),E=(s.lights??[]).filter(P=>P.alpha>.02&&P.radius>8).slice(0,16);for(let P=0;P<t;P++){const J=(P+.5)/t,b=s.camTop+J*s.worldViewH;for(let T=0;T<e;T++){const _=(P*e+T)*4;if(h[_+3]===0)continue;let S=h[_]/255,w=h[_+1]/255,y=h[_+2]/255;const W=(T+.5)/e,G=s.camLeft+W*s.worldViewW,at=pt(G,b),nt=Pt(G,b);if(a>.001){const q=w-Math.max(S,y),X=Math.min(S,w)-y,$=C(-.015,.055,S-y),R=v((C(.035,.14,q)+(w>=y+.06?.3*C(.09,.22,X):0))*$,0,1)*a;if(R>.01){const A=((s.seasonPhase+(at-.5)*.28)%4+4)%4,M=.299*S+.587*w+.114*y,I=S*.92+.03,K=Math.min(1,w*1.08+.02),Y=y*.94,F=C(.34,.68,Z(Math.floor(G*.5)*.012+3.7,Math.floor(b*.5)*.012+9.2)),V=v(u(1.22*M+.06,1.28*M+.07,F),0,1),D=v(u(.92*M+.03,.52*M+.01,F),0,1),L=v(u(.4*M,.34*M+.01,F),0,1),Q=Z(Math.floor(G*.5)*.026-5.4,Math.floor(b*.5)*.026+14.1),tt=at*.54+Q*.46+(M-.38)*.35,B=(nt-.5)*.06,N=C(.44+B,.58+B,tt),et=u(M,S,.36)*.84,U=u(M,w,.36)*.93,yt=u(M,y,.36)*1.05,ot=.74+.26*M,lt=u(et,.87*ot,N),rt=u(U,.92*ot,N),ht=u(yt,.98*ot,N);let O=S,z=w,H=y;if(A<1){const x=C(.15,.85,A);O=u(I,S,x),z=u(K,w,x),H=u(Y,y,x)}else if(A<2){const x=C(.18,.86,A-1);O=u(S,V,x),z=u(w,D,x),H=u(y,L,x)}else if(A<3){const x=C(.18,.86,A-2);O=u(V,lt,x),z=u(D,rt,x),H=u(L,ht,x)}else{const x=C(.18,.88,A-3);O=u(lt,I,x),z=u(rt,K,x),H=u(ht,Y,x)}S=u(S,O,R),w=u(w,z,R),y=u(y,H,R)}}if(o>.001){let q=0,X=0,$=0;for(let D=0;D<E.length;D++){const L=E[D],Q=G-L.x,tt=(b-L.y)*1.32,B=Math.hypot(Q,tt);if(B<L.radius){const N=1-B/L.radius,et=N*N*(3-2*N)*L.alpha,U=Math.floor(et*14+(nt-.5)*.25)/14;U>0&&(q+=L.r/255*U,X+=L.g/255*U,$+=L.b/255*U)}}const R=st(q),A=st(X),M=st($),I=v((R*.55+A*.35+M*.15)*1.65,0,.88)*m,K=p+(.95-p)*I,Y=d+(.9-d)*I,F=k+(.82-k)*I,V=.2+.62*m;S=v(S*K+R*V*(S*.82+.12),0,1),w=v(w*Y+A*V*(w*.82+.12),0,1),y=v(y*F+M*V*(y*.82+.12),0,1)}h[_]=Math.round(S*255),h[_+1]=Math.round(w*255),h[_+2]=Math.round(y*255)}}}class Ut{constructor(){g(this,"glCanvas",null);g(this,"gl",null);g(this,"program",null);g(this,"streetProgram",null);g(this,"streetSize",null);g(this,"streetLights",null);g(this,"overlayProgram",null);g(this,"tex",null);g(this,"vao",null);g(this,"initAttempted",!1);g(this,"uniforms",{});g(this,"overlayUniforms",{});g(this,"lightVec4",new Float32Array(64));g(this,"lightVec3",new Float32Array(48));g(this,"ovLightVec4",new Float32Array(32));g(this,"ovLightVec3",new Float32Array(24));g(this,"overlayBakedCanvas",null);g(this,"overlayCacheSig","")}get isUsingWebGL2(){return this.ensureInitialized(16,16),this.gl!==null&&this.program!==null}ensureInitialized(e,t){if(!(typeof document>"u")){if(!this.initAttempted){this.initAttempted=!0;const s=document.createElement("canvas");s.width=Math.max(16,e),s.height=Math.max(16,t);const o=s.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1});if(!o)return;const a=(m,p)=>{const d=o.createShader(m);return d?(o.shaderSource(d,p),o.compileShader(d),o.getShaderParameter(d,o.COMPILE_STATUS)?d:(o.deleteShader(d),null)):null},i=(m,p)=>{const d=a(o.VERTEX_SHADER,m),k=a(o.FRAGMENT_SHADER,p);if(!d||!k)return null;const E=o.createProgram();return E?(o.attachShader(E,d),o.attachShader(E,k),o.linkProgram(E),o.deleteShader(d),o.deleteShader(k),o.getProgramParameter(E,o.LINK_STATUS)?E:(o.deleteProgram(E),null)):null},n=i(ut,At);if(!n)return;const l=i(ut,kt),r=o.createTexture();o.bindTexture(o.TEXTURE_2D,r),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE);const c=o.createVertexArray();this.glCanvas=s,this.gl=o,this.program=n,this.overlayProgram=l;const f=this.streetProgram=i(xt,Mt);f&&(this.streetSize=o.getUniformLocation(f,"size"),this.streetLights=o.getUniformLocation(f,"lights[0]")),this.tex=r,this.vao=c,this.uniforms={u_sceneTex:o.getUniformLocation(n,"u_sceneTex"),u_camOffset:o.getUniformLocation(n,"u_camOffset"),u_viewWorldSize:o.getUniformLocation(n,"u_viewWorldSize"),u_dayPhase:o.getUniformLocation(n,"u_dayPhase"),u_seasonPhase:o.getUniformLocation(n,"u_seasonPhase"),u_dayNightStrength:o.getUniformLocation(n,"u_dayNightStrength"),u_seasonStrength:o.getUniformLocation(n,"u_seasonStrength"),u_lightCount:o.getUniformLocation(n,"u_lightCount"),u_lights:o.getUniformLocation(n,"u_lights[0]"),u_lightColors:o.getUniformLocation(n,"u_lightColors[0]")},l&&(this.overlayUniforms={u_camOffset:o.getUniformLocation(l,"u_camOffset"),u_viewWorldSize:o.getUniformLocation(l,"u_viewWorldSize"),u_dayPhase:o.getUniformLocation(l,"u_dayPhase"),u_dayNightStrength:o.getUniformLocation(l,"u_dayNightStrength"),u_lightCount:o.getUniformLocation(l,"u_lightCount"),u_lights:o.getUniformLocation(l,"u_lights[0]"),u_lightColors:o.getUniformLocation(l,"u_lightColors[0]")})}this.glCanvas&&this.gl&&(this.glCanvas.width!==e||this.glCanvas.height!==t)&&(this.glCanvas.width=e,this.glCanvas.height=t)}}compositeGroundLightOverlay(e,t){const s=v(t.dayNightStrength??1,0,1);if(s<=.005)return!1;const o=-Math.cos(t.dayPhase*Math.PI*2),a=C(-.22,.42,o),i=Math.exp(-Math.pow(o/.34,2));if(a>=.96&&i<.08)return!1;const n=v(Math.round(t.worldViewW*.25),64,384),l=v(Math.round(t.worldViewH*.25),64,384);this.ensureInitialized(n,l);const r=this.gl,c=this.overlayProgram,f=this.glCanvas;if(!r||!c||!f)return!1;const m=t.lights??[];let p=0,d=2166136261;for(let T=0;T<m.length&&p<8;T++){const _=m[T];if(_.alpha<=.03||_.radius<=12||_.sourceKind==="fill")continue;const S=Math.round(_.x*.25)*4,w=Math.round(_.y*.25)*4,y=Math.round(_.radius*.25)*4,W=Math.round(_.alpha*24)/24;this.ovLightVec4[p*4]=S,this.ovLightVec4[p*4+1]=w,this.ovLightVec4[p*4+2]=y,this.ovLightVec4[p*4+3]=W,this.ovLightVec3[p*3]=_.r/255,this.ovLightVec3[p*3+1]=_.g/255,this.ovLightVec3[p*3+2]=_.b/255,d=Math.imul(d^S^w<<11^y<<21,16777619)>>>0,d=Math.imul(d^Math.round(W*255),16777619)>>>0,p++}const k=Math.round(t.camLeft*.25)*4,E=Math.round(t.camTop*.25)*4,P=Math.round(t.dayPhase*240),J=Math.round(s*50),b=`${n}x${l}:${k},${E}:${P}:${J}:${p}:${d}`;if(this.overlayBakedCanvas||(this.overlayBakedCanvas=document.createElement("canvas")),(this.overlayBakedCanvas.width!==n||this.overlayBakedCanvas.height!==l)&&(this.overlayBakedCanvas.width=n,this.overlayBakedCanvas.height=l,this.overlayCacheSig=""),this.overlayCacheSig!==b){r.viewport(0,0,n,l),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.useProgram(c),r.bindVertexArray(this.vao),r.uniform2f(this.overlayUniforms.u_camOffset??null,k,E),r.uniform2f(this.overlayUniforms.u_viewWorldSize??null,t.worldViewW,t.worldViewH),r.uniform1f(this.overlayUniforms.u_dayPhase??null,P/240),r.uniform1f(this.overlayUniforms.u_dayNightStrength??null,s),r.uniform1i(this.overlayUniforms.u_lightCount??null,p),p>0&&(r.uniform4fv(this.overlayUniforms.u_lights??null,this.ovLightVec4),r.uniform3fv(this.overlayUniforms.u_lightColors??null,this.ovLightVec3)),r.drawArrays(r.TRIANGLES,0,6);const T=this.overlayBakedCanvas.getContext("2d");T&&(T.globalCompositeOperation="copy",T.imageSmoothingEnabled=!1,T.drawImage(f,0,0,n,l,0,0,n,l)),this.overlayCacheSig=b}return e.save(),e.imageSmoothingEnabled=!1,e.drawImage(this.overlayBakedCanvas,0,0,n,l,t.camLeft,t.camTop,t.worldViewW,t.worldViewH),e.restore(),!0}applyToCanvas(e,t,s){const o=t.width,a=t.height;if(o<=0||a<=0)return!1;this.ensureInitialized(o,a);const i=this.gl,n=this.program,l=this.glCanvas;if(i&&n&&l&&this.tex){i.viewport(0,0,o,a),i.useProgram(n),i.bindVertexArray(this.vao),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.tex),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,0),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,t),i.uniform1i(this.uniforms.u_sceneTex??null,0),i.uniform2f(this.uniforms.u_camOffset??null,s.camLeft,s.camTop),i.uniform2f(this.uniforms.u_viewWorldSize??null,s.worldViewW,s.worldViewH),i.uniform1f(this.uniforms.u_dayPhase??null,s.dayPhase),i.uniform1f(this.uniforms.u_seasonPhase??null,s.seasonPhase),i.uniform1f(this.uniforms.u_dayNightStrength??null,v(s.dayNightStrength??1,0,1)),i.uniform1f(this.uniforms.u_seasonStrength??null,v(s.seasonStrength??1,0,1));const r=s.lights??[];let c=0;for(let f=0;f<r.length&&c<16;f++){const m=r[f];m.alpha<=.02||m.radius<=8||(this.lightVec4[c*4]=m.x,this.lightVec4[c*4+1]=m.y,this.lightVec4[c*4+2]=m.radius,this.lightVec4[c*4+3]=m.alpha,this.lightVec3[c*3]=m.r/255,this.lightVec3[c*3+1]=m.g/255,this.lightVec3[c*3+2]=m.b/255,c++)}return i.uniform1i(this.uniforms.u_lightCount??null,c),c>0&&(i.uniform4fv(this.uniforms.u_lights??null,this.lightVec4),i.uniform3fv(this.uniforms.u_lightColors??null,this.lightVec3)),i.drawArrays(i.TRIANGLES,0,6),e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="copy",e.imageSmoothingEnabled=!1,e.drawImage(l,0,0),e.restore(),!0}if(typeof e.getImageData=="function"&&typeof e.putImageData=="function"){const r=e.getImageData(0,0,o,a);return bt(r.data,o,a,s),e.putImageData(r,0,0),!0}return!1}paintStreetMask(e,t,s){const{width:o,height:a}=e.canvas;this.ensureInitialized(o,a);const i=this.gl,n=this.streetProgram,l=this.glCanvas;if(!i||!n||!l||i.isContextLost())return!1;const{rgb:r,alpha:c}=wt;i.viewport(0,0,o,a),i.clearColor(r[0]*c/255,r[1]*c/255,r[2]*c/255,c),i.clear(i.COLOR_BUFFER_BIT),i.useProgram(n),i.bindVertexArray(this.vao),i.uniform2f(this.streetSize,o,a),i.enable(i.BLEND),i.blendFunc(i.ZERO,i.ONE_MINUS_SRC_ALPHA);for(let f=0;f<s;f+=32){const m=Math.min(32,s-f);i.uniform4fv(this.streetLights,t,f*4,m*4),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,m)}return i.disable(i.BLEND),i.isContextLost()?!1:(e.save(),e.globalCompositeOperation="copy",e.drawImage(l,0,0),e.restore(),!0)}dispose(){const e=this.gl;e&&(this.tex&&e.deleteTexture(this.tex),this.vao&&e.deleteVertexArray(this.vao),this.program&&e.deleteProgram(this.program),this.streetProgram&&e.deleteProgram(this.streetProgram),this.overlayProgram&&e.deleteProgram(this.overlayProgram)),this.tex=null,this.vao=null,this.program=null,this.streetProgram=null,this.streetLights=this.streetSize=null,this.overlayProgram=null,this.gl=null,this.glCanvas=null,this.overlayBakedCanvas=null,this.overlayCacheSig="",this.uniforms={},this.overlayUniforms={}}}export{Ct as A,It as S,Ut as W,Nt as a,Dt as b,Vt as e};
