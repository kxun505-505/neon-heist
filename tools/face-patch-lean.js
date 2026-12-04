// Margaux 趴姿（lean）版：裁切 1700x1700 @ (330,120)，坐标已改。
// 用法：node tools/face-patch.js idle.png 新表情脸.png 输出.png face|eyes [dx0 dy0]
// idle 是 2160x2880 母版；脸图是 Codex 编辑 idle 裁切（1152x1152 @ 600,0）后的结果。
// 只把脸（face）或两只眼睛（eyes，眨眼用）羽化贴回 idle，其余像素和 idle 完全一样，所以切表情时身体、头发、轮廓不会动。
// 坐标是 Margaux idle_a 的（换人要改 CX/CY 和下面的 FACE / EYES）。
const { execFileSync } = require('child_process');
const FF = '/Users/zhanghanchao/Desktop/rotate-rings-demo/.tools/ffmpeg';
const [IDLE, GEN, OUT, MODE] = process.argv.slice(2);
const W = 2160, H = 2880, CX = 330, CY = 120, S = 1700;
const raw = (args) => execFileSync(FF, ['-loglevel', 'error', ...args, '-f', 'rawvideo', '-'], { maxBuffer: 1 << 29 });
const A = raw(['-i', IDLE, '-pix_fmt', 'rgba']);
const B = raw(['-i', GEN, '-vf', `scale=${S}:${S}:flags=lanczos`, '-pix_fmt', 'rgb24']);
if (A.length !== W * H * 4 || B.length !== S * S * 3) throw new Error('size');
// 椭圆：[cx, cy, rx, ry, 角度°]，裁切坐标
const FACE = [[645, 964, 368, 398, -10]];
const EYES = [[396, 805, 140, 80, -10], [774, 875, 140, 80, -10]];
const shapes = MODE === 'eyes' ? EYES : FACE;
function mask(x, y) {
  let m = 0;
  for (const [ex, ey, rx, ry, deg] of shapes) {
    const a = deg * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
    const u = ((x - ex) * ca + (y - ey) * sa) / rx, v = (-(x - ex) * sa + (y - ey) * ca) / ry;
    const d = Math.sqrt(u * u + v * v);
    const t = d <= 0.8 ? 1 : d >= 1 ? 0 : 1 - (d - 0.8) / 0.2;
    m = Math.max(m, t * t * (3 - 2 * t));
  }
  return m;
}
const alpha = (x, y) => A[((CY + y) * W + CX + x) * 4 + 3];
const lumA = (x, y) => { const i = ((CY + y) * W + CX + x) * 4; return A[i] * .3 + A[i + 1] * .59 + A[i + 2] * .11; };
const lumB = (x, y) => { const i = (y * S + x) * 3; return B[i] * .3 + B[i + 1] * .59 + B[i + 2] * .11; };
// 1) 对齐：用遮罩以外的头发、耳朵、耳坠找最小差异的平移
let best = [0, 0, Infinity];
for (let dy = -24; dy <= 24; dy += 2) for (let dx = -24; dx <= 24; dx += 2) {
  let sad = 0, n = 0;
  for (let y = 150; y < 1500; y += 4) for (let x = 150; x < 1600; x += 4) {
    if (mask(x, y) > 0 || alpha(x, y) < 255) continue;
    const bx = x + dx, by = y + dy; if (bx < 0 || by < 0 || bx >= S || by >= S) continue;
    sad += Math.abs(lumA(x, y) - lumB(bx, by)); n++;
  }
  sad /= n; if (sad < best[2]) best = [dx, dy, sad];
}
const [dx, dy] = best;
// 2) 颜色：遮罩边缘一圈皮肤，按通道对齐均值
const sa3 = [0, 0, 0], sb3 = [0, 0, 0];
for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
  const m = mask(x, y); if (m <= 0 || m >= 0.9) continue;
  const bx = x + dx, by = y + dy; if (bx < 0 || by < 0 || bx >= S || by >= S) continue;
  if (lumA(x, y) < 150 || lumB(bx, by) < 150) continue;
  const ia = ((CY + y) * W + CX + x) * 4, ib = (by * S + bx) * 3;
  for (let c = 0; c < 3; c++) { sa3[c] += A[ia + c]; sb3[c] += B[ib + c]; }
}
const gain = sa3.map((v, c) => (sb3[c] ? v / sb3[c] : 1));
// 3) 羽化贴回（alpha 通道不动）
let changed = 0;
for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
  const m = mask(x, y); if (m <= 0) continue;
  const bx = Math.min(S - 1, Math.max(0, x + dx)), by = Math.min(S - 1, Math.max(0, y + dy));
  const ia = ((CY + y) * W + CX + x) * 4, ib = (by * S + bx) * 3;
  for (let c = 0; c < 3; c++) A[ia + c] = Math.round(A[ia + c] * (1 - m) + Math.min(255, B[ib + c] * gain[c]) * m);
  changed++;
}
execFileSync(FF, ['-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-i', '-', OUT], { input: A, maxBuffer: 1 << 29 });
console.log(JSON.stringify({ dx, dy, sad: +best[2].toFixed(2), gain: gain.map(g => +g.toFixed(3)), changedPx: changed }));
