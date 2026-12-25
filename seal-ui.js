// 印影の欄。initSeal が返す関数に、今の名前・書体・表示言語を渡すと描き直す。
(function (root) {
const N = 1400, G = 900, RED = '#c9241a', $ = i => document.getElementById(i);
const TXT = {
  en: { h: 'Turn it into a seal', p: 'A trial design for a name seal (hanko). The files are drawn at real size, ready to show to a seal maker.', which: 'Name to use', all: 'Whole name', shape: 'Shape', shapes: ['Round', 'Square'], style: 'Carving', styles: ['Red letters', 'White letters'],
    size: 'Size', mirror: 'Mirror image, for carving the stamp face', svg: 'Save outline (SVG)', png: 'Save picture (PNG)', real: 'About actual size', failed: 'Not saved',
    long: 'A seal holds up to 9 kanji. Choose one part of the name.', font: 'This lettering lacks some of these kanji, or it could not be loaded. Try another lettering.', wait: 'Drawing…', ok: 'Lines and gaps are mostly 0.2 mm or wider.',
    thin: 'Some lines or gaps are narrower than 0.2 mm and may be lost when carved. Try a larger size or bolder lettering.', note: 'Not a registered or official seal. Have a Japanese speaker check the kanji before anything is made.' },
  ja: { h: '印影にする', p: '名前のはんこの試作デザインです。実寸で書き出すので、そのまま印章店に見せられます。', which: '使う名前', all: '名前全体', shape: '形', shapes: ['丸', '角'], style: '彫り', styles: ['朱文(字が赤)', '白文(字が白)'],
    size: '大きさ', mirror: '左右を反転する(印面を彫る用)', svg: '輪郭を保存 (SVG)', png: '画像を保存 (PNG)', real: 'ほぼ実寸', failed: '保存できません',
    long: '印影に入るのは9字までです。名前の一部を選んでください。', font: 'この書体に無い漢字があるか、書体を読み込めませんでした。別の書体を試してください。', wait: '作成中…', ok: '線とすき間は、ほぼ 0.2mm 以上あります。',
    thin: '0.2mm より細い線かすき間があり、彫るとつぶれるおそれがあります。大きくするか、太い書体を試してください。', note: '登録や公的な手続き用の印ではありません。品物にする前に、日本語のわかる人に漢字を確かめてもらってください。' },
};

// 1字ずつ字面いっぱいに切り出し、枠に合わせて伸ばす(伸ばし過ぎは 1.35 倍まで)
const scratch = document.createElement('canvas'); scratch.width = scratch.height = G;
function glyph(g, ch, font, [x, y, w, h]) {
  const s = scratch.getContext('2d', { willReadFrequently: true });
  s.clearRect(0, 0, G, G); s.font = `${G * 0.78}px ${font}`; s.textAlign = 'center'; s.textBaseline = 'middle'; s.fillText(ch, G / 2, G / 2);
  const d = s.getImageData(0, 0, G, G).data; let l = G, t = G, r = -1, b = -1;
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) if (d[(j * G + i) * 4 + 3] > 20) { if (i < l) l = i; if (i > r) r = i; if (j < t) t = j; b = j; }
  if (r < 0) return;
  const bw = r - l + 1, bh = b - t + 1; let sx = w / bw, sy = h / bh; sx = Math.min(sx, sy * 1.35); sy = Math.min(sy, sx * 1.35);
  g.drawImage(scratch, l, t, bw, bh, x + (w - bw * sx) / 2, y + (h - bh * sy) / 2, bw * sx, bh * sy);
}
// 書体に合わせた枠の揺らぎ。筆は大きくざらつかせ、活字やペンは控えめにする
const ROUGH = {
  '"Kaisho"': { amp: 0.011, grain: 0.0008, chips: 2 }, '"Yuji Boku"': { amp: 0.015, grain: 0.0016, chips: 4 }, '"Reisho"': { amp: 0.017, grain: 0.0026, chips: 7 },
  '"LXGW WenKai TC"': { amp: 0.009, grain: 0.0005, chips: 0 }, '"Zen Antique"': { amp: 0.011, grain: 0.0014, chips: 3 }, '"Shippori Mincho B1"': { amp: 0.008, grain: 0.0007, chips: 1 }, '"Dela Gothic One"': { amp: 0.012, grain: 0.0004, chips: 0 },
};
function render(chars, font, o) {
  const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d', { willReadFrequently: true });
  const edge = Seal.frame(o, ROUGH[font] ?? ROUGH['"Kaisho"'], chars.join('') + font);
  const shape = p => { g.beginPath(); p.forEach(([x, y]) => g.lineTo(x * N, y * N)); g.closePath(); g.fill(); };
  shape(edge.outer);
  g.globalCompositeOperation = 'destination-out';
  if (!o.white) { shape(edge.inner); g.globalCompositeOperation = 'source-over'; }
  Seal.cells(chars.length, o).forEach((r, i) => glyph(g, chars[i], font, r.map(v => v * N)));
  if (o.mirror) { const m = document.createElement('canvas'); m.width = m.height = N; const q = m.getContext('2d', { willReadFrequently: true }); q.translate(N, 0); q.scale(-1, 1); q.drawImage(c, 0, 0); return m; }
  return c;
}
function red(c) { const m = document.createElement('canvas'); m.width = m.height = N; const g = m.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = RED; g.fillRect(0, 0, N, N); return m; }
const alpha = c => { const d = c.getContext('2d').getImageData(0, 0, N, N).data, a = new Uint8Array(N * N); for (let i = 0; i < a.length; i++) a[i] = d[i * 4 + 3]; return a; };

root.initSeal = function (opt, save) {
  let view, t, job = 0, cur = null;
  const seg = (id, names, on) => $(id).innerHTML = names.map((m, i) => `<button type="button" data-i="${i}" aria-pressed="${i === on}">${m}</button>`).join('');
  async function draw() {
    const me = ++job, { words, font, ui } = view; t = TXT[ui] ?? LANG.SEAL[ui]; cur = null;
    document.querySelectorAll('[data-s]:not([data-w])').forEach(e => e.textContent = t[e.dataset.s]);
    if (opt.word >= words.length) opt.word = -1;
    $('seal-which').hidden = words.length < 2;
    const pick = $('seal-word'); pick.replaceChildren(...[t.all, ...words].map((w, i) => new Option(w, i - 1))); pick.value = opt.word;
    seg('seal-shape', t.shapes, opt.round ? 0 : 1); seg('seal-style', t.styles, opt.white ? 1 : 0); seg('seal-size', [12, 15, 18, 21, 24].map(v => v + ' mm'), [12, 15, 18, 21, 24].indexOf(opt.mm));
    $('seal-mirror').checked = opt.mirror;
    const chars = [...(opt.word < 0 ? words.join('') : words[opt.word])], stop = m => { $('seal-msg').textContent = m; $('seal-view').replaceChildren(); $('seal-real').replaceChildren(); };
    $('seal-svg').disabled = $('seal-png').disabled = true;
    if (!chars.length) return stop('');
    if (chars.length > Seal.MAX) return stop(t.long);
    $('seal-msg').textContent = t.wait;
    // 一字ずつ読み込みを確かめる。別の書体で代用された字を書き出さないため
    const got = await Promise.all(chars.map(c => document.fonts.load(`80px ${font}`, c).catch(() => [])));
    if (me !== job) return;
    if (got.some(f => !f.length)) return stop(t.font);
    const canvas = render(chars, font, opt), a = alpha(canvas), q = Seal.thin(a, N, opt.mm, 0.2), pic = red(canvas), small = document.createElement('canvas');
    const name = chars.join(''); pic.setAttribute('role', 'img'); pic.setAttribute('aria-label', name);
    small.width = small.height = N; small.getContext('2d').drawImage(pic, 0, 0); small.style.width = opt.mm + 'mm'; small.setAttribute('aria-hidden', 'true');
    $('seal-view').replaceChildren(pic); $('seal-real').replaceChildren(small);
    $('seal-msg').textContent = Math.max(q.line, q.gap) > 0.03 ? t.thin : t.ok;
    cur = { a, pic, name, q, o: { ...opt } }; root.sealCheck = { ...q, name };
    $('seal-svg').disabled = $('seal-png').disabled = false;
  }
  const on = (id, f) => $(id).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { f(+b.dataset.i); draw(); $(id).children[b.dataset.i].focus({ preventScroll: true }); } });
  on('seal-shape', i => opt.round = i === 0); on('seal-style', i => opt.white = i === 1); on('seal-size', i => opt.mm = [12, 15, 18, 21, 24][i]);
  $('seal-word').addEventListener('change', e => { opt.word = +e.target.value; draw(); });
  $('seal-mirror').addEventListener('change', e => { opt.mirror = e.target.checked; draw(); });
  const file = (o, x) => `seal-${o.mm}mm${o.mirror ? '-mirror' : ''}.${x}`;
  const out = async (b, make) => { if (!cur) return; const k = cur; try { await save(await make(k), b); } catch { b.textContent = t.failed; setTimeout(() => b.textContent = t[b.dataset.s], 1800); } };
  $('seal-svg').addEventListener('click', e => out(e.currentTarget, k => ({ filename: file(k.o, 'svg'), data: new Blob([Seal.svg(k.a, N, { mm: k.o.mm, title: `${k.name} ${k.o.mm}mm${k.o.mirror ? ' mirror' : ''}` })], { type: 'image/svg+xml' }) })));
  $('seal-png').addEventListener('click', e => out(e.currentTarget, async k => ({ filename: file(k.o, 'png'), data: await new Promise(r => k.pic.toBlob(r, 'image/png')) })));
  return v => { view = v; draw(); };
};
})(window);
