/*
 * ROTATE RINGS 风格关卡的新规则（故事模式版）
 *
 * 和原作 / 旧 NEON 生成器的区别（每一条都能在 docs/rotaterings-826.md 里找到实测依据）：
 *
 * 1. 环尺寸：外径 ≥ 48（管壁 6），即中心线半径 r ≥ 42、内径 ≥ 36。
 *    原作 826 关里 754 关的环外径就是 48（内径 36、管壁 12），更小的环只有极少数特例。
 *    旧 NEON 生成器默认 r=38（外径 44），偏小。
 *
 * 2. 零件数上限 25（旧版 17）。故事模式靠“看得懂”而不是“耗时间”，所以：
 *    普通关 14-22，困难关 22-25；不存在超过 25 的关卡。
 *
 * 3. 缺口：比原作简单。原作只有 90° 和 60° 两档（552 关 / 202 关），60° 从主线第 71 关才出现。
 *    旧生成器是 96-108°。取两者中点为难度上限：(96 + 60) / 2 = 78°。
 *    所以：L1-10 用 96°，之后逐段收到 90°、84°，困难关最紧 78°——永远不比原作最紧的 60° 更紧。
 *
 * 4. 配色成套：一个“家族”（一个根环 + 它扣住的整棵子树）共用一个色相，
 *    深浅按依赖深度分 3 档（浅 = 叶子，深 = 靠根）。玩家能一眼看出“这一串是一起的、谁先走”。
 *    有连接的两个零件保证不同色。
 *
 * 5. 机制：凸钉（第 4 关）、桥（第 6 关）、直杆（第 9 关）、炸弹（第 13 关）、图案关（第 16 关起每 10 关）。
 *    困难关只组合已经学过的机制，不引入新东西——每 5 关一次，位置固定（5/10/15/…/100）。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.RRPolicy = factory();
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const POLICY = {
    R_MIN: 42,            // 中心线半径下限 → 外径 48
    R_TIERS: [42, 46, 50],// 尺寸档（全部满足外径 ≥ 48）
    PARTS_MAX: 25,
    GAP_MIN: 78,          // 难度上限：任何关都不会比 78° 更紧
    GAP_MAX: 96,          // 教学段最松
    GAP_HARD: 78,
    // 右下角立绘位（相对棋盘中心，y 向下）：游戏在这里放交互角色，
    // 任何零件、直杆、凸钉、炸弹都不许进去。棋盘是 560x700，所以这块是 170x160。
    // 改大小就改这四个数，重跑 `node gen2/cli.js gen`——判定只有这一处来源。
    GIRL: { x0: 110, y0: 190, x1: 280, y1: 350 },
    GIRL_PAD: 4,          // 立绘位外留的视觉间隙（避免“贴着”角色）
    SET: 5,               // 每 5 关一组：前 4 关普通，第 5 关困难
    MAX_BARS: 3,
    MAX_KNOBS: 3,
    MAX_BRIDGES: 2,
    // 11-29 用户：炸弹没有特别寓意，全部换回普通凸钉（len 16 / rad 7），不再投放炸弹。
    // 想让炸弹回来，把这里改回 13 即可（gen.js 的炸弹投放代码还在）。
    BOMB_FROM: Infinity,
    PATTERN_FROM: 16,
    PALETTE: ['#ff3df2', '#28e7ff', '#ffad42', '#b6ff4a', '#a47bff', '#ff4d6d', '#3dffb0'],
    HUES: {
      pink: '#ff3df2', cyan: '#28e7ff', orange: '#ffad42', lime: '#b6ff4a',
      violet: '#a47bff', red: '#ff4d6d', mint: '#3dffb0',
    },
  };

  const isHard = (n) => n % POLICY.SET === 0;

  // 缺口宽度：关卡越靠后越紧，但最紧只到 78°
  function gapWidth(n) {
    if (n <= 10) return 96;
    if (n <= 30) return 90;
    if (n <= 60) return 84;
    return 78;
  }

  // 零件数目标：[普通, …] 每组 4 个普通关 + 1 个困难关
  const PART_STEPS = [
    [2, 3, 4, 6, 8],        // 1-5   教学
    [7, 8, 9, 10, 12],      // 6-10
    [10, 11, 12, 13, 15],   // 11-15
    [12, 13, 14, 15, 18],   // 16-20
    [14, 15, 16, 17, 20],   // 21-25
    [15, 16, 17, 18, 21],   // 26-30
    [16, 17, 18, 19, 22],   // 31-35
    [17, 18, 19, 20, 23],   // 36-40
    [19, 20, 21, 22, 25],   // 41-100
  ];

  // 每关的机制配方
  // pattern: 图案形状名（shapes.js）；null = 自由布局
  // bomb: 0/1；bars: 直杆数；knobs: 凸钉比例；bridges: 桥数
  const PATTERN_AT = { 16: 'heart', 26: 'star', 36: 'cross', 46: 'spiral', 56: 'arrow', 66: 'diamond', 76: 'ring', 86: 'bolt', 96: 'star' };

  function slot(n) {
    const g = Math.min(Math.floor((n - 1) / 5), PART_STEPS.length - 1);
    const pos = (n - 1) % 5;
    let parts = PART_STEPS[g][pos];
    const hard = isHard(n);
    let pattern = PATTERN_AT[n] || null;
    if (pattern) parts = Math.min(15, parts + 1); // 图案关的形状放不下太多环，零件数封在 15

    // 机制投放：一路只加不撤
    const bars = n >= 9 ? (hard ? 2 : (n >= 41 ? 2 : 1)) : 0;
    const bridges = n >= 6 ? 1 : 0;
    // 图案关不放凸钉：5-6 列的图案格子贴得紧，凸钉转一圈很容易蹭到隔壁的夹套
    const knobRate = n < 4 || pattern ? 0 : hard ? 0.45 : 0.3;
    const bomb = n >= POLICY.BOMB_FROM && !pattern ? 1 : 0;

    return {
      n, hard, parts, pattern, bars, bridges, knobRate, bomb,
      gap: hard ? POLICY.GAP_HARD : gapWidth(n),
      lattice: n % 2 ? 'tri' : 'sq',
      hubs: parts >= 18 ? [2, 3] : [1, 2],
    };
  }

  // 这一关第一次出现的机制（提示用）
  const INTRO = {
    1: '把缺口转到夹套的位置，环就松开了',
    2: '主环扣着东西的时候转不动，先放走它扣住的环',
    3: '闭合环没有缺口，只能等它身上的夹套全松开',
    4: '凸钉会撞到别的东西，转之前先看清方向',
    6: '桥：一个环被两个主环同时扣着，两个夹套都要松开',
    9: '直杆只能沿着自己的方向推拉',
    13: '炸弹挡路，碰到就转不过去，先把炸弹转向空处',
    16: '图案关：整块结构摆成一个形状，从边缘开始拆',
  };

  return { POLICY, isHard, gapWidth, slot, INTRO, PART_STEPS };
});
