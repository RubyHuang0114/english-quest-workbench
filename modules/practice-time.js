// One visit per launch. Resuming a night run starts a new visit with the same group ID.
window.createPracticeTime=({state,save,types,skills,questions,readonly=false})=>{
 const byId=new Map(questions.map(q=>[q.id,q]));
 const sum=(xs,fn)=>xs.reduce((n,x)=>n+fn(x),0);
 const fmt=ms=>{const s=Math.round(ms/100)/10;return s>=60?`${Math.floor(s/60)}分${+(s%60).toFixed(1)}秒`:`${s}秒`};
 const stamp=t=>{const d=new Date(t),pad=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`};
 const total=v=>writingMs(v)+v.pre+sum(v.rows,r=>r.a+r.f);
 const label=q=>q.chunks?'长难句拆解':q.cloze&&q.options?'语篇语法选择':q.isForm?'词性转换':q.group==='degree'?'比较等级':q.paper&&q.no>=39&&q.no<=57?'选词填空':q.skill==='verbs'?'动词三态·'+types[q.type]:q.skill==='tenses'?'时态·'+types[q.type]:types[q.type]||q.type;
 const name=s=>s.arcade?'期末游戏厅 · '+(s.arcade.level<0?'复活赛':'第 '+(s.arcade.level+1)+' 关'):s.night?'夜间守卫 · '+['城市巡防','基地维修','精英突袭','综合检测'][s.run.mode]:s.skill==='review'?'错题回访':s.skill==='mixed'?'混合演练':s.queue[0]?.paper?'时间介词与情境应用':s.queue[0]?.clock?'时间与长难句':s.queue.every(q=>q.isForm)?'词性转换':skills[s.skill]?.name||'专项练习';
 let visit=null,owner=null,phase='',row=null,since=null,away=false;
 const writingKinds=['审题构思','佳句仿写','正文写作','作文自查','范文阅读与领读','理解与拆句','重点背诵与默写','遮盖复述','场景仿写'];
 const writingMs=v=>v.writing?sum(Object.values(v.writing.parts),n=>n):0;
 function writingSync(info){
  if(!info){if(visit?.writing){tick();visit.status='已离开';release();save()}return}
  if(!writingKinds.includes(info.part))return;
  if(visit?.writing?.key===info.key&&phase===info.part)return;
  tick();
  if(visit?.writing?.key!==info.key){
   if(visit)visit.status=visit.writing?'已离开':'中途退出';release();
   const log=state().practiceTimes??=[],t=Date.now();
   visit={group:'write-'+t+'-'+log.length,name:info.title,start:t,end:t,pre:0,rows:[],status:'最近记录',writing:{key:info.key,parts:{},actions:{}}};
   log.push(visit);if(log.length>750)log.shift();
  }
  phase=info.part;visit.writing.parts[phase]??=0;resume();save()
 }
 function writingEvent(key,n){const w=visit?.writing;if(!w)return;
  if(key==='words')w.words=n;else w.actions[key]=(w.actions[key]||0)+1;
  tick();save()
 }
 function writingSummary(log){const visits=log.filter(v=>v.writing);return {visits,ms:sum(visits,writingMs),parts:writingKinds.map(part=>[part,sum(visits,v=>v.writing.parts[part]||0)]).filter(([,ms])=>ms>0)}}
 function writingPanel(){const {visits,ms,parts}=writingSummary(state().practiceTimes||[]);return `<section class="panel lesson"><h2>作文与范文学习</h2><p>${visits.length?`累计前台停留 ${fmt(ms)} · ${visits.length} 次`:'进入作文专题或范文页后自动记录，切到后台暂停。'}</p>${parts.map(([k,n])=>`<span class="tag">${k} ${fmt(n)}</span>`).join(' ')}<p class="sub">按页面及最近操作分段，领读和跟读时间已包含在当前环节中。作文活动不计入刷题正确率。</p></section>`}
 function writeWriting(log,text,table){const {visits,ms,parts}=writingSummary(log);if(!visits.length)return;
  text.push('### 作文与范文学习','',`共 ${visits.length} 次，前台停留 ${fmt(ms)}。按单元、篇目和最近操作归类；同页播放、跟读、暂停阅读均计入当前环节，不重复加时。点读和领读统计启动次数，不代表已听完。正文词数为本次最后一次编辑时的总词数，不是新增词数。作文自查与默写核对不纳入刷题正确率。`,'');
  table(['环节','累计停留','占作文时间'],parts.map(([k,n])=>[k,fmt(n),ms?Math.round(100*n/ms)+'%':'—']));
  table(['开始','结束或最后记录','单元与篇目','环节用时','合计','本次操作'],[...visits].reverse().map(v=>{const w=v.writing;return [stamp(v.start),stamp(v.end),v.name,Object.entries(w.parts).map(([k,n])=>k+' '+fmt(n)).join('；'),fmt(writingMs(v)),[...(w.words!=null?['正文 '+w.words+' 词']:[]),...Object.entries(w.actions).map(([k,n])=>k+' '+n+' 次')].join('；')||'—']}));
 }

 function tick(){const t=Date.now();if(!visit||since===null)return;const elapsed=Math.max(0,t-since);since=t;visit.end=t;if(visit.writing)visit.writing.parts[phase]+=elapsed;else if(phase==='pre')visit.pre+=elapsed;else if(row)row[phase]+=elapsed}
 function suspend(){if(!visit||since===null)return;tick();since=null;save()}
 function resume(){if(visit&&since===null&&!away&&!document.hidden)since=Date.now()}
 function release(){visit=owner=row=null;phase='';since=null}
 function sync(s,submitted,writing){
  if(!s&&writing){writingSync(writing);return}
  if(visit?.writing)writingSync(null);
  if(owner!==s&&visit){tick();visit.status='中途退出';release();save()}
  if(!s)return;
  if(s.index>=s.queue.length||s.run?.done){if(visit){tick();visit.status='已完成';s.activeMs=total(visit);release();save()}return}
  const next=s.reviewing?'pre':submitted||s.compare?'f':'a';
  if(visit&&phase===next&&(next==='pre'||row?.i===s.index))return;
  tick();const t=Date.now();
  if(!visit){const log=state().practiceTimes??=[];owner=s;visit={group:s.id,name:name(s),start:t,end:t,pre:0,rows:[],status:'未完成'};log.push(visit);if(log.length>750)log.splice(0,log.length-750)}
  phase=next;
  if(phase!=='pre'){
   if(!row||row.i!==s.index||s.arcade&&next==='a'&&row.at){row={i:s.index,id:s.queue[s.index].id,t,a:0,f:0};visit.rows.push(row);if(submitted)row.replay=true}
   if(submitted&&!row.replay){const h=s.results.at(-1);row.result=h.correct?'正确':'错误';row.at=h.time;row.help=!!(h.hinted||h.unsure);h.timed=true}
  }
  resume();save()
 }
 function pending(){if(row)row.result='待核对'}
 if(!readonly&&typeof window.addEventListener==='function'){
  document.addEventListener('visibilitychange',()=>document.hidden?suspend():resume());
  window.addEventListener('pagehide',()=>{away=true;suspend()});window.addEventListener('pageshow',()=>{away=false;resume()});
  window.addEventListener('blur',()=>{away=true;suspend()});window.addEventListener('focus',()=>{away=false;resume()});
  setInterval(()=>{if(visit&&since!==null){tick();save()}},15000);
 }
 const valid=log=>log===undefined||Array.isArray(log)&&log.length<=750&&log.every(v=>v&&typeof v.group==='string'&&typeof v.name==='string'&&typeof v.status==='string'&&(!v.writing||typeof v.writing.key==='string'&&v.writing.parts&&v.writing.actions&&Object.entries(v.writing.parts).every(([k,n])=>writingKinds.includes(k)&&Number.isFinite(n)&&n>=0)&&Object.values(v.writing.actions).every(n=>Number.isFinite(n)&&n>=0))&&[v.start,v.end,v.pre].every(n=>Number.isFinite(n)&&n>=0)&&Array.isArray(v.rows)&&v.rows.every(r=>r&&typeof r.id==='string'&&[r.t,r.a,r.f].every(n=>Number.isFinite(n)&&n>=0)));
 // Join unfinished portions only within the same night run and question index.
 function cross(){
  const pending=new Map(),submitted=new Map(),typesMap=new Map(),tags=new Map();
  for(const v of state().practiceTimes||[])for(const r of v.rows){
   const id=JSON.stringify([v.group,r.i,r.id]);
   if(r.replay){const prev=submitted.get(id);if(prev)prev.f+=r.f;continue}
   if(!r.at){if(!r.result&&v.group.startsWith('nw'))pending.set(id,(pending.get(id)||0)+r.a);continue}
   const q=byId.get(r.id);if(!q||!['正确','错误'].includes(r.result))continue;
   const type=label(q),x={...r,a:r.a+(pending.get(id)||0),q,ref:r,type};pending.delete(id);submitted.set(id,x);
   if(!typesMap.has(type))typesMap.set(type,[]);typesMap.get(type).push(x);
  }
  const rate=xs=>xs.length?`${Math.round(100*xs.filter(x=>x.result==='正确').length/xs.length)}%（${xs.filter(x=>x.result==='正确').length}/${xs.length}）`:'—';
  const groups=[],picks=[];
  for(const [type,rs] of typesMap){
   const unique=new Map(),assisted=[];for(const x of rs){
    if(x.help){assisted.push(x);tags.set(x.ref,'辅助或没把握');continue}
    if(x.a<=0){tags.set(x.ref,'无有效计时');continue}
    unique.delete(x.id);unique.set(x.id,x);tags.set(x.ref,'未入近期样本');
   }
   const sample=[...unique.values()].slice(-30),n=sample.length,times=sample.map(x=>x.a).sort((a,b)=>a-b),mid=n?(times[(n-1)>>1]+times[n>>1])/2:0;
   const bins=[[],[],[]];for(const x of sample){
    if(n<5){tags.set(x.ref,'样本不足');continue}
    const i=x.a<mid*.75?0:x.a>mid*1.25?2:1;bins[i].push(x);tags.set(x.ref,['较快','常速','较慢'][i]);
    if(i!==1&&x.result==='错误')picks.push({...x,band:i===0?'较快｜答错':'较慢｜答错',mid})
   }
   const stats=bins.map(b=>rate(b)),fast=bins[0],slow=bins[2],fe=fast.filter(x=>x.result==='错误').length,se=slow.filter(x=>x.result==='错误').length;
   let tip=n<5?`还差 ${5-n} 道不同题的独立作答。`:se>=2?`较慢且答错 ${se} 道：先拆步骤，再换题验证。`:fe>=2?`较快且答错 ${fe} 道：先圈限制条件，再提交。`:slow.length>=2&&se===0?'较慢组全部答对：先保留正确步骤，再练熟练度。':fast.length>=2&&fe===0?'较快组全部答对：隔天换情境再验证。':'继续积累不同题目的独立记录。';
   groups.push({type,n,mid,base:mid?fmt(mid):'—',rate:rate(sample),stats,help:rate(assisted.slice(-30)),tip,bins,assisted:assisted.slice(-30)});
  }
  return {groups:groups.sort((a,b)=>b.n-a.n),tags,picks:picks.sort((a,b)=>b.at-a.at).slice(0,10)}
 }
 const method='各题型取最近 30 道不同题的末次独立提交，至少 5 道才分档。低于本人该题型用时中位数的 75% 为较快，高于 125% 为较慢，其余为常速。只算答题时间，同一夜间任务中断续答合并；提示或没把握另列最近 30 次。快慢只用于选题回访。';
 const brief=x=>`${x.q.unit} · ${x.q.no?'第 '+x.q.no+' 题':x.q.topic||x.q.title||x.q.prompt}`.replace(/\s+/g,' ').slice(0,80);
 const escape=v=>String(v).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 function panel(){const {groups,picks}=cross();return `<section class="panel lesson"><h2>耗时与正确率</h2><p class="sub">${method}</p>${groups.length?groups.map(g=>`<details class="nw-item"><summary><b>${escape(g.type)}</b>　独立 ${g.rate} · 中位 ${g.base}</summary>${g.n>=5?g.stats.map((s,i)=>`<p>${['较快','常速','较慢'][i]}　${s}</p>`).join(''):''}<p>辅助或没把握　${g.help}</p><p>${g.tip}</p></details>`).join(''):'<p>有了计时提交后，这里会按题型显示独立正确率和用时。</p>'}${picks.length?'<h3>近期快慢两端的错题</h3>'+picks.slice(0,4).map(x=>`<p>${x.band} · ${fmt(x.a)} · ${escape(brief(x))}</p>`).join(''):''}<button class="btn light small" data-action="report">下载完整学习报告</button></section>`}
 function writeCross(text,table){const {groups,picks,tags}=cross();text.push('### 耗时与正确率交叉分析','',method,'','百分比后为答对数 / 提交数；— 表示该档没有可比较的记录。旧版未计时题不参与。','');
  if(!groups.length)text.push('尚无可分析的计时提交。','');
  else{
   table(['题型','独立正确率','个人中位数','较快正确率','常速正确率','较慢正确率','辅助或没把握'],groups.map(g=>[g.type,g.rate,g.base,...g.stats,g.help]));
   const available=groups.filter(g=>g.n>=5);
   if(available.length){text.push('#### 快慢两端：题数与回访建议','');table(['题型','较快答对','较快答错','较慢答对','较慢答错','下次练习'],available.map(g=>[g.type,...[0,2].flatMap(i=>['正确','错误'].map(result=>g.bins[i].filter(x=>x.result===result).length)),g.tip]))}
   const waiting=groups.filter(g=>g.n<5);if(waiting.length)text.push('样本不足：'+waiting.map(g=>`${g.type} ${g.n}/5`).join('，')+'。','');
   if(picks.length){text.push('#### 近期快慢两端的错题（最多 10 道）','','解析停留短不代表没有理解，建议隔天独立复测。','');table(['提交时间','题型','表现','作答 / 中位数','解析停留','题目线索'],picks.map(x=>[stamp(x.at),x.type,x.band,fmt(x.a)+' / '+fmt(x.mid),fmt(x.f),brief(x)]))}
  }return tags
 }

 function report(){
  const log=state().practiceTimes||[],old=state().history.filter(h=>!h.timed),rows=log.flatMap(v=>v.rows),graded=rows.filter(r=>r.at),text=[];
  const clean=x=>String(x??'').replace(/[\r\n|]+/g,' ').trim();const table=(headers,data)=>text.push('| '+headers.join(' | ')+' |','|'+headers.map(()=>'---').join('|')+'|',...data.map(cols=>'| '+cols.map(clean).join(' | ')+' |'),'');
  const time=r=>r.a+r.f,median=rs=>{if(!rs.length)return '—';const ns=rs.map(r=>r.a).sort((a,b)=>a-b),i=Math.floor(ns.length/2);return fmt((ns[i]+ns[ns.length-1-i])/2)};
  const group=(items,fn)=>{const m=new Map();for(const x of items){const k=fn(x);if(!m.has(k))m.set(k,[]);m.get(k).push(x)}return [...m]};
  const bins=(xs,fn,limits)=>limits.map(([title,lo,hi])=>{const part=xs.filter(x=>fn(x)>=lo&&fn(x)<hi);return [title,part.length,xs.length?Math.round(100*part.length/xs.length)+'%':'—',fmt(sum(part,fn))]});
  text.push('## 练习时间与停留分布','','按本机时间记录最近 750 次练习。前台停留 = 题前复习 + 作答 + 看解析（含追问和答案对照）+ 作文与范文学习。切到后台、窗口失焦及退出期间不计；前台静置仍会计入，不代表实际专注程度。续练另列一次，组号相同。未提交的尝试计入停留总时长，不计入已提交均值。','');
  if(log.length){
   text.push(`共 ${log.length} 次练习，提交 ${graded.length} 题次。前台合计 **${fmt(sum(log,total))}**，其中复习 ${fmt(sum(log,v=>v.pre))}，作答 ${fmt(sum(rows,r=>r.a))}，解析 ${fmt(sum(rows,r=>r.f))}，作文与范文 ${fmt(sum(log,writingMs))}。`,'','### 每次练习时长分布','');
   table(['前台时长','次数','占比','累计'],bins(log,total,[['不足 2 分钟',0,120000],['2 至不足 5 分钟',120000,300000],['5 至不足 10 分钟',300000,600000],['10 至不足 20 分钟',600000,1200000],['20 分钟及以上',1200000,Infinity]]));
   writeWriting(log,text,table);
   text.push('### 单题作答时长分布（已提交）','');table(['作答时长','题次','占比','累计'],bins(graded,r=>r.a,[['不足 10 秒',0,10000],['10 至不足 30 秒',10000,30000],['30 至不足 60 秒',30000,60000],['1 至不足 2 分钟',60000,120000],['2 分钟及以上',120000,Infinity]]));
   text.push('### 各题型停留（按累计时长排序）','','均值与中位数只统计提交前的本次作答时间。平均值容易受个别长题影响，中位数更能反映通常速度。','');
   const kind=r=>{const q=byId.get(r.id);return q?label(q):'其他'};
   table(['题型','提交','累计作答','累计解析','总停留','平均作答','作答中位数','答对 / 提交'],group(rows,kind).sort((a,b)=>sum(b[1],time)-sum(a[1],time)).map(([k,rs])=>{const a=rs.filter(r=>r.at);return [k,a.length,fmt(sum(rs,r=>r.a)),fmt(sum(rs,r=>r.f)),fmt(sum(rs,time)),a.length?fmt(sum(a,r=>r.a)/a.length):'—',median(a),a.length?`${a.filter(r=>r.result==='正确').length}/${a.length}`:'—']}));
   const tags=writeCross(text,table);
   const ids=new Map(log.map((v,i)=>[v,i+1])),groups=new Map();for(const v of log)if(!groups.has(v.group))groups.set(v.group,groups.size+1);
   text.push('### 每次练习明细（最近在前）','');table(['次 / 组','开始','结束或最后记录','练习','状态','提交','复习','作答','解析','作文与范文','前台合计'],[...log].reverse().map(v=>[`${ids.get(v)} / ${groups.get(v.group)}`,stamp(v.start),stamp(v.end),/^12\s*月(?:\s*23\s*日)?\s*作业$/.test(v.name)?'时间介词与情境应用':v.name,v.status,v.rows.filter(r=>r.at).length,fmt(v.pre),fmt(sum(v.rows,r=>r.a)),fmt(sum(v.rows,r=>r.f)),fmt(writingMs(v)),fmt(total(v))]));
   text.push('### 逐题明细','');table(['次','进入题目','提交时间','题型','单元 / 题号','作答','解析','总停留','结果','耗时分档'],[...log].reverse().flatMap(v=>v.rows.map(r=>{const q=byId.get(r.id);return [ids.get(v),stamp(r.t),r.at?stamp(r.at):'—',kind(r),`${q?.unit||''} · ${q?.no||r.id}`,fmt(r.a),fmt(r.f),fmt(time(r)),(r.result||(r.replay?'续看解析':'未提交'))+(r.help?'（辅助或没把握）':''),tags.get(r)||'—']})));
  }else text.push('暂时没有实测时长。完成新版的第一组练习后，这里会显示每次用时、题型对比和逐题记录。','');
  if(old.length){text.push('### 旧版提交记录','','旧版仅保存提交时间。以下为每组首末提交，不代表实际起止时间，不参与耗时统计。','');table(['首次提交','末次提交','题次'],group(old,h=>h.session||h.time).reverse().map(([,hs])=>[stamp(hs[0].time),stamp(hs.at(-1).time),hs.length]))}
  return text.join('\n')+'\n'
 }
 return {sync,pending,report,release,valid,fmt,cross,panel,writingSync,writingEvent,writingPanel};
};
