const KEY = 'cyberalive-b4-review-628bfe57-v1';
const VERSION = '1.2.44';
const SOURCE = '628bfe575b8e52c012a53ffb4b77596c95b97f2a';
const reviewStatuses = { todo: '待审', ok: '通过', fix: '需调整' };
const statuses = { ...reviewStatuses, hold: '待重做' };
const groupNames = { resident: '居民档案', hero: '可控角色档案' };
const ui = {
  groups: [...document.querySelectorAll('[data-group]')],
  search: document.querySelector('#query'), filter: document.querySelector('#status-filter'),
  roster: document.querySelector('#roster'), list: document.querySelector('#roster-list'),
  count: document.querySelector('#result-count'), inspector: document.querySelector('#inspector'),
  listToggle: document.querySelector('#list-switch'), export: document.querySelector('#export'),
  progress: document.querySelector('#progress'), progressLabel: document.querySelector('#progress-label'),
  breakdown: document.querySelector('#progress-breakdown'), announcement: document.querySelector('#announcement')
};

function element(tag, className = '', value) {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (value !== undefined) item.textContent = value;
  return item;
}

function button(label, className, callback) {
  const item = element('button', className, label);
  item.type = 'button';
  item.addEventListener('click', callback);
  return item;
}

function relativeArt(value) {
  return /^(?:\.\/)?art\/[\w-]+\.(?:png|webp)$/i.test(value ?? '') ? value : '';
}

function normalized(value) {
  return String(value ?? '').normalize('NFKC').toLowerCase().trim();
}

function loadReviews() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    if (value && typeof value === 'object' && !Array.isArray(value)) return value;
  } catch {
    // Access to browser storage may be disabled.
  }
  return {};
}

const state = { all: [], filtered: [], active: '', group: 'all', view: 'both', reviews: loadReviews() };
const personKey = person => person.group + ':' + person.id;
const statusOf = person => person.qualityHold ? 'hold' : state.reviews[personKey(person)]?.status ?? 'todo';
const labelForSex = value => ({F: '女', M: '男'})[value] ?? (value || '待核');

function readHash() {
  const match = /^#(resident|hero)\/([a-zA-Z0-9_-]+)$/.exec(location.hash);
  return match ? match[1] + ':' + match[2] : '';
}

function findField(person, label) {
  return person.fields.find(field => field.label === label)?.value;
}

function searchable(person) {
  return normalized([
    person.id, '#' + person.id, person.label, person.role, person.workplace, person.location,
    person.subtitle, person.subgroup, ...(person.tags ?? []),
    ...(person.fields ?? []).map(field => field.value)
  ].filter(Boolean).join(' '));
}

function fromData(record, group) {
  if (!record.id || !record.label) throw new Error('人物编号或姓名缺失');
  const person = {
    ...record, group, id: String(record.id),
    portrait: relativeArt(record.portrait), sprite: relativeArt(record.sprite),
    fields: Array.isArray(record.fields) ? record.fields : [],
    background: Array.isArray(record.background) ? record.background : [record.background].filter(Boolean)
  };
  person.searchable = searchable(person);
  return person;
}

async function dataFor(type, group) {
  const response = await fetch('./data/' + type + '.json');
  if (!response.ok) throw new Error('读取失败 ' + response.status);
  const rows = await response.json();
  if (!Array.isArray(rows)) throw new Error('名单格式无效');
  return rows.map(row => fromData(row, group));
}

function renderProgress() {
  const accepted = state.all.filter(person => statusOf(person) === 'ok').length;
  const needsFix = state.all.filter(person => statusOf(person) === 'fix').length;
  ui.progress.max = state.all.length || 1;
  ui.progress.value = accepted + needsFix;
  ui.progressLabel.textContent = (accepted + needsFix) + ' / ' + state.all.length;
  const held = state.all.filter(person => statusOf(person) === 'hold').length;
  ui.breakdown.textContent = accepted + ' 通过 · ' + needsFix + ' 需调整' + (held ? ' · ' + held + ' 待重做' : '');
  ui.export.disabled = !Object.keys(state.reviews).length;
}

function save(person, update) {
  const key = personKey(person);
  const old = state.reviews[key] ?? {};
  const record = { status: 'todo', note: '', ...old, ...update };
  if (person.qualityHold && record.status === 'ok') record.status = 'fix';
  if (record.status === 'todo' && !record.note.trim()) {
    delete state.reviews[key];
  } else {
    state.reviews[key] = { ...record, updatedAt: new Date().toISOString() };
  }
  let saved = false;
  try {
    localStorage.setItem(KEY, JSON.stringify(state.reviews));
    saved = true;
  } catch {
    // Export still works for the in-memory session.
  }
  ui.announcement.textContent = saved ? person.label + '的评审已保存' : '评审仅保存在当前页面。可导出记录。';
  renderProgress();
  return saved;
}

function hideList() {
  ui.roster.classList.remove('show');
  ui.listToggle.setAttribute('aria-expanded', 'false');
  ui.listToggle.textContent = '打开名单';
}

function listButton(person) {
  const key = personKey(person);
  const current = state.active === key;
  const status = statusOf(person);
  const entry = button('', 'roster-entry', () => {
    selectPerson(key);
    hideList();
    ui.inspector.querySelector('h2')?.focus({ preventScroll: true });
  });
  entry.dataset.key = key;
  entry.setAttribute('aria-current', String(current));
  entry.setAttribute('aria-label', person.label + '，' + person.id + '，' + statuses[status]);
  const avatar = element('span', 'avatar-small');
  const fallback = element('span', '', '—');
  fallback.setAttribute('aria-hidden', 'true');
  if (person.portrait) {
    const img = element('img');
    img.src = person.portrait;
    img.loading = current ? 'eager' : 'lazy';
    img.decoding = 'async';
    img.alt = '';
    img.addEventListener('error', () => img.replaceWith(fallback), { once: true });
    avatar.append(img);
  } else {
    avatar.append(fallback);
  }
  const body = element('span', 'entry-copy');
  const descriptor = person.role || person.subgroup || person.subtitle;
  body.append(element('span', 'entry-name', person.label),
    element('span', 'entry-id', '#' + person.id + (descriptor ? ' · ' + descriptor : '')));
  const dot = element('span', 'dot ' + status);
  dot.setAttribute('aria-hidden', 'true');
  entry.append(avatar, body, dot);
  const row = element('li');
  row.append(entry);
  return row;
}

function positionList() {
  const selected = ui.list.querySelector('[aria-current="true"]');
  if (!selected || !ui.list.clientHeight) return;
  const bounds = ui.list.getBoundingClientRect();
  const row = selected.getBoundingClientRect();
  if (row.top < bounds.top) ui.list.scrollTop -= bounds.top - row.top;
  if (row.bottom > bounds.bottom) ui.list.scrollTop += row.bottom - bounds.bottom;
}

function renderList() {
  ui.list.replaceChildren(...state.filtered.map(listButton));
  ui.count.textContent = state.filtered.length + ' 人';
  positionList();
}

function selectPerson(key, { updateUrl = true } = {}) {
  const person = state.filtered.find(row => personKey(row) === key);
  state.active = person ? personKey(person) : '';
  if (person) {
    if (state.view === 'sprite' && !person.sprite) state.view = 'portrait';
    if (updateUrl) history.replaceState(null, '', '#' + person.group + '/' + encodeURIComponent(person.id));
  }
  for (const entry of ui.list.querySelectorAll('.roster-entry')) {
    entry.setAttribute('aria-current', String(entry.dataset.key === state.active));
  }
  positionList();
  renderPerson(person);
}

function applyFilter(preferred = state.active) {
  const phrase = normalized(ui.search.value);
  const words = phrase.split(/\s+/).filter(Boolean);
  const status = ui.filter.value;
  const available = state.all.filter(person =>
    (state.group === 'all' || person.group === state.group)
    && (status === 'all' || statusOf(person) === status));
  const exact = available.filter(person => phrase.replace(/^#/, '') === normalized(person.id));
  state.filtered = exact.length ? exact :
    available.filter(person => words.every(word => person.searchable.includes(word)));
  const keep = state.filtered.some(person => personKey(person) === preferred);
  state.active = keep ? preferred : (state.filtered[0] ? personKey(state.filtered[0]) : '');
  renderList();
  selectPerson(state.active, { updateUrl: Boolean(state.active) });
}

function changeGroup(group) {
  state.group = group;
  for (const item of ui.groups) item.setAttribute('aria-pressed', String(item.dataset.group === group));
  applyFilter();
}

function step(delta, focusId = '') {
  const index = state.filtered.findIndex(person => personKey(person) === state.active);
  const next = state.filtered[index + delta];
  if (!next) return;
  selectPerson(personKey(next));
  if (focusId) {
    const focus = document.getElementById(focusId);
    (focus && !focus.disabled ? focus : ui.inspector.querySelector('h2'))?.focus({ preventScroll: true });
  }
}

function adjacentButton(label, symbol, delta, index) {
  const id = delta < 0 ? 'prev-person' : 'next-person';
  const item = button('', 'button', () => step(delta, id));
  item.id = id;
  item.setAttribute('aria-label', label);
  item.title = label;
  item.disabled = delta < 0 ? index === 0 : index >= state.filtered.length - 1;
  item.append(element('span', '', symbol), element('span', 'word', label));
  return item;
}

function artFigure(person) {
  const figure = element('figure', 'art-panel');
  const stage = element('div', 'portrait-space');
  const caption = element('figcaption', 'art-caption');
  const label = element('span', 'caption-label');
  const original = element('a', 'open-original', '查看原图 ↗');
  original.target = '_blank';
  original.rel = 'noopener';
  const views = element('div', 'view-controls');
  const options = [
    {key: 'portrait', name: person.group === 'resident' ? '半胸像' : '头像',
      image: person.portrait, description: person.portraitLabel || person.portraitKind || '游戏头像'},
    {key: 'sprite', name: person.group === 'resident' ? '像素小人' : '像素选角图',
      image: person.sprite, description: person.spriteLabel || person.spriteKind || '游戏像素资源'}
  ];
  const available = options.filter((option, i) => i === 0 || option.image);
  if (person.portrait && person.sprite) available.unshift({key: 'both', name: '同时看'});
  function placeImage(option, holder) {
    const image = element('img');
    image.alt = person.label + ' · ' + option.name;
    image.src = option.image;
    image.addEventListener('error', () => {
      holder.classList.add('empty');
      image.replaceWith(element('span', '', '无法读取原图'));
      original.hidden = true;
    }, { once: true });
    holder.append(image);
  }
  function show(option) {
    state.view = option.key;
    for (const toggle of views.querySelectorAll('button')) {
      toggle.setAttribute('aria-pressed', String(toggle.value === option.key));
    }
    stage.replaceChildren();
    stage.classList.toggle('paired', option.key === 'both');
    stage.classList.toggle('empty', option.key !== 'both' && !option.image);
    if (option.key === 'both') {
      label.textContent = [options[0].description, options[1].description].join(' · ');
      figure.setAttribute('aria-label', person.label + ' · 头像和像素小人');
      for (const view of options) {
        const panel = element('div', 'art-pair-item');
        placeImage(view, panel);
        panel.append(element('span', 'pair-label', view.name));
        stage.append(panel);
      }
      original.hidden = true;
      return;
    }
    label.textContent = option.description;
    figure.setAttribute('aria-label', person.label + ' · ' + option.description);
    if (!option.image) {
      stage.append(element('span', '', '暂无原图'));
      original.hidden = true;
      return;
    }
    placeImage(option, stage);
    original.href = option.image;
    original.hidden = false;
  }
  for (const option of available) {
    const item = button(option.name, '', () => show(option));
    item.value = option.key;
    views.append(item);
  }
  caption.append(views, original);
  stage.title = '原始游戏图像。' + (person.group === 'resident' ? '站姿为固定方向的像素样本。' : '');
  label.className += ' art-source';
  figure.append(stage, caption, label);
  show(available.find(option => option.key === state.view) ?? available[0]);
  return figure;
}

function addFacts(list, label, value) {
  const fact = element('div');
  fact.append(element('dt', '', label), element('dd', '', value));
  list.append(fact);
}

function recordDetails(person) {
  const content = element('section', 'record-details');
  const summary = element('div', 'record-summary');
  const name = element('h2', 'record-name', person.label);
  name.tabIndex = -1;
  const identity = element('div', 'identity');
  const identityCode = element('code', '', '#' + person.id);
  const copy = button('复制', 'button', async () => {
    try {
      await navigator.clipboard.writeText(person.id);
      copy.textContent = '已复制';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(identityCode);
      window.getSelection()?.removeAllRanges();
      window.getSelection()?.addRange(range);
      copy.textContent = '已选中';
    }
  });
  copy.setAttribute('aria-label', '复制人物 ID');
  identity.append(identityCode, copy);
  summary.append(name, element('span', 'id-label', person.group === 'resident' ? '人物 ID' : '可控角色 ID'), identity);
  if (person.subtitle) summary.append(element('p', 'record-subtitle', person.subtitle));
  const facts = element('dl', 'facts');
  addFacts(facts, '年龄', Number.isFinite(person.age) ? person.age + ' 岁' : '未定稿');
  addFacts(facts, '性别', labelForSex(person.sex));
  if (person.group === 'resident') {
    addFacts(facts, '岗位', person.role || '未登记');
    addFacts(facts, '工作地点', person.workplace || '未登记');
    addFacts(facts, '居住地区', person.location || '未登记');
    if (findField(person, '工作班次')) addFacts(facts, '工作班次', findField(person, '工作班次'));
  } else {
    if (findField(person, '身高')) addFacts(facts, '身高', findField(person, '身高'));
    if (person.subgroup) addFacts(facts, '登记组', person.subgroup);
  }
  summary.append(facts);
  content.append(summary);
  const bio = element('section', 'bio');
  bio.append(element('h3', 'section-title', person.backgroundLabel || '人物背景'));
  if (person.background.length) {
    for (const line of person.background.slice(0, 4)) bio.append(element('p', '', line));
    if (person.background.length > 4) {
      const more = element('details', 'background-more');
      more.append(element('summary', '', '查看其余 ' + (person.background.length - 4) + ' 条背景'));
      for (const line of person.background.slice(4)) more.append(element('p', '', line));
      bio.append(more);
    }
  } else {
    bio.append(element('p', '', '原始档案暂无背景。'));
  }
  content.append(bio);

  const details = element('details', 'meta-details');
  details.append(element('summary', '', person.group === 'resident' ? '完整档案、演员号与体型资源' : '完整角色设定'));
  const fields = element('dl');
  for (const field of person.fields) addFacts(fields, field.label, String(field.value));
  details.append(fields);
  content.append(details);
  return content;
}

function reviewBox(person) {
  const block = element('section', 'review-box');
  const title = element('label', 'note-title', '评审备注');
  title.htmlFor = 'review-note';
  const note = element('textarea');
  note.id = 'review-note';
  note.rows = 2;
  note.placeholder = '例如五官、体型、身份背景需要调整…';
  note.value = state.reviews[personKey(person)]?.note ?? '';
  const actions = element('div', 'review-actions');
  const feedback = element('span', 'feedback');
  feedback.setAttribute('aria-live', 'polite');
  const initial = statusOf(person);
  function mark(status, advance) {
    if (person.qualityHold && status === 'ok') return;
    const index = state.filtered.findIndex(row => personKey(row) === personKey(person));
    const next = state.filtered[index + 1];
    save(person, { status, note: note.value });
    const filteredOut = ui.filter.value !== 'all' && ui.filter.value !== status;
    const preferred = (filteredOut || advance) && next ? personKey(next) : personKey(person);
    applyFilter(preferred);
    const target = ui.inspector.querySelector(preferred !== personKey(person) ? 'h2' : status === 'ok' ? '.primary' : '.mark-fix');
    target?.focus({ preventScroll: true });
    if (preferred !== personKey(person)) ui.inspector.scrollIntoView({block: 'start'});
    const currentMessage = ui.inspector.querySelector('.feedback');
    if (currentMessage) currentMessage.textContent = person.label + ' · ' + statuses[status];
  }
  note.addEventListener('input', () => {
    const saved = save(person, { note: note.value });
    feedback.textContent = saved ? '备注已保存' : '当前浏览器无法保存。可导出评审。';
  });
  const reset = button('重设为待审', 'button inline', () => mark('todo', false));
  reset.hidden = initial === 'todo' || initial === 'hold';
  const last = state.filtered.at(-1) === person;
  const approve = button(person.qualityHold ? '待重做复验' : last ? '通过' : '通过并看下一位',
    'button primary', () => mark('ok', !last));
  approve.disabled = Boolean(person.qualityHold);
  actions.append(feedback, reset, button('需调整', 'button mark-fix', () => mark('fix', false)), approve);
  block.append(title, note, actions);
  return block;
}

function renderPerson(person) {
  if (!person) {
    const empty = element('p', 'placeholder', '没有符合筛选条件的人物。');
    ui.inspector.replaceChildren(empty);
    return;
  }
  const index = state.filtered.findIndex(row => personKey(row) === state.active);
  const top = element('div', 'record-top');
  const type = element('div', 'record-type');
  const badges = element('div', 'pills');
  const status = statusOf(person);
  badges.append(element('span', 'tag status ' + status, statuses[status] ?? statuses.todo));
  if (person.membership?.tenant) badges.append(element('span', 'tag', '公寓住户'));
  if (person.membership?.street) badges.append(element('span', 'tag', '街坊'));
  type.append(element('strong', '', groupNames[person.group]), badges);
  const adjacent = element('nav', 'adjacent');
  adjacent.setAttribute('aria-label', '逐人翻阅');
  adjacent.append(adjacentButton('上一位', '←', -1, index),
    element('span', 'adjacent-position', (index + 1) + ' / ' + state.filtered.length),
    adjacentButton('下一位', '→', 1, index));
  top.append(type, adjacent);
  const layout = element('div', 'record-layout');
  layout.append(artFigure(person), recordDetails(person));
  const content = [top];
  if (person.qualityHold) {
    const hold = element('aside', 'quality-hold');
    const peer = element('a', '', '看对照 · ' + person.qualityHold.peerName);
    peer.href = '#resident/' + person.qualityHold.peerId;
    hold.append(element('strong', '', '相似度退回'), element('span', '', person.qualityHold.reason), peer);
    content.push(hold);
  }
  if (person.bodyComparison) {
    const note = element('aside', 'legacy-body-note');
    const peer = element('a', '', '看同一站姿 · ' + person.bodyComparison.peerName);
    peer.href = '#resident/' + person.bodyComparison.peerId;
    note.append(element('span', '', person.bodyComparison.bodyNote), peer);
    content.push(note);
  }
  ui.inspector.replaceChildren(...content, layout, reviewBox(person));
}

function exportReviews() {
  const records = state.all.filter(person => state.reviews[personKey(person)]).map(person => {
    const record = state.reviews[personKey(person)];
    return { id: person.id, name: person.label, group: person.group, ...record,
      status: person.qualityHold && record.status === 'ok' ? 'fix' : record.status };
  });
  const content = { release: VERSION, sourceRevision: SOURCE, exportedAt: new Date().toISOString(), records };
  const url = URL.createObjectURL(new Blob([JSON.stringify(content, null, 2)], {type: 'application/json'}));
  const link = element('a');
  link.href = url;
  link.download = 'CyberAlive-人物评审-' + new Date().toISOString().slice(0, 10) + '.json';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

const importFile = document.querySelector('#import-file');
const importLabel = document.querySelector('.import-review');
const importStatus = document.querySelector('#import-status');
let importNotice;
function notifyImport(message) {
  importStatus.textContent = message;
  importStatus.hidden = false;
  clearTimeout(importNotice);
  importNotice = setTimeout(() => { importStatus.hidden = true; }, 5500);
}
importLabel.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    importFile.click();
  }
});
importFile.addEventListener('change', async () => {
  const file = importFile.files?.[0];
  importFile.value = '';
  if (!file) return;
  try {
    if (!state.all.length || file.size > 2_000_000) throw new Error('unavailable');
    const review = JSON.parse(await file.text());
    if (review.sourceRevision !== SOURCE || !Array.isArray(review.records)) throw new Error('mismatch');
    const eligible = new Map(state.all.map(person => [personKey(person), person]));
    const incoming = Object.create(null);
    const retired = new Set(['hero:651','hero:652','hero:655','hero:656','hero:657','hero:658']);
    let skipped = 0;
    for (const row of review.records) {
      if (row && retired.has(personKey(row))) {
        skipped++;
        continue;
      }
      if (!row || !eligible.has(personKey(row)) || !Object.hasOwn(reviewStatuses, row.status)
        || typeof row.note !== 'string' || row.note.length > 8000) throw new Error('invalid record');
      const person = eligible.get(personKey(row));
      incoming[personKey(row)] = { status: person.qualityHold && row.status === 'ok' ? 'fix' : row.status, note: row.note,
        updatedAt: typeof row.updatedAt === 'string' ? row.updatedAt : new Date().toISOString() };
    }
    const imported = Object.entries(incoming).filter(([key, row]) =>
      !state.reviews[key] || Date.parse(row.updatedAt) >= Date.parse(state.reviews[key].updatedAt));
    const merged = Object.assign({}, state.reviews, Object.fromEntries(imported));
    localStorage.setItem(KEY, JSON.stringify(merged));
    state.reviews = merged;
    renderProgress();
    applyFilter();
    notifyImport('已导入 ' + imported.length + ' 条评审。' + (skipped ? '已跳过 ' + skipped + ' 条退役角色评审。' : ''));
  } catch {
    notifyImport('无法导入。请选择 B4 1.2.44 人物审核导出的 JSON。');
  }
});

ui.export.addEventListener('click', exportReviews);
ui.search.addEventListener('input', () => applyFilter());
ui.filter.addEventListener('change', () => applyFilter());
for (const item of ui.groups) item.addEventListener('click', () => changeGroup(item.dataset.group));
ui.listToggle.addEventListener('click', () => {
  if (ui.roster.classList.contains('show')) {
    hideList();
    return;
  }
  ui.roster.classList.add('show');
  ui.listToggle.setAttribute('aria-expanded', 'true');
  ui.listToggle.textContent = '收起名单';
  positionList();
});
window.addEventListener('hashchange', () => {
  const key = readHash();
  if (key && state.all.some(person => personKey(person) === key)) {
    ui.search.value = '';
    ui.filter.value = 'all';
    state.active = key;
    changeGroup('all');
  }
});
window.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey
      || event.target.closest?.('input, textarea, select, summary, [contenteditable]')) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  }
});

try {
  const [residents, heroes] = await Promise.all([dataFor('residents', 'resident'), dataFor('heroes', 'hero')]);
  const firstPortraits = ['291001', '291007'];
  const featured = firstPortraits.map(id => residents.find(person => person.id === id)).filter(Boolean);
  state.all = [...featured, ...residents.filter(person => !featured.includes(person)), ...heroes];
  const counters = { all: state.all.length, resident: residents.length, hero: heroes.length };
  for (const item of document.querySelectorAll('[data-count]')) item.textContent = counters[item.dataset.count];
  const keys = new Set(state.all.map(personKey));
  state.reviews = Object.fromEntries(Object.entries(state.reviews).filter(([key, review]) =>
    keys.has(key) && review && Object.hasOwn(reviewStatuses, review.status) && typeof review.note === 'string'));
  renderProgress();
  applyFilter(readHash() || 'resident:291001');
} catch (error) {
  console.error(error);
  ui.count.textContent = '读取失败';
  ui.inspector.replaceChildren(element('p', 'placeholder', '资料暂时无法读取，请重新载入。'));
}
