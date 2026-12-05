/*
 * 剧情气泡摆位（12-05 用户：「所有关卡的对话、旁白，在插画上与对应主角的摆位」）
 * 数据在 src/storypos.js：每张插画记着每个人物的脸框、说话人的嘴点、上下格分隔线。
 * 这里只做算术：把图上的百分比坐标换成屏幕像素，在说话人附近找一块「不压脸、不压别的气泡」的空地，
 * 再算出一条尾巴指向说话人。不碰 DOM，所以可以在 node 里单独测。
 * 屏幕坐标：像素，原点在气泡容器左上角。
 */
(function (root) {
  'use strict';
  // 图按 object-fit: cover 铺满容器时，图片百分比 → 像素
  function cover(W, H, iw, ih) {
    const s = Math.max(W / iw, H / ih), dw = iw * s, dh = ih * s;
    return { ox: (W - dw) / 2, oy: (H - dh) / 2, dw, dh };
  }
  const area = (a, b) => {
    const w = Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1), h = Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1);
    return w > 0 && h > 0 ? w * h : 0;
  };
  // 线段 p→q 是否穿过矩形 r（Liang–Barsky）
  function segHits(p, q, r) {
    let t0 = 0, t1 = 1;
    const dx = q.x - p.x, dy = q.y - p.y;
    const chk = (pp, qq) => {
      if (pp === 0) return qq >= 0;
      const t = qq / pp;
      if (pp < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; }
      return true;
    };
    return chk(-dx, p.x - r.x1) && chk(dx, r.x2 - p.x) && chk(-dy, p.y - r.y1) && chk(dy, r.y2 - p.y);
  }
  const inside = (pt, r) => pt.x >= r.x1 && pt.x <= r.x2 && pt.y >= r.y1 && pt.y <= r.y2;
  // 点到矩形的最近点
  const nearest = (pt, r) => ({ x: Math.min(Math.max(pt.x, r.x1), r.x2), y: Math.min(Math.max(pt.y, r.y1), r.y2) });

  /*
   * 手摆版（12-05 用户：气泡压在嘴上、头上、几个叠成一列，体验很差）。
   * 每张插画在 src/storypos.js 里按「图片百分比」写好每个气泡的中心 (cx,cy) 和尾巴要指的点 (tx,ty)。
   * 中心选在人物旁边的空地（天空、墙、水面、衣服），尾巴尖停在脸的外缘，不碰脸和嘴。
   * 这里只负责换算成像素、夹在屏幕和上下 UI 之内、和已摆的气泡错开。
   * o: { W, H, iw, ih, top, bottom, margin, page:{bubbles:[{i,cx,cy,tx?,ty?}]}, items:[{w,h}] }
   * 返回 [{ x, y, w, h, tail }]  x,y 是左上角；tail = null 或 tailShape(...)
   */
  function place(o) {
    const W = o.W, H = o.H, m = o.margin == null ? 12 : o.margin, top = o.top, bot = H - o.bottom;
    const cv = cover(W, H, o.iw, o.ih);
    const P = (xp, yp) => ({ x: cv.ox + xp / 100 * cv.dw, y: cv.oy + yp / 100 * cv.dh });
    const pg = o.page || {};
    const byI = {};
    (pg.bubbles || []).forEach((b) => { byI[b.i] = b; });
    const out = new Array(o.items.length).fill(null);
    const placed = [];
    const gap = 8;
    o.items.forEach((it, i) => {
      const d = byI[i]; if (!d) return;
      const w = it.w, h = it.h, C = P(d.cx, d.cy);
      let cx = Math.min(Math.max(C.x, m + w / 2), W - m - w / 2);
      let cy = Math.min(Math.max(C.y, top + h / 2), bot - h / 2);
      // 和已经摆好的气泡重叠就往下（放不下再往上）挪开
      const rect = () => ({ x1: cx - w / 2, y1: cy - h / 2, x2: cx + w / 2, y2: cy + h / 2 });
      const hit = () => { const r = rect(); return placed.find((q) => area({ x1: r.x1 - gap, y1: r.y1 - gap, x2: r.x2 + gap, y2: r.y2 + gap }, q)); };
      if (hit()) {
        // 重叠：在原位置附近按距离从近到远找一个不重叠的空位（左右挪的代价略高，尽量保持在人物旁边）
        const x0 = cx, y0 = cy, cand = [];
        for (let dy = -H; dy <= H; dy += 10) for (let dx = -W; dx <= W; dx += 10) cand.push([dx, dy, Math.hypot(dx * 1.4, dy)]);
        cand.sort((u, v) => u[2] - v[2]);
        for (const c of cand) {
          const nx = x0 + c[0], ny = y0 + c[1];
          if (nx < m + w / 2 || nx > W - m - w / 2 || ny < top + h / 2 || ny > bot - h / 2) continue;
          cx = nx; cy = ny; if (!hit()) break;
          cx = x0; cy = y0;
        }
      }
      const r = rect(); placed.push(r);
      let tail = null;
      if (d.tx != null) {
        const tip = P(d.tx, d.ty), nr = nearest(tip, r);
        if (Math.hypot(nr.x - tip.x, nr.y - tip.y) > 10) tail = tailShape(r, tip);
      }
      out[i] = { x: r.x1, y: r.y1, w, h, tail };
    });
    return out;
  }

  // 尾巴：底边落在气泡边框上，向说话人那边伸出去。返回描边折线和填充多边形的点
  function tailShape(r, tip) {
    const hw = 9, inset = 5, edgeMin = 18;
    let side;
    if (tip.y >= r.y2) side = 'b'; else if (tip.y <= r.y1) side = 't';
    else side = tip.x >= r.x2 ? 'r' : 'l';
    // 斜着指的（点在气泡的角外面）：按离得更远的那个方向选边
    if ((side === 'b' || side === 't') && (tip.x < r.x1 || tip.x > r.x2)) {
      const dx = tip.x < r.x1 ? r.x1 - tip.x : tip.x - r.x2, dy = side === 'b' ? tip.y - r.y2 : r.y1 - tip.y;
      if (dx > dy * 1.4) side = tip.x < r.x1 ? 'l' : 'r';
    }
    const cl = (v, a, b) => Math.max(Math.min(a, b), Math.min(Math.max(a, b), v));
    let b1, b2, i1, i2;
    if (side === 'b' || side === 't') {
      const cx = cl(tip.x, r.x1 + edgeMin, r.x2 - edgeMin), y = side === 'b' ? r.y2 : r.y1, s = side === 'b' ? -1 : 1;
      b1 = { x: cx - hw, y }; b2 = { x: cx + hw, y };
      i1 = { x: cx - hw, y: y + s * inset }; i2 = { x: cx + hw, y: y + s * inset };
    } else {
      const cy = cl(tip.y, r.y1 + edgeMin, r.y2 - edgeMin), x = side === 'r' ? r.x2 : r.x1, s = side === 'r' ? -1 : 1;
      b1 = { x, y: cy - hw }; b2 = { x, y: cy + hw };
      i1 = { x: x + s * inset, y: cy - hw }; i2 = { x: x + s * inset, y: cy + hw };
    }
    return { b1, b2, i1, i2, tip, side };
  }

  const api = { place, cover, tailShape };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.StoryLayout = api;
})(typeof window !== 'undefined' ? window : globalThis);
