// 锁扣与环（规则 A）+ 双凸钉（规则 B）逐关复查。用法（在项目根目录）：node tools/gen2/rulecheck.js 起始关 结束关 每关乱玩次数
global.window=global; require(process.cwd()+'/src/levels.js'); require(process.cwd()+'/src/core.js');
const C=RRCore, D=Math.PI/180;
const from=+process.argv[2]||1, to=+process.argv[3]||60, TRIES=+process.argv[4]||120;
for(let n=from;n<=to;n++){
  const lv=RRLevels[n-1], G=C.build(lv), s0=C.initState(G), out=[];
  const v=C.validate(G); if(v.length) out.push('validate:'+v.join(';'));
  // 双凸钉：同一环上两个凸钉末端挨得太近
  for(const R of lv.rings){ const ks=R.knobs||[]; for(let a=0;a<ks.length;a++)for(let b=a+1;b<ks.length;b++){ const da=Math.abs(C.angDiff(ks[a].at*D,ks[b].at*D))*(R.r+12); if(da<(ks[a].rad||7)+(ks[b].rad||7)+16) out.push(`双凸钉 ${R.id} 相距${da.toFixed(0)}px`);} }
  const f=C.solveFast(G,C.cloneState(s0),{maxNodes:60000});
  if(!f.moves) out.push('开局解不开'+(f.aborted?'(超预算)':''));
  let dead=0, cuts=0;
  for(let t=0;t<TRIES;t++){ const q=C.cloneState(s0), N=1+Math.floor(Math.random()*20);
    for(let j=0;j<N;j++){ const c=[]; for(let i=0;i<G.rings.length;i++){ if(C.blockReason(G,q,i))continue; for(const d of C.candidateMoves(G,q,i)) c.push([i,d]);} if(!c.length)break; const [i,d]=c[Math.floor(Math.random()*c.length)]; C.sweep(G,q,i,d,null);} 
    if(q.cut.some(x=>x)) cuts++;
    if(q.ring.every(a=>!a))continue; const r=C.solveFast(G,C.cloneState(q),{maxNodes:20000}); if(!r.moves && !r.aborted) dead++; }
  console.log(`L${n} 零件${lv.rings.length} 解${f.moves?f.moves.length:'-'} 死局${dead}/${TRIES} 带走夹套${cuts} ${out.join(' | ')}`);
}
