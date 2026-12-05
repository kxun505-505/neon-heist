// node tools/win-thumb-check.js <port>   （先在 .tools 下起静态服务器指向 wt-pub；NODE_PATH / PLAYWRIGHT_BROWSERS_PATH 设到 .tools/pw，同 smoke-run.js）
// 12-04 用户：过关弹窗的缩略图展示时要先晃一下。原因是缩略图上叠了三层动作（面板过渡 + wsIn 旋转下滑 + 角标盖章）。
// 这个脚本把「缩略图出现后一直停在原位、不转不滑、没有 CSS 动画」固定成检查：连过 4 关（含困难关、长标题），
// 从弹窗 .show 的那一帧起逐帧量 #winPhoto 的旋转角和位置。有任何一项超过容差就报错退出。
const { webkit, devices } = require('playwright');
(async () => {
  const port = process.argv[2] || '8131';
  const b = await webkit.launch(); const ctx = await b.newContext({ ...devices['iPhone 13'] });
  await ctx.addInitScript(() => { if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', 1); localStorage.setItem('neonheist-guide', 'done'); localStorage.setItem('neonloops-progress-v2', JSON.stringify({ 0: 1, 1: 1, 2: 1, 3: 1 })); } });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', (e) => errs.push(e.message));
  await pg.goto(`http://127.0.0.1:${port}/index.html?t=${Date.now()}`); await pg.waitForTimeout(1500);
  let bad = 0;
  for (const n of [4, 9, 19, 44]) { // 普通关、困难关（第 10 关）、章末（第 20 关，有引导道具奖励行）、第 3 章（长背景名）
    await pg.evaluate((k) => { __neon.loadLevel(k); }, n); await pg.waitForTimeout(500);
    await pg.evaluate(() => {
      window.__fr = []; const wp = document.getElementById('winPhoto'), w = document.getElementById('win'); let t0 = null;
      (function f() {
        if (w.classList.contains('show') && t0 == null) t0 = performance.now();
        if (t0 != null) { const r = wp.getBoundingClientRect(), m = new DOMMatrix(getComputedStyle(wp).transform);
          __fr.push({ t: performance.now() - t0, ang: Math.atan2(m.b, m.a) * 180 / Math.PI, top: r.top, left: r.left, anim: wp.getAnimations({ subtree: true }).filter((a) => a.playState === 'running').length }); }
        if (t0 == null || performance.now() - t0 < 900) requestAnimationFrame(f);
      })();
      __neon.win();
    });
    await pg.waitForTimeout(4600);
    const fr = await pg.evaluate(() => __fr);
    if (fr.length < 20) { console.log(`level ${n + 1}: 弹窗没出来 (${fr.length} 帧)`); bad++; continue; }
    const first = fr[0], dAng = Math.max(...fr.map((x) => Math.abs(x.ang - first.ang))), dTop = Math.max(...fr.map((x) => Math.abs(x.top - first.top))), dLeft = Math.max(...fr.map((x) => Math.abs(x.left - first.left)));
    const anim = Math.max(...fr.map((x) => x.anim)), ok = dAng < 0.05 && dTop < 0.6 && dLeft < 0.6 && anim === 0;
    console.log(`${ok ? 'OK ' : 'BAD'} level ${n + 1}: 角度变化 ${dAng.toFixed(2)}° · 上下 ${dTop.toFixed(2)}px · 左右 ${dLeft.toFixed(2)}px · 运行中的动画 ${anim} · ${fr.length} 帧`);
    if (!ok) bad++;
    await pg.evaluate(() => document.getElementById('win').classList.remove('show')); await pg.waitForTimeout(300);
  }
  console.log(errs.length ? 'pageErrors: ' + errs.join(' | ') : 'pageErrors=0');
  await b.close();
  if (bad || errs.length) process.exit(1);
})().catch((e) => { console.error(e); process.exit(1); });
