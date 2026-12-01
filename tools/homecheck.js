// 主页系统验收：章节 / 选关 / 相册（所有解锁的照片和视频）
// 用 WebKit（iPhone 13 视口）跑真实页面，最后再按 iPhone 17（402×874）量一次布局。
//
// 用法：
//   NODE_PATH=.tools/pw/node_modules PLAYWRIGHT_BROWSERS_PATH=.tools/pw/browsers \
//     node tools/homecheck.js [url]
//   不传 url 就测第二个链接（测试版）；传 http://127.0.0.1:8126/index.html 测本地改动
//   （本地先起 python3 -m http.server 8126 --directory .）。
// 依赖 .tools/pw 里的 playwright + webkit（都在 .gitignore 里，没进 git）。
//
// 覆盖：新存档（只有第 1 关可点、第 2-5 章锁住）→ 通关 1-5 关（剧情卡直接播剧情）→
//       100 关全通（5 章切换、每章 20 关、相册里照片/视频/背景都能打开）→ iPhone 17 一屏放下 → 中文界面。
const { webkit, devices } = require('playwright');

const URL = process.argv[2] || 'https://kxun505-505.github.io/neon-loops-staging/index.html';
const PROGRESS_KEY = 'neonloops-progress-v2';
const NOISE = /Button failed to load|Failed to load resource.*favicon/i;
let fails = 0;
const ok = (cond, msg, extra) => {
  if (!cond) fails++;
  console.log((cond ? 'PASS ' : 'FAIL ') + msg + (!cond && extra !== undefined ? '  → ' + JSON.stringify(extra) : ''));
};

async function newPage(browser, opts = {}) {
  const ctx = await browser.newContext({ ...devices['iPhone 13'], ...opts });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  p.on('console', (m) => { if (m.type() === 'error' && !NOISE.test(m.text())) errs.push('console: ' + m.text()); });
  p.errs = errs;
  return { ctx, p };
}

async function seed(p, n) {
  await p.addInitScript(([key, n]) => {
    const o = {};
    for (let i = 0; i < n; i++) o[i] = 1200 + i;
    try { localStorage.setItem(key, JSON.stringify(o)); } catch (e) {}
  }, [PROGRESS_KEY, n]);
}

async function idle(p, extra) {
  await p.goto(URL + (URL.includes('?') ? '&' : '?') + (extra ? extra + '&' : '') + 't=' + Date.now(), { waitUntil: 'networkidle' });
  await p.waitForTimeout(700);
}

(async () => {
  const b = await webkit.launch();
  console.log('测试地址：' + URL);

  // ---------- A. 全新存档（带 ?locked 复现正式版的锁链） ----------
  console.log('\n== A. 全新存档（第一次打开，?locked） ==');
  {
    const { ctx, p } = await newPage(b);
    await idle(p, 'locked');
    const d = await p.evaluate(() => {
      const q = (s) => document.querySelectorAll(s);
      return {
        menu: document.getElementById('menu').classList.contains('show'),
        chips: [...q('#chapters .chip')].map((c) => ({ t: c.textContent.trim(), locked: c.classList.contains('locked'), on: c.classList.contains('on') })),
        cards: q('#levels .lvcard').length,
        lockedCards: q('#levels .lvcard.locked').length,
        play: document.getElementById('playLabel').textContent.trim(),
        count: document.getElementById('albumCount').textContent.trim(),
        strip: q('#albumStrip .ph').length,
        stripGot: q('#albumStrip .ph.got').length,
        stripFirst: (() => { const c = document.querySelector('#albumStrip .ph'); return { cls: c?.className, img: !!c?.querySelector('img'), mid: c?.querySelector('.mid')?.textContent }; })(),
        chapters: RRChapters.list.length, levels: RRLevels.length,
        hudTitle: getComputedStyle(document.querySelector('#hud .title')).opacity,
        score: getComputedStyle(document.getElementById('scoreBox')).opacity,
        tools: getComputedStyle(document.getElementById('tools')).opacity,
        gear: getComputedStyle(document.getElementById('btnSettings')).opacity,
      };
    });
    ok(d.menu, '主页显示');
    ok(d.chapters === 5 && d.levels === 100, '数据 5 章 / 100 关', d);
    ok(d.chips.length === 5, '章节按钮 5 个', d.chips.length);
    ok(d.chips[0].on && !d.chips[0].locked, '第 1 章选中且开放');
    ok(d.chips.slice(1).every((c) => c.locked && /🔒/.test(c.t)), '第 2-5 章锁住（要通关上一章）', d.chips);
    ok(d.cards === 20, '第 1 章 20 张关卡卡片', d.cards);
    ok(d.lockedCards === 19, '新存档只有第 1 关可点', d.lockedCards);
    ok(/LEVEL 1/.test(d.play), 'PLAY 按钮指向第 1 关', d.play);
    ok(d.count === '0/20', '相册计数 0/20', d.count);
    ok(d.strip === 20 && d.stripGot === 0, '相册条 20 格、全部未解锁', d);
    ok(/tease/.test(d.stripFirst.cls) && !d.stripFirst.img, '未解锁的剧情卡只显示锁，不提前剧透插画', d.stripFirst);
    ok(d.hudTitle === '0' && d.score === '0' && d.tools === '0', '主页上不显示关卡名/分数/底部按钮', d);
    ok(d.gear === '1', '设置按钮仍可用', d.gear);

    await p.click('#btnAlbum');
    await p.waitForTimeout(400);
    const a = await p.evaluate(() => {
      const secs = [...document.querySelectorAll('#albumBody .asec')];
      return {
        show: document.getElementById('album').classList.contains('show'),
        total: secs.length,
        story: secs.filter((s) => s.classList.contains('astory')).length,
        eps: document.querySelectorAll('#albumBody .asec.astory .epcard').length,
        chapters: secs.filter((s) => s.querySelector('.abg')).map((s) => ({
          head: s.querySelector('.ahead b').textContent.trim(), slots: s.querySelectorAll('.aslot').length, bg: s.querySelectorAll('.abg').length, locked: s.classList.contains('locked'),
        })),
        got: document.querySelectorAll('#albumBody .aslot.got').length,
      };
    });
    ok(a.show, '相册面板打开');
    ok(a.total === 6 && a.story === 1, '剧情区 + 5 个章节', { total: a.total, story: a.story });
    ok(a.eps === 2, '剧情区 2 集（第 1-10 关）', a.eps);
    ok(a.chapters.length === 5, '5 个章节分区', a.chapters.map((c) => c.head));
    ok(a.chapters[0].slots === 10, '第 1 章 10 格奖励（第 1、2 组已换成剧情）', a.chapters[0]);
    ok(a.chapters.slice(1).every((c) => c.slots === 20 && c.bg === 1), '第 2-5 章各 20 格 + 1 张背景', a.chapters);
    ok(a.chapters.slice(1).every((c) => c.locked), '第 2-5 章相册锁住', a.chapters);
    ok(a.got === 0, '新存档相册里没有已解锁内容', a.got);
    await p.click('#albumBody .aslot', { force: true });
    await p.waitForTimeout(250);
    ok(!(await p.evaluate(() => document.getElementById('viewer').classList.contains('show'))), '点锁住的格子不打开大图');
    await p.click('#btnCloseAlbum');
    await p.waitForTimeout(300);
    ok(p.errs.length === 0, '无 JS 报错 A', p.errs);
    await p.screenshot({ path: '/tmp/home-A-fresh.png' });
    await ctx.close();
  }

  // ---------- A2. 默认全解锁（测试期：不带任何参数就是 1-100 关全开） ----------
  console.log('\n== A2. 默认全解锁 ==');
  {
    const { ctx, p } = await newPage(b);
    await idle(p);
    const d = await p.evaluate(async () => {
      const chips = [...document.querySelectorAll('#chapters .chip')];
      const out = { chips: chips.map((c) => c.classList.contains('locked')), per: [], play: document.getElementById('playLabel').textContent.trim() };
      for (let i = 0; i < chips.length; i++) {
        chips[i].click();
        await new Promise((r) => setTimeout(r, 260));
        out.per.push({
          cards: document.querySelectorAll('#levels .lvcard').length,
          locked: document.querySelectorAll('#levels .lvcard.locked').length,
          first: document.querySelector('#levels .lvcard .big')?.textContent.trim(),
        });
      }
      out.albumLocked = document.querySelectorAll('#albumBody .aslot.locked').length;
      return out;
    });
    ok(d.chips.every((l) => !l), '5 章默认全开放', d.chips);
    ok(d.per.length === 5 && d.per.every((c) => c.cards === 20 && c.locked === 0), '每章 20 关全部可点', d.per);
    ok(d.per.every((c, i) => c.first === String(i * 20 + 1)), '每章从 1/21/41/61/81 起编号', d.per.map((c) => c.first));
    ok(/LEVEL 1/.test(d.play), 'PLAY 仍指向第 1 关（没清除进度语义）', d.play);
    ok(p.errs.length === 0, '无 JS 报错 A2', p.errs);
    await ctx.close();
  }

  // ---------- B. 通关 1-5 关（这 5 关的奖励是剧情） ----------
  console.log('\n== B. 通关 1-5 关 ==');
  {
    const { ctx, p } = await newPage(b);
    await seed(p, 5);
    await idle(p, 'locked');
    const d = await p.evaluate(() => ({
      count: document.getElementById('albumCount').textContent.trim(),
      first: [...document.querySelectorAll('#albumStrip .ph')].slice(0, 3).map((c) => ({ cls: c.className, badge: c.querySelector('.badge')?.textContent.trim(), img: !!c.querySelector('img'), bg: /url/.test(c.style.backgroundImage) })),
      sixth: { cls: document.querySelectorAll('#albumStrip .ph')[5].className, badge: document.querySelectorAll('#albumStrip .ph')[5].querySelector('.badge').textContent.trim() },
      play: document.getElementById('playLabel').textContent.trim(),
      locked: document.querySelectorAll('#levels .lvcard.locked').length,
      card1rw: document.querySelector('#levels [data-n="0"] .rw')?.textContent.trim(),
      card6: document.querySelector('#levels [data-n="5"] .rw')?.textContent.trim(),
    }));
    console.log('  相册条前 3 格：', JSON.stringify(d.first));
    ok(d.count === '5/20', '相册计数 5/20', d.count);
    ok(d.locked === 14, '第 6 关开放', d.locked);
    ok(/LEVEL 6/.test(d.play), 'PLAY 指向第 6 关', d.play);
    ok(d.first.every((f) => /story/.test(f.cls) && /Episode/.test(f.badge) && f.img), '第 1-5 格是剧情卡（插画 + Episode N），不是照片', d.first);
    ok(/Clear level 6/.test(d.sixth.badge) && /story/.test(d.sixth.cls), '第 6 格是第 6 关的剧情（未通关，显示 Clear level 6）', d.sixth);
    ok(/Story/.test(d.card1rw || ''), '关卡卡片第 1 关标 Story', d.card1rw);
    ok(/Story/.test(d.card6 || ''), '关卡卡片第 6 关标 Story', d.card6);
    await p.click('#albumStrip .ph');
    await p.waitForTimeout(800);
    const v = await p.evaluate(() => ({
      viewer: document.getElementById('viewer').classList.contains('show'),
      story: document.getElementById('story').classList.contains('show'),
      storyImg: document.getElementById('storyImg').getAttribute('src'),
      bubbles: document.querySelectorAll('#storyBubbles .sb').length,
    }));
    ok(v.story && /story/.test(v.storyImg || '') && !v.viewer, '点剧情卡进入剧情播放（插画 + 对白），不是照片大图', v);
    ok(v.bubbles >= 1, '剧情对白已生成（第 1 页是 1 句旁白）', v.bubbles);
    await p.click('#btnStorySkip');
    await p.waitForTimeout(500);
    // 后退回主页时相册条刷新，剧情卡不再有 NEW
    ok(await p.evaluate(() => !document.getElementById('story').classList.contains('show')), '跳过剧情后回到主页');
    await p.click('#btnAlbum');
    await p.waitForTimeout(400);
    const a = await p.evaluate(() => ({
      eps: [...document.querySelectorAll('#albumBody .asec.astory .epcard')].map((c) => ({ t: c.textContent.trim(), locked: c.classList.contains('locked') })),
      epThumb: getComputedStyle(document.querySelector('#albumBody .asec.astory .epcard .th')).backgroundImage,
      got: document.querySelectorAll('#albumBody .aslot.got').length,
    }));
    ok(a.eps.length === 2 && !a.eps[0].locked && a.eps[1].locked, '剧情第 1 集已解锁，第 2 集锁着', a.eps);
    ok(/story/.test(a.epThumb || ''), '剧情集缩略图用的是插画', a.epThumb);
    ok(a.got === 0, '相册里还没有照片/视频（1-5 关给的是剧情）', a.got);
    ok(p.errs.length === 0, '无 JS 报错 B', p.errs);
    await p.screenshot({ path: '/tmp/home-B-5clear.png' });
    await ctx.close();
  }

  // ---------- C. 100 关全通：章节切换、相册全开、照片/视频预览 ----------
  console.log('\n== C. 100 关全通 ==');
  {
    const { ctx, p } = await newPage(b);
    await seed(p, 100);
    await idle(p);
    const d = await p.evaluate(() => ({
      chips: [...document.querySelectorAll('#chapters .chip')].map((c) => ({ t: c.textContent.trim(), locked: c.classList.contains('locked') })),
      chapter: document.querySelector('#chapters .chip.on')?.textContent.trim(),
      cards: document.querySelectorAll('#levels .lvcard').length,
      play: document.getElementById('playLabel').textContent.trim(),
    }));
    ok(d.chips.every((c) => !c.locked), '5 章全开放', d.chips);
    console.log('  默认章节：', d.chapter, '／', d.play);
    // 切回第 1 章
    await p.click('#chapters .chip:nth-child(1)');
    await p.waitForTimeout(600);
    const c1 = await p.evaluate(() => ({
      cards: [...document.querySelectorAll('#levels .lvcard .big')].map((e) => e.textContent),
      count: document.getElementById('albumCount').textContent.trim(),
      got: document.querySelectorAll('#albumStrip .ph.got').length,
      strip: document.querySelectorAll('#albumStrip .ph').length,
    }));
    ok(c1.cards.length === 20 && c1.cards[0] === '1' && c1.cards[19] === '20', '第 1 章卡片是第 1-20 关', c1.cards);
    ok(c1.count === '10/20' && c1.got === 10, '第 1 章相册 10/20（10 关剧情）', c1);
    await p.screenshot({ path: '/tmp/home-C-home-ch1.png' });
    // 切到第 3 / 5 章
    await p.click('#chapters .chip:nth-child(3)');
    await p.waitForTimeout(600);
    const c3 = await p.evaluate(() => ({ cards: [...document.querySelectorAll('#levels .lvcard .big')].map((e) => e.textContent), on: document.querySelector('#chapters .chip.on')?.textContent.trim() }));
    ok(/GOLDEN/.test(c3.on) && c3.cards[0] === '41' && c3.cards[19] === '60', '第 3 章 = 第 41-60 关', c3);
    await p.click('#chapters .chip:nth-child(5)');
    await p.waitForTimeout(600);
    const c5 = await p.evaluate(() => ({ cards: [...document.querySelectorAll('#levels .lvcard .big')].map((e) => e.textContent) }));
    ok(c5.cards[0] === '81' && c5.cards[19] === '100', '第 5 章 = 第 81-100 关', c5);

    // 相册
    await p.click('#btnAlbum');
    await p.waitForTimeout(500);
    const a = await p.evaluate(() => ({
      secs: [...document.querySelectorAll('#albumBody .asec')].filter((s) => s.querySelector('.abg')).map((s) => ({
        head: s.querySelector('.ahead b').textContent.trim(),
        slots: s.querySelectorAll('.aslot').length,
        got: s.querySelectorAll('.aslot.got').length,
        photos: s.querySelectorAll('.aslot.photo.got').length,
        videos: s.querySelectorAll('.aslot.video.got').length,
        bg: s.querySelectorAll('.abg.got').length,
        soon: [...s.querySelectorAll('.aslot .tag small')].filter((e) => /Coming|即将|近日/i.test(e.textContent)).length,
      })),
    }));
    console.log('  各章：', JSON.stringify(a.secs));
    ok(a.secs.length === 5, '相册 5 章', a.secs.length);
    const ch1 = a.secs[0];
    ok(ch1.photos === 0 && ch1.videos === 0 && ch1.soon === 10, '第 1 章：第 1-10 关已换成剧情，剩下 10 格是 Coming soon', ch1);
    ok(a.secs[1].photos === 16 && a.secs[1].videos === 0, '第 2 章：16 张照片（视频素材未做）', a.secs[1]);
    ok(a.secs.slice(2).every((s) => s.got === 0 && s.soon === 20), '第 3-5 章 20 格都标 Coming soon', a.secs.slice(2));

    // 照片大图
    await p.click('#albumBody .aslot.photo.got');
    // 线上第一次打开大图要下载，等它真的加载完（最多 8 秒），不然 naturalWidth 还是 0
    await p.waitForFunction(() => { const i = document.getElementById('viewImg'); return i.complete && i.naturalWidth > 0; }, null, { timeout: 8000 }).catch(() => {});
    const pv = await p.evaluate(() => ({
      show: document.getElementById('viewer').classList.contains('show'),
      src: document.getElementById('viewImg').getAttribute('src'),
      w: document.getElementById('viewImg').naturalWidth,
      disp: getComputedStyle(document.getElementById('viewImg')).display,
    }));
    ok(pv.show && /photo/.test(pv.src || '') && pv.w > 0 && pv.disp !== 'none', '照片大图打开且加载成功', pv);
    await p.screenshot({ path: '/tmp/home-C-photo.png' });
    await p.click('#btnCloseViewer');
    await p.waitForTimeout(500);
    ok(await p.evaluate(() => document.getElementById('album').classList.contains('show')), '关掉大图回到相册');

    // 视频
    const vidSrc = await p.evaluate(() => {
      const s = [...document.querySelectorAll('#albumBody .aslot.video.got')][0];
      return s ? s.textContent.trim() : null;
    });
    // 11-30 起第 1 章的视频位都换成了剧情，全部章节暂时没有视频格：没有就跳过这一段
    if (vidSrc) {
    await p.click('#albumBody .aslot.video.got');
    await p.waitForTimeout(1200);
    const vv = await p.evaluate(() => {
      const v = document.getElementById('viewVid');
      return { show: document.getElementById('viewer').classList.contains('show'), disp: getComputedStyle(v).display, src: v.currentSrc || v.getAttribute('src'), err: v.error && v.error.code };
    });
    ok(vv.show && vv.disp !== 'none' && /\.mp4/.test(vv.src || '') && !vv.err, '视频预览打开（' + (vidSrc || '') + '）', vv);
    await p.screenshot({ path: '/tmp/home-C-video.png' });
    await p.click('#btnCloseViewer');
    await p.waitForTimeout(400);
    } else console.log('  （跳过视频预览：相册里没有已解锁的视频格）');
    // 背景预览
    await p.click('#albumBody .abg.got');
    await p.waitForTimeout(800);
    const bv = await p.evaluate(() => ({ show: document.getElementById('viewer').classList.contains('show'), w: document.getElementById('viewImg').naturalWidth }));
    ok(bv.show && bv.w > 0, '章节背景大图打开', bv);
    ok(p.errs.length === 0, '无 JS 报错 C', p.errs);
    await ctx.close();
  }

  // ---------- D. iPhone 17（402×874）一屏放下 ----------
  console.log('\n== D. iPhone 17 布局 ==');
  {
    const { ctx, p } = await newPage(b, { viewport: { width: 402, height: 874 }, screen: { width: 402, height: 874 }, deviceScaleFactor: 3 });
    await seed(p, 20);
    await idle(p);
    const m = await p.evaluate(() => {
      const box = document.querySelector('.homebox');
      const r = box.getBoundingClientRect();
      const pr = document.getElementById('btnPlay').getBoundingClientRect();
      return {
        boxH: Math.round(r.height), vh: innerHeight, scrollH: document.documentElement.scrollHeight,
        playIn: pr.bottom <= innerHeight + 1 && pr.top > 0,
        strip: Math.round(document.getElementById('albumStrip').getBoundingClientRect().height),
        carousel: Math.round(document.getElementById('levels').getBoundingClientRect().height),
        chipsScroll: document.getElementById('chapters').scrollWidth > document.getElementById('chapters').clientWidth,
      };
    });
    ok(m.boxH <= m.vh + 1 && m.scrollH <= m.vh + 1, '主页一屏放下（无纵向滚动）', m);
    ok(m.playIn, 'PLAY 按钮完整在屏幕内', m.playIn);
    ok(m.strip > 100 && m.carousel > 120, '相册条 / 关卡转盘高度够用', m);
    console.log('  尺寸：', JSON.stringify(m));
    await p.screenshot({ path: '/tmp/home-D-iphone17.png' });
    await ctx.close();
  }

  // ---------- E. 中文界面 ----------
  console.log('\n== E. 中文界面 ==');
  {
    const { ctx, p } = await newPage(b);
    await p.addInitScript(() => { try { localStorage.setItem('neonloops-lang', 'zh'); } catch (e) {} });
    await seed(p, 100);
    await idle(p);
    await p.click('#chapters .chip:nth-child(1)');
    await p.waitForTimeout(500);
    const zh = await p.evaluate(() => ({
      lang: RRI18n.lang,
      album: document.querySelector('.halbum b').textContent.trim(),
      play: document.getElementById('playLabel').textContent.trim(),
      card1: document.querySelector('#levels .lvcard .rw')?.textContent.trim(),
      badge: document.querySelector('#albumStrip .ph .badge')?.textContent.trim(),
    }));
    console.log('  中文：', JSON.stringify(zh));
    ok(zh.lang === 'zh' && /相册/.test(zh.album), '相册标题中文', zh);
    ok(/剧情/.test(zh.card1 || '') && /第 1 集/.test(zh.badge || ''), '剧情奖励在中文下也正确', zh);
    await p.click('#btnAlbum');
    await p.waitForTimeout(400);
    const zhA = await p.evaluate(() => ({ title: document.querySelector('#album .ptitle').textContent.trim(), heads: [...document.querySelectorAll('#albumBody .ahead b')].map((e) => e.textContent.trim()) }));
    ok(/相册/.test(zhA.title) && zhA.heads.includes('剧情'), '相册面板中文', zhA);
    await p.screenshot({ path: '/tmp/home-E-zh.png' });
    await ctx.close();
  }

  await b.close();
  console.log('\n' + (fails ? 'FAILED: ' + fails : 'ALL PASS'));
  process.exit(fails ? 1 : 0);
})();
