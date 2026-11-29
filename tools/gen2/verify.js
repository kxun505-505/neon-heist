/*
 * 独立复核：直接读仓库里在跑的 src/levels.js，按 policy.js 的规则逐条判，再用真实物理求解一遍。
 * 用法：node tools/gen2/verify.js [--json]
 * 这是第 1-100 关的验收门槛（替代老 curve 的 cli.js check，那套是 17 个零件上限时代的规则）。
 */
'use strict';
const fs = require('fs');
const path = require('path');
require(path.join(__dirname, '..', '..', 'src', 'core.js'));
const C = globalThis.RRCore;
const G = require('./gen.js');
const P = require('./policy.js');

const ROOT = path.join(__dirname, '..', '..');
const OUT = path.join(ROOT, 'out');
require(path.join(ROOT, 'src', 'levels.js'));
const levels = globalThis.RRLevels.map((lv, i) => Object.assign({ n: i + 1 }, lv));
levels.sort((a, b) => a.n - b.n);

const bad = [];
const rows = [];
const say = (n, msg) => bad.push(`L${n}: ${msg}`);

for (const lv of levels) {
  const n = lv.n;
  const spec = P.slot(n);
  const m = G.measure({ rings: lv.rings, links: lv.links }, { budget: 260 });
  const rings = lv.rings.filter((r) => r.type !== 'bar');
  const bars = lv.rings.length - rings.length;
  // 规则 1：外径 ≥ 48（管壁 12 → 中心线 r ≥ 42）
  for (const r of rings) if (r.r + 6 < 47.999) say(n, `外径 ${(r.r + 6).toFixed(1)} < 48`);
  // 规则 2：零件数 ≤ 25
  if (lv.rings.length > 25) say(n, `零件 ${lv.rings.length} > 25`);
  // 规则 4：缺口 78-96，绝不比原作最紧的 60° 更紧
  for (const r of rings) {
    if (!r.gap) continue;
    if (r.gap.w < P.POLICY.GAP_MIN - 0.5) say(n, `缺口 ${r.gap.w}° < ${P.POLICY.GAP_MIN}°（难度上限被突破）`);
    if (r.gap.w > P.POLICY.GAP_MAX + 2.5) say(n, `缺口 ${r.gap.w}° > ${P.POLICY.GAP_MAX}°`);
  }
  // 规则 6：右下角立绘位（policy.js 的 GIRL）必须空着——这里独立重算，不信生成器
  const G2 = P.POLICY.GIRL, pad = P.POLICY.GIRL_PAD;
  const clearOf = (cx, cy, rad) => {
    const nx = Math.max(G2.x0, Math.min(cx, G2.x1));
    const ny = Math.max(G2.y0, Math.min(cy, G2.y1));
    return Math.hypot(cx - nx, cy - ny) - rad;   // >0 是净空，<0 是侵入
  };
  let gGap = 1e9;   // 纯几何净空：负数才是真压进去了（pad 是生成器自己留的软边距，不参与判定）
  for (const r of rings) {
    const kn = (r.knobs || []).reduce((a, k) => Math.max(a, (k.len || 0) + (k.rad || 7)), 0);
    const d = clearOf(r.x, r.y, r.r + 6 + Math.max(0, kn - 6));
    gGap = Math.min(gGap, d);
    if (d < -0.5) say(n, `环 ${r.id} 压进立绘位 ${(-d).toFixed(0)}px`);
  }
  for (const b of lv.rings.filter((r) => r.type === 'bar')) {
    const a = (b.dir * Math.PI) / 180, ux = Math.cos(a), uy = Math.sin(a);
    for (let t = -b.len / 2; t <= b.len / 2; t += 2) {
      for (const o of [-6, 0, 6]) {
        const px = b.x + ux * t - uy * o, py = b.y + uy * t + ux * o;
        const nx = Math.max(G2.x0, Math.min(px, G2.x1)), ny = Math.max(G2.y0, Math.min(py, G2.y1));
        const d = Math.hypot(px - nx, py - ny);
        gGap = Math.min(gGap, d);
        if (nx === px && ny === py) { say(n, `直杆 ${b.id} 压进立绘位`); break; }
      }
    }
  }

  // 规则 5：每 5 关一个 hard（src/levels.js 不存 hard 字段，关卡序号就是唯一依据）
  const isHard = n % 5 === 0;
  if (lv.hard != null && !!lv.hard !== isHard) say(n, `hard 标记与“每 5 关”不符（hard=${lv.hard}）`);
  // 图案关 / 炸弹的投放位置
  const patAt = Object.keys(P.PATTERN_AT ? { star: 1 } : {}).length && null;
  if (P.POLICY.BOMB_FROM <= n && !spec.pattern && !m.bombs) say(n, `第 ${n} 关应有炸弹但没有`);
  if (spec.pattern && lv.pattern !== spec.pattern) say(n, `图案应为 ${spec.pattern}，实为 ${lv.pattern}`);
  // 物理
  if (m.problems.length) say(n, '几何/规则问题：' + m.problems.slice(0, 3).join('; '));
  if (m.par == null) say(n, '无解');
  // 配色：相连两个环不同色
  const col = new Map(lv.rings.map((r) => [r.id, r.color]));
  for (const [a, b] of lv.links) if (col.get(a) === col.get(b)) say(n, `连接 ${a}-${b} 同色`);
  rows.push({
    n, hard: isHard, pat: lv.pattern || '', parts: lv.rings.length, rings: rings.length, bars,
    par: m.par, depth: m.depth, bombs: m.bombs, bridges: m.bridges, knobs: m.knobs,
    gap: [...new Set(rings.filter((r) => r.gap).map((r) => r.gap.w))].join('/'),
    gapCount: rings.filter((r) => r.gap).length,
    colors: new Set(lv.rings.map((r) => r.color)).size,
    rMin: Math.min(...rings.map((r) => r.r)), px: m.minRingPx, scale: m.scale,
    girlGap: Math.round(gGap),
    sol: m.solution, ms: m.ms,
  });
}

// 每 5 关：hard 必须最重（零件数与 par 都不低于同组普通关）
const groupNotes = [];
for (let g = 0; g < rows.length / 5; g++) {
  const grp = rows.slice(g * 5, g * 5 + 5);
  if (grp.length < 5) break;
  const h = grp[4], ns = grp.slice(0, 4);
  const maxPar = Math.max(...ns.map((r) => r.par)), maxParts = Math.max(...ns.map((r) => r.parts));
  if (h.par < maxPar) groupNotes.push(`第 ${g + 1} 组：hard par ${h.par} < 普通最高 ${maxPar}`);
  if (h.parts < maxParts) groupNotes.push(`第 ${g + 1} 组：hard 零件 ${h.parts} < 普通最高 ${maxParts}`);
}

console.log('关卡数', rows.length, '| 无解', rows.filter((r) => r.par == null).length);
console.log('零件', Math.min(...rows.map((r) => r.parts)), '-', Math.max(...rows.map((r) => r.parts)),
  '| par', Math.min(...rows.map((r) => r.par)), '-', Math.max(...rows.map((r) => r.par)),
  '| 深度', Math.min(...rows.map((r) => r.depth)), '-', Math.max(...rows.map((r) => r.depth)));
console.log('环半径', Math.min(...rows.map((r) => r.rMin)), '-', Math.max(...rows.map((r) => r.rMin)),
  '（外径', (Math.min(...rows.map((r) => r.rMin)) + 6).toFixed(0), '-', (Math.max(...rows.map((r) => r.rMin)) + 6).toFixed(0), '）');
console.log('缩到参考屏的环半径', Math.min(...rows.map((r) => r.px)), '-', Math.max(...rows.map((r) => r.px)));
console.log('缺口值', [...new Set(rows.map((r) => r.gap))].join(' '));
console.log('配色数', Math.min(...rows.map((r) => r.colors)), '-', Math.max(...rows.map((r) => r.colors)));
console.log('立绘位最小间隙', Math.min(...rows.map((r) => r.girlGap)), 'px（负数=压进去了）');
console.log('\n规则违例', bad.length);
for (const b of bad.slice(0, 40)) console.log('  ✗', b);
console.log('\n每组 hard 是否最重（未列出的组 = 通过）');
for (const g of groupNotes) console.log('  ·', g);
if (!groupNotes.length) console.log('  全部 20 组通过');
if (process.argv.includes('--json')) fs.writeFileSync(path.join(OUT, 'verify.json'), JSON.stringify({ rows, bad, groupNotes }, null, 1));
