/*
 * 生成第 1-100 关，写成游戏用的 src/levels.js。
 *
 * 用法：
 *   node tools/gen2/make-levels.js                  # 只跑到 out/levels.js（默认，不动游戏数据）
 *   node tools/gen2/make-levels.js --write          # 跑完直接覆盖 src/levels.js
 *   node tools/gen2/make-levels.js --from 41 --to 60 --write   # 只重做一段
 *
 * 跑完一定要跑：node tools/gen2/verify.js && tools/verify.sh layout.html
 *
 * 为什么默认不覆盖：这套数据是逐关跑物理求解挑出来的（100 关约 20-40 分钟），
 * 覆盖之前要能先看一眼差异。
 */
'use strict';
const fs = require('fs');
const path = require('path');
const G = require('./gen.js');
const P = require('./policy.js');

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const flag = (k) => args.includes('--' + k);
const FROM = +opt('from', 1), TO = +opt('to', 100);
const ROOT = path.join(__dirname, '..', '..');
const OUT = path.join(ROOT, '.tools', 'gen2-out', 'levels.js');   // .tools 不进 git，生成结果先落这儿
const SRC = path.join(ROOT, 'src', 'levels.js');
const MERGE = flag('write') && FROM > 1;

const r2 = (v) => Math.round(v * 100) / 100;
const emitRing = (r) => {
  if (r.type === 'bar') {
    return `        { id: '${r.id}', type: 'bar', x: ${r2(r.x)}, y: ${r2(r.y)}, dir: ${r2(r.dir)}, len: ${r2(r.len)}, color: '${r.color}' }`;
  }
  const parts = [`id: '${r.id}'`, `x: ${r2(r.x)}`, `y: ${r2(r.y)}`, `r: ${r2(r.r)}`, `color: '${r.color}'`];
  if (r.gap) parts.push(`gap: { at: ${r2(r.gap.at)}, w: ${r2(r.gap.w)} }`);
  parts.push(`angle: ${r2(r.angle)}`);
  if (r.knobs && r.knobs.length) {
    const ks = r.knobs.map((k) => (k.bomb
      ? `{ at: ${r2(k.at)}, len: ${r2(k.len)}, rad: ${r2(k.rad)}, bomb: true }`
      : `{ at: ${r2(k.at)}, len: ${r2(k.len)} }`)).join(', ');
    parts.push(`knobs: [${ks}]`);
  }
  return `        { ${parts.join(', ')} }`;
};

const emitLevel = (lv) => {
  const head = [];
  if (lv.pattern) head.push(`pattern: '${lv.pattern}'`);
  if (lv.tip) head.push(`tip: ${JSON.stringify(lv.tip)}`);
  const h = head.length ? `      ${head.join(', ')},\n` : '';
  const rings = lv.rings.map(emitRing).join(',\n');
  const links = lv.links.map(([a, b]) => `['${a}', '${b}']`).join(', ');
  return `    {\n${h}      rings: [\n${rings},\n      ],\n      links: [${links}],\n    },`;
};

/* 头部注释和 src/levels.js 现有的保持一致：这里是唯一的写入方，改格式就改这一段 */
const HEADER = `/*
 * 关卡数据（第 1-100 关）。由 tools/gen2 生成并通过验收：docs/level-rules-v2.md。
 *
 * 每 20 关一章，共 5 章；每 5 关一组，第 5 关是困难关（chapters.js 的 isHard 判 n % 5 === 4）。
 *
 * 坐标为逻辑像素，原点在棋盘中心，y 轴向下；角度单位为度，0° 指向右，顺时针为正。
 * gap: 缺口（相对环自身的朝向和宽度），没有 gap 的是闭合环。angle: 初始转角。
 * knobs: 环身上凸出的短杆，转动时会撞到别的东西。rad 是末端半径（炸弹 16，普通凸钉 7，不写就是 7）。
 * bomb: true 是炸弹——规则上只是一个更胖的凸钉，挡住别的零件，不判负。
 * type: 'bar' 是直杆（dir 方向、len 长度）。
 * links: [主环, 被扣环]，主环伸出杆子，夹套套在被扣环的管子上。被两个主环扣着的就是桥。
 * pattern: 这一关摆成图案（heart / star / cross / spiral / arrow / diamond / ring / bolt / letterN）。
 *
 * 颜色：色相取自项目色板（粉、青、橙、柠檬、紫、红），每个色相按依赖深度分三档深浅。
 * 同一个"家"（一个根环和它扣住的整棵子树）同色相，所以颜色本身就是成套标识。
 */
(function (root) {
  'use strict';

  root.RRLevels = [
`;

function genOne(n) {
  for (let round = 0; round < 4; round++) {
    const res = G.generate(n, { seeds: 80, seedMs: 1400 + round * 900, seed0: 1 + round * 100, relax: round >= 2 });
    if (res.best) return { n, hard: !!res.best.level.hard, pattern: res.best.level.pattern || null,
      rings: res.best.level.rings, links: res.best.level.links, tip: P.INTRO[n] || '', seed: res.best.seed };
    process.stdout.write(`  retry ${n} round ${round + 1} ${JSON.stringify(res.stats)}\n`);
  }
  return null;
}

const out = [];
const failed = [];
for (let n = FROM; n <= TO; n++) {
  const t0 = Date.now();
  const lv = genOne(n);
  if (!lv) { failed.push(n); console.log(n, 'FAIL'); continue; }
  out.push(lv);
  console.log(n, lv.hard ? 'HARD' : '    ', 'parts', lv.rings.length, 'seed', lv.seed, (Date.now() - t0) + 'ms');
}

if (failed.length) {
  console.log('\n失败关卡：' + failed.join(', ') + '（重跑：--from/--to 只跑这几关）');
  if (failed.length) process.exit(1);
}

let body;
if (MERGE) {
  // 只替换一段：读现有 src/levels.js 的关卡顺序，按序号覆盖
  require(SRC);
  const cur = globalThis.RRLevels;
  if (cur.length < TO) { console.log('src/levels.js 只有 ' + cur.length + ' 关，--from ' + FROM + ' 超出范围'); process.exit(1); }
  out.forEach((lv) => { cur[lv.n - 1] = { pattern: lv.pattern || undefined, tip: lv.tip || undefined, rings: lv.rings, links: lv.links }; });
  body = cur.map(emitLevel).join('\n');
} else {
  body = out.map(emitLevel).join('\n');
}

const text = HEADER + body + '\n  ];\n})(typeof window !== \'undefined\' ? window : globalThis);\n';
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, text);
if (flag('write')) fs.writeFileSync(SRC, text);
console.log('\n写出 ' + OUT + (flag('write') ? ' 和 src/levels.js' : '（加 --write 覆盖 src/levels.js）'));
