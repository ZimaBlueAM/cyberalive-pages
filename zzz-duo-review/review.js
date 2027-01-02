// Standalone review console JS for #671 林糖铃 & #672 周岳磐
// Zero external dependencies, zero blur filters, localStorage-persisted decisions.

const STORAGE_KEY = 'vw_zzz_duo_review_v1';

const state = {
  reviews: loadReviews(),
  lineupZoom: '3x',
  perChar: {
    '671': { portraitZoom: '4x', pixelDir: 0, pixelZoom: '2x', motionZoom: '2x', wmView: 'front', dressedView: 'sig-d0', dossierScope: 'public' },
    '672': { portraitZoom: '4x', pixelDir: 0, pixelZoom: '2x', motionZoom: '2x', wmView: 'front', dressedView: 'sig-d0', dossierScope: 'public' },
  },
};

function loadReviews() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveReviews() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.reviews));
  } catch {
    // ignore storage quota issues
  }
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') node.className = String(v);
    else if (k === 'text') node.textContent = String(v);
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v === true ? '' : String(v));
  }
  for (const ch of Array.isArray(children) ? children : [children]) {
    if (ch === null || ch === undefined || ch === false) continue;
    node.appendChild(typeof ch === 'string' ? document.createTextNode(ch) : ch);
  }
  return node;
}

function bt601(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = (n >>> 16) & 255;
  const g = (n >>> 8) & 255;
  const b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b).toFixed(1);
}

let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 1900);
}

function openLightbox(src, title, isPixel) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const ttl = document.getElementById('lightbox-title');
  if (!lb || !img || !ttl) return;
  img.src = src;
  img.alt = title;
  img.classList.toggle('px', Boolean(isPixel));
  ttl.textContent = title;
  lb.hidden = false;
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb) lb.hidden = true;
}

function updateProgress() {
  const ids = ['671', '672'];
  const done = ids.filter((id) => state.reviews[id]?.decision === 'ok' || state.reviews[id]?.decision === 'fix').length;
  const node = document.getElementById('progress-text');
  if (node) node.textContent = `${done} / ${ids.length}`;
}

function renderSeg(options, current, onSelect) {
  return el('div', { class: 'seg', role: 'group' }, options.map(([val, label]) =>
    el('button', {
      type: 'button',
      'aria-pressed': String(current) === String(val) ? 'true' : 'false',
      text: label,
      onclick: () => onSelect(val),
    }),
  ));
}

function fetchJson(path) {
  return fetch(path, { cache: 'no-store' }).then((r) => {
    if (!r.ok) throw new Error(`HTTP ${r.status} for ${path}`);
    return r.json();
  });
}

function makePortraitTile(ch, ds, cs, rerender) {
  const cid = ch.id;
  const imgName = cid === '671' ? 'art/portrait48-671-tangling.png' : 'art/portrait48-672-yuepan.png';
  const pxW = cs.portraitZoom === '4x' ? 192 : 48;
  const pa = ds.portraitAudit;
  const img = el('img', {
    src: imgName,
    alt: `#${cid} ${ch.nameCn} 48x48 耦合头像`,
    class: 'px',
    style: `width:${pxW}px;height:${pxW}px;max-width:100%;height:auto;aspect-ratio:1/1;`,
    onclick: () => openLightbox(imgName, `#${cid} ${ch.nameCn} · 48×48 CA2 耦合头像`, true),
  });
  return el('article', { class: 'tile' }, [
    el('div', { class: 'tile-top' }, [
      el('span', { class: 'tile-label', text: '1. 48×48 耦合头像' }),
      renderSeg([['1x', '1×'], ['4x', '4×']], cs.portraitZoom, (v) => { cs.portraitZoom = v; rerender(); }),
    ]),
    el('div', { class: 'stage-box' }, [img]),
    el('div', { class: 'tile-meta' }, [
      el('div', {}, [el('strong', { text: `${pa.uniqueOpaqueColors} 色 · L≥${pa.minBt601Luma}` }), ` · 死黑 ${pa.deadBlackPixels} · 杂点 ${pa.isolated1pxSpeckles}`]),
      el('div', {}, [`CA2 发型 `, el('code', { text: ch.stage2Style.ca2HairId }), ` · 配件 `, el('code', { text: ch.stage2Style.ca2Cover })]),
      el('div', {}, [`复现哈希 `, el('code', { text: ds.replayHash })]),
    ]),
  ]);
}

function makePixelTile(ch, pqa, cs, rerender) {
  const cid = ch.id;
  const src = `art/pixel-${cid}-sig-d${cs.pixelDir}.png`;
  const zoomMul = cs.pixelZoom === '1x' ? 1 : (cs.pixelZoom === '2x' ? 2 : 3);
  const angleInfo = (pqa.angles || []).find((a) => Number(a.d) === Number(cs.pixelDir)) || { w: 60, h: 100, label: `d${cs.pixelDir}` };
  const targetW = angleInfo.w * zoomMul;
  const img = el('img', {
    src,
    alt: `#${cid} ${ch.nameCn} 彩色像素烘焙 ${angleInfo.label}`,
    class: zoomMul <= 2 ? 'px' : 'px-fit',
    style: zoomMul <= 2 ? `width:${targetW}px;` : '',
    onclick: () => openLightbox(src, `#${cid} ${ch.nameCn} · 彩色像素烘焙 (${angleInfo.label})`, true),
  });
  const q5 = pqa.strip5angleQa;
  return el('article', { class: 'tile' }, [
    el('div', { class: 'tile-top' }, [
      el('span', { class: 'tile-label', text: '2. 彩色像素烘焙精灵' }),
      renderSeg([['1x', '1×'], ['2x', '2×'], ['3x', '3×']], cs.pixelZoom, (v) => { cs.pixelZoom = v; rerender(); }),
    ]),
    el('div', { class: 'stage-box' }, [img]),
    el('div', { class: 'tile-controls' }, [
      renderSeg([[0, 'd0 正'], [2, 'd2'], [4, 'd4 侧'], [6, 'd6'], [8, 'd8 背']], cs.pixelDir, (v) => { cs.pixelDir = Number(v); rerender(); }),
    ]),
    el('div', { class: 'tile-meta' }, [
      el('div', {}, [el('strong', { text: `${q5.uniqueOpaqueColors} 色 · L≥${q5.minOpaqueLuma}` }), ` · 死黑 ${q5.deadBlackPixels} · 手指审计 PASS`]),
      el('div', {}, [`实测高度 ${angleInfo.h}px · 目标 ${ch.targetHeightM}m（1.72m=112px）`]),
      el('div', {}, [`烘自 `, el('code', { text: 'supermodel-pixel-baker.html' })]),
    ]),
  ]);
}

function makeWhiteModelTile(ch, datum, refDatum, forearm, cs, rerender) {
  const cid = ch.id;
  const viewMap = {
    front: [`art/wm-${cid}-front.png`, '素体正面'],
    side: [`art/wm-${cid}-side.png`, '素体侧面'],
    back: [`art/wm-${cid}-back.png`, '素体背面'],
    sig: [`art/wm-${cid}-sig-d0.png`, '专属待机白模'],
    ref597: ['art/wm-597_ref-front.png', '#597 基准白模'],
  };
  const [src, lbl] = viewMap[cs.wmView] || viewMap.front;
  const baseFile = ch.baseGlbPath.split('/').pop();
  const img = el('img', {
    src,
    alt: `#${cid} ${ch.nameCn} ${lbl}`,
    onclick: () => openLightbox(src, `#${cid} ${ch.nameCn} · ${lbl}（基底 ${baseFile}）`, false),
  });
  const red = forearm.linearBlend.wristCollapseReductionPct;
  const distDrop = forearm.linearBlend.maxWristDropPctDistributed;
  return el('article', { class: 'tile' }, [
    el('div', { class: 'tile-top' }, [
      el('span', { class: 'tile-label', text: '3. 素体白模与母体溯源' }),
      el('span', { class: 'pill ok', text: cs.wmView === 'ref597' ? '#597 对照' : '1 Primitive 水密' }),
    ]),
    el('div', { class: 'stage-box light' }, [img]),
    el('div', { class: 'tile-controls' }, [
      renderSeg([['front', '正'], ['side', '侧'], ['back', '背'], ['sig', '待机'], ['ref597', '#597']], cs.wmView, (v) => { cs.wmView = v; rerender(); }),
    ]),
    el('div', { class: 'tile-meta' }, [
      el('dl', { class: 'lineage-kv' }, [
        el('dt', { text: '基底母体' }), el('dd', {}, [el('code', { text: baseFile })]),
        el('dt', { text: '骨架体系' }), el('dd', { text: ch.skeletonFamily }),
        el('dt', { text: '身高/头身' }), el('dd', { text: `${datum.heightMeters}m · 实测 ${datum.actualHeadRatio}H（#597: ${refDatum.heightMeters}m / ${refDatum.actualHeadRatio}H）` }),
        el('dt', { text: '肩/腰/臀' }), el('dd', { text: `${datum.shoulderSpanMeters} / ${datum.waistWidthMeters} / ${datum.hipWidthMeters}m (WHR ${datum.waistToHipRatio})` }),
        el('dt', { text: '腕部防塌陷' }), el('dd', { text: `LBS 降塌 -${red}%（残余 ${distDrop}%）` }),
        el('dt', { text: '对照 #597' }), el('dd', {}, [el('code', { text: 'zzz_wm_593_curvy_queen.glb' })]),
      ]),
    ]),
  ]);
}

function makeDressedTile(ch, cs, rerender) {
  const cid = ch.id;
  const viewMap = {
    'sig-d0': [`art/dressed-${cid}-sig-d0.png`, '待机正面'],
    'sig-d3': [`art/dressed-${cid}-sig-d3.png`, '待机 42°'],
    front: [`art/dressed-${cid}-front.png`, 'A-Pose 正'],
    side: [`art/dressed-${cid}-side.png`, 'A-Pose 侧'],
    back: [`art/dressed-${cid}-back.png`, 'A-Pose 背'],
  };
  const [src, lbl] = viewMap[cs.dressedView] || viewMap['sig-d0'];
  const img = el('img', {
    src,
    alt: `#${cid} ${ch.nameCn} 3D 彩色穿衣原模 ${lbl}`,
    onclick: () => openLightbox(src, `#${cid} ${ch.nameCn} · 像素背后 3D 彩色原模（${lbl}）`, false),
  });
  const note = cid === '672'
    ? '审型预览版：已修复肤色、后脑勺头发包覆、背部腰带穿模与 matId 分色；Stage-2 正式量产将进一步精修领口与靴筒细节。'
    : '审型预览版：twin_buns_braids 头发门禁 PASS（顶升 18.82mm / 0 露头皮），双马尾与耳机、腰带、厚底靴均为真实 3D 几何烘焙。';
  return el('article', { class: 'tile' }, [
    el('div', { class: 'tile-top' }, [
      el('span', { class: 'tile-label', text: '4. 像素背后 · 彩色 3D 原模' }),
      el('span', { class: 'pill', text: 'Cycles 3D' }),
    ]),
    el('div', { class: 'stage-box light' }, [img]),
    el('div', { class: 'tile-controls' }, [
      renderSeg([['sig-d0', '待机'], ['sig-d3', '42°'], ['front', '正'], ['side', '侧'], ['back', '背']], cs.dressedView, (v) => { cs.dressedView = v; rerender(); }),
    ]),
    el('div', { class: 'tile-meta' }, [
      el('div', {}, [el('strong', { text: '服装：' }), ch.stage2Style.outfitLabelCn]),
      el('div', {}, [el('strong', { text: '发型：' }), ch.stage2Style.hairLabelCn]),
      el('div', { style: 'margin-top:3px;color:#59665e;', text: note }),
    ]),
  ]);
}

function renderCharacterCard(ch, data) {
  const cid = ch.id;
  const cs = state.perChar[cid];
  const ds = data.dossiers.characters[cid] || data.dossiers.characters.find?.((x) => String(x.heroId) === cid);
  const pqa = data.pixelQa.characters[cid];
  const datum = data.datums[cid];
  const forearm = data.forearms[cid];
  const rev = state.reviews[cid] || { decision: '', note: '' };

  const card = el('article', { class: 'char-card', id: `char-${cid}` });

  const rerender = () => {
    const fresh = renderCharacterCard(ch, data);
    card.replaceWith(fresh);
  };

  const badgeCls = rev.decision === 'ok' ? 'ok' : (rev.decision === 'fix' ? 'fix' : '');
  const badgeText = rev.decision === 'ok' ? '已标记：通过' : (rev.decision === 'fix' ? '已标记：需调整' : '待审型');

  card.appendChild(el('div', { class: 'char-header' }, [
    el('div', {}, [
      el('div', { class: 'char-title-row' }, [
        el('span', { class: 'char-id', text: `#${cid}` }),
        el('h2', { text: ch.nameCn }),
        el('span', { class: 'char-sub', text: `${ch.nameEn} · ${ch.targetHeightM}m · ${ch.ageYears} 岁` }),
      ]),
      el('div', { class: 'char-sub', text: `${ch.archetypeCn} ｜ 专属待机：${ch.signatureIdle.labelCn} ｜ 基底：${ch.baseId}` }),
    ]),
    el('span', { class: `char-status-badge ${badgeCls}`, text: badgeText }),
  ]));

  // Core 4-panel visual breakdown
  card.appendChild(el('div', { class: 'four-grid' }, [
    makePortraitTile(ch, ds, cs, rerender),
    makePixelTile(ch, pqa, cs, rerender),
    makeWhiteModelTile(ch, datum, data.datums['597_ref'], forearm, cs, rerender),
    makeDressedTile(ch, cs, rerender),
  ]));

  // 7-motion colored pixel strip
  const motSrc = cs.motionZoom === '2x' ? pqa.motions2x : pqa.motions1x;
  const qm = pqa.motionStripQa;
  card.appendChild(el('div', { class: 'motion-strip-wrap' }, [
    el('div', { class: 'motion-strip-head' }, [
      el('div', {}, [
        el('strong', { text: '7 动作彩色像素条带' }),
        `（${qm.uniqueOpaqueColors} 色 · L≥${qm.minOpaqueLuma} · 死黑 ${qm.deadBlackPixels}）`,
      ]),
      renderSeg([['1x', '1×'], ['2x', '2×']], cs.motionZoom, (v) => { cs.motionZoom = v; rerender(); }),
    ]),
    el('div', { class: 'motion-strip-scroll' }, [
      el('img', {
        src: motSrc,
        alt: `#${cid} ${ch.nameCn} 7 动作彩色像素条带`,
        onclick: () => openLightbox(pqa.motions2x, `#${cid} ${ch.nameCn} · 7 动作彩色像素条带`, true),
      }),
    ]),
    el('div', { class: 'motion-labels' }, (pqa.motionKeys || []).map((m) =>
      el('span', { text: `${m.label} (${m.sourceKind})` }),
    )),
  ]));

  // 15-color OLED swatch strip
  card.appendChild(el('div', { class: 'palette-box' }, [
    el('div', { class: 'palette-title', text: '锁定 15 色 OLED 无黑边色板（点击复制色值 · 全员 BT.601 L≥44）' }),
    el('div', { class: 'swatches' }, ch.stage2Style.palette15.map((hex, i) => {
      const lbl = ch.stage2Style.paletteLabels[i] || `色 ${i + 1}`;
      const lum = bt601(hex);
      return el('button', {
        type: 'button',
        class: 'swatch',
        title: `${lbl} ${hex} (BT.601 L=${lum}) — 点击复制`,
        onclick: () => {
          navigator.clipboard?.writeText(hex).catch(() => {});
          showToast(`已复制 ${lbl} ${hex} (L=${lum})`);
        },
      }, [
        el('span', { class: 'swatch-chip', style: `background:${hex};` }),
        el('span', { class: 'swatch-lbl', text: hex }),
      ]);
    })),
  ]));

  // Public vs Owner dossier switcher
  const view = cs.dossierScope === 'owner' ? ds.ownerView : ds.publicView;
  const dossierBody = el('div', { class: 'dossier-grid' }, [
    el('div', {}, [
      el('p', { class: 'dossier-text', text: view.personalIntro || ch.identity.personalIntro }),
      el('dl', { class: 'dossier-kv' }, [
        el('div', {}, [el('dt', { text: '职业与街区' }), el('dd', { text: `${ch.identity.occupation} · ${ch.identity.currentDistrict}` })]),
        el('div', {}, [el('dt', { text: '班次 / 气质' }), el('dd', { text: `${ch.identity.shift} · ${ch.identity.temperamentGrid.labelCn}` })]),
        el('div', {}, [el('dt', { text: '随身生活器物（零武器）' }), el('dd', { text: `${ch.dualModeRole.playable.propLabelCn} (${ch.dualModeRole.playable.loadKg}kg)` })]),
        el('div', {}, [el('dt', { text: '专属待机动作' }), el('dd', { text: ch.signatureIdle.labelCn })]),
      ]),
    ]),
    el('div', {}, cs.dossierScope === 'owner'
      ? [
          el('div', { class: 'palette-title', text: `Owner 私有档案 · 出生 ${view.bornOn || ch.identity.bornOn} · 复现 ${ds.replayHash}` }),
          el('ul', { class: 'timeline' }, (view.lifePath || ch.identity.lifePath).map((ev) =>
            el('li', {}, [el('b', { text: String(ev.year) }), el('span', { text: `${ev.age}岁：${ev.event}` })]),
          )),
        ]
      : [
          el('div', { class: 'palette-title', text: 'Public 公开视图（已隐藏出生日期与完整人生轨迹）' }),
          el('p', { class: 'dossier-text', text: `所在圈层：${ch.identity.circleLabel}。爱好：${ch.identity.hobby}。心愿：${ch.identity.wish}。` }),
          el('p', { class: 'dossier-text', text: `点击右上角「Owner」可核对 1997/2007–2027 确定性人生重开轨迹。` }),
        ]),
  ]);

  card.appendChild(el('div', { class: 'dossier-box' }, [
    el('div', { class: 'dossier-head' }, [
      el('h3', { text: `人物档案 · ${cs.dossierScope === 'owner' ? 'Owner 私有' : 'Public 公开'}` }),
      renderSeg([['public', 'Public'], ['owner', 'Owner']], cs.dossierScope, (v) => { cs.dossierScope = v; rerender(); }),
    ]),
    dossierBody,
  ]));

  // Review box
  const ta = el('textarea', {
    placeholder: `填写对 #${cid} ${ch.nameCn} 的审型意见（例：身高差OK、#672 肩宽/裤型需微调、可转 Stage-2 量产……）`,
    oninput: (e) => {
      state.reviews[cid] = { ...(state.reviews[cid] || { decision: '' }), note: e.target.value, updatedAt: new Date().toISOString() };
      saveReviews();
      const sv = card.querySelector('.review-saved');
      if (sv) sv.textContent = '备注已本地自动保存';
    },
  });
  ta.value = rev.note || '';

  const setDecision = (d) => {
    const cur = state.reviews[cid]?.decision || '';
    const next = cur === d ? '' : d;
    state.reviews[cid] = { ...(state.reviews[cid] || {}), decision: next, note: ta.value, updatedAt: new Date().toISOString() };
    saveReviews();
    updateProgress();
    rerender();
    showToast(next === 'ok' ? `#${cid} 已标记为「通过」` : (next === 'fix' ? `#${cid} 已标记为「需调整」` : `#${cid} 已清除标记`));
  };

  card.appendChild(el('div', { class: 'review-box' }, [
    el('label', { text: `#${cid} ${ch.nameCn} 审型结论（保存在当前浏览器，可导出 JSON 发回总控）` }),
    ta,
    el('div', { class: 'review-actions' }, [
      el('span', { class: 'review-saved', text: rev.updatedAt ? `上次保存：${rev.updatedAt.slice(0, 19).replace('T', ' ')}` : '尚未保存评审记录' }),
      el('button', { type: 'button', class: `button mark-ok${rev.decision === 'ok' ? ' active' : ''}`, text: '✓ 通过', onclick: () => setDecision('ok') }),
      el('button', { type: 'button', class: `button mark-fix${rev.decision === 'fix' ? ' active' : ''}`, text: '△ 需调整', onclick: () => setDecision('fix') }),
    ]),
  ]));

  return card;
}

function wireLineup(lineup) {
  const img = document.getElementById('lineup-img');
  const stage = document.getElementById('lineup-stage');
  const labels = document.getElementById('lineup-labels');
  if (labels && lineup?.items) {
    labels.innerHTML = '';
    for (const it of lineup.items) {
      const sub = it.rawSourcePixelH
        ? `${it.heightM}m · ${it.pixelH}px（原预览 ${it.rawSourcePixelH}px 按米制等比对齐）`
        : `${it.heightM}m · 实测 ${it.pixelH}px`;
      labels.appendChild(el('div', {}, [
        el('strong', { text: `#${it.id} ${it.name}` }),
        el('span', { text: sub }),
      ]));
    }
  }
  const applyZoom = (z) => {
    state.lineupZoom = z;
    if (!img || !stage) return;
    img.src = `art/pixel-lineup-671-597-672-${z}.png`;
    stage.classList.toggle('fit', z === '3x');
    document.querySelectorAll('[data-lineup-zoom]').forEach((b) => {
      b.setAttribute('aria-pressed', b.getAttribute('data-lineup-zoom') === z ? 'true' : 'false');
    });
  };
  document.querySelectorAll('[data-lineup-zoom]').forEach((b) => {
    b.addEventListener('click', () => applyZoom(b.getAttribute('data-lineup-zoom')));
  });
  img?.addEventListener('click', () => openLightbox('art/pixel-lineup-671-597-672-3x.png', '同地面像素对比 · #671 | #597 | #672 (3×)', true));
}

function wireExport() {
  document.getElementById('export-btn')?.addEventListener('click', () => {
    const payload = {
      schemaVersion: 'vw-zzz-duo-review-export-v1',
      exportedAt: new Date().toISOString(),
      reviews: state.reviews,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zzz-duo-review-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('已导出评审 JSON');
  });
}

function wireLightbox() {
  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox')?.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
  document.querySelectorAll('[data-zoom="1"]').forEach((img) => {
    img.addEventListener('click', () => openLightbox(img.src, img.alt, false));
  });
}

async function init() {
  wireLightbox();
  wireExport();
  updateProgress();
  try {
    const [spec, dossiers, pixelQa, d671, d672, d597, f671, f672] = await Promise.all([
      fetchJson('data/zzz_duo_671_672.spec.json'),
      fetchJson('data/zzz_duo_dossiers.json'),
      fetchJson('data/dressed_pixel_preview_qa.json'),
      fetchJson('data/671_datum8.json'),
      fetchJson('data/672_datum8.json'),
      fetchJson('data/597_ref_datum8.json'),
      fetchJson('data/671_forearm_audit.json'),
      fetchJson('data/672_forearm_audit.json'),
    ]);
    wireLineup(pixelQa.lineup);
    const root = document.getElementById('characters-root');
    const data = {
      dossiers,
      pixelQa,
      datums: { '671': d671, '672': d672, '597_ref': d597 },
      forearms: { '671': f671, '672': f672 },
    };
    if (root) {
      root.innerHTML = '';
      for (const ch of spec.characters) {
        root.appendChild(renderCharacterCard(ch, data));
      }
    }
  } catch (err) {
    const root = document.getElementById('characters-root');
    if (root) root.appendChild(el('div', { class: 'panel', text: `数据加载失败：${err.message}` }));
    console.error(err);
  }
}

init();
