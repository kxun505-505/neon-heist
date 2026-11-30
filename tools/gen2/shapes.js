/* 图案关的形状：都是“实心/粗笔画”区域判定，坐标 x,y ∈ [-1,1]，y 向下 */
'use strict';

const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function heart(x, y) {
  // y 翻转成向上，经典心形隐函数
  const Y = -y * 1.15;
  const X = x;
  const a = X * X + Y * Y - 1;
  return a * a * a - X * X * Y * Y * Y <= 0;
}

function star(x, y) {
  const r = Math.hypot(x, y);
  if (r > 1) return false;
  const th = Math.atan2(y, x);
  const k = (th % (TAU / 5) + TAU / 5) % (TAU / 5) - TAU / 10;
  const edge = Math.cos(TAU / 10) / Math.cos(k);
  return r <= 0.92 * edge;
}

function cross(x, y) {
  return (Math.abs(x) < 0.34 || Math.abs(y) < 0.34) && Math.abs(x) < 0.98 && Math.abs(y) < 0.98;
}

function diamond(x, y) {
  return Math.abs(x) + Math.abs(y) <= 1.0;
}

function wave(x, y) {
  return Math.abs(y - 0.36 * Math.sin(Math.PI * 1.6 * x)) < 0.3 && Math.abs(x) < 1;
}

function ring(x, y) {
  const r = Math.hypot(x, y);
  return r > 0.52 && r < 0.98;
}

function spiral(x, y) {
  const r = Math.hypot(x, y);
  if (r > 0.98) return false;
  let th = Math.atan2(y, x);
  if (th < 0) th += TAU;
  // 阿基米德螺线：r = a + b*θ，绕 1.75 圈
  const turns = 1.75;
  const b = 0.95 / (TAU * turns);
  for (let k = 0; k < 3; k++) {
    const t = th + k * TAU;
    if (t > TAU * turns + 0.4) continue;
    const rr = 0.08 + b * t;
    if (Math.abs(r - rr) < 0.21) return true;
  }
  return false;
}

function arrow(x, y) {
  // 朝上的箭头：竖杆 + 三角头
  if (Math.abs(x) < 0.26 && y > -0.15 && y < 1) return true;
  const ty = -0.95, by = -0.05;
  if (y < by && y > ty) {
    const t = (y - ty) / (by - ty); // 0 顶 1 底
    return Math.abs(x) < 0.95 * t + 0.02;
  }
  return false;
}

function triangle(x, y) {
  // 正三角（尖朝上），内部留 0.12 的边
  const Y = -y;
  if (Y < -0.92 || Y > 0.92) return false;
  const t = (0.92 - Y) / 1.84;
  return Math.abs(x) < 0.92 * t - 0.02 && Y > -0.95;
}

function bolt(x, y) {
  // 闪电：三段粗折线
  const segs = [[[-0.1, -1], [0.45, -1], [0.05, -0.1]], [[0.05, -0.35], [0.62, -0.35], [-0.2, 1]], [[-0.45, -0.1], [0.35, -0.1], [0.05, -0.45]]];
  for (const [a, b] of segs) {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)));
    if (Math.hypot(x - (a[0] + dx * t), y - (a[1] + dy * t)) < 0.3) return true;
  }
  return false;
}

function letterN(x, y) {
  if (Math.abs(x) < 0.98 && Math.abs(y) < 0.98) {
    if (Math.abs(x + 0.62) < 0.17) return true;      // 左竖
    if (Math.abs(x - 0.62) < 0.17) return true;      // 右竖
    if (Math.abs(x - y * 0.62) < 0.2) return true;   // 斜线
  }
  return false;
}

/*
 * 图案关的格子图（粗像素）：'#' = 一个环，'.' = 空。
 *
 * 为什么不用隐函数筛格子：棋盘按 42 半径的环只能铺 5-6 列（圆心距 104-110），
 * 用连续函数在这个分辨率上取样，星形会退化成实心方块、十字会退化成三角形。
 * 直接手绘 5 列的图案，形状才“一眼认得出”。
 * 每行 5 个字符；相邻（含斜角）的 '#' 会被连成一条链，所以每个图案都必须是连通的。
 */
const PATTERNS = {
  // 心形 13
  heart: [
    '##.##',
    '#####',
    '.###.',
    '..#..',
  ],
  // 五角星 13：尖朝上 + 两条平伸的臂
  star: [
    '..#..',
    '..#..',
    '#####',
    '.###.',
    '.#.#.',
  ],
  // 十字 9：细长正十字
  cross: [
    '..#..',
    '..#..',
    '#####',
    '..#..',
    '..#..',
  ],
  // 菱形 13：实心菱
  diamond: [
    '..#..',
    '.###.',
    '#####',
    '.###.',
    '..#..',
  ],
  // 螺旋 13：从外圈绕进去
  spiral: [
    '#####',
    '....#',
    '.###.',
    '.#...',
    '.###.',
  ],
  // 箭头 12：三角头 + 竖杆
  // 箭头 11：5 行。图案关要整块塞进立绘区上方那条 530 高的带子，6 行会顶出棋盘
  arrow: [
    '..#..',
    '.###.',
    '#####',
    '.##..',
    '.##..',
  ],
  // 圆环 12：空心
  ring: [
    '.###.',
    '#...#',
    '#...#',
    '#...#',
    '.###.',
  ],
  // 闪电 12：粗折线（细折线在这个分辨率上会退化成链，生成器判死锁）
  bolt: [
    '..##.',
    '.###.',
    '###..',
    '.##..',
    '##...',
  ],
  // 波浪 12
  // 波浪 10：5 行对称
  wave: [
    '##...',
    '..##.',
    '...##',
    '..##.',
    '##...',
  ],
  // 字母 N 12
  letterN: [
    '#...#',
    '##..#',
    '#.#.#',
    '#..##',
    '#...#',
  ],
  triangle: [
    '..#..',
    '.###.',
    '#####',
    '#####',
  ],
};

const SHAPES = { heart, star, cross, diamond, wave, ring, spiral, arrow, letterN, triangle, bolt };
const NAMES = {
  heart: '心形', star: '五角星', cross: '十字', diamond: '菱形', wave: '波浪',
  ring: '圆环', spiral: '螺旋', arrow: '箭头', letterN: '字母 N', triangle: '三角', bolt: '闪电',
};

module.exports = { SHAPES, PATTERNS, NAMES, clamp };
