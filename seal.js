// 印影の配置と、実寸の輪郭(SVG)への変換。書体の描画そのものは seal-ui 側の canvas で行う。
(function (root) {
const MAX = 9;
// 縦の列に分ける。右の列から読む
function columns(n, round) {
  if (n <= 2 || (n === 3 && round)) return [n];
  return { 3: [2, 1], 4: [2, 2], 5: [2, 3], 6: [3, 3], 7: [2, 2, 3], 8: [2, 3, 3], 9: [3, 3, 3] }[n];
}
// 直径(一辺)を 1 とした、各文字の枠 [x, y, 幅, 高さ]
function cells(n, { round, white }) {
  const cols = columns(n, round), rows = Math.max(...cols), edge = white ? 0.055 : 0.085;
  let w = 1 - edge * 2, h = w;
  if (round) {
    const a = Math.min(1.5, Math.max(0.6, cols.length / rows)), d = 1 - edge * 1.5;
    h = d / Math.hypot(a, 1); w = h * a;
    if (n === 1) w = h = d * 0.72;
  }
  const gap = 0.028, cw = (w - gap * (cols.length - 1)) / cols.length, out = [];
  cols.forEach((k, c) => {
    const ch = (h - gap * (k - 1)) / k;
    for (let r = 0; r < k; r++) out.push([(1 + w) / 2 - cw - c * (cw + gap), (1 - h) / 2 + r * (ch + gap), cw, ch]);
  });
  return out;
}

/* 濃度(0-255)の格子 → 輪郭の点列。マーチングスクエア法で、濃度 128 の位置を補間する */
const SEG = { 1: ['LT'], 2: ['TR'], 4: ['RB'], 8: ['BL'], 3: ['LR'], 6: ['TB'], 12: ['RL'], 9: ['BT'], 5: ['LT', 'RB'], 10: ['TR', 'BL'], 14: ['TL'], 13: ['RT'], 11: ['BR'], 7: ['LB'] };
function trace(a, W, H) {
  const at = (x, y) => x < 0 || y < 0 || x >= W || y >= H ? 0 : a[y * W + x];
  const S = W + 2, next = new Map();
  const edge = (x, y, e) => e === 'T' ? ((y + 1) * S + x + 1) * 2 : e === 'B' ? ((y + 2) * S + x + 1) * 2 : e === 'L' ? ((y + 1) * S + x + 1) * 2 + 1 : ((y + 1) * S + x + 2) * 2 + 1;
  for (let y = -1; y < H; y++) for (let x = -1; x < W; x++) {
    const c = (at(x, y) > 127) | (at(x + 1, y) > 127) << 1 | (at(x + 1, y + 1) > 127) << 2 | (at(x, y + 1) > 127) << 3;
    if (c && c < 15) for (const s of SEG[c]) next.set(edge(x, y, s[0]), edge(x, y, s[1]));
  }
  const point = k => {
    const v = k & 1, i = k >> 1, x = i % S - 1, y = (i / S | 0) - 1, p = at(x, y), q = v ? at(x, y + 1) : at(x + 1, y), t = (127.5 - p) / (q - p);
    return v ? [x + 0.5, y + t + 0.5] : [x + t + 0.5, y + 0.5];
  };
  const loops = [];
  while (next.size) {
    const first = next.keys().next().value, loop = [];
    for (let k = first; next.has(k);) { loop.push(point(k)); const n = next.get(k); next.delete(k); k = n; }
    loops.push(loop);
  }
  return loops;
}
// 点を間引く(ダグラス・ポイカー法)。閉じた線なので、最も遠い2点で分けて処理する
function simplify(loop, tol) {
  const line = p => {
    const keep = new Uint8Array(p.length); keep[0] = keep[p.length - 1] = 1; const st = [[0, p.length - 1]];
    while (st.length) {
      const [i, j] = st.pop(), [x, y] = p[i], dx = p[j][0] - x, dy = p[j][1] - y, L = Math.hypot(dx, dy) || 1; let m = 0, at = 0;
      for (let k = i + 1; k < j; k++) { const d = Math.abs((p[k][0] - x) * dy - (p[k][1] - y) * dx) / L; if (d > m) { m = d; at = k; } }
      if (m > tol) { keep[at] = 1; st.push([i, at], [at, j]); }
    }
    return p.filter((_, i) => keep[i]);
  };
  let far = 0, m = 0; loop.forEach((q, i) => { const d = Math.hypot(q[0] - loop[0][0], q[1] - loop[0][1]); if (d > m) { m = d; far = i; } });
  if (!far) return [];
  return [...line(loop.slice(0, far + 1)).slice(0, -1), ...line([...loop.slice(far), loop[0]]).slice(0, -1)];
}
const area = p => p.reduce((s, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * y; }, 0) / 2;
function svg(a, N, { mm, color = '#000', title = '' }) {
  const k = mm / N, min = (0.05 / k) ** 2, f = v => +(v * k).toFixed(3);
  const d = trace(a, N, N).map(l => simplify(l, 0.004 / k)).filter(p => p.length > 2 && Math.abs(area(p)) > min)
    .map(p => 'M' + p.map(([x, y]) => `${f(x)} ${f(y)}`).join('L') + 'Z').join('');
  const t = title.replace(/[&<>]/g, c => `&#${c.charCodeAt(0)};`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${mm}mm" height="${mm}mm" viewBox="0 0 ${mm} ${mm}"><title>${t}</title><path fill="${color}" fill-rule="evenodd" d="${d}"/></svg>\n`;
}

// 幅 limit(mm) の正方形が入らない部分の割合。線が細すぎないか、すき間が狭すぎないかの目安
function thin(a, N, mm, limit) {
  const r = Math.max(1, Math.round(limit * N / mm)), P = new Int32Array((N + 1) * (N + 1));
  const run = ink => {
    const on = i => (a[i] > 127) === ink; let total = 0, kept = 0;
    for (let y = 0; y < N; y++) for (let x = 0, s = 0; x < N; x++) { s += on(y * N + x); P[(y + 1) * (N + 1) + x + 1] = P[y * (N + 1) + x + 1] + s; }
    const D = new Int32Array((N + 1) * (N + 1));
    for (let y = 0; y + r <= N; y++) for (let x = 0; x + r <= N; x++) {
      const q = y * (N + 1) + x, u = q + r * (N + 1);
      if (P[u + r] - P[u] - P[q + r] + P[q] === r * r) { D[q]++; D[q + r]--; D[u]--; D[u + r]++; }
    }
    for (let y = 0; y < N; y++) for (let x = 0, s = 0; x < N; x++) {
      s += D[y * (N + 1) + x]; D[y * (N + 1) + x] = s + (y ? D[(y - 1) * (N + 1) + x] : 0);
      if (on(y * N + x)) { total++; if (D[y * (N + 1) + x] > 0) kept++; }
    }
    return total ? 1 - kept / total : 0;
  };
  return { line: run(true), gap: run(false) };
}
root.Seal = { MAX, columns, cells, trace, simplify, area, svg, thin };
})(typeof window === 'undefined' ? globalThis : window);
