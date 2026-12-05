/*
 * 12-04 引导道具 + HEIST PASS 订阅（只管数据，不碰页面；页面在 main.js 里接）。
 * 用户原话：开局送 3 个引导道具，每过完一章送 1 个；订阅（月订阅、$9.99）后无限使用提示、解锁全部剧情视频、免广告；
 * 订阅结束后提示恢复正常次数；订阅期间赚到的道具要照常累计（下个月不订阅了还能用）。详见 docs/subscription.md。
 *
 * 存档（localStorage）：
 *   neonheist-hints  { v, earned 累计获得, used 已用掉, subUses 订阅期间提示次数（不扣道具）, ch 已领奖的章节序号[], at }
 *   neonheist-sub    { exp 到期时间(ms), start 首次订阅时间, plan:'monthly', ntf 到期提醒过了没有 }
 * 道具数 = earned - used。订阅有效时 use() 不扣数，earned 照常增加。
 *
 * 苹果内购接口（原生壳提供，网页版没有时走“测试购买”）：
 *   window.NeonIAP = { price: '$9.99', purchase(): Promise<{exp}>, restore(): Promise<{exp}|null>, status(): Promise<{exp}|null> }
 *   exp 是当前订阅周期的到期时间（毫秒）。续费、取消、过期都靠 status() 反映出来。
 */
(function (root) {
  'use strict';
  const HK = 'neonheist-hints', SK = 'neonheist-sub';
  const INIT = 3, MONTH = 30 * 24 * 3600 * 1000, PRICE = '$9.99';
  const load = (k) => { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 隐私模式 */ } };
  const ls = [];
  const emit = (what) => ls.forEach((fn) => { try { fn(what); } catch (e) { /* 监听方出错不影响数据 */ } });
  const iap = () => root.NeonIAP || null;

  // ---------- 订阅 ----------
  let sub = load(SK);
  const active = () => !!sub && sub.exp > Date.now();
  let was = active();
  function setSub(exp) {
    sub = { exp: +exp, start: (sub && sub.start) || Date.now(), plan: 'monthly', ntf: false };
    save(SK, sub);
    was = active();
    emit('sub');
  }
  // 状态变了（开通 / 到期）就通知页面；到期只提醒一次
  function check() {
    const now = active();
    if (now !== was) { was = now; emit('sub'); }
    if (!now && sub && !sub.ntf) { sub.ntf = true; save(SK, sub); emit('expired'); }
  }
  async function refresh() {
    const p = iap();
    if (p && p.status) { try { const r = await p.status(); if (r && r.exp) { if (!sub || sub.exp !== +r.exp) setSub(r.exp); } else if (sub && sub.exp > Date.now()) { sub.exp = Date.now() - 1; save(SK, sub); } } catch (e) { /* 苹果那边暂时问不到：保持现状 */ } }
    check();
  }
  const delay = (ms) => new Promise((r) => setTimeout(r, ms));
  // 买：有原生壳走苹果内购；没有就是测试购买（不扣钱，30 天）
  async function purchase() {
    const p = iap();
    if (p) { const r = await p.purchase(); if (!r || !r.exp) throw new Error('cancelled'); setSub(r.exp); return; }
    await delay(900);
    setSub(Date.now() + MONTH);
  }
  async function restore() {
    const p = iap();
    if (p) { const r = await p.restore(); if (r && r.exp > Date.now()) { setSub(r.exp); return true; } return false; }
    await delay(500);
    return active();
  }
  // 测试用：?sub=on 开通、?sub=off 清掉、?sub=expire 让它刚好到期。只有没接苹果内购时才认
  (function () {
    const q = (location.search.match(/[?&]sub=(\w+)/) || [])[1];
    if (!q || iap()) return;
    if (q === 'on') { sub = { exp: Date.now() + MONTH, start: Date.now(), plan: 'monthly', ntf: false }; save(SK, sub); }
    else if (q === 'off') { sub = null; try { localStorage.removeItem(SK); } catch (e) { /* 隐私模式 */ } }
    else if (q === 'expire') { sub = { exp: Date.now() - 1000, start: Date.now() - MONTH, plan: 'monthly', ntf: false }; save(SK, sub); }
    was = active();
  })();

  // ---------- 引导道具 ----------
  let hs = load(HK);
  // 第一次启动：新玩家 3 个；已有进度的老玩家，3 个 + 已经通关的每章 1 个。doneChapters = 已通关的章节序号
  function init(doneChapters) {
    if (hs && hs.v) return;
    hs = { v: 1, earned: INIT + doneChapters.length, used: 0, subUses: 0, ch: doneChapters.slice(), at: Date.now() };
    save(HK, hs);
  }
  const left = () => (hs ? Math.max(0, hs.earned - hs.used) : 0);
  const canUse = () => active() || left() > 0;
  // 用一次：订阅中不扣；否则扣 1。返回 'free' | 'spent' | false
  function use() {
    if (!hs) return false;
    if (active()) { hs.subUses++; save(HK, hs); return 'free'; }
    if (left() <= 0) return false;
    hs.used++; save(HK, hs); emit('hints');
    return 'spent';
  }
  // 过完一章送 1 个（同一章只送一次）。订阅中也照样累计
  function grant(ci) {
    if (!hs || hs.ch.indexOf(ci) >= 0) return 0;
    hs.ch.push(ci); hs.earned++; save(HK, hs); emit('hints');
    return 1;
  }

  setInterval(() => { if (!document.hidden) refresh(); }, 20000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  setTimeout(refresh, 300);

  root.RRStore = {
    on: (fn) => { ls.push(fn); },
    price: () => (iap() && iap().price) || PRICE,
    sandbox: () => !iap(),
    sub: { active, purchase, restore, exp: () => (sub ? sub.exp : 0), refresh },
    hints: { init, left, canUse, use, grant, total: () => (hs ? hs.earned : 0) },
  };
})(window);
