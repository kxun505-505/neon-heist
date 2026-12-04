// 用法：node tools/blink-patch.js idle.png 闭眼脸.png 输出.png（眼睛坐标和裁切位置是 Mika 的，换人要改 CX/CY 和 eyes）
// 把 Codex 出的闭眼脸（gen.png，对应 idle 的 768x768 裁切 @ 666,436）只取两只眼睛那一块，
// 羽化后贴回 idle 原图。眼睛以外的像素和 idle 完全一样，所以眨眼时身体不会动。
const { execFileSync } = require('child_process');
const fs = require('fs');
const FF = '/Users/zhanghanchao/Desktop/rotate-rings-demo/.tools/ffmpeg';
const IDLE = process.argv[2], GEN = process.argv[3], OUT = process.argv[4];
const W = 2160, H = 2880, CX = 666, CY = 436, S = 768;
const raw = (args) => execFileSync(FF, ['-loglevel', 'error', ...args, '-f', 'rawvideo', '-'], { maxBuffer: 1 << 27 });
const A = raw(['-i', IDLE, '-pix_fmt', 'rgba']);
const B = raw(['-i', GEN, '-vf', `scale=${S}:${S}:flags=lanczos`, '-pix_fmt', 'rgb24']);
if (A.length !== W * H * 4 || B.length !== S * S * 3) throw new Error('size');

// 两只眼睛的羽化椭圆（768 裁切坐标，头往左下歪约 16°）
const eyes = [[248, 368, 108, 64], [486, 292, 112, 76]], ang = -16 * Math.PI / 180;
const ca = Math.cos(ang), sa = Math.sin(ang);
function mask(x, y) {
  let m = 0;
  for (const [ex, ey, rx, ry] of eyes) {
    const u = ((x - ex) * ca + (y - ey) * sa) / rx, v = (-(x - ex) * sa + (y - ey) * ca) / ry;
    const d = Math.sqrt(u * u + v * v);
    const t = d <= 0.75 ? 1 : d >= 1 ? 0 : 1 - (d - 0.75) / 0.25;
    m = Math.max(m, t * t * (3 - 2 * t));
  }
  return m;
}
const lumA = (x, y) => { const i = ((CY + y) * W + CX + x) * 4; return A[i] * .3 + A[i + 1] * .59 + A[i + 2] * .11; };
const lumB = (x, y) => { const i = (y * S + x) * 3; return B[i] * .3 + B[i + 1] * .59 + B[i + 2] * .11; };

// 1) 对齐：在眼睛以外的脸部区域找最小差异的平移
let best = [0, 0, Infinity];
for (let dy = -10; dy <= 10; dy++) for (let dx = -10; dx <= 10; dx++) {
  let sad = 0;
  for (let y = 120; y < 650; y += 3) for (let x = 120; x < 650; x += 3) {
    if (mask(x, y) > 0) continue;
    const bx = x + dx, by = y + dy;
    sad += Math.abs(lumA(x, y) - lumB(bx, by));
  }
  if (sad < best[2]) best = [dx, dy, sad];
}
const [dx, dy] = best;

// 2) 颜色：眼睛一圈的皮肤上，按通道对齐均值
const sa3 = [0, 0, 0], sb3 = [0, 0, 0];
for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
  const m = mask(x, y); if (m <= 0 || m >= 0.9) continue;
  const bx = x + dx, by = y + dy; if (bx < 0 || by < 0 || bx >= S || by >= S) continue;
  if (lumA(x, y) < 150 || lumB(bx, by) < 150) continue;
  const ia = ((CY + y) * W + CX + x) * 4, ib = (by * S + bx) * 3;
  for (let c = 0; c < 3; c++) { sa3[c] += A[ia + c]; sb3[c] += B[ib + c]; }
}
const gain = sa3.map((v, c) => v / sb3[c]);

// 3) 羽化贴回
let changed = 0;
for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
  const m = mask(x, y); if (m <= 0) continue;
  const bx = Math.min(S - 1, Math.max(0, x + dx)), by = Math.min(S - 1, Math.max(0, y + dy));
  const ia = ((CY + y) * W + CX + x) * 4, ib = (by * S + bx) * 3;
  for (let c = 0; c < 3; c++) A[ia + c] = Math.round(A[ia + c] * (1 - m) + Math.min(255, B[ib + c] * gain[c]) * m);
  changed++;
}
execFileSync(FF, ['-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-i', '-', OUT], { input: A });
console.log(JSON.stringify({ dx, dy, gain: gain.map(g => +g.toFixed(3)), changedPx: changed }));
