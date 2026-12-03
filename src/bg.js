/*
 * 背景：程序绘制的原创日落海岸场景（夕阳、条纹太阳、海面倒影、棕榈剪影、远处楼群）。
 * 不使用任何外部图片素材。窗口尺寸变化时重绘到离屏画布。
 */
(function (root) {
  'use strict';

  function rng(seed) {
    let s = seed >>> 0;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  function palm(ctx, x, y, h, lean, s, flip) {
    const topX = x + lean * h, topY = y - h;
    const cx = x + lean * h * 0.15, cy = y - h * 0.55;
    // 树干：两侧各取一条二次曲线，宽度从下往上收窄
    const w0 = 16 * s, w1 = 7 * s;
    ctx.beginPath();
    ctx.moveTo(x - w0, y);
    ctx.quadraticCurveTo(cx - (w0 + w1) / 2, cy, topX - w1, topY);
    ctx.lineTo(topX + w1, topY);
    ctx.quadraticCurveTo(cx + (w0 + w1) / 2, cy, x + w0, y);
    ctx.closePath();
    ctx.fill();
    // 树干上的横纹
    ctx.save();
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = '#2a0b3d';
    ctx.lineWidth = 2 * s;
    for (let t = 0.08; t < 0.95; t += 0.07) {
      const px = (1 - t) * (1 - t) * x + 2 * (1 - t) * t * cx + t * t * topX;
      const py = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * cy + t * t * topY;
      const ww = w0 + (w1 - w0) * t;
      ctx.beginPath(); ctx.moveTo(px - ww, py); ctx.lineTo(px + ww, py + 3 * s); ctx.stroke();
    }
    ctx.restore();
    // 叶子
    const fronds = [-170, -140, -110, -75, -40, -10, 20];
    for (const deg0 of fronds) {
      const deg = flip ? -180 - deg0 : deg0;
      const a = (deg * Math.PI) / 180;
      const len = (h * 0.42 + (Math.abs(Math.sin(a * 3)) * h) / 10) * 1;
      const tipX = topX + Math.cos(a) * len;
      const tipY = topY + Math.sin(a) * len * 0.55 + len * 0.45;
      const midX = topX + Math.cos(a) * len * 0.5;
      const midY = topY + Math.sin(a) * len * 0.5 - len * 0.12;
      const nx = -Math.sin(a), ny = Math.cos(a);
      const lw = 22 * s;
      ctx.beginPath();
      ctx.moveTo(topX, topY);
      ctx.quadraticCurveTo(midX + nx * lw, midY + ny * lw, tipX, tipY);
      ctx.quadraticCurveTo(midX - nx * lw * 0.3, midY - ny * lw * 0.3, topX, topY);
      ctx.fill();
      // 叶片锯齿
      for (let k = 1; k < 8; k++) {
        const t = k / 8;
        const px = (1 - t) * (1 - t) * topX + 2 * (1 - t) * t * midX + t * t * tipX;
        const py = (1 - t) * (1 - t) * topY + 2 * (1 - t) * t * midY + t * t * tipY;
        const l = lw * (1 - t) * 1.1;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + nx * l + Math.cos(a) * l * 0.6, py + ny * l + Math.sin(a) * l * 0.6 + l * 0.5);
        ctx.lineTo(px + Math.cos(a) * l * 0.3, py + Math.sin(a) * l * 0.3);
        ctx.fill();
      }
    }
    ctx.beginPath();
    ctx.arc(topX - 6 * s, topY + 8 * s, 6 * s, 0, Math.PI * 2);
    ctx.arc(topX + 6 * s, topY + 10 * s, 6 * s, 0, Math.PI * 2);
    ctx.fill();
  }

  const SCENES = [];

  function paint(canvas, W, H, dpr, board, variant) {
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const rand = rng(1984);
    const m = Math.min(W, H);
    const scene = SCENES[variant] || SCENES[0];
    scene.draw(ctx, W, H, rand, m, dpr);

    // 棋盘背后压暗，保证环清晰
    if (board) {
      const bd = ctx.createRadialGradient(board.x, board.y, board.r * 0.2, board.x, board.y, board.r * 1.15);
      const dc = scene.dimColor || '10,3,30';
      bd.addColorStop(0, 'rgba(' + dc + ',' + (scene.dim || 0.62) + ')');
      bd.addColorStop(0.75, 'rgba(' + dc + ',' + (scene.dim || 0.62) * 0.65 + ')');
      bd.addColorStop(1, 'rgba(' + dc + ',0)');
      ctx.fillStyle = bd;
      ctx.fillRect(0, 0, W, H);
    }

    // 暗角
    const vg = ctx.createRadialGradient(W / 2, H / 2, m * 0.35, W / 2, H / 2, Math.hypot(W, H) * 0.6);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, scene.vig || 'rgba(5,0,15,0.55)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
  }


  SCENES.push({ name: '日落海岸', draw(ctx, W, H, rand, m, dpr) {
    const horizon = Math.round(H * 0.7);
    // 12-03 调亮候选：a = 黄金时刻（天更亮，紫变玫红）；b = 粉橙晚霞（再亮一档，上面是薰衣草紫）
    const TONE = { '': ['#0d0426', '#2e0b55', '#7a1f73', '#e0406f', '#ff9a5a', '#3a0f5e', '#0a0320', '#1b0733', '#0a0216'],
      a: ['#2a1464', '#5a2a8e', '#b0428f', '#ff6a7e', '#ffbe72', '#6a2a7e', '#2a1040', '#3a1650', '#1c0830'],
      b: ['#5a4aa8', '#8a5ab8', '#d873a8', '#ff9a8e', '#ffd49a', '#8a4a8e', '#4a2a5e', '#5a2e6e', '#2e1440'] }[root.RRBg.tone || ''] || null;
    const P = TONE || ['#0d0426', '#2e0b55', '#7a1f73', '#e0406f', '#ff9a5a', '#3a0f5e', '#0a0320', '#1b0733', '#0a0216'];
    // 天空
    const sky = ctx.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, P[0]);
    sky.addColorStop(0.35, P[1]);
    sky.addColorStop(0.62, P[2]);
    sky.addColorStop(0.82, P[3]);
    sky.addColorStop(1, P[4]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, horizon);

    // 星星
    for (let i = 0; i < 90; i++) {
      const y = rand() * horizon * 0.45;
      ctx.globalAlpha = 0.25 + rand() * 0.6 * (1 - y / (horizon * 0.45));
      ctx.fillStyle = '#fff';
      const sz = rand() < 0.9 ? 1 : 2;
      ctx.fillRect(rand() * W, y, sz, sz);
    }
    ctx.globalAlpha = 1;

    // 太阳光晕
    const sunR = m * 0.3;
    const sx = W / 2, sy = horizon - sunR * 0.42;
    const halo = ctx.createRadialGradient(sx, sy, sunR * 0.6, sx, sy, sunR * 2.4);
    halo.addColorStop(0, 'rgba(255,120,120,0.45)');
    halo.addColorStop(1, 'rgba(255,60,140,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, W, horizon);

    // 条纹太阳（先画到离屏，再挖出横条）
    const sun = document.createElement('canvas');
    sun.width = Math.ceil(sunR * 2 * dpr);
    sun.height = Math.ceil(sunR * 2 * dpr);
    const sc = sun.getContext('2d');
    sc.setTransform(dpr, 0, 0, dpr, 0, 0);
    const sg = sc.createLinearGradient(0, 0, 0, sunR * 2);
    sg.addColorStop(0, '#fff3a0');
    sg.addColorStop(0.45, '#ffb45a');
    sg.addColorStop(1, '#ff2f8f');
    sc.fillStyle = sg;
    sc.beginPath(); sc.arc(sunR, sunR, sunR, 0, Math.PI * 2); sc.fill();
    sc.globalCompositeOperation = 'destination-out';
    for (let k = 0; k < 9; k++) {
      const y = sunR * (1.0 + k * 0.12);
      sc.fillRect(0, y, sunR * 2, 1.5 + k * 1.6);
    }
    ctx.drawImage(sun, sx - sunR, sy - sunR, sunR * 2, sunR * 2);

    // 细长云
    for (let i = 0; i < 7; i++) {
      const y = horizon * (0.45 + rand() * 0.5);
      const w = W * (0.2 + rand() * 0.35);
      const x = rand() * W - w / 2;
      ctx.globalAlpha = 0.18 + rand() * 0.2;
      ctx.fillStyle = i % 2 ? '#3b1060' : '#5a1468';
      ctx.beginPath();
      ctx.ellipse(x + w / 2, y, w / 2, 2 + rand() * 4, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 远处楼群
    let x = -10;
    while (x < W + 10) {
      const bw = 14 + rand() * 34;
      const nearCenter = Math.abs(x - W / 2) < sunR * 0.9;
      const bh = (nearCenter ? 0.25 : 1) * (12 + rand() * (H * 0.09));
      ctx.fillStyle = P[7];
      ctx.fillRect(x, horizon - bh, bw, bh);
      for (let wy = horizon - bh + 4; wy < horizon - 3; wy += 6) {
        for (let wx = x + 3; wx < x + bw - 3; wx += 5) {
          if (rand() < 0.22) {
            ctx.fillStyle = ['#ff4fd8', '#3ff0ff', '#ffd36b'][Math.floor(rand() * 3)];
            ctx.globalAlpha = 0.35 + rand() * 0.4;
            ctx.fillRect(wx, wy, 2, 2);
          }
        }
      }
      ctx.globalAlpha = 1;
      x += bw + rand() * 4;
    }

    // 海面
    const sea = ctx.createLinearGradient(0, horizon, 0, H);
    sea.addColorStop(0, P[5]);
    sea.addColorStop(1, P[6]);
    ctx.fillStyle = sea;
    ctx.fillRect(0, horizon, W, H - horizon);
    // 太阳倒影
    for (let i = 0; i < 26; i++) {
      const t = i / 26;
      const y = horizon + 3 + t * (H - horizon) * 0.8;
      const w = sunR * (1.3 - t * 0.8) * (0.5 + rand() * 0.7);
      ctx.globalAlpha = 0.55 * (1 - t);
      ctx.fillStyle = i % 3 ? '#ff6f91' : '#ffc46b';
      ctx.fillRect(sx - w / 2 + (rand() - 0.5) * 20, y, w, 1.5 + t * 2);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(255,170,120,0.8)';
    ctx.fillRect(0, horizon, W, 1);

    // 棕榈剪影
    ctx.fillStyle = P[8];
    const s = Math.max(0.6, Math.min(1.4, m / 700));
    palm(ctx, W * 0.04, H + 10, H * 0.62, 0.22, s, false);
    palm(ctx, W * 0.14, H + 10, H * 0.42, 0.05, s * 0.8, false);
    palm(ctx, W * 0.97, H + 10, H * 0.56, -0.2, s, true);
    palm(ctx, W * 0.86, H + 10, H * 0.36, -0.06, s * 0.75, true);

  } });


  // ---------- 通用小部件 ----------
  function grad(ctx, y0, y1, stops) {
    const g = ctx.createLinearGradient(0, y0, 0, y1);
    stops.forEach(([t, c]) => g.addColorStop(t, c));
    return g;
  }
  function glowDot(ctx, x, y, r, color, a) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = a; ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.globalAlpha = 1;
  }
  function stars(ctx, W, h, rand, n) {
    for (let i = 0; i < n; i++) {
      const y = rand() * h;
      ctx.globalAlpha = 0.25 + rand() * 0.6 * (1 - y / h);
      ctx.fillStyle = '#fff';
      const sz = rand() < 0.9 ? 1 : 2;
      ctx.fillRect(rand() * W, y, sz, sz);
    }
    ctx.globalAlpha = 1;
  }
  // 一排楼：返回每栋楼的位置，方便加招牌
  function skyline(ctx, W, base, rand, o) {
    const out = [];
    let x = -10;
    while (x < W + 10) {
      const bw = o.wMin + rand() * (o.wMax - o.wMin);
      const bh = o.hMin + rand() * (o.hMax - o.hMin);
      ctx.fillStyle = o.color;
      ctx.fillRect(x, base - bh, bw, bh);
      if (rand() < 0.3) ctx.fillRect(x + bw * 0.35, base - bh - 6 - rand() * 14, 2, 20); // 天线
      for (let wy = base - bh + 5; wy < base - 4; wy += o.wy) {
        for (let wx = x + 3; wx < x + bw - 3; wx += o.wx) {
          if (rand() < o.lit) {
            ctx.fillStyle = o.win[Math.floor(rand() * o.win.length)];
            ctx.globalAlpha = 0.45 + rand() * 0.5;
            ctx.fillRect(wx, wy, o.ws, o.ws + 1);
          }
        }
      }
      ctx.globalAlpha = 1;
      out.push({ x, w: bw, top: base - bh });
      x += bw + rand() * o.gap;
    }
    return out;
  }

  // ---------- 霓虹夜城：雨后的城市夜景、高架桥上的车灯拖影 ----------
  SCENES.push({ name: '霓虹夜城', dim: 0.55, draw(ctx, W, H, rand, m) {
    const horizon = Math.round(H * 0.66);
    ctx.fillStyle = grad(ctx, 0, horizon, [[0, '#04021a'], [0.5, '#170a45'], [0.85, '#3d1260'], [1, '#7a1d6e']]);
    ctx.fillRect(0, 0, W, horizon);
    stars(ctx, W, horizon * 0.4, rand, 60);
    // 月亮
    glowDot(ctx, W * 0.78, H * 0.12, m * 0.16, 'rgba(255,220,255,0.35)', 1);
    ctx.fillStyle = '#ffe9fb'; ctx.beginPath(); ctx.arc(W * 0.78, H * 0.12, m * 0.045, 0, Math.PI * 2); ctx.fill();
    // 远景楼
    skyline(ctx, W, horizon, rand, { color: '#1a0b3e', wMin: 18, wMax: 40, hMin: H * 0.08, hMax: H * 0.2, wx: 5, wy: 7, ws: 2, lit: 0.18, gap: 3, win: ['#5ad8ff', '#ff7ad9'] });
    // 近景楼 + 霓虹招牌（只用几何图形，不放文字和商标）
    const near = skyline(ctx, W, horizon + 6, rand, { color: '#0e0526', wMin: 34, wMax: 70, hMin: H * 0.12, hMax: H * 0.3, wx: 7, wy: 9, ws: 3, lit: 0.28, gap: 8, win: ['#ffd36b', '#5ad8ff', '#ff7ad9', '#ffffff'] });
    const neon = ['#ff3df2', '#28e7ff', '#ffe45c', '#ff5c8a', '#7dff6a'];
    near.forEach((b, k) => {
      if (rand() < 0.55) {
        const c = neon[k % neon.length];
        const sw = Math.min(b.w - 8, 18 + rand() * 24), sh = 6 + rand() * 30;
        const sx = b.x + (b.w - sw) / 2, sy = b.top + 10 + rand() * 30;
        glowDot(ctx, sx + sw / 2, sy + sh / 2, Math.max(sw, sh) * 1.4, c, 0.35);
        ctx.strokeStyle = c; ctx.lineWidth = 2;
        if (rand() < 0.5) { ctx.strokeRect(sx, sy, sw, sh); ctx.fillStyle = c; ctx.globalAlpha = 0.5; ctx.fillRect(sx + 3, sy + sh / 2 - 1, sw - 6, 2); ctx.globalAlpha = 1; }
        else { ctx.beginPath(); ctx.arc(sx + sw / 2, sy + sh / 2, Math.min(sw, sh) / 2 + 4, 0, Math.PI * 2); ctx.stroke(); }
      }
    });
    // 高架桥和车灯拖影
    const by = horizon + H * 0.04;
    ctx.fillStyle = '#0a031c'; ctx.fillRect(0, by, W, 10);
    for (let x = 20; x < W; x += 90) ctx.fillRect(x, by + 10, 8, H * 0.06);
    for (let i = 0; i < 6; i++) {
      const red = i % 2 === 0;
      const y = by + 2 + (i % 3) * 2;
      const x0 = rand() * W * 0.6, len = W * (0.25 + rand() * 0.4);
      const g = ctx.createLinearGradient(x0, 0, x0 + len, 0);
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, red ? 'rgba(255,60,90,0.95)' : 'rgba(255,245,220,0.95)');
      ctx.fillStyle = g; ctx.fillRect(x0, y, len, 1.6);
    }
    // 湿地面的倒影
    ctx.fillStyle = grad(ctx, horizon + 6, H, [[0, '#1a0838'], [1, '#05010f']]);
    ctx.fillRect(0, by + 10 + H * 0.06 - 2, W, H);
    const fy = by + 10 + H * 0.06;
    for (let i = 0; i < 70; i++) {
      const x = rand() * W, w = 2 + rand() * 5, len = 20 + rand() * (H - fy) * 0.6;
      ctx.globalAlpha = 0.08 + rand() * 0.22;
      ctx.fillStyle = neon[Math.floor(rand() * neon.length)];
      ctx.fillRect(x, fy + rand() * 20, w, len);
    }
    ctx.globalAlpha = 1;
    // 前景棕榈
    ctx.fillStyle = '#04010c';
    const s = Math.max(0.6, Math.min(1.4, m / 700));
    palm(ctx, W * 0.03, H + 10, H * 0.66, 0.2, s, false);
    palm(ctx, W * 0.96, H + 10, H * 0.5, -0.18, s * 0.9, true);
  } });

  // ---------- 金色海滩：傍晚的沙滩、救生塔、海浪 ----------
  SCENES.push({ name: '金色海滩', dim: 0.5, draw(ctx, W, H, rand, m) {
    const horizon = Math.round(H * 0.58), shore = Math.round(H * 0.76);
    ctx.fillStyle = grad(ctx, 0, horizon, [[0, '#2b3f8f'], [0.35, '#7a5cb0'], [0.7, '#ff8fa3'], [1, '#ffd08a']]);
    ctx.fillRect(0, 0, W, horizon);
    // 低垂的太阳
    const sx = W * 0.32, sy = horizon - m * 0.05, sr = m * 0.12;
    glowDot(ctx, sx, sy, sr * 4, 'rgba(255,200,140,0.7)', 1);
    ctx.fillStyle = '#fff1c4'; ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    // 粉色积云
    for (let i = 0; i < 6; i++) {
      const cx = rand() * W, cy = horizon * (0.2 + rand() * 0.55), cw = W * (0.18 + rand() * 0.25);
      ctx.fillStyle = i % 2 ? 'rgba(255,170,190,0.55)' : 'rgba(255,215,200,0.45)';
      for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.ellipse(cx + (k - 2) * cw * 0.2, cy - Math.sin(k) * 6, cw * 0.22, 9 + rand() * 8, 0, 0, Math.PI * 2); ctx.fill(); }
    }
    // 远处海岸线上的酒店楼
    skyline(ctx, W * 0.45, horizon, rand, { color: '#6d4f9a', wMin: 10, wMax: 22, hMin: 8, hMax: H * 0.06, wx: 4, wy: 5, ws: 1.5, lit: 0.3, gap: 2, win: ['#ffe9c4'] });
    // 海面
    ctx.fillStyle = grad(ctx, horizon, shore, [[0, '#ff9fa0'], [0.25, '#4fb3c9'], [1, '#1f7f9e']]);
    ctx.fillRect(0, horizon, W, shore - horizon);
    for (let i = 0; i < 60; i++) {
      const t = rand(), y = horizon + 4 + t * (shore - horizon - 8);
      ctx.globalAlpha = 0.35 + rand() * 0.4;
      ctx.fillStyle = Math.abs(rand() * W - sx) < 80 ? '#fff1c4' : '#d9fbff';
      ctx.fillRect(rand() * W, y, 6 + t * 26, 1.4);
    }
    ctx.globalAlpha = 1;
    // 浪花
    ctx.fillStyle = '#f6fbff';
    ctx.beginPath(); ctx.moveTo(0, shore);
    for (let x = 0; x <= W + 20; x += 20) ctx.quadraticCurveTo(x + 10, shore - 6 - rand() * 4, x + 20, shore);
    ctx.lineTo(W, shore + 8); ctx.lineTo(0, shore + 8); ctx.fill();
    // 沙滩
    ctx.fillStyle = grad(ctx, shore, H, [[0, '#f6c995'], [1, '#d98f68']]);
    ctx.fillRect(0, shore + 6, W, H);
    for (let i = 0; i < 120; i++) { ctx.globalAlpha = 0.15; ctx.fillStyle = '#a8603f'; ctx.fillRect(rand() * W, shore + 10 + rand() * (H - shore), 1.5, 1.5); }
    ctx.globalAlpha = 1;
    // 救生塔（原创扁平造型）
    const tx = W * 0.8, ty = shore + (H - shore) * 0.25, ts = Math.max(0.7, m / 500);
    ctx.fillStyle = '#5b3a6e';
    ctx.fillRect(tx - 22 * ts, ty, 4 * ts, 60 * ts); ctx.fillRect(tx + 18 * ts, ty, 4 * ts, 60 * ts);
    ctx.fillRect(tx - 26 * ts, ty + 6 * ts, 52 * ts, 4 * ts);
    ctx.fillStyle = '#ff6fa8'; ctx.fillRect(tx - 28 * ts, ty - 30 * ts, 56 * ts, 32 * ts);
    ctx.fillStyle = '#3fd0d4'; ctx.fillRect(tx - 28 * ts, ty - 30 * ts, 56 * ts, 6 * ts);
    ctx.fillStyle = '#fff3e0'; ctx.fillRect(tx - 18 * ts, ty - 20 * ts, 36 * ts, 12 * ts);
    ctx.fillStyle = '#3fd0d4';
    ctx.beginPath(); ctx.moveTo(tx - 34 * ts, ty - 30 * ts); ctx.lineTo(tx, ty - 46 * ts); ctx.lineTo(tx + 34 * ts, ty - 30 * ts); ctx.fill();
    // 海鸥
    ctx.strokeStyle = 'rgba(60,30,80,0.7)'; ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      const gx = W * (0.45 + rand() * 0.5), gy = horizon * (0.15 + rand() * 0.4), gw = 6 + rand() * 6;
      ctx.beginPath(); ctx.moveTo(gx - gw, gy); ctx.quadraticCurveTo(gx - gw / 2, gy - gw / 2, gx, gy); ctx.quadraticCurveTo(gx + gw / 2, gy - gw / 2, gx + gw, gy); ctx.stroke();
    }
    // 彩色棕榈（深青色，不是纯黑剪影）
    ctx.fillStyle = '#1e3b5a';
    const s = Math.max(0.6, Math.min(1.4, m / 700));
    palm(ctx, W * 0.05, H + 10, H * 0.7, 0.25, s, false);
    ctx.fillStyle = '#2a4d6e';
    palm(ctx, W * 0.18, H + 10, H * 0.48, 0.08, s * 0.8, false);
  } });

  // ---------- 湿地暮色：柏树、垂挂的苔藓、水面倒影、萤火虫、风扇船 ----------
  SCENES.push({ name: '湿地暮色', dim: 0.58, draw(ctx, W, H, rand, m) {
    const water = Math.round(H * 0.64);
    ctx.fillStyle = grad(ctx, 0, water, [[0, '#120a3a'], [0.4, '#4a1d6e'], [0.75, '#d9486e'], [1, '#ffb05a']]);
    ctx.fillRect(0, 0, W, water);
    stars(ctx, W, water * 0.3, rand, 40);
    const sx = W * 0.6, sr = m * 0.1;
    glowDot(ctx, sx, water - 4, sr * 4, 'rgba(255,170,90,0.6)', 1);
    ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.arc(sx, water - 4, sr, Math.PI, 0); ctx.fill();
    // 水面：天空的倒影 + 波纹
    ctx.fillStyle = grad(ctx, water, H, [[0, '#ff9a5a'], [0.15, '#b23a6e'], [0.5, '#3a1550'], [1, '#0c0420']]);
    ctx.fillRect(0, water, W, H - water);
    for (let i = 0; i < 40; i++) {
      const y = water + 3 + rand() * (H - water) * 0.7;
      ctx.globalAlpha = 0.2 + rand() * 0.3;
      ctx.fillStyle = '#ffc48a';
      ctx.fillRect(sx - 40 - rand() * 60 + rand() * 80, y, 20 + rand() * 60, 1);
    }
    ctx.globalAlpha = 1;
    // 柏树（树干带板根，枝头挂苔藓），同时画倒影
    function cypress(x, h, w, color, alpha) {
      for (const flip of [1, -1]) {
        ctx.save();
        ctx.translate(x, water);
        ctx.scale(1, flip);
        ctx.globalAlpha = flip > 0 ? alpha : alpha * 0.35;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(-w * 1.6, 0); ctx.quadraticCurveTo(-w * 0.6, -h * 0.12, -w * 0.45, -h * 0.3);
        ctx.lineTo(-w * 0.3, -h); ctx.lineTo(w * 0.3, -h); ctx.lineTo(w * 0.45, -h * 0.3);
        ctx.quadraticCurveTo(w * 0.6, -h * 0.12, w * 1.6, 0); ctx.closePath(); ctx.fill();
        // 树冠：几层扁平的团块
        for (let k = 0; k < 5; k++) {
          const cy = -h * (0.62 + k * 0.09), cw = w * (3.2 - k * 0.35);
          ctx.beginPath(); ctx.ellipse((k % 2 ? 1 : -1) * w * 0.4, cy, cw, h * 0.045, 0, 0, Math.PI * 2); ctx.fill();
          // 垂挂的苔藓
          for (let q = 0; q < 6; q++) {
            const mx = (k % 2 ? 1 : -1) * w * 0.4 + (q / 5 - 0.5) * cw * 1.6;
            ctx.fillRect(mx, cy, 1.5, h * (0.04 + ((q * 7 + k * 3) % 5) * 0.015));
          }
        }
        ctx.restore();
      }
    }
    const s = Math.max(0.6, Math.min(1.3, m / 600));
    cypress(W * 0.12, H * 0.3, 7 * s, '#3a1650', 0.9);
    cypress(W * 0.88, H * 0.26, 6 * s, '#3a1650', 0.9);
    cypress(W * 0.32, H * 0.2, 5 * s, '#2a0f40', 1);
    cypress(W * 0.72, H * 0.18, 4 * s, '#2a0f40', 1);
    cypress(-W * 0.02, H * 0.5, 11 * s, '#12051f', 1);
    cypress(W * 1.02, H * 0.45, 10 * s, '#12051f', 1);
    // 风扇船剪影（原创简笔造型）
    const bx = W * 0.5, by = water + 8, bs = Math.max(0.7, m / 520);
    ctx.fillStyle = '#12051f';
    ctx.beginPath(); ctx.moveTo(bx - 40 * bs, by); ctx.lineTo(bx + 36 * bs, by); ctx.lineTo(bx + 44 * bs, by - 6 * bs); ctx.lineTo(bx - 44 * bs, by - 6 * bs); ctx.fill();
    ctx.fillRect(bx - 4 * bs, by - 18 * bs, 6 * bs, 12 * bs);
    ctx.strokeStyle = '#12051f'; ctx.lineWidth = 2.5 * bs;
    ctx.beginPath(); ctx.arc(bx - 26 * bs, by - 22 * bs, 15 * bs, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx - 26 * bs, by - 37 * bs); ctx.lineTo(bx - 26 * bs, by - 7 * bs); ctx.moveTo(bx - 41 * bs, by - 22 * bs); ctx.lineTo(bx - 11 * bs, by - 22 * bs); ctx.stroke();
    // 萤火虫
    for (let i = 0; i < 40; i++) {
      const x = rand() * W, y = water * (0.55 + rand() * 0.5);
      glowDot(ctx, x, y, 6 + rand() * 6, 'rgba(230,255,120,0.9)', 0.5 + rand() * 0.4);
      ctx.fillStyle = '#f4ffb0'; ctx.fillRect(x - 0.8, y - 0.8, 1.6, 1.6);
    }
  } });

  // 白天的海滩（用户 11-28：在迈阿密黄昏之外再出一张白天的，作为效果切换）。正午偏后的阳光，青绿海水，白沙，两侧棕榈
  SCENES.push({ name: '白天海滩', dim: 0.22, dimColor: '20,40,60', vig: 'rgba(10,30,50,0.28)', draw(ctx, W, H, rand, m) {
    const horizon = Math.round(H * 0.5), shore = Math.round(H * 0.64);
    ctx.fillStyle = grad(ctx, 0, horizon, [[0, '#1f78d1'], [0.55, '#55b4f0'], [1, '#bfe9ff']]);
    ctx.fillRect(0, 0, W, horizon);
    // 太阳（右上，高）
    const sx = W * 0.78, sy = H * 0.12, sr = m * 0.07;
    glowDot(ctx, sx, sy, sr * 6, 'rgba(255,250,220,0.85)', 1);
    ctx.fillStyle = '#fffbe8'; ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    // 云
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (const [cx, cy, k] of [[0.2, 0.16, 1], [0.55, 0.27, 0.8], [0.12, 0.36, 0.6], [0.86, 0.34, 0.7]]) {
      const x = W * cx, y = H * cy, r = m * 0.06 * k;
      ctx.beginPath(); ctx.ellipse(x, y, r * 2.2, r * 0.7, 0, 0, Math.PI * 2); ctx.ellipse(x - r, y - r * 0.35, r, r * 0.7, 0, 0, Math.PI * 2); ctx.ellipse(x + r * 0.7, y - r * 0.5, r * 1.1, r * 0.85, 0, 0, Math.PI * 2); ctx.fill();
    }
    // 海：远处深蓝，近处青绿，上面有阳光的碎光
    ctx.fillStyle = grad(ctx, horizon, shore, [[0, '#0c6fa8'], [0.45, '#0fa3c4'], [1, '#3fe0d0']]);
    ctx.fillRect(0, horizon, W, shore - horizon);
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    for (let i = 0; i < 70; i++) { const y = horizon + 4 + Math.pow(rand(), 1.6) * (shore - horizon - 8), w = 4 + rand() * 18 * (y - horizon) / (shore - horizon) + 2; ctx.fillRect(rand() * W, y, w, 1.2); }
    // 浪花和湿沙
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath(); ctx.moveTo(0, shore);
    for (let x = 0; x <= W; x += 12) ctx.lineTo(x, shore - 3 + Math.sin(x / 23) * 3 + Math.sin(x / 7) * 1.2);
    ctx.lineTo(W, shore + 6); ctx.lineTo(0, shore + 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = grad(ctx, shore, H, [[0, '#e8cf9a'], [0.08, '#f5e2b3'], [1, '#f2d9a2']]);
    ctx.fillRect(0, shore + 5, W, H - shore);
    // 沙粒
    for (let i = 0; i < 500; i++) { ctx.fillStyle = rand() < 0.5 ? 'rgba(170,130,70,0.25)' : 'rgba(255,255,255,0.4)'; ctx.fillRect(rand() * W, shore + 8 + rand() * (H - shore), 1.2, 1.2); }
    // 两侧的棕榈（深绿，被阳光照着）
    ctx.fillStyle = '#1d5b40';
    palm(ctx, -W * 0.02, H * 0.98, H * 0.6, 0.18, m / 420, false);
    palm(ctx, W * 1.03, H * 1.0, H * 0.52, -0.2, m / 460, true);
    // 树影
    ctx.fillStyle = 'rgba(80,60,30,0.18)';
    ctx.beginPath(); ctx.ellipse(W * 0.25, H * 0.93, W * 0.3, H * 0.025, -0.1, 0, Math.PI * 2); ctx.fill();
  } });
  // ---------- 东京雨夜（第 2 章 Mika）：窄巷、竖排霓虹灯箱（只用色块不放文字）、斜雨、湿地面倒影 ----------
  // 只当背景：整体偏暗、饱和度压一半，不和棋盘抢
  SCENES.push({ name: '东京雨夜', dim: 0.6, dimColor: '6,4,22', vig: 'rgba(3,2,14,0.62)', draw(ctx, W, H, rand, m) {
    const ground = Math.round(H * 0.7);
    ctx.fillStyle = grad(ctx, 0, ground, [[0, '#07081c'], [0.55, '#151838'], [1, '#2a2148']]);
    ctx.fillRect(0, 0, W, ground);
    // 远处高楼，被雨雾吃掉一半
    skyline(ctx, W, ground, rand, { color: '#141632', wMin: 26, wMax: 60, hMin: H * 0.25, hMax: H * 0.55, wx: 6, wy: 8, ws: 2, lit: 0.14, gap: 4, win: ['#9fb4d8', '#d9a6c8'] });
    ctx.fillStyle = 'rgba(40,44,80,0.45)'; ctx.fillRect(0, 0, W, ground);
    // 两侧近景楼 + 竖排灯箱
    const neon = ['#d65aa8', '#3fb8c8', '#c9a95a', '#8d6ad0'];
    for (const side of [0, 1]) {
      const bw = W * 0.2, x0 = side ? W - bw : 0;
      ctx.fillStyle = '#0a0a1c'; ctx.fillRect(x0, 0, bw, ground + 4);
      for (let k = 0; k < 3; k++) {
        const c = neon[(k + side * 2) % neon.length];
        const sw = Math.max(10, bw * 0.22), sh = H * (0.12 + rand() * 0.1);
        const sx = side ? x0 + bw * (0.15 + k * 0.28) : x0 + bw * (0.6 - k * 0.28), sy = H * (0.08 + k * 0.17 + rand() * 0.05);
        glowDot(ctx, sx + sw / 2, sy + sh / 2, sh * 0.9, c, 0.28);
        ctx.globalAlpha = 0.75; ctx.fillStyle = c; ctx.fillRect(sx, sy, sw, sh);
        ctx.fillStyle = '#0a0a1c'; for (let q = 1; q < 4; q++) ctx.fillRect(sx + 2, sy + sh * q / 4 - 1, sw - 4, 2);
        ctx.globalAlpha = 1;
      }
    }
    // 电线
    ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 1.2;
    for (let i = 0; i < 3; i++) { const y = H * (0.1 + i * 0.05); ctx.beginPath(); ctx.moveTo(0, y); ctx.quadraticCurveTo(W / 2, y + 24, W, y + 6); ctx.stroke(); }
    // 湿地面：灯箱倒影竖着拉长
    ctx.fillStyle = grad(ctx, ground, H, [[0, '#1c1a38'], [1, '#05040f']]);
    ctx.fillRect(0, ground, W, H - ground);
    for (let i = 0; i < 50; i++) {
      ctx.globalAlpha = 0.06 + rand() * 0.16;
      ctx.fillStyle = neon[Math.floor(rand() * neon.length)];
      ctx.fillRect(rand() * W, ground + rand() * 10, 2 + rand() * 6, 20 + rand() * (H - ground) * 0.7);
    }
    ctx.globalAlpha = 1;
    // 斜雨
    ctx.strokeStyle = 'rgba(190,210,255,0.22)'; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < 260; i++) { const x = rand() * (W + 60) - 30, y = rand() * H, l = 10 + rand() * 18; ctx.moveTo(x, y); ctx.lineTo(x - l * 0.25, y + l); }
    ctx.stroke();
    // 地面水花
    ctx.fillStyle = 'rgba(200,220,255,0.25)';
    for (let i = 0; i < 40; i++) ctx.fillRect(rand() * W, ground + rand() * (H - ground), 3, 1);
  } });
  // ---------- 晴天富士山（第 2 章，12-03 用户：换成晴天的富士山下）----------
  // 蓝天白云、雪顶富士、山脚湖面倒影、两侧樱花枝和一座五重塔剪影。平涂分层，G 画风会再虚化、降饱和
  SCENES.push({ name: '晴天富士', dim: 0.24, dimColor: '18,30,60', vig: 'rgba(10,24,50,0.3)', draw(ctx, W, H, rand, m) {
    const lake = Math.round(H * 0.6);
    ctx.fillStyle = grad(ctx, 0, lake, [[0, '#2a6fd6'], [0.5, '#6db7f2'], [1, '#d8f0ff']]);
    ctx.fillRect(0, 0, W, lake);
    // 太阳（左上）
    const sx = W * 0.2, sy = H * 0.1, sr = m * 0.06;
    glowDot(ctx, sx, sy, sr * 6, 'rgba(255,250,225,0.8)', 1);
    ctx.fillStyle = '#fffbea'; ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    // 云
    const cloud = (cx, cy, k, a) => {
      const x = W * cx, y = H * cy, r = m * 0.06 * k;
      ctx.fillStyle = 'rgba(255,255,255,' + a + ')';
      ctx.beginPath(); ctx.ellipse(x, y, r * 2.4, r * 0.65, 0, 0, Math.PI * 2); ctx.ellipse(x - r, y - r * 0.3, r, r * 0.7, 0, 0, Math.PI * 2); ctx.ellipse(x + r * 0.8, y - r * 0.45, r * 1.15, r * 0.85, 0, 0, Math.PI * 2); ctx.fill();
    };
    cloud(0.72, 0.12, 1, 0.9); cloud(0.4, 0.22, 0.7, 0.8); cloud(0.9, 0.3, 0.6, 0.75);
    // 富士山：山体、雪顶（锯齿雪线）、右侧阴影面
    const px = W * 0.56, pk = H * 0.2, half = W * 0.62, base = lake;
    const ridge = (t) => pk + (base - pk) * Math.pow(t, 0.72); // t: 0 山顶 → 1 山脚
    ctx.fillStyle = grad(ctx, pk, base, [[0, '#5d77b8'], [1, '#3d5a9a']]);
    ctx.beginPath(); ctx.moveTo(px - half, base);
    for (let t = 1; t >= 0; t -= 0.05) ctx.lineTo(px - half * t - W * 0.025 * (1 - t), ridge(t));
    ctx.lineTo(px + W * 0.03, pk);
    for (let t = 0; t <= 1; t += 0.05) ctx.lineTo(px + W * 0.03 + half * t, ridge(t));
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(30,45,95,0.35)'; // 背光面
    ctx.beginPath(); ctx.moveTo(px + W * 0.02, pk);
    for (let t = 0; t <= 1; t += 0.05) ctx.lineTo(px + W * 0.03 + half * t, ridge(t));
    ctx.lineTo(px + W * 0.1, base); ctx.closePath(); ctx.fill();
    const snow = 0.34;
    ctx.fillStyle = '#f7fbff';
    ctx.beginPath(); ctx.moveTo(px - W * 0.025, pk); ctx.lineTo(px + W * 0.03, pk);
    for (let t = 0; t <= snow; t += 0.02) ctx.lineTo(px + W * 0.03 + half * t, ridge(t));
    for (let k = 0; k <= 10; k++) { const t = snow * (1 - (k % 2) * 0.35 - rand() * 0.15); const u = 1 - k / 10; ctx.lineTo(px - half * snow + (2 * half * snow + W * 0.03) * u, ridge(t)); }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(170,190,225,0.55)'; // 雪的阴影面
    ctx.beginPath(); ctx.moveTo(px + W * 0.03, pk); for (let t = 0; t <= snow; t += 0.02) ctx.lineTo(px + W * 0.03 + half * t, ridge(t)); ctx.lineTo(px + W * 0.05, ridge(snow * 0.8)); ctx.closePath(); ctx.fill();
    // 山脚的远山和树林
    ctx.fillStyle = '#2f6b62';
    ctx.beginPath(); ctx.moveTo(0, lake);
    for (let x = 0; x <= W; x += 10) ctx.lineTo(x, lake - H * 0.035 - Math.sin(x / 47) * H * 0.012 - rand() * 3);
    ctx.lineTo(W, lake); ctx.closePath(); ctx.fill();
    // 五重塔剪影（左）
    const tx = W * 0.2, tb = lake - H * 0.02, tw = Math.max(16, m * 0.05);
    ctx.fillStyle = '#1d3b45';
    for (let k = 0; k < 5; k++) {
      const y = tb - k * tw * 0.62, w = tw * (1.5 - k * 0.12);
      ctx.fillRect(tx - tw * 0.32, y - tw * 0.62, tw * 0.64, tw * 0.62);
      ctx.beginPath(); ctx.moveTo(tx - w / 2, y - tw * 0.5); ctx.lineTo(tx + w / 2, y - tw * 0.5); ctx.lineTo(tx + w * 0.32, y - tw * 0.72); ctx.lineTo(tx - w * 0.32, y - tw * 0.72); ctx.closePath(); ctx.fill();
    }
    ctx.fillRect(tx - 1, tb - tw * 3.9, 2, tw * 0.8);
    // 湖面和倒影
    ctx.fillStyle = grad(ctx, lake, H, [[0, '#4f8fd0'], [1, '#1d4f8a']]);
    ctx.fillRect(0, lake, W, H - lake);
    ctx.save(); ctx.globalAlpha = 0.28; ctx.fillStyle = '#e8f3ff';
    ctx.beginPath(); ctx.moveTo(px - half * 0.5, lake); ctx.lineTo(px, lake + (lake - pk) * 0.55); ctx.lineTo(px + half * 0.5, lake); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    for (let i = 0; i < 60; i++) { const y = lake + 3 + Math.pow(rand(), 1.4) * (H - lake) * 0.7; ctx.fillRect(rand() * W, y, 4 + rand() * 16, 1.2); }
    // 樱花枝（两侧上角伸进来）
    const branch = (x0, y0, dir) => {
      ctx.strokeStyle = '#4a2a35'; ctx.lineCap = 'round';
      const pts = [];
      ctx.lineWidth = Math.max(4, m * 0.012);
      ctx.beginPath(); ctx.moveTo(x0, y0);
      let x = x0, y = y0;
      for (let k = 0; k < 6; k++) { x += dir * W * 0.06; y += H * (0.012 + rand() * 0.02); ctx.lineTo(x, y); pts.push([x, y]); }
      ctx.stroke();
      ctx.lineWidth = Math.max(2, m * 0.005);
      for (const [bx, by] of pts) { ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + dir * W * 0.03, by + H * (rand() * 0.05 - 0.01)); ctx.stroke(); }
      for (const [bx, by] of pts) for (let q = 0; q < 9; q++) {
        const fx = bx + (rand() - 0.5) * W * 0.09, fy = by + (rand() - 0.35) * H * 0.05, r = m * (0.008 + rand() * 0.01);
        ctx.fillStyle = rand() < 0.6 ? '#ffb7d0' : '#ff8fb8'; ctx.beginPath(); ctx.arc(fx, fy, r, 0, Math.PI * 2); ctx.fill();
      }
    };
    branch(-W * 0.02, H * 0.02, 1);
    branch(W * 1.02, H * 0.44, -1);
    // 飘落的花瓣
    for (let i = 0; i < 26; i++) { ctx.fillStyle = 'rgba(255,190,215,0.85)'; ctx.beginPath(); ctx.ellipse(rand() * W, rand() * H, 2.6, 1.5, rand() * 3, 0, Math.PI * 2); ctx.fill(); }
  } });
  // ---------- 漫画画法小工具（12-03 富士山候选用）：黑色粗墨线、平涂、网点 ----------
  const INK = '#1a0b2e';
  function inkFill(ctx, path, fill, lw) {
    ctx.fillStyle = fill; ctx.fill(path);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.stroke(path);
  }
  // 网点：在 path 里按 y 方向从 r0 渐变到 r1 的圆点
  function halftone(ctx, path, y0, y1, color, r0, r1, step) {
    ctx.save(); ctx.clip(path); ctx.fillStyle = color;
    for (let y = y0, row = 0; y < y1; y += step, row++) {
      const t = (y - y0) / Math.max(1, y1 - y0), r = r0 + (r1 - r0) * t;
      if (r < 0.3) continue;
      for (let x = (row % 2) * step / 2; x < ctx.canvas.width; x += step) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.restore();
  }
  const rectPath = (x, y, w, h) => { const p = new Path2D(); p.rect(x, y, w, h); return p; };
  // 富士山轮廓：山顶是一段平台，两侧山坡下凹（真实富士的样子）
  function fujiPath(px, pk, base, half, topW) {
    const p = new Path2D();
    p.moveTo(px - half, base);
    p.bezierCurveTo(px - half * 0.55, base - (base - pk) * 0.18, px - topW * 1.6, pk + (base - pk) * 0.25, px - topW, pk);
    p.lineTo(px - topW * 0.4, pk - 4); p.lineTo(px, pk + 3); p.lineTo(px + topW * 0.45, pk - 3); p.lineTo(px + topW, pk);
    p.bezierCurveTo(px + topW * 1.6, pk + (base - pk) * 0.25, px + half * 0.55, base - (base - pk) * 0.18, px + half, base);
    p.closePath();
    return p;
  }
  // 雪顶：锯齿形雪线
  function snowPath(px, pk, base, half, topW, depth, rand) {
    const p = new Path2D(), yL = pk + (base - pk) * depth, n = 9;
    const xAt = (y, side) => { const t = (y - pk) / (base - pk); return px + side * (topW + (half - topW) * Math.pow(t, 1.55)); };
    p.moveTo(px - topW, pk); p.lineTo(px - topW * 0.4, pk - 4); p.lineTo(px, pk + 3); p.lineTo(px + topW * 0.45, pk - 3); p.lineTo(px + topW, pk);
    p.lineTo(xAt(yL, 1), yL);
    for (let k = n; k >= 0; k--) {
      const x = xAt(yL, -1) + (xAt(yL, 1) - xAt(yL, -1)) * (k / n);
      const y = k % 2 ? yL + (base - pk) * (0.05 + rand() * 0.07) : yL - (base - pk) * (0.02 + rand() * 0.04);
      p.lineTo(x, y);
    }
    p.lineTo(xAt(yL, -1), yL); p.closePath();
    return p;
  }
  // 一簇樱花：先画一圈粗黑边再填色，花团连成一整块、外面一圈墨线
  function blossoms(ctx, pts, rand, m, cols) {
    const cl = [];
    for (const [x, y, s] of pts) for (let q = 0; q < 7; q++) cl.push([x + (rand() - 0.5) * m * 0.09 * s, y + (rand() - 0.5) * m * 0.06 * s, m * (0.022 + rand() * 0.018) * s]);
    ctx.fillStyle = INK; for (const [x, y, r] of cl) { ctx.beginPath(); ctx.arc(x, y, r + 2.5, 0, Math.PI * 2); ctx.fill(); }
    for (const [x, y, r] of cl) { ctx.fillStyle = cols[0]; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
    for (const [x, y, r] of cl) { ctx.fillStyle = cols[1]; ctx.beginPath(); ctx.arc(x - r * 0.25, y - r * 0.3, r * 0.55, 0, Math.PI * 2); ctx.fill(); }
    for (let i = 0; i < cl.length; i += 3) { const [x, y, r] = cl[i]; ctx.fillStyle = cols[2]; ctx.beginPath(); ctx.arc(x + r * 0.35, y + r * 0.3, r * 0.18, 0, Math.PI * 2); ctx.fill(); }
  }
  function branchInk(ctx, x0, y0, segs, lw) {
    const p = new Path2D(); p.moveTo(x0, y0); for (const [x, y] of segs) p.lineTo(x, y);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = INK; ctx.lineWidth = lw + 5; ctx.stroke(p);
    ctx.strokeStyle = '#5a2e3a'; ctx.lineWidth = lw; ctx.stroke(p);
  }
  function torii(ctx, x, base, h, color, lw) {
    const w = h * 0.9, p = new Path2D();
    p.rect(x - w * 0.36, base - h, h * 0.09, h);           // 左柱
    p.rect(x + w * 0.36 - h * 0.09, base - h, h * 0.09, h); // 右柱
    p.rect(x - w * 0.46, base - h * 0.76, w * 0.92, h * 0.07); // 下横梁
    p.moveTo(x - w * 0.6, base - h * 0.98); p.quadraticCurveTo(x, base - h * 0.88, x + w * 0.6, base - h * 0.98);
    p.lineTo(x + w * 0.55, base - h * 0.86); p.quadraticCurveTo(x, base - h * 0.78, x - w * 0.55, base - h * 0.86); p.closePath(); // 上横梁（两头翘）
    inkFill(ctx, p, color, lw);
    ctx.fillStyle = 'rgba(26,11,46,0.35)'; ctx.fillRect(x + w * 0.36 - h * 0.05, base - h * 0.74, h * 0.05, h * 0.74); // 柱子背光面
  }

  // ---------- 富士山候选 A：晴空漫画（12-03 用户：原版太简单、没有 GTA 漫画感）----------
  // 饱和青蓝天 + 网点渐变 + 放射光；三色平涂的富士、粗墨线、右侧暖色轮廓光；湖上红鸟居；左前景樱花树
  SCENES.push({ name: '富士·晴空漫画', crisp: true, dim: 0.2, dimColor: '10,30,70', vig: 'rgba(10,20,50,0.3)', draw(ctx, W, H, rand, m) {
    const lake = Math.round(H * 0.62), lw = Math.max(2.5, m * 0.007);
    const sky = rectPath(0, 0, W, lake);
    ctx.fillStyle = grad(ctx, 0, lake, [[0, '#0c5fd8'], [0.55, '#2fa8f2'], [1, '#bdf0ff']]); ctx.fill(sky);
    // 放射光（从山顶后方，硬边，蓝白交替）
    const cx = W * 0.56, cy = H * 0.2;
    ctx.save(); ctx.clip(sky); ctx.globalAlpha = 0.16; ctx.fillStyle = '#ffffff';
    for (let k = 0; k < 18; k += 2) { const a0 = (k / 18) * Math.PI * 2, a1 = ((k + 1) / 18) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, Math.hypot(W, H), a0, a1); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    halftone(ctx, sky, 0, lake * 0.5, 'rgba(8,40,140,0.35)', 3.2, 0, 9);
    // 漫画云：粗黑边的一团团
    const cloud = (x, y, k) => { const p = new Path2D(), r = m * 0.05 * k;
      for (const [dx, dy, rr] of [[-1.6, 0.2, 0.8], [-0.7, -0.35, 1], [0.4, -0.5, 1.15], [1.4, 0, 0.85], [0, 0.25, 1]]) p.ellipse(x + dx * r, y + dy * r, rr * r, rr * r * 0.8, 0, 0, Math.PI * 2);
      ctx.strokeStyle = INK; ctx.lineWidth = lw * 2; ctx.stroke(p); ctx.fillStyle = '#ffffff'; ctx.fill(p);
      ctx.fillStyle = '#cfe6ff'; ctx.beginPath(); ctx.ellipse(x, y + r * 0.45, r * 2.2, r * 0.35, 0, 0, Math.PI * 2); ctx.fill(); };
    cloud(W * 0.2, H * 0.12, 1.1); cloud(W * 0.86, H * 0.08, 0.8); cloud(W * 0.9, H * 0.34, 0.6);
    // 富士山
    const px = W * 0.56, pk = H * 0.19, half = W * 0.75, topW = W * 0.07;
    const fuji = fujiPath(px, pk, lake + 2, half, topW);
    ctx.fillStyle = grad(ctx, pk, lake, [[0, '#3c5fb8'], [1, '#2a3f8a']]); ctx.fill(fuji);
    ctx.save(); ctx.clip(fuji);
    ctx.fillStyle = '#1f2c6e'; ctx.beginPath(); ctx.moveTo(px + topW * 0.2, pk); ctx.lineTo(px + half, lake); ctx.lineTo(px + half * 0.12, lake); ctx.closePath(); ctx.fill(); // 背光面
    ctx.fillStyle = 'rgba(255,160,90,0.55)'; ctx.beginPath(); ctx.moveTo(px + topW, pk); ctx.lineTo(px + half, lake); ctx.lineTo(px + half - W * 0.05, lake); ctx.lineTo(px + topW * 0.7, pk + 6); ctx.closePath(); ctx.fill(); // 右侧暖色轮廓光
    halftone(ctx, fuji, pk, lake, 'rgba(10,10,50,0.35)', 0, 2.6, 7);
    const snow = snowPath(px, pk, lake, half, topW, 0.36, rand);
    ctx.fillStyle = '#ffffff'; ctx.fill(snow);
    ctx.save(); ctx.clip(snow); ctx.fillStyle = '#9fc2f2'; ctx.beginPath(); ctx.moveTo(px + topW * 0.2, pk); ctx.lineTo(px + half, lake); ctx.lineTo(px + half * 0.1, lake); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.stroke(snow);
    // 山沟（墨线，从雪线往下）
    ctx.lineWidth = lw * 0.7;
    for (const s of [-0.5, -0.22, 0.1, 0.38, 0.62]) { ctx.beginPath(); ctx.moveTo(px + s * W * 0.16, pk + (lake - pk) * 0.42); ctx.quadraticCurveTo(px + s * W * 0.3, pk + (lake - pk) * 0.6, px + s * W * 0.42, pk + (lake - pk) * 0.78); ctx.stroke(); }
    ctx.restore();
    ctx.strokeStyle = INK; ctx.lineWidth = lw * 1.3; ctx.stroke(fuji);
    // 山脚树林（深绿平涂 + 墨线）
    const hills = new Path2D(); hills.moveTo(0, lake + 2);
    for (let x = 0; x <= W + 12; x += 12) hills.lineTo(x, lake - H * 0.03 - Math.abs(Math.sin(x / 19)) * H * 0.018 - Math.sin(x / 71) * H * 0.01);
    hills.lineTo(W, lake + 2); hills.closePath();
    inkFill(ctx, hills, '#1f7a5a', lw);
    halftone(ctx, hills, lake - H * 0.06, lake, 'rgba(5,40,30,0.45)', 0.5, 2.4, 6);
    // 湖：平涂两层蓝 + 白色横向高光 + 山的倒影
    const water = rectPath(0, lake, W, H - lake);
    ctx.fillStyle = grad(ctx, lake, H, [[0, '#2a8fe0'], [1, '#0b3f9a']]); ctx.fill(water);
    ctx.save(); ctx.clip(water); ctx.globalAlpha = 0.3; ctx.scale(1, -1); ctx.translate(0, -2 * lake);
    ctx.fillStyle = '#ffffff'; ctx.fill(snowPath(px, pk, lake, half, topW, 0.36, rng(7))); ctx.restore();
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 26; i++) { const y = lake + 6 + Math.pow(rand(), 1.3) * (H - lake) * 0.8; ctx.fillRect(rand() * W, y, 10 + rand() * 30, 2); }
    ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(0, lake + 1); ctx.lineTo(W, lake + 1); ctx.stroke();
    // 湖里的红鸟居（右）
    torii(ctx, W * 0.83, lake + H * 0.06, H * 0.13, '#ff3d3d', lw);
    ctx.fillStyle = 'rgba(255,61,61,0.28)'; for (let k = 0; k < 6; k++) ctx.fillRect(W * 0.83 - H * 0.055 + (k % 2) * 3, lake + H * 0.065 + k * 5, H * 0.11, 2); // 鸟居倒影：几条断开的红色横线
    // 左前景樱花树
    const s = m / 400;
    branchInk(ctx, -W * 0.05, H * 0.75, [[W * 0.05, H * 0.6], [W * 0.1, H * 0.45], [W * 0.22, H * 0.36], [W * 0.38, H * 0.31]], Math.max(6, m * 0.022));
    branchInk(ctx, W * 0.1, H * 0.45, [[W * 0.02, H * 0.3], [W * 0.08, H * 0.18]], Math.max(4, m * 0.014));
    blossoms(ctx, [[W * 0.38, H * 0.31, s], [W * 0.26, H * 0.34, s], [W * 0.12, H * 0.4, s * 1.1], [W * 0.06, H * 0.22, s], [W * 0.1, H * 0.14, s * 0.9], [W * 0.0, H * 0.5, s]], rand, m, ['#ff9cc6', '#ffd3e6', '#ff4f9a']);
    // 飘落花瓣（带墨边）
    for (let i = 0; i < 22; i++) { const x = rand() * W, y = rand() * H; ctx.beginPath(); ctx.ellipse(x, y, 3.4, 2, rand() * 3, 0, Math.PI * 2); ctx.fillStyle = '#ffb3d4'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke(); }
  } });

  // ---------- 富士山候选 B：黄金时刻漫画（和第 1 章日落海岸同一个色系，章节之间不跳色）----------
  // 紫 → 热粉 → 橙的晚霞 + 条纹大太阳 + 硬边放射光；富士变成紫色剪影、右侧橙色轮廓光；五重塔和灯笼在湖边
  SCENES.push({ name: '富士·黄金时刻', crisp: true, dim: 0.36, dimColor: '30,8,50', vig: 'rgba(20,5,35,0.42)', draw(ctx, W, H, rand, m) {
    const lake = Math.round(H * 0.64), lw = Math.max(2.5, m * 0.007);
    const sky = rectPath(0, 0, W, lake);
    ctx.fillStyle = grad(ctx, 0, lake, [[0, '#2a0f63'], [0.4, '#8a2a8e'], [0.72, '#ff4f7e'], [1, '#ffb25a']]); ctx.fill(sky);
    const sr = m * 0.26, sx = W * 0.5, sy = H * 0.24 + sr * 0.2; // 太阳压在山顶后面，露出上半圈
    ctx.save(); ctx.clip(sky); ctx.globalAlpha = 0.14; ctx.fillStyle = '#ffe0a0';
    for (let k = 0; k < 22; k += 2) { const a0 = (k / 22) * Math.PI * 2, a1 = ((k + 1) / 22) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.arc(sx, sy, Math.hypot(W, H), a0, a1); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    halftone(ctx, sky, 0, lake * 0.55, 'rgba(10,0,40,0.4)', 3, 0, 9);
    stars(ctx, W, lake * 0.25, rand, 40);
    // 条纹太阳（在山后面）
    const sun = new Path2D(); sun.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.save(); ctx.clip(sun); ctx.fillStyle = grad(ctx, sy - sr, sy + sr, [[0, '#fff1a0'], [0.5, '#ffb04a'], [1, '#ff3d7a']]); ctx.fillRect(sx - sr, sy - sr, sr * 2, sr * 2);
    ctx.fillStyle = '#ff5f86'; for (let k = 0; k < 7; k++) ctx.fillRect(sx - sr, sy + sr * (0.05 + k * 0.14), sr * 2, 2 + k * 1.6); ctx.restore();
    ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.stroke(sun);
    // 细长的漫画云（墨线）
    for (const [x, y, w] of [[0.18, 0.2, 0.3], [0.82, 0.14, 0.26], [0.7, 0.36, 0.34], [0.2, 0.42, 0.24]]) { const p = new Path2D(); p.ellipse(W * x, H * y, W * w / 2, m * 0.012, 0, 0, Math.PI * 2); inkFill(ctx, p, '#ff8fa8', lw * 0.8); }
    // 富士山：紫色剪影 + 右侧橙色轮廓光 + 粉色雪顶
    const px = W * 0.5, pk = H * 0.24, half = W * 0.8, topW = W * 0.07;
    const fuji = fujiPath(px, pk, lake + 2, half, topW);
    ctx.fillStyle = grad(ctx, pk, lake, [[0, '#4a2a8a'], [1, '#26124e']]); ctx.fill(fuji);
    ctx.save(); ctx.clip(fuji);
    ctx.fillStyle = '#1c0b3e'; ctx.beginPath(); ctx.moveTo(px - topW * 0.2, pk); ctx.lineTo(px - half, lake); ctx.lineTo(px - half * 0.1, lake); ctx.closePath(); ctx.fill(); // 左侧背光（太阳在正后方偏右）
    ctx.fillStyle = 'rgba(255,140,70,0.75)'; ctx.beginPath(); ctx.moveTo(px + topW, pk); ctx.lineTo(px + half, lake); ctx.lineTo(px + half - W * 0.06, lake); ctx.lineTo(px + topW * 0.6, pk + 8); ctx.closePath(); ctx.fill();
    halftone(ctx, fuji, pk, lake, 'rgba(10,0,30,0.45)', 0, 2.8, 7);
    const snow = snowPath(px, pk, lake, half, topW, 0.33, rand);
    ctx.fillStyle = '#ffd6e8'; ctx.fill(snow);
    ctx.save(); ctx.clip(snow); ctx.fillStyle = '#b48ad0'; ctx.beginPath(); ctx.moveTo(px - topW * 0.2, pk); ctx.lineTo(px - half, lake); ctx.lineTo(px - half * 0.05, lake); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.stroke(snow);
    ctx.lineWidth = lw * 0.7;
    for (const s of [-0.5, -0.2, 0.12, 0.4]) { ctx.beginPath(); ctx.moveTo(px + s * W * 0.16, pk + (lake - pk) * 0.4); ctx.quadraticCurveTo(px + s * W * 0.3, pk + (lake - pk) * 0.6, px + s * W * 0.42, pk + (lake - pk) * 0.8); ctx.stroke(); }
    ctx.restore();
    ctx.strokeStyle = INK; ctx.lineWidth = lw * 1.3; ctx.stroke(fuji);
    // 湖岸剪影：屋顶 + 五重塔 + 一串灯笼
    const shore = new Path2D(); shore.moveTo(0, lake + 2);
    for (let x = 0; x <= W + 10; x += 10) shore.lineTo(x, lake - H * 0.02 - Math.abs(Math.sin(x / 23)) * H * 0.012);
    shore.lineTo(W, lake + 2); shore.closePath(); inkFill(ctx, shore, '#1a0b2e', lw);
    const tx = W * 0.16, tb = lake - H * 0.015, tw = Math.max(18, m * 0.055), pag = new Path2D();
    for (let k = 0; k < 5; k++) { const y = tb - k * tw * 0.66, w = tw * (1.6 - k * 0.14);
      pag.rect(tx - tw * 0.3, y - tw * 0.66, tw * 0.6, tw * 0.66);
      pag.moveTo(tx - w / 2, y - tw * 0.48); pag.quadraticCurveTo(tx, y - tw * 0.62, tx + w / 2, y - tw * 0.48); pag.lineTo(tx + w * 0.3, y - tw * 0.74); pag.lineTo(tx - w * 0.3, y - tw * 0.74); pag.closePath(); }
    pag.rect(tx - 1.5, tb - tw * 4.2, 3, tw * 0.9);
    ctx.fillStyle = '#12061f'; ctx.fill(pag); ctx.strokeStyle = 'rgba(255,140,70,0.8)'; ctx.lineWidth = 1.2; ctx.stroke(pag);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(W * 0.3, lake - H * 0.05); ctx.quadraticCurveTo(W * 0.5, lake - H * 0.02, W * 0.7, lake - H * 0.05); ctx.stroke();
    for (let i = 0; i < 7; i++) { const t = i / 6, x = W * (0.3 + 0.4 * t), y = lake - H * 0.05 + Math.sin(t * Math.PI) * H * 0.022 + 6;
      glowDot(ctx, x, y, 14, 'rgba(255,170,80,0.9)', 0.7); const l = new Path2D(); l.ellipse(x, y, 4.5, 6, 0, 0, Math.PI * 2); inkFill(ctx, l, '#ff5a3c', 1.4); }
    // 湖面：晚霞倒影 + 太阳的条纹倒影
    const water = rectPath(0, lake, W, H - lake);
    ctx.fillStyle = grad(ctx, lake, H, [[0, '#6a2a7e'], [1, '#160830']]); ctx.fill(water);
    for (let i = 0; i < 24; i++) { const t = i / 24, y = lake + 4 + t * (H - lake) * 0.8, w = sr * (1.4 - t) * (0.5 + rand() * 0.6);
      ctx.globalAlpha = 0.7 * (1 - t); ctx.fillStyle = i % 3 ? '#ff6f91' : '#ffc46b'; ctx.fillRect(sx - w / 2 + (rand() - 0.5) * 16, y, w, 2 + t * 2); }
    ctx.globalAlpha = 1;
    halftone(ctx, water, lake, H, 'rgba(10,0,30,0.4)', 0.5, 3, 8);
    // 右前景樱花枝
    const s = m / 420;
    branchInk(ctx, W * 1.05, H * 0.08, [[W * 0.9, H * 0.12], [W * 0.78, H * 0.2], [W * 0.66, H * 0.22]], Math.max(5, m * 0.018));
    blossoms(ctx, [[W * 0.66, H * 0.22, s], [W * 0.76, H * 0.17, s * 1.1], [W * 0.88, H * 0.1, s], [W * 0.97, H * 0.2, s * 0.9]], rand, m, ['#ff7fb4', '#ffc0dc', '#d82f7e']);
    for (let i = 0; i < 18; i++) { const x = rand() * W, y = rand() * H * 0.9; ctx.beginPath(); ctx.ellipse(x, y, 3.4, 2, rand() * 3, 0, Math.PI * 2); ctx.fillStyle = '#ff9cc6'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke(); }
  } });

  root.RRBg = { paint, tone: '', crisp: (v) => !!(SCENES[v] && SCENES[v].crisp), scenes: () => SCENES.map((s) => s.name) };

})(window);
