/*
 * 第二代关卡生成器（故事模式）：结构 → 缺口/角度 → 配色 → 求解 → 打分
 *
 * 与旧生成器的区别写在 policy.js 的注释里。这里只做三件事：
 *   1. place()      在网格上摆环（自由布局 / 图案关按形状取格子）
 *   2. instantiate() 给每个环定缺口宽度与朝向、凸钉、炸弹、颜色
 *   3. measure()    用 src/core.js 的真实物理跑一遍：合法性、最少步数、缩放
 *
 * 依赖：../levelgen/neon-heist-levelgen/src/core.js（碰撞与求解器，未改动语义）
 */
'use strict';

const path = require('path');
const SRC = path.join(__dirname, '..', '..', 'src');   // 仓库的 src/core.js（游戏和生成器共用同一份物理）
require(path.join(SRC, 'core.js'));
const C = globalThis.RRCore;
const P = require('./policy.js');
const SH = require('./shapes.js');

const DEG = Math.PI / 180;
const BOX = { w: 560, h: 700 };           // 摆位用的逻辑画布（之后按屏幕缩放）
const GIRL = P.POLICY.GIRL;               // 右下角立绘位（instantiate 也要用）
const RING_PX_MIN = 26;                   // 缩到参考屏后环半径下限

// place() 里每个失败出口都记一笔，调参时才知道到底卡在哪一条
const DBG = { fail: {} };
const fail = (tag) => { DBG.fail[tag] = (DBG.fail[tag] || 0) + 1; return null; };

// ---------- 小工具 ----------
function rng(seed) { let s = (seed >>> 0) || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const pick = (R, a) => a[Math.floor(R() * a.length)];
const randInt = (R, [lo, hi]) => lo + Math.floor(R() * (hi - lo + 1));
function shuffle(R, a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const round = (v, k) => Math.round(v * 10 ** k) / 10 ** k;

// 立绘位判定：圆（环，含管壁）与矩形相交？
const hitRect = (cx, cy, rad, rc) => {
  const nx = Math.max(rc.x0, Math.min(cx, rc.x1));
  const ny = Math.max(rc.y0, Math.min(cy, rc.y1));
  return (cx - nx) * (cx - nx) + (cy - ny) * (cy - ny) < rad * rad;
};
// 线段（直杆）与矩形相交？——按杆宽扫一遍，比点采样可靠
const segHitRect = (x, y, dirDeg, len, halfW, rc) => {
  const a = dirDeg * DEG, ux = Math.cos(a), uy = Math.sin(a);
  for (let t = 0; t <= len; t += 3) {
    for (let o = -halfW; o <= halfW; o += halfW) {
      const px = x + ux * t - uy * o, py = y + uy * t + ux * o;
      if (px > rc.x0 && px < rc.x1 && py > rc.y0 && py < rc.y1) return true;
    }
  }
  return false;
};

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (amt >= 0) { r += (255 - r) * amt; g += (255 - g) * amt; b += (255 - b) * amt; }
  else { r *= 1 + amt; g *= 1 + amt; b *= 1 + amt; }
  const h = (v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0');
  return '#' + h(r) + h(g) + h(b);
}

// ---------- 1. 摆环 ----------
/*
 * 教学三关（2/3/4 个零件）手摆：新手第一眼要能数清楚有几个环。
 */
const TINY = {
  2: { pts: [[0, 0], [108, 0]], links: [[0, 1]] },
  3: { pts: [[0, 0], [108, 0], [216, 0]], links: [[0, 1], [1, 2]] },
  4: { pts: [[0, 0], [108, 0], [54, 94], [54, -94]], links: [[0, 1], [0, 2], [1, 3]] },
};
function tiny(n, R) {
  const spec = TINY[n];
  if (!spec) return null;
  const r = 42;
  const xs = spec.pts.map((p) => p[0]), ys = spec.pts.map((p) => p[1]);
  const ox = (Math.min(...xs) + Math.max(...xs)) / 2, oy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const letters = 'abc';
  const nodes = spec.pts.map((p, i) => ({ id: i === 0 ? 'h1' : letters[i - 1], x: p[0] - ox, y: p[1] - oy, r }));
  const name = new Map([[0, 'h1']]);
  return {
    r, stem: 24, s: 108, lat: 'sq', hubs: [0], ids: [], adj: [], sel: new Set(), depth: new Map(),
    parent: new Map(), links: spec.links, extra: [], bars: [], cand: nodes, name,
    nodes, rawLinks: spec.links.map(([o, h]) => [nodes[o].id, nodes[h].id]),
  };
}

function place(spec, R) {
  // 变体：同一关可以换格子（三角/方）、换环尺寸档、换间距和扇出。
  // 有些尺寸/间距组合会稳定产生“空夹套互顶”的死锁（见 docs/level-rules-v2.md），
  // 换一个变体就绕开了，不必为个别关卡改规则。
  const V = spec.variant || {};
  const isPat = !!spec.pattern;          // 图案关：格子来自手绘图案，不用网格
  // 图案关固定最小环 + 最短杆：5 行 x 5 列的图案要整块塞进立绘区上方的可用带（530 高），
  // 环一大（r=46/50）就溢出去了，形状会被裁掉。
  const r = isPat ? P.POLICY.R_MIN : (V.r || (spec.rings >= 12 ? 42 : pick(R, P.POLICY.R_TIERS)));
  const stem = isPat ? randInt(R, [20, 22]) : (V.stem || randInt(R, [20, 26]));
  const s = 2 * r + stem;
  const lat = isPat ? 'sq' : (V.lat || spec.lattice);
  const dy = lat === 'tri' ? s * Math.sqrt(3) / 2 : s;
  const nx = Math.max(3, Math.round(BOX.w / s));
  const ny = Math.max(3, Math.round(BOX.h / dy));
  const girl = P.POLICY.GIRL;   // 右下角立绘位（policy.js 里唯一一处定义）
  const flip = R() < 0.5;

  const cand = [];
  if (isPat) {
    // 图案关：格子就是手绘图案（见 shapes.js 的 PATTERNS），不走网格取格。
    // 图案原样铺开、居中，不筛选、不增删——形状的格子数就是这关的环数。
    const art = SH.PATTERNS[spec.pattern];
    const ay = art.length, ax = art[0].length;
    const oax = ((ax - 1) * s) / 2, oay = ((ay - 1) * s) / 2;
    for (let j = 0; j < ay; j++) for (let i = 0; i < ax; i++) {
      if (art[j][i] !== '#') continue;
      cand.push({ x: i * s - oax, y: j * s - oay, k: cand.length, on: true });
    }
    if (cand.length < 6) return fail('fewCells');
  } else {
    const ox = ((nx - 1) * s) / 2, oy = ((ny - 1) * dy) / 2;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      let x = i * s - ox + (lat === 'tri' && j % 2 ? s / 2 : 0);
      let y = j * dy - oy;
      if (flip) [x, y] = [y, x];
      if (Math.abs(x) + r + 8 > BOX.w / 2 || Math.abs(y) + r + 8 > BOX.h / 2) continue;
      // 立绘位：环的外缘（r + 管壁 6）都不许进这块。以前这里是一条写死的
      // 屏幕坐标阈值（x>50 且 y>80），和 girl 矩形对不上，还只挡了格子、没挡平移。
      if (hitRect(x, y, r + C.TUBE / 2 + P.POLICY.GIRL_PAD, girl)) continue;
      cand.push({ x, y, k: cand.length, on: true });
    }
    if (cand.length < 3) return fail('fewCells');
  }

  // 图案关允许斜着连：心形的两个瓣、闪电的折点都要连上，否则图案是碎开的
  const reach = isPat ? s * 1.45 : s * 1.06;
  const adj = cand.map(() => []);
  for (let a = 0; a < cand.length; a++) for (let b = a + 1; b < cand.length; b++) {
    const d = Math.hypot(cand[a].x - cand[b].x, cand[a].y - cand[b].y);
    if (d < reach) { adj[a].push(b); adj[b].push(a); }
  }
  // 落单的格子（被角色占位切出来的角落）直接丢掉，不要整关判失败
  const live = cand.map((_, i) => i).filter((i) => adj[i].length);
  if (live.length < 3) return fail('fewLive');
  const remap = new Map(live.map((k, i) => [k, i]));
  const adj2 = live.map((k) => adj[k].filter((x) => remap.has(x)).map((x) => remap.get(x)));
  const cand2 = live.map((k) => ({ ...cand[k], k: remap.get(k) }));
  cand.length = 0; cand2.forEach((c) => cand.push(c));
  adj.length = 0; adj2.forEach((a) => adj.push(a));

  const wantRings = spec.rings;
  let sel;
  if (spec.pattern) {
    // 图案关：全部格子都留下，环数由图案决定
    sel = new Set(cand.map((c) => c.k));
  } else {
    const order = cand.slice().sort((a, b) => Math.hypot(a.x, a.y + BOX.h * 0.12) - Math.hypot(b.x, b.y + BOX.h * 0.12));
    sel = new Set([order[Math.floor(R() * Math.min(5, order.length))].k]);
    while (sel.size < wantRings) {
      const cnt = new Map();
      for (const k of sel) for (const nb of adj[k]) if (!sel.has(nb)) cnt.set(nb, (cnt.get(nb) || 0) + 1);
      if (!cnt.size) return fail('growStuck');
      const arr = []; let tot = 0;
      for (const [k, c] of cnt) { const w = c ** 1.8 * (0.55 + R()); arr.push([k, w]); tot += w; }
      let u = R() * tot, chosen = arr[0][0];
      for (const [k, w] of arr) { u -= w; if (u <= 0) { chosen = k; break; } }
      sel.add(chosen);
    }
  }
  const ids = [...sel];
  if (ids.length < 3) return fail('fewIds');

  // 连通性检查（图案关可能被切碎）
  const seen = new Set([ids[0]]); const q = [ids[0]];
  while (q.length) { const x = q.pop(); for (const nb of adj[x]) if (sel.has(nb) && !seen.has(nb)) { seen.add(nb); q.push(nb); } }
  if (seen.size !== sel.size) return fail('disconnect');

  const deg = (k) => adj[k].filter((x) => sel.has(x)).length;
  let hubs, depth, parent, links, kids;

  if (spec.pattern) {
    // 图案关：从图案中心往外长成一棵树（BFS）。
    // 不能用“最近邻串成一条链”：十字/星形这类有分叉的图案，链走到一端后
    // 最近的下一格可能在 3 个格距外，杆会拉得离谱、直接判非法。
    const cx = cand.reduce((a, c) => a + c.x, 0) / ids.length;
    const cy = cand.reduce((a, c) => a + c.y, 0) / ids.length;
    const byCenter = ids.slice().sort((a, b) =>
      Math.hypot(cand[a].x - cx, cand[a].y - cy) - Math.hypot(cand[b].x - cx, cand[b].y - cy));
    const nHubs = ids.length >= 12 ? 2 : 1;
    hubs = [];
    for (const k of byCenter) {
      if (hubs.length >= nHubs) break;
      if (hubs.some((h) => Math.hypot(cand[h].x - cand[k].x, cand[h].y - cand[k].y) < s * 2)) continue;
      hubs.push(k);
    }
    if (!hubs.length) hubs.push(byCenter[0]);
    depth = new Map(); parent = new Map(); links = []; kids = new Map();
    const maxKids2 = 3, maxDepth2 = 6;
    const queue = hubs.slice();
    queue.forEach((h) => depth.set(h, 0));
    for (let qi = 0; qi < queue.length; qi++) {
      const x = queue[qi];
      if (depth.get(x) >= maxDepth2) continue;
      for (const nb of shuffle(R, adj[x].slice())) {
        if (!sel.has(nb) || depth.has(nb)) continue;
        if ((kids.get(x) || 0) >= maxKids2) break;
        depth.set(nb, depth.get(x) + 1); parent.set(nb, x); links.push([x, nb]);
        kids.set(x, (kids.get(x) || 0) + 1);
        queue.push(nb);
      }
    }
    for (const k of ids) {
      if (depth.has(k)) continue;
      let best = null, bd = 1e9;
      for (const nb of adj[k]) {
        if (!depth.has(nb)) continue;
        const pen = (kids.get(nb) || 0) * 10 + depth.get(nb);
        if (pen < bd) { bd = pen; best = nb; }
      }
      if (best == null) continue;
      depth.set(k, depth.get(best) + 1); parent.set(k, best); links.push([best, k]);
      kids.set(best, (kids.get(best) || 0) + 1);
    }
    if (depth.size !== sel.size) return fail('pathDepth');
  } else {
    // 根环：分散
    const nHubs = Math.max(1, Math.min(randInt(R, spec.hubs), Math.floor(ids.length / 3)));
    hubs = [pick(R, ids.slice().sort((a, b) => deg(b) - deg(a)).slice(0, 4))];
    const hop = (from) => { const d = new Map([[from, 0]]), qq = [from]; while (qq.length) { const x = qq.shift(); for (const nb of adj[x]) if (sel.has(nb) && !d.has(nb)) { d.set(nb, d.get(x) + 1); qq.push(nb); } } return d; };
    while (hubs.length < nHubs) {
      const ds = hubs.map(hop);
      let best = null, bv = -1;
      for (const k of shuffle(R, ids.slice())) {
        if (hubs.includes(k)) continue;
        const v = Math.min(...ds.map((d) => d.get(k) ?? 99));
        if (v > bv) { bv = v; best = k; }
      }
      if (best == null || bv < 2) break;
      hubs.push(best);
    }
    // 一层一层地长（队列）：深度可预测（3-5），每个环最多 2-3 个孩子。
    // 孩子少 = 环身上的凸起少 = 空夹套不会把邻居堵死；深度够 = 有“先拆谁”的推理。
    const maxKids = V.kids || (spec.rings >= 18 ? 3 : spec.rings >= 12 ? 2 : 3), maxDepth = 5;
    depth = new Map(); parent = new Map(); links = [];
    kids = new Map();
    const queue = shuffle(R, hubs.slice());
    queue.forEach((h) => depth.set(h, 0));
    for (let qi = 0; qi < queue.length; qi++) {
      const x = queue[qi];
      if (depth.get(x) >= maxDepth) continue;
      for (const nb of shuffle(R, adj[x].slice())) {
        if (!sel.has(nb) || depth.has(nb)) continue;
        if ((kids.get(x) || 0) >= maxKids) break;
        depth.set(nb, depth.get(x) + 1); parent.set(nb, x); links.push([x, nb]);
        kids.set(x, (kids.get(x) || 0) + 1);
        queue.push(nb);
      }
    }
    // 没接上的格子挂到任意还有位置的孩子上
    for (const k of ids) {
      if (depth.has(k)) continue;
      for (const nb of adj[k]) {
        if (!depth.has(nb) || (kids.get(nb) || 0) >= maxKids) continue;
        depth.set(k, depth.get(nb) + 1); parent.set(k, nb); links.push([nb, k]);
        kids.set(nb, (kids.get(nb) || 0) + 1);
        break;
      }
    }
    // 格子快被填满时（23 个环塞进 24 格），按扇出上限是长不出来的：逐步放宽扇出，
    // 直到每个格子都有爹。宽出来的那几条边不会让关卡变难，只是少了一点“分散感”。
    for (let cap = maxKids + 1; cap <= maxKids + 3 && depth.size !== ids.length; cap++) {
      for (const k of ids) {
        if (depth.has(k)) continue;
        let best = null, bd = 1e9;
        for (const nb of adj[k]) {
          if (!depth.has(nb)) continue;
          const pen = (kids.get(nb) || 0) * 10 + depth.get(nb);
          if (pen < bd) { bd = pen; best = nb; }
        }
        if (best == null || depth.get(best) + 1 > maxDepth + 1) continue;
        if ((kids.get(best) || 0) >= cap) continue;
        depth.set(k, depth.get(best) + 1); parent.set(k, best); links.push([best, k]);
        kids.set(best, (kids.get(best) || 0) + 1);
      }
    }
    if (depth.size !== sel.size) return fail('treeDepth');
  }
  const rank = (k) => depth.get(k) * 1000 + k;

  // 桥：再给某个环加一个主环
  const dirDirs = new Map(ids.map((k) => [k, []]));
  const dirOf = (a, b) => Math.atan2(cand[b].y - cand[a].y, cand[b].x - cand[a].x);
  const addDir = (k, a) => dirDirs.get(k).push(a);
  for (const [o, h] of links) { addDir(o, dirOf(o, h)); addDir(h, dirOf(h, o)); }
  const linked = new Set(links.map(([a, b]) => a + '-' + b));
  const extra = [];
  const isHub = (k) => hubs.includes(k);
  for (const a of shuffle(R, ids.slice())) {
    if (extra.length >= spec.bridges) break;
    for (const b of adj[a]) {
      if (extra.length >= spec.bridges) break;
      if (!sel.has(b) || linked.has(a + '-' + b) || linked.has(b + '-' + a)) continue;
      if (isHub(b)) continue;
      const [o, h] = rank(a) < rank(b) ? [a, b] : [b, a];
      if (!isHub(o)) continue;   // 桥的另一头必须是根环：根环不用自己转，才能先飞走
      if (links.concat(extra).filter(([, hh]) => hh === h).length >= 2) continue;
      if (dirDirs.get(o).length > 3 || dirDirs.get(h).length > 3) continue;
      extra.push([o, h]); linked.add(o + '-' + h); linked.add(h + '-' + o);
      addDir(o, dirOf(o, h)); addDir(h, dirOf(h, o));
    }
  }

  // 居中 + 让出立绘位：**一次把 cand 坐标平移到最终位置**，后面的直杆、凸钉、
  // 炸弹都在最终坐标里判定。以前是最后才平移，于是“判位置”用的是平移前的坐标，
  // 布局一右移就压到右下的角色身上——这是漏判的根因。
  {
    const gx = ids.map((k) => cand[k].x), gy = ids.map((k) => cand[k].y);
    const ox = (Math.min(...gx) + Math.max(...gx)) / 2;
    let oy;
    if (isPat) {
      // 图案关：摆在立绘区以上的可用带正中（图案 5 行高 512，带高 530，正好）
      const bandMid = (-BOX.h / 2 + (girl.y0 - 10)) / 2;
      oy = (Math.min(...gy) + Math.max(...gy)) / 2 - bandMid;
    } else {
      // 普通关：bbox 中心对到棋盘中心偏上 20（给顶栏留视觉呼吸）
      oy = (Math.min(...gy) + Math.max(...gy)) / 2 + 20;
      // 居中后若仍有环探进立绘位（窄布局被居中后右下角会右移），整体上移，最多 120
      for (let i = 0; i < 12; i++) {
        const hit = ids.some((k) => hitRect(cand[k].x - ox, cand[k].y - oy, r + C.TUBE / 2 + P.POLICY.GIRL_PAD, girl));
        if (!hit) break;
        oy -= 10;
      }
    }
    for (const c of cand) { c.x -= ox; c.y -= oy; }
  }

  // 硬判定：平移之后任何一个环压到立绘位、或者顶出棋盘，就换种子
  for (const k of ids) {
    const c = cand[k];
    if (hitRect(c.x, c.y, r + C.TUBE / 2 + P.POLICY.GIRL_PAD, girl)) return fail('girl');
    if (Math.abs(c.x) + r + 6 > BOX.w / 2 || Math.abs(c.y) + r + 6 > BOX.h / 2) return fail('oob');
  }

  // 直杆：挂在外侧空处
  const bars = [];
  const barPts = (b) => {
    const out = [], ux = Math.cos(b.dir * DEG), uy = Math.sin(b.dir * DEG);
    for (let t = -b.len / 2; t <= b.len / 2; t += 5) out.push({ x: b.x + ux * t, y: b.y + uy * t });
    return out;
  };
  for (let tries = 0; bars.length < spec.bars && tries < 80; tries++) {
    const o = pick(R, ids);
    if (dirDirs.get(o).length >= 3) continue;
    const a = (randInt(R, [0, 23]) * 15) * DEG;
    const bx = cand[o].x + Math.cos(a) * (r + 15), by = cand[o].y + Math.sin(a) * (r + 15);
    const len = randInt(R, [72, 96]);
    const b = { x: bx, y: by, dir: a / DEG + 90, len };
    const pts = barPts(b);
    const clear = pts.every((p) => ids.every((k) => Math.hypot(cand[k].x - p.x, cand[k].y - p.y) > r + C.TUBE / 2 + C.BAR / 2 + 4))
      && pts.every((p) => Math.abs(p.x) < BOX.w / 2 && Math.abs(p.y) < BOX.h / 2)
      // 杆心在 (bx,by)，沿 dir 向两边各伸 len/2；注意 dir = a + 90，别拿径向算起点
      && !segHitRect(bx - Math.cos(b.dir * DEG) * len / 2, by - Math.sin(b.dir * DEG) * len / 2,
        b.dir, len, C.BAR / 2 + P.POLICY.GIRL_PAD, girl)
      && !bars.some((b2) => barPts(b2).some((p2) => pts.some((p) => Math.hypot(p2.x - p.x, p2.y - p.y) < C.BAR + 8)));
    if (!clear) continue;
    addDir(o, a);
    bars.push({ ...b, owner: o });
  }

  // 编号
  const name = new Map();
  hubs.forEach((k, i) => name.set(k, 'h' + (i + 1)));
  const letters = 'abcdefgkmnpqrstuvwxy';
  ids.filter((k) => !isHub(k)).sort((a, b) => rank(a) - rank(b)).forEach((k, i) => name.set(k, letters[i % letters.length] + (i >= letters.length ? '2' : '')));

  return {
    r, stem, s, lat, hubs, ids, adj, sel, depth, parent, links, extra,
    bars: bars.map((b) => ({ ...b })),
    cand, name,
    nodes: ids.map((k) => ({ id: name.get(k), x: Math.round(cand[k].x), y: Math.round(cand[k].y), r })),
    rawLinks: links.concat(extra).map(([o, h]) => [name.get(o), name.get(h)])
      .concat(bars.map((b, i) => [name.get(b.owner), 'z' + (i + 1)])),
  };
}

// ---------- 2. 缺口 / 凸钉 / 炸弹 / 颜色 ----------
function instantiate(st, spec, R) {
  const lv = { rings: [], links: st.rawLinks.slice() };
  const byName = new Map(st.nodes.map((n) => [n.id, n]));
  // 先用 core 算出每条连接真实的杆根方向与夹套方向（世界坐标，未旋转）
  const barRings = st.bars.map((b, i) => ({ id: 'z' + (i + 1), type: 'bar', x: b.x, y: b.y, dir: Math.round(b.dir), len: b.len, angle: 0 }));
  const all = st.nodes.concat(barRings);
  const geo = C.build({ rings: all.map((n) => (n.type === 'bar' ? n : { id: n.id, x: n.x, y: n.y, r: n.r, angle: 0 })), links: lv.links });
  const dirsOf = (id) => {
    const out = [];
    for (const L of geo.links) {
      if (all[L.owner].id === id) out.push(L.stubAt / DEG);
      if (all[L.held].id === id) out.push(L.clampAng / DEG);
    }
    return out;
  };
  const hubIds = new Set(st.hubs.map((k) => st.name.get(k)));
  const sweep = new Map();   // 每个环要转多少度（从初始朝向到夹套）

  for (const n of st.nodes) {
    const ring = { id: n.id, x: n.x, y: n.y, r: n.r };
    const avoid = dirsOf(n.id);
    if (hubIds.has(n.id)) { ring.angle = 0; lv.rings.push(ring); continue; }
    // 缺口只能放在“最大的那段自由弧”里：3 条连接的环放不下 96° 就自动收窄，但不低于 78°
    const sorted = avoid.map((v) => ((v % 360) + 360) % 360).sort((a, b) => a - b);
    let bestArc = [0, 360], bestLen = 0;
    for (let i = 0; i < sorted.length; i++) {
      const a0 = sorted[i];
      const a1 = i + 1 < sorted.length ? sorted[i + 1] : sorted[0] + 360;
      if (a1 - a0 > bestLen) { bestLen = a1 - a0; bestArc = [a0, a1]; }
    }
    const room = Math.floor(bestLen - 26);
    if (room < P.POLICY.GAP_MIN) return { fail: 'nogap ' + n.id };
    // 缺口宽度：目标值 ±2° 抖动，夹在 [78, 96] 与这段自由弧的可用宽度里
    const w = Math.max(P.POLICY.GAP_MIN,
      Math.min(P.POLICY.GAP_MAX, spec.gap + randInt(R, [-2, 2]), room));
    ring.gap = { at: 0, w };
    const releaseDeg = w / 2 - ((C.TUBE / 2 + C.CLAMP_LEN / 2) / n.r) / DEG;
    const clamps = [];
    for (const L of geo.links) if (all[L.held].id === n.id) clamps.push(L.clampAng / DEG);
    const okAt = (a) => avoid.every((v) => Math.abs(C.angDiff(a * DEG, v * DEG)) > (w / 2 + 11) * DEG);
    const cands = [];
    for (const c of clamps) {
      for (const sgn of [1, -1]) {
        for (const extra of [14, 30, 46, 62, 80]) {
          const a = (((c + sgn * (releaseDeg + extra)) % 360) + 360) % 360;
          if (okAt(a)) cands.push({ a, c, d: sgn * (releaseDeg + extra) });
        }
      }
    }
    if (cands.length) {
      const p = pick(R, cands);
      ring.angle = Math.round(p.a);
      sweep.set(n.id, { from: p.a, to: p.c, delta: p.d });
    } else {
      const ok = [];
      const mid = ((bestArc[0] + bestArc[1]) / 2) % 360;
      for (let a = 0; a < 360; a += 2) if (okAt(a)) ok.push(a);
      if (!ok.length) return { fail: 'nogap2 ' + n.id };
      ring.angle = ok.reduce((best, a) => (Math.abs(C.angDiff(a * DEG, mid * DEG)) < Math.abs(C.angDiff(best * DEG, mid * DEG)) ? a : best), ok[0]);
    }
    lv.rings.push(ring);
  }
  // 凸钉：只放在“这个环自己转过去的一路上不会撞到东西”的方向
  const tubeHit = (px, py, selfId) => {
    for (const q of st.nodes) {
      if (q.id === selfId) continue;
      if (Math.abs(Math.hypot(px - q.x, py - q.y) - q.r) < C.TUBE / 2 + C.KNOB + 3) return true;
    }
    for (const b of st.bars) {
      const ux = Math.cos(b.dir * DEG), uy = Math.sin(b.dir * DEG);
      const tt = Math.max(-b.len / 2, Math.min(b.len / 2, (px - b.x) * ux + (py - b.y) * uy));
      if (Math.hypot(px - (b.x + ux * tt), py - (b.y + uy * tt)) < C.BAR / 2 + C.KNOB + 3) return true;
    }
    return false;
  };
  for (const n of st.nodes) {
    if (hubIds.has(n.id) || R() >= spec.knobRate) continue;
    if (lv.rings.filter((x) => x.knobs).length >= 2) break;
    const ring = lv.rings.find((x) => x.id === n.id);
    if (!ring.gap) continue;
    const avoid = dirsOf(n.id), w = ring.gap.w, len = randInt(R, [18, 24]);
    // 钉子是随环一起转的：玩家可以把环回转到任意角度，所以钉尖扫过的是整个环带。
    // 环带一旦碰到立绘位，这关就不在这颗环上放钉（换一颗，不是放弃这一关）。
    if (hitRect(n.x, n.y, n.r + len + C.KNOB + P.POLICY.GIRL_PAD, GIRL)) continue;
    const sw = sweep.get(n.id);
    const ok = [];
    for (let a = 0; a < 360; a += 3) {
      if (Math.abs(C.angDiff(a * DEG, 0)) <= (w / 2 + 20) * DEG) continue;                     // 不在缺口里
      if (avoid.some((v) => Math.abs(C.angDiff((a + ring.angle) * DEG, v * DEG)) <= ((C.CLAMP_LEN + C.KNOB * 2) / n.r + 5 * DEG))) continue;
      let clear = true;
      // 转动过程中凸钉经过的整段弧都要是空的
      const d0 = sw ? sw.delta : 0;
      for (let st2 = 0; st2 <= Math.abs(d0) && clear; st2 += 6) {
        const world = (a + ring.angle + Math.sign(d0) * st2) * DEG;
        for (let t = n.r + 8; t <= n.r + len + C.KNOB && clear; t += 4) {
          const px = n.x + Math.cos(world) * t, py = n.y + Math.sin(world) * t;
          if (tubeHit(px, py, n.id)) clear = false;
          if (px > GIRL.x0 - P.POLICY.GIRL_PAD && px < GIRL.x1 + P.POLICY.GIRL_PAD
            && py > GIRL.y0 - P.POLICY.GIRL_PAD && py < GIRL.y1 + P.POLICY.GIRL_PAD) clear = false;
        }
      }
      if (clear) ok.push(a);
    }
    if (ok.length) ring.knobs = [{ at: pick(R, ok), len }];
  }
  // 炸弹：挂在一个叶子环上，朝别的零件方向伸出去（挡住转动）
  if (spec.bomb) {
    const holders = new Set(lv.links.map(([, h]) => h));
    const leaves = lv.rings.filter((x) => !hubIds.has(x.id) && holders.has(x.id) && lv.links.filter(([, h]) => h === x.id).length === 1);
    shuffle(R, leaves);
    for (const ring of leaves) {
      const ok = [];
      const avoid = dirsOf(ring.id), w = ring.gap.w;
      // 炸弹同理：它挂在环上一起转，整条环带（r+22±16）都得避开立绘位
      if (hitRect(ring.x, ring.y, ring.r + 22 + 16 + P.POLICY.GIRL_PAD, GIRL)) continue;
      for (let a = 0; a < 360; a += 4) {
        const world = (a + ring.angle) * DEG;
        if (Math.abs(C.angDiff(a * DEG, 0)) <= (w / 2 + 22) * DEG) continue;
        if (avoid.some((v) => Math.abs(C.angDiff(world, v * DEG)) <= ((C.CLAMP_LEN + 32) / ring.r + 4 * DEG))) continue;
        let near = 0, clear = true;
        for (const q of st.nodes) {
          if (q.id === ring.id) continue;
          const d = Math.hypot(ring.x + Math.cos(world) * (ring.r + 22) - q.x, ring.y + Math.sin(world) * (ring.r + 22) - q.y);
          if (d < q.r + C.TUBE / 2 + 18) { clear = false; break; }
          if (d < q.r + C.TUBE / 2 + 34) near++;
        }
        // 炸弹跟着环一起转：整段转动弧上都不能撞到东西
        const sw2 = sweep.get(ring.id);
        const dlt = sw2 ? sw2.delta : 0;
        for (let st2 = 0; st2 <= Math.abs(dlt) && clear; st2 += 5) {
          const w2 = world + Math.sign(dlt) * st2 * DEG;
          for (const q of st.nodes) {
            if (q.id === ring.id) continue;
            const px = ring.x + Math.cos(w2) * (ring.r + 22), py = ring.y + Math.sin(w2) * (ring.r + 22);
            if (Math.abs(Math.hypot(px - q.x, py - q.y) - q.r) < C.TUBE / 2 + 17) { clear = false; break; }
            if (hitRect(px, py, 16 + P.POLICY.GIRL_PAD, GIRL)) { clear = false; break; }
          }
        }
        if (clear && near) ok.push(a);
      }
      if (ok.length) { ring.knobs = (ring.knobs || []).concat([{ at: pick(R, ok), len: 8, rad: 16, bomb: true }]); break; }
    }
  }
  // 直杆落在后面（编号 z）
  barRings.forEach((b) => lv.rings.push({ ...b }));

  assignColors(lv, st, spec, R);
  return lv;
}

// 家族色 + 深浅：一棵“家”一个色相，深度决定深浅；相邻（有连接）不同色
function assignColors(lv, st, spec, R) {
  const parentOf = new Map(st.rawLinks.map(([o, h]) => [h, o]));
  const roots = [...new Set(lv.rings.filter((r) => r.type !== 'bar' && !parentOf.has(r.id)).map((r) => r.id))];
  const famOf = (id) => {
    // 只有一个根时，按根的第一层孩子分家，颜色才分得开
    let x = id, prev = null;
    while (parentOf.has(x)) { prev = x; x = parentOf.get(x); }
    return roots.length === 1 ? (prev || x) : x;
  };
  // 家族按大小排序；最多用 3 个色相（多了就看不出“成套”）
  const famSize = new Map();
  for (const r of lv.rings) if (r.type !== 'bar') { const f = famOf(r.id); famSize.set(f, (famSize.get(f) || 0) + 1); }
  const fams = [...famSize.keys()].sort((a, b) => famSize.get(b) - famSize.get(a));
  const all = Object.values(P.POLICY.HUES);
  const start = Math.floor(R() * all.length);
  const hues3 = [all[start % 7], all[(start + 2) % 7], all[(start + 4) % 7]];
  const hueOf = new Map(fams.map((f, i) => [f, hues3[i < 3 ? i : i % 3]]));
  const AMT = [-0.26, 0.06, 0.36];
  const depthOf = (id) => { let x = id, d = 0; while (parentOf.has(x) && d < 8) { x = parentOf.get(x); d++; } return d; };
  const rings = lv.rings.filter((r) => r.type !== 'bar');
  const flat = rings.length <= 4;
  rings.forEach((r, i) => {
    if (flat) { r.color = P.POLICY.PALETTE[i % P.POLICY.PALETTE.length]; return; }
    const hue = hueOf.get(famOf(r.id)) || hues3[0];
    r.color = shade(hue, AMT[Math.min(depthOf(r.id), 2)]);
  });
  // 有连接的不能同色：换深浅档（仍在 3 色相 × 3 档里，不会多出颜色）
  const amtIdx = new Map();   // id -> 用了第几档
  for (const r of rings) amtIdx.set(r.id, Math.min(depthOf(r.id), 2));
  for (let pass = 0; pass < 4; pass++) {
    let fixed = true;
    for (const [o, h] of lv.links) {
      const A = lv.rings.find((x) => x.id === o), B = lv.rings.find((x) => x.id === h);
      if (!A || !B || !A.color || !B.color || A.color !== B.color) continue;
      const k = (amtIdx.get(B.id) + 1) % 3;
      amtIdx.set(B.id, k);
      B.color = shade(hueOf.get(famOf(B.id)) || hues3[0], AMT[k]);
      if (B.color === A.color) { amtIdx.set(B.id, (k + 1) % 3); B.color = shade(hueOf.get(famOf(B.id)) || hues3[0], AMT[(k + 1) % 3]); }
      fixed = false;
    }
    if (fixed) break;
  }
  // 直杆属于主环那个家族（同一个色相），但深浅差一档：
  // 同色的话，玩家看不出“这根杆是被哪个环扣住的”，而直杆的归属正是这类关卡的关键信息。
  lv.rings.forEach((r) => {
    if (r.type !== 'bar') return;
    const owner = st.bars.find((b, j) => 'z' + (j + 1) === r.id);
    const O = owner && st.nodes.find((n) => st.name.get(owner.owner) === n.id);
    const oring = O && lv.rings.find((x) => x.id === O.id);
    if (!oring) { r.color = P.POLICY.PALETTE[0]; return; }
    if (flat) {
      const k = P.POLICY.PALETTE.indexOf(oring.color);
      let c = P.POLICY.PALETTE[(k + 3) % P.POLICY.PALETTE.length];
      if (c === oring.color) c = P.POLICY.PALETTE[(k + 5) % P.POLICY.PALETTE.length];
      r.color = c;
      return;
    }
    const hue = hueOf.get(famOf(oring.id)) || hues3[0];
    const k0 = amtIdx.has(oring.id) ? amtIdx.get(oring.id) : 1;
    const c1 = shade(hue, AMT[(k0 + 1) % 3]), c2 = shade(hue, AMT[(k0 + 2) % 3]);
    r.color = c1 !== oring.color ? c1 : c2;
  });
}

// 构造式求解：优先放走“不扣着任何东西”的环（叶子），卡住就回退换一种顺序。
// 比盲目 DFS 快一两个数量级：分支只在叶子之间，深度约等于环数。
function solveTree(G, s0, budget) {
  const lim = budget || 240;
  const seen = new Set();
  let nodes = 0;
  const key = (s) => s.ring.map((a) => (a ? 1 : 0)).join('') + '|' + s.link.map((a) => (a ? 1 : 0)).join('')
    + '|' + s.angles.map((a) => (s.ring ? Math.round(a / DEG / 4) : 0)).join(',');
  function dfs(s, moves) {
    if (s.ring.every((a) => !a)) return moves;
    if (++nodes > lim) return null;
    const k = key(s);
    if (seen.has(k)) return null;
    seen.add(k);
    const alive = s.ring.reduce((n, a) => n + (a ? 1 : 0), 0);
    const lids = s.link.reduce((n, a) => n + (a ? 1 : 0), 0);
    const opts = [];
    for (let i = 0; i < G.rings.length; i++) {
      if (!s.ring[i] || C.ownsLive(G, s, i) || C.blockReason(G, s, i)) continue;
      for (const d of C.candidateMoves(G, s, i)) {
        if (G.rings[i].kind !== 'bar' && Math.abs(d) > 190 * DEG) continue;   // 整圈转没有意义，还最贵
        const n = C.cloneState(s);
        const mv = C.sweep(G, n, i, d, null);
        if (Math.abs(mv) < 0.5 * DEG) continue;
        const gain = (alive - n.ring.reduce((x, a) => x + (a ? 1 : 0), 0)) * 100 + (lids - n.link.reduce((x, a) => x + (a ? 1 : 0), 0));
        if (gain <= 0) continue;
        opts.push({ n, m: { ring: i, delta: mv }, gain });
      }
    }
    opts.sort((a, b) => b.gain - a.gain);
    for (const o of opts) {
      const r = dfs(o.n, moves.concat([o.m]));
      if (r) return r;
    }
    return null;
  }
  const r = dfs(C.cloneState(s0), []);
  return r;
}

// ---------- 3. 量 ----------
function measure(lv, o) {
  const t0 = Date.now();
  const G = C.build(lv);
  const problems = C.validate(G);
  const rings = lv.rings.filter((r) => r.type !== 'bar');
  const xs = lv.rings.map((r) => r.x), ys = lv.rings.map((r) => r.y);
  const w = Math.max(...xs) - Math.min(...xs) + 2 * 48;
  const h = Math.max(...ys) - Math.min(...ys) + 2 * 48;
  const scale = Math.min(366 / w, 520 / h, 1.1);
  const minRingPx = Math.min(...rings.map((r) => r.r)) * scale;
  // 炸弹起步不能贴着任何东西
  for (const r of rings) for (const k of r.knobs || []) {
    if (!k.bomb) continue;
    const world = (k.at + (r.angle || 0)) * DEG;
    for (const q of rings) {
      if (q.id === r.id) continue;
      const px = r.x + Math.cos(world) * (r.r + k.len + 8), py = r.y + Math.sin(world) * (r.r + k.len + 8);
      if (Math.hypot(px - q.x, py - q.y) < q.r + C.TUBE / 2 + k.rad - 2) problems.push('bomb ' + r.id + ' touches ' + q.id);
    }
  }
  const m = {
    parts: lv.rings.length, rings: rings.length, bars: lv.rings.length - rings.length,
    knobs: rings.reduce((n, r) => n + (r.knobs || []).length, 0),
    bombs: rings.reduce((n, r) => n + (r.knobs || []).filter((k) => k.bomb).length, 0),
    links: lv.links.length,
    bridges: (() => { const c = {}; lv.links.forEach(([, h]) => (c[h] = (c[h] || 0) + 1)); return Object.values(c).filter((v) => v > 1).length; })(),
    depth: 0, scale: round(scale, 3), minRingPx: round(minRingPx, 1), w: Math.round(w), h: Math.round(h),
    problems,
  };
  const dep = new Map();
  const kids = {};
  lv.links.forEach(([o, h]) => (kids[o] = kids[o] || []).push(h));
  const d = (id) => { if (dep.has(id)) return dep.get(id); const v = 1 + Math.max(0, ...(kids[id] || []).map(d)); dep.set(id, v); return v; };
  m.depth = Math.max(...rings.map((r) => d(r.id)));
  if (problems.length || o.solve === false) { m.ms = Date.now() - t0; return m; }
  const s0 = C.initState(G);
  let f = { moves: solveTree(G, s0, o.budget) };
  m.ms = Date.now() - t0;
  if (!f.moves) { m.par = null; m.unsolvable = true; return m; }
  m.par = f.moves.length;
  const cnt = {};
  f.moves.forEach((mv) => (cnt[mv.ring] = (cnt[mv.ring] || 0) + 1));
  m.revisit = Object.values(cnt).filter((c) => c > 1).length;
  m.solution = f.moves.map((mv) => lv.rings[mv.ring].id + (G.rings[mv.ring].kind === 'bar'
    ? (mv.delta > 0 ? '+' : '') + Math.round(mv.delta) + 'px'
    : (mv.delta > 0 ? '+' : '') + Math.round(mv.delta / DEG) + '°')).join(' ');
  return m;
}

// ---------- 4. 生成一关 ----------
function generate(n, opts) {
  const o = opts || {};
  const spec0 = P.slot(n);
  const seeds = o.seeds || 60, t0 = Date.now();
  const stats = {}; const bump = (k) => (stats[k] = (stats[k] || 0) + 1);
  let best = null;
  for (let seed = 1; seed <= seeds; seed++) {
    if (o.timeLimit && Date.now() - t0 > o.timeLimit) { bump('timeout'); break; }
    if (best && Date.now() - t0 > (o.seedMs || (spec0.hard ? 2200 : 900))) break;
    if (Date.now() - t0 > (o.timeLimit || 8000)) { bump('timeout'); break; }
    const R = rng(seed * 7919 + n * 104729);
    const spec = Object.assign({}, spec0);
    if (o.relax) { spec.parts = Math.max(6, spec.parts - 1); spec.knobRate *= 0.55; }   // 兜底：少一个零件、少一点凸钉
    spec.rings = Math.max(2, spec.parts - spec.bars);
    // 布局变体：每 3 个种子换一次格子方向 / 环尺寸 / 间距 / 扇出，避开个别组合的死锁
    if (!spec.pattern && !o.noVariant) {
      const v = Math.floor((seed - 1) / 3);
      spec.variant = {
        lat: v % 2 ? (spec.lattice === 'tri' ? 'sq' : 'tri') : spec.lattice,
        r: spec.rings >= 18 ? (v % 3 === 0 ? 42 : v % 3 === 1 ? 44 : 42) : [42, 46, 50][v % 3],
        stem: [20, 26, 30, 22, 34][Math.floor(v / 2) % 5],
        kids: spec.rings >= 18 ? [3, 3, 4][v % 3] : [3, 2, 3][v % 3],
      };
    }
    const st = (spec.n <= 3 && TINY[spec.parts]) ? tiny(spec.parts, R) : place(spec, R);
    if (!st) { bump('nolayout'); continue; }
    if (spec.pattern && st.nodes.length < spec.rings) {
      // 图案关的形状装不下那么多环：环数按形状能放下的来，零件数随之调整
      spec.rings = st.nodes.length;
      spec.parts = spec.rings + spec.bars;
    }
    const lv = instantiate(st, spec, R);
    if (lv.fail) { bump(lv.fail.split(' ')[0]); continue; }
    if (spec.hard) lv.hard = true;
    lv.pattern = spec.pattern || null;
    const quick = measure(lv, { solve: false });
    if (quick.problems.length) { bump('invalid'); continue; }
    if (quick.minRingPx < RING_PX_MIN) { bump('small'); continue; }
    if (!spec.pattern && quick.parts !== spec.parts) { bump('parts' + quick.parts); continue; }
    const m = measure(lv, { nodes: o.nodes || 9000, budget: o.budget });
    if (m.problems.length) { bump('invalid2'); continue; }
    if (m.par == null) { bump('unsolvable'); continue; }
    if (m.par > m.parts + 8) { bump('par高'); continue; }
    if (m.parts >= 4 && m.par < Math.ceil(m.parts * 0.6)) { bump('par低'); continue; }
    // 机制要求
    if (spec.n >= 8 && !spec.pattern && (m.depth < 3 || m.depth > 6)) { bump('depth'); continue; }
    if (spec.bomb && !m.bombs) { bump('nobomb'); continue; }
    if (spec.n === 4 && !m.knobs) { bump('noknob'); continue; }
    if (spec.n === 6 && !m.bridges) { bump('nobridge'); continue; }
    if (spec.hard && spec.bridges && n <= 30 && !m.bridges) { bump('nobridge2'); continue; }
    const score = Math.abs(m.par - m.parts) * 0.5 + Math.abs(m.depth - 4) * 0.9 - 0.35 * m.bombs - 0.25 * m.bridges - 0.05 * m.knobs;
    if (!best || score < best.score) best = { seed, score, level: lv, m, pattern: spec.pattern };
    if (o.first) break;
  }
  return { n, spec: spec0, best, stats, ms: Date.now() - t0 };
}

// ---------- 5. 输出 ----------
const COLOR_NAME = {};
for (const [k, v] of Object.entries(P.POLICY.HUES)) COLOR_NAME[v] = k.toUpperCase();

function fmtPiece(r, hexmap) {
  const c = hexmap[r.color] || JSON.stringify(r.color);
  if (r.type === 'bar') return `{ id: '${r.id}', type: 'bar', x: ${r.x}, y: ${r.y}, dir: ${r.dir}, len: ${r.len}, color: ${c} }`;
  let s = `{ id: '${r.id}', x: ${r.x}, y: ${r.y}, r: ${r.r}, color: ${c}`;
  if (r.gap) s += `, gap: { at: ${r.gap.at}, w: ${r.gap.w} }`;
  s += `, angle: ${r.angle || 0}`;
  if (r.knobs && r.knobs.length) {
    s += ', knobs: [' + r.knobs.map((k) => `{ at: ${k.at}, len: ${k.len}${k.rad ? `, rad: ${k.rad}` : ''}${k.bomb ? ', bomb: true' : ''} }`).join(', ') + ']';
  }
  return s + ' }';
}

function formatLevels(levels, hexmap) {
  // 颜色用名字写（PINK / CYAN …）比裸 hex 好读，但名字得在文件里先声明出来
  const nameHex = {};
  for (const [hex, nm] of Object.entries(hexmap)) nameHex[nm] = hex;
  const usedNames = [...new Set(levels.flatMap((l) => l.rings.map((r) => hexmap[r.color]))
    .filter((nm) => nm && nameHex[nm]))];
  const decl = usedNames.length
    ? '  // 调色板（色相名 → hex）\n' + usedNames.map((nm) => `  const ${nm} = '${nameHex[nm]}';`).join('\n') + '\n'
    : '';
  const head = `/*
 * 1-100 关（故事模式）。由 gen2 生成并通过验收：docs/level-rules-v2.md + gen2/policy.js。
 * 坐标原点在棋盘中心，y 向下；角度单位是度，0° 指向右，顺时针为正。
 * gap: 缺口（相对环自身朝向的中心角与宽度），没有 gap 的是闭合环。angle: 初始转角。
 * knobs: 环身上的凸起；rad 是半径（炸弹 16），bomb: true 是炸弹。
 * links: [主环, 被扣环]；被扣环被两个主环扣着就是“桥”。
 */
(function (root) {
  'use strict';
${decl}  root.RRLevels = [
`;
  const body = levels.map((l, i) => {
    // name / en 留给剧情组填，没填就不占位（空字符串比缺字段更难看）
    const meta = [`n: ${i + 1}`];
    if (l.name) meta.push(`name: ${JSON.stringify(l.name)}`);
    if (l.en) meta.push(`en: ${JSON.stringify(l.en)}`);
    if (l.tip) meta.push(`tip: ${JSON.stringify(l.tip)}`);
    if (l.hard) meta.push('hard: true');
    if (l.pattern) meta.push(`pattern: ${JSON.stringify(l.pattern)}`);
    return `    {
      ${meta.join(', ')},
      rings: [
${l.rings.map((r) => '        ' + fmtPiece(r, hexmap) + ',').join('\n')}
      ],
      links: [${l.links.map(([a, b]) => `['${a}', '${b}']`).join(', ')}],
    },`;
  }).join('\n');
  return head + body + `
  ];
})(typeof window !== 'undefined' ? window : globalThis);
`;
}

module.exports = { DBG, rng, place, instantiate, measure, generate, formatLevels, COLOR_NAME, RING_PX_MIN, BOX, TINY, tiny, policy: P };
