// node tools/smoke-run.js <port> [iphone]（先在 .tools 下起静态服务器指向 wt-pub；设 NODE_PATH / PLAYWRIGHT_BROWSERS_PATH 到 .tools/pw）   跑 smoke.html，再查第 2 章眨眼图和第 3 章名字
const { webkit, devices } = require('playwright');
(async () => {
  const port = process.argv[2], iphone = process.argv[3] === 'iphone';
  const b = await webkit.launch();
  const ctx = await b.newContext(iphone ? devices['iPhone 13'] : { viewport: { width: 1200, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(`http://127.0.0.1:${port}/tools/smoke.html?${Date.now()}`);
  await p.waitForFunction(() => /没有任何脚本报错|EXCEPTION/.test(document.getElementById('out').textContent), null, { timeout: 120000 });
  const out = await p.$eval('#out', (e) => e.textContent);
  const lines = out.split('\n');
  const ok = lines.filter((l) => l.startsWith('OK')).length, bad = lines.filter((l) => !l.startsWith('OK'));
  console.log(`smoke ${iphone ? 'iphone' : 'desktop'}: ${ok}/${ok + bad.length}`); bad.forEach((l) => console.log('  ' + l));
  const q = await ctx.newPage(); const errs = [];
  q.on('pageerror', (e) => errs.push(e.message));
  await q.goto(`http://127.0.0.1:${port}/index.html?${Date.now()}`); await q.waitForTimeout(1500);
  const r = await q.evaluate(async () => {
    const L = RRChapters.list, bl = L[1].girl.expr.blink;
    const img = new Image(); img.src = bl; await img.decode().catch(() => {});
    return { ch2: L[1].name, ch3: L[2].name, blink: bl, w: img.naturalWidth, h: img.naturalHeight };
  });
  console.log(JSON.stringify(r), 'pageErrors=' + errs.length);
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
