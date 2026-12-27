// Short transfer tasks based on classroom topics. These are adaptations, not exam quotations.
window.createWatch=function(D,api){
 const Q=D.questions,day=86400000,now=()=>Date.now(),date=t=>new Date(t??now()).toLocaleDateString('sv-SE'),ordinal=t=>Date.parse(date(t))/day;
 const {esc,btn,norm}=api,units=['Starter','U1','U2','unit3','U4','U5','U6'],areas=['单词与词组','词性转换','动词三态','时态判断','比较等级','句型语法','语境迁移'];
 const samples=`U1|双宾语|I wanted to try climbing. Dad bought a pair of gloves ___ me.|for|buy sth. for sb.，为某人买某物。
U1|宾语补足语|The robot finally worked. The good news made us ___ (excite).|excited|make + 人 + 形容词。人感到兴奋用 excited。
U2|介词后动名词|I lost the match. Instead of ___ (give) up, I asked my coach for help.|giving|instead of 中的 of 是介词，后接动名词。
U2|建议句型|The final starts early. You had better ___ (not stay) up tonight.|not stay|had better not 后接动词原形。
unit3|物主代词|This camera belongs to Lily. I left my camera at home, so this one is ___ (she).|hers|空后没有名词，用 hers 代替 her camera。
unit3|名词所有格|Two actors share a room. It is the two ___ (actor) dressing room.|actors'|两位演员，先写复数 actors，再在 s 后加撇号。
U4|过去完成|We got home at eight. By then the smart oven ___ (finish) cooking.|had finished|参照点是过去的八点。做饭在此之前已完成，用 had + 过去分词。
U4|现在完成|We still use the same smart lock. We ___ (have) it since 2022.|have had|从 2022 年持续至今。第一个 have 是助动词，had 表示拥有。
U5|最高级|We watched three films. Of the three, this one was the ___ (funny).|funniest|三者中最有趣，funny 去 y 加 iest。
U5|比较级|The first film was good. I liked the second even more. It was ___ (good) than the first.|better|两部电影相比，good 的比较级是 better。
U6|同级比较|Both hills are 300 metres high. Hill A is as ___ (high) as Hill B.|high|as … as 中间用形容词原级。
U6|不定代词|Both rivers are beautiful. ___ of them flow through our town. (两条都)|Both|两者都用 both，谓语用复数。
U6|不定代词|We checked every bag. There was ___ left inside. (什么也没有)|nothing|表示没有任何东西，用 nothing。句中已有肯定的 was。
U5|副词修饰动作|The film was a success. The team solved the last problem ___ (successful).|successfully|修饰 solved，用副词 successfully。保留两个 c 和两个 s。
U4|过去分词|My brother is a designer. He has just ___ (write) a review of our smart home.|written|has + 过去分词。write → wrote → written。
U2|名词作宾语|The race was about to start. I took a deep ___ (breathe) and smiled.|breath|a deep 后面缺名词，breathe 是动词，breath 是名词。
unit3|词形辨析|My sister loves her job. She takes ___ (proud) in helping people.|pride|take pride in 与 be proud of 同义，take 后用名词。
U1|非谓语动词|We have a new club. I look forward to ___ (join) it next week.|joining|look forward to 中的 to 是介词，接动名词。
U4|时间介词|We moved here in May. We have lived here ___ then.|since|then 指起点，since then 表示从那时至今。
U5|比较级|The first show was exciting. The new show is much ___ (exciting) than the first.|more exciting|much 修饰比较级。exciting 用 more，不加 -er。
U6|不定代词|I asked two guides. ___ of them knew the way, so I had to use a map. (两人都不)|Neither|两者都不用 neither，不能用表示两者都的 both。`;
 D.sources.push({id:'watch-core',name:'夜间守卫 · U1—U6 课堂考点短语境（改编）',path:'期末资料 · 单元词句迁移',chars:0});
 samples.split('\n').forEach((s,i)=>{const [unit,topic,prompt,a,explain]=s.split('|');Q.push({id:'night-context-'+i,unit,topic,prompt,answer:[a],explain,origin:'单元考点改编',source:'watch-core',skill:'grammar',type:'fill',level:3,hint:'先读前一句，检查空格左右的结构及时间。'})});
 const byId=new Map(Q.map(q=>[q.id,q])),answer=q=>q.options?q.options[q.answer]:q.answer[0];
 const grammar=['冠词','冠词','日期介词','副词修饰动作','建议句型','建议句型','形式宾语','日常表达','双宾语','宾语补足语','双宾语','双宾语','不定式','宾语补足语','形容词搭配','介词后动名词','不定式','不可数名词','形容词搭配','非谓语动词','介词后动名词','一般过去','助动词后原形','一般将来','指示代词','情态动词','建议句型','need 的用法','情态动词','建议句型','介词后动名词','同义转换','不可数名词','固定介词','非谓语动词','同级比较'];
 const timeline=['现在完成','一般过去','过去完成','现在完成','现在完成','过去完成','一般过去','had 的辨析','had 的辨析','have 的辨析','过去分词','过去完成','延续性动词','been / gone','been / gone','过去完成','already / yet','时间介词','时间介词','过去完成','时态线索','时态线索','过去完成','时态线索'];
 function classify(q){
  if(q.repair)return q.type!=='translate' && q.prompt.length<=125&&q.repair!=='hard'&&q.repair!=='extra'?[3,q.topic]:null;
  if(q.isForm)return [1,q.lex+' → '+answer(q).toLowerCase()];
  if(q.paper)return q.paper===6?[5,q.unit+' · '+q.rule]:null;
  if(q.clock)return q.chunks?null:[q.clock==='pair'?6:5,'时间专项 · '+q.topic];
  if(q.cloze||q.parentId||q.passage||q.prompt.length>165)return;
  const id=q.id,n=Number(id.slice(1)),a=answer(q),p=q.prompt;
  if(q.source==='watch-core')return [6,q.topic];
  if(q.group==='degree')return [4,p.split('的').at(-1).split('（')[0]+' · '+window.TERM.grades.find(g=>g[0].split(' ').includes(id.split('-')[2]))[1]];
  if(q.module==='family'||id.includes(':family-')||id.includes(':word-form-')||n>=602&&n<=606)return [1,(q.reviewTerm||p.match(/([a-z]+)\s*→/i)?.[1]||p.match(/\(([a-z]+)\)/i)?.[1]||a)+' → '+a];
  if(q.skill==='verbs')return [2,(window.REVIEW_MODE.term(q)||p)+' · '+(p.includes('过去分词')?'过去分词':p.includes('过去式')?'过去式':'三态辨认')];
  if(['vocab','listening'].includes(q.skill)&&['spell','dictation','fill'].includes(q.type)&&a.length<=25&&!/[\u4e00-\u9fff]/.test(a))return [0,q.type==='fill'&&a.length<=4&&/[（(]/.test(p)?p.replace(/_+/g,a).slice(0,72):a.toLowerCase()];
  if(q.skill==='tenses'&&(q.level!==3||!q.group))return [3,timeline[n-578]||(/^had /i.test(a)?'过去完成':/^(has|have)/i.test(a)?'现在完成':/^(was|were) .+ing$/.test(a)?'过去进行':/^(will|won)/.test(a)?'一般将来':/^(is|are) .+ing$/.test(a)?'现在进行':/yesterday|last |turned|called/.test(p)?'一般过去':'时态与语态')];
  if(q.skill==='grammar'&&q.type!=='translate'&&!q.group)return [5,grammar[n-542]||(/better/i.test(p)?'建议句型':/need/i.test(p)?'need 的用法':/所有格|['’]s|s['’]/.test(a+q.explain)?'名词所有格':q.unit==='unit3'?'物主代词与人称代词':q.unit+' · '+a)];
 }
 const cards=[],index=new Map(),all=new Map();
 for(const q of Q){const c=classify(q);if(!c)continue;const [area,label]=c,key=area+':'+label,card={q,area,label,key};cards.push(card);index.set(q.id,card);all.set(key,card)}
 function stats(s){
  const map=new Map();for(const h of s.history){const c=index.get(h.qid);if(!c)continue;
   const x=map.get(c.key)||{...c,days:0,types:new Set(),level:0,fail:0};const t=ordinal(h.time),ok=h.correct&&!h.hinted&&!h.unsure;
   if(!ok){x.fail++;x.days=0;x.level=h.correct?1:0;x.types.clear();x.ids?.clear();x.output=false;x.first=null;x.delayed=false;x.stable=false;x.reason=h.correct?'待独立验证':x.levelBefore>=3?'延迟回忆失误':x.choice&&!c.q.options?'辨认后输出失误':c.area===6?'语境运用失误':h.diagnosis||'待修复'}
   else{if(!x.days||x.lastDay!==t)x.days++;x.first??=t;x.types.add(c.q.type);x.choice||=!!c.q.options;x.output||=!c.q.options;x.delayed=t-x.first>=3;x.stable=x.delayed&&x.days>=3&&(x.output||x.types.size>1||x.ids?.size>=2);x.level=x.stable?4:x.days>=2&&(x.output||x.types.size>1)?3:x.output?2:1;x.reason=x.fail&&x.days===1?'已纠正，待回访':x.level===1?'待验证':'已练习'}
   x.initial??=t;x.ids??=new Set();x.ids.add(h.qid);x.levelBefore=x.level;x.lastDay=t;x.last=h;x.due=t+(!ok?0:x.stable?14:x.days>=3?7:x.days===2?3:1);map.set(c.key,x)
  }return map;
 }
 const modes=['城市巡防','基地维修','精英突袭','综合检测'];
 const limit=()=>[0,6].includes(new Date(now()).getDay())?4:1;
 function settings(s){return s.watch??={days:{},units:[...units],exam:'',saved:[]}}
 function daily(s){const w=settings(s);for(const k of Object.keys(w.days))if(ordinal(now())-Date.parse(k)/day>14)delete w.days[k];return w.days[date()]??={runs:[]}}
 function scope(c,w){return w.units.includes(c.q.unit)||c.q.alsoUnits?.some(u=>w.units.includes(u))||['动词表','完成时'].includes(c.q.unit)||(c.q.clock||c.q.paper||c.q.repair)&&w.units.length===units.length}
 // Keep only the latest measured attempt for a due knowledge point.
 function paceTargets(data,today){
  const targets=new Map();
  for(const group of api.cross?.().groups||[])for(const band of [0,2])for(const row of group.bins[band]){
   const c=index.get(row.id);if(!c)continue;
   const x=data.get(c.key);if(!x||x.last.qid!==row.id||x.last.time!==row.at||x.last.hinted||x.last.unsure||x.lastDay>=today||x.due>today)continue;
   if(row.result==='正确'&&!x.last.correct)continue;
   const pace=row.result==='错误'?(band===0?'contrast':'support'):(band===2?'practice':'space');
   targets.set(c.key,{pace,original:row.id,level:c.q.level,type:c.q.type});
  }
  return targets;
 }
 const instructions={contrast:'辨析练习 · 先找限制条件，再检查一次答案。',support:'拆步练习 · 先读懂题意，再找依据。卡住可以点「提示」。',practice:'熟练练习 · 用上次的步骤独立做一遍，不必抢时间。',space:'间隔回访 · 换个角度试试。'};
 function plan(s,mode=0){
  const w=settings(s),data=stats(s),today=ordinal(now()),seen=new Set(s.history.filter(h=>ordinal(h.time)===today).map(h=>h.qid)),used=new Set(),picked=new Set(),out=[],covered=new Set();
  const targets=paceTargets(data,today);let targeted=0;
  const left=w.exam?Date.parse(w.exam)/day-today:Infinity,urgent=left>=0&&left<=6,priority=[3,5,2,3][mode];
  const quotas=urgent?{修复:3,探测:1,回访:3}:left>=7&&left<=13?{修复:3,探测:1,回访:3}:mode===1?{修复:5,探测:1,回访:1}:mode===2?{修复:2,探测:3,回访:2}:mode===3?{修复:2,探测:2,回访:3}:{修复:priority,探测:2,回访:2};
  const pool=cards.filter(c=>scope(c,w)&&!c.q.openExpression),focus=['U6','U1','unit3','U4','U5','U6','U2'][new Date(now()).getDay()];
  function select(area,slot){
   let list=pool.filter(c=>c.area===area&&!used.has(c.q.id));
   if(slot===0&&list.some(c=>c.q.type==='dictation'))list=list.filter(c=>c.q.type==='dictation');
   if(slot===1&&list.some(c=>c.q.type!=='dictation'))list=list.filter(c=>c.q.type!=='dictation');
   if(!list.length)list=pool.filter(c=>!used.has(c.q.id)&&c.area!==6);
   let best,high=-Infinity;
   for(const c of list){const {q,key}=c,x=data.get(key),m=s.mistakes[q.id],kind=m&&!m.resolved&&m.due<=now()?'修复':!x?'探测':!x.days?'修复':x.due<=today?'回访':'巩固';
    const signal=targets.get(key),pace=signal?.pace;
    const variant=signal&&q.id!==signal.original;
    // Never force an out-of-scope question, remove a skill slot, or override a newer attempt.
    let adjustment=0;
    if(pace==='space')adjustment=kind==='修复'?0:x.due===today?-70:variant&&targeted<3?28:0;
    else if(signal&&targeted<3){
     if(pace==='contrast')adjustment=80+(variant?55:0)+(q.options?18:0);
     if(pace==='support')adjustment=82+(q.level<signal.level?55:0)+(variant?24:0)+(q.options?12:0);
     if(pace==='practice')adjustment=32+(variant?32:0)+(q.type===signal.type?12:0);
    }
    const score=adjustment+(q.repair?(m&&!m.resolved&&m.due<=now()?10:-28):0)+(kind==='修复'?quotas.修复>0?105:38:kind==='回访'?quotas.回访>0?85:32:kind==='探测'?quotas.探测>0?68:26:0)+(x?.last?.qid!==q.id&&x?9:0)+(!q.options&&x?.level===1?12:0)+(q.unit===focus?5:0)+(mode>=2?q.level*6:0)+(mode===1&&w.saved.includes(q.id)?95:0)+(mode===3&&!q.options?9:0)+(covered.has(q.unit)?0:14)+(x?.lastDay===today?-85:0)+(seen.has(q.id)?-300:0)+(picked.has(key)?-400:0)+Math.random()*18;
    if(score>high){high=score;best={id:q.id,kind,area:c.area,key,...(adjustment>0?{pace}: {})}}}
   if(!best)return;if(best.pace)targeted++;used.add(best.id);picked.add(best.key);covered.add(byId.get(best.id).unit);quotas[best.kind]--;out.push(best)
  }
  [0,0,1,2,3,4,5,6].forEach(select);return out
 }
 const towers=['词汇雷达','词转工厂','时空能源','等级增幅','语法指挥'],tower=[0,1,2,2,3,4,4];
 function city(data,run){
  const levels=towers.map((_,i)=>1+Math.floor([...data.values()].filter(x=>tower[x.area]===i&&x.level>=3).length/4));
  return `<div class="nw-city"><svg viewBox="0 0 540 200" aria-hidden="true"><defs><pattern id="stars" width="107" height="53" patternUnits="userSpaceOnUse"><circle cx="15" cy="21" r="1" fill="#c2fff8"/><circle cx="68" cy="45" r=".8" fill="#6dbee4"/></pattern></defs><rect width="540" height="180" fill="url(#stars)"/><circle cx="426" cy="43" r="25" fill="#ffdf9f"/><circle cx="416" cy="34" r="24" fill="#143453"/><path d="M0 150L72 84L109 117L164 68L256 141L352 83L401 118L458 80L540 150V195H0Z" fill="#204663"/>${Array.from({length:30},(_,i)=>`<rect x="${i*18}" y="${115+(i*41)%58}" width="16" height="80" fill="#0d253c"/>`).join('')}<path d="M24 176Q270 -116 516 176" stroke="#6affd2" stroke-width="2" stroke-dasharray="5 6" fill="none" opacity=".65"/>${towers.map((name,i)=>{const x=54+108*i,y=[130,107,77,107,130][i],hit=run?.results.some((h,j)=>tower[run.plan[j].area]===i&&h.correct),color=hit?'#ffdc80':'#77f4db';return `<g transform="translate(${x} ${y})"><path d="M-25 ${185-y} L-16 15 H16 L25 ${185-y}Z" fill="#122a45" stroke="${color}" stroke-width="2"/><path d="M-21 14V2L0 -10L21 2V14Z" fill="#2a6279" stroke="${color}" stroke-width="2"/><path d="M0 -10V-27" stroke="${color}" stroke-width="3"/><circle cx="0" cy="-28" r="${hit?8:4}" fill="${color}"/>${[0,1,2].map(k=>`<path d="M-9 ${24+k*9}h18" stroke="${color}" stroke-width="4"/>`).join('')}</g>`}).join('')}<path d="M0 186H540" stroke="#7bffe6" stroke-width="2"/></svg><div class="nw-towers">${towers.map((t,i)=>`<span>${t}<b>Lv.${levels[i]}</b></span>`).join('')}</div></div>`;
 }

 function home(s){const d=daily(s),r=d.runs.at(-1),active=r&&!r.done,free=limit()-d.runs.length,week=limit()===4,map=stats(s),w=settings(s),left=Date.parse(w.exam)/day-ordinal(now());
 return `<section class="nw-hero"><div><div class="nw-kicker">NIGHT WATCH　 /　${week?'WEEKEND':'05 : 00'}</div><h1>${active?'继续守卫':free?'五分钟夜间守卫':'今晚已收官'}</h1><p>${active?`已完成 ${r.results.length} / ${r.plan.length} 题，进度已保存。`:free?'听写、词转、时态、比较等级和句型，最后用一段小故事收尾。':'今天的记录已保存。好好休息，明天再见。'}</p>
 <div class="nw-chips">${Array.from({length:limit()},(_,i)=>`<i class="${d.runs[i]?.done?'lit':d.runs[i]?'mid':''}"></i>`).join('')} ${d.runs.filter(x=>x.done).length} / ${limit()} 组　${left>=0?'距考试 '+left+' 天':week?'任选任务':'工作日每晚一组'}</div>
 ${active?btn('继续第 '+(Math.min(r.results.length+(r.waiting?0:1),r.plan.length))+' 题 →','nw-start','','nw-go'):free?week?`<div class="nw-actions">${modes.map((m,i)=>btn(m,'nw-start',`data-mode="${i}"`,'nw-go')).join('')}</div>`:btn('开始今晚的 8 题 →','nw-start','','nw-go'):btn('查看今晚战报','nw-result','','nw-go')}</div>${city(map,r)}</section>
 <div class="nw-links"><button data-nav="watch"><b>查漏雷达 ↗</b><small>${[...map.values()].filter(x=>!x.days).length} 项待验证 · 周报与考试设置</small></button><button data-nav="term"><b>期末资料 ↗</b><small>U1—U6 · 原页和语法选择</small></button><button data-nav="knowledge"><b>知识补给 ↗</b><small>查词、听读、回看规则</small></button></div>`}
 function diagnose(q,h){if(q.repair&&!h.correct)return h.stepError;const a=answer(q),v=q.options?q.options[h.input]:h.input,c=index.get(q.id);if(!c)return '';
  if(h.correct)return h.unsure?'答对但没把握':h.hinted?'提示后答对':'独立答对';
  if(q.clock)return q.topic+' · 待核对';
  if(!q.options&&typeof v==='string'){const x=norm(v),y=norm(a);if(y.length===x.length+1){for(let j=0;j<y.length;j++)if(y.slice(0,j)+y.slice(j+1)===x)return `少写了 ${y[j]} · ${a}`}
   if(c.area===4&&/yer$|yest$/.test(x))return '检查 y 是否要改成 i';
   if(c.area===4&&/^(more|most) /.test(y)&&/er$|est$/.test(x))return '这里要前加 more 或 most';
   if(c.area===1&&y.endsWith('ly')&&x===y.slice(0,-2))return '核对形容词与副词';
   if(c.area===2){const verb=D.verbs.find(t=>q.prompt.includes(' '+t.base+'（'));if(verb&&[verb.past,verb.pp].includes(x))return '过去式与过去分词混用'}
  }
  return ['词义或拼写待核对','词性与拼写待核对','动词形式待核对','检查时间参照点','检查比较范围和构词','核对句子结构','回看前后句线索'][c.area]
 }
 function probe(q){if(q.repair)return;const a=answer(q),area=index.get(q.id)?.area;
  if((area===3||area===6)&&/^had (?!better)/i.test(a))return ['完成动作的参照点在哪里？','过去的另一时刻','现在',0,'先找过去的参照点，再判断哪件事更早。'];
  if((area===3||area===6)&&/^(has|have) /i.test(a))return ['这件事和哪个时间点有联系？','只和过去有关','一直到现在或影响现在',1,'先看结果是否影响现在，或状态是否延续至今。'];
  if(area===4)return ['题目要表达哪一种比较？','两者之间的比较','范围内的最高程度',q.prompt.includes('最高级')?1:0,'先定比较范围，再处理拼写。'];
  if(area===2&&q.type==='fill')return ['have / has 构成完成时，后面接什么？','过去式','过去分词',1,'过去式用于一般过去时，完成时用过去分词。'];
  if(area===1&&/ly$/.test(a)&&!/(friendly|orderly|lively)$/.test(a))return ['这里的目标形式属于哪类词？','副词','名词',0,'先辨目标词性，再检查词尾。'];
 }
 function feedback(q,r){const h=r.results.at(-1),test=h.probing&&probe(q),a=answer(q);
  if(test)return `<div class="feedback nw-fb"><b>先查一步 · ${test[0]}</b><div class="nw-actions">${[0,1].map(i=>btn(test[i+1],'nw-probe',`data-i="${i}"`,'light small')).join('')}${btn('直接看解析','nw-probe','data-i="2"','light small')}</div></div>`;
  return `<div class="feedback nw-fb ${h.correct?'':'bad'}" role="status"><b>${h.correct?'✓ '+(h.repair?'修复成功':h.diagnosis):'↺ '+esc(h.diagnosis)}</b><p>${!h.correct?'你的答案：'+esc(q.options?q.options[h.input]:h.input)+' → ':''}<strong>${esc(a)}</strong></p>${q.alsoCorrect?api.guide?.choiceNote(q)||'':''}${h.detail?`<p>${esc(h.detail)}</p>`:''}<p>${esc(q.explain.split(/[。；]/)[0].slice(0,85))}</p>${q.repair?api.tf.feedback(q,h):''}${q.lex&&api.lex?api.lex.feedback(q,h):''}<details><summary>详细解析与出处</summary><p>${esc(q.explain)}</p>${q.clock?api.coach.feedback(q,h):''}${q.paper?esc(q.originalExplain):''}${api.source(q)}${esc(q.sourceNote||'')}</details><div class="nw-actions">${btn(h.saved?'已收藏':'周末再看','nw-save','','light small')}${btn(r.results.length===r.plan.length||r.ms>=300000?'查看战报':'下一题 →','nw-next','','nw-go')}</div></div>`
 }
 function play(s,r,q,submitted,hint,reveal,options){const c=index.get(q.id),i=r.results.length-(submitted?1:0);
  return `<section class="nw-strip ${submitted&&r.results.at(-1)?.correct?'nw-hit':''}"><div class="nw-kicker">${modes[r.mode]}　${i+1} / ${r.plan.length}　<span id="nw-clock">${clock(r)}</span></div><div class="nw-steps">${r.plan.map((v,k)=>`<i class="${r.results[k]?r.results[k].correct?'lit':'mid':k===i?'here':''}"></i>`).join('')}</div><div class="nw-towers">${towers.map((t,k)=>`<span class="${k===tower[c.area]?'hot':''}">${t}<b>${r.results.some((h,j)=>h.correct&&tower[r.plan[j].area]===k)?'◆':'◇'}</b></span>`).join('')}</div></section><section class="panel nw-question"><div class="nw-line"><span class="tag">${['词汇','词转','三态','时态','比较等级','语法','微语境'][c.area]} · ${esc(q.unit)}</span>${btn('暂停并返回','nw-exit','','light small')}</div>
 ${instructions[r.plan[i]?.pace]?`<p class="sub">${instructions[r.plan[i].pace]}</p>`:''}<div class="q-prompt">${esc(q.prompt)}</div>${q.repair?api.tf.guide(q,r.tfChoice,submitted):''}${q.type==='dictation'?`<div class="nw-actions">${btn('▶ 听单词','listen','','light')}${btn('慢速','listen','data-slow="1"','light')}${!submitted?btn('看中文','clue','','light small'):''}</div>${reveal?esc(q.clue):''}`:''}
 ${q.options?options(q):`<input id="answer" class="answer-input" aria-label="输入英文答案" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="输入英文…" ${submitted?'disabled':''} value="${esc(submitted?r.results.at(-1).input:r.draft||'')}">`}
 ${q.clock&&!submitted?api.coach.lookup(q):''}${hint?`<p>${esc(api.lex?.hint(q)??q.hint)}</p>`:''}${submitted?feedback(q,r):`<div class="nw-actions">${btn('提示','hint','','light small')}${btn(r.unsure?'✓ 没把握':'没把握','nw-unsure','','light small')}${btn('提交 →','submit','','nw-go')}</div><p class="sub">没把握也可以提交，答对照常奖励。${r.ms>=300000?'时间到了，完成本题就收官。':''}</p>`}</section>`
 }
 function clock(r){const m=Math.max(0,Math.ceil((300000-r.ms)/1000));return m?Math.floor(m/60)+':'+String(m%60).padStart(2,'0'):'本题后收官'}
 function finish(s,r){return `<section class="nw-hero"><div><div class="nw-kicker">MISSION COMPLETE</div><h1>今晚守卫完成</h1><p>完成 ${r.results.length} 题　答对 ${r.results.filter(h=>h.correct).length} 题　独立通过 ${r.results.filter(h=>h.correct&&!h.hinted&&!h.unsure).length} 题</p><p>首次探测 ${r.plan.slice(0,r.results.length).filter(v=>v.kind==='探测').length} 项 · 修复 ${r.results.filter(h=>h.repair).length} 项</p><button class="btn nw-go" data-nav="home">${limit()===1?'晚安，明天见':'返回基地'}</button></div>${city(stats(s),r)}</section><section class="panel lesson"><h2>今晚的收获</h2>${list(r.results)}<button class="btn light" data-nav="watch">查看查漏雷达 →</button></section>`}
 function list(rows){return rows.map(h=>{const q=byId.get(h.qid);return q?`<details class="nw-item"><summary>${h.correct&&!h.unsure&&!h.hinted?'✓':'↺'} ${esc(index.get(q.id)?.label)} · ${esc(h.diagnosis)}</summary><p>${esc(q.prompt)}</p><p>参考：${esc(answer(q))}　${esc(h.detail||'')}</p><p>${esc(q.explain)}</p>${api.source(q)}</details>`:''}).join('')}
 function radar(s){const w=settings(s),data=stats(s),week=s.history.filter(h=>h.night&&ordinal(now())-ordinal(h.time)<7),points=[...all.values()].filter(c=>scope(c,w)),values=points.map(c=>data.get(c.key)).filter(Boolean),risks=values.filter(x=>!x.days||x.due<=ordinal(now())).sort((a,b)=>a.level-b.level||a.due-b.due),pct=(a,b)=>b?Math.round(100*a/b)+'%':'待检测';
  return `<div class="heading"><div><div class="eyebrow">NIGHT WATCH / 07 DAYS</div><h1>查漏雷达</h1><p>近 7 天守卫 ${week.length} 题 · 独立通过 ${week.filter(h=>h.correct&&!h.hinted&&!h.unsure).length} 题 · 修复 ${week.filter(h=>h.repair).length} 项</p></div><button class="btn light" data-nav="home">返回基地</button></div>
 <section class="panel lesson"><h2>滚动知识地图 · 已测 ${values.length} / ${points.length}</h2><p class="sub">统计适合短练的知识点，含以往专项记录。覆盖看已测占比；独立看已测中能独立作答的比例；稳定按至少跨 3 天、3 个日期答对且有输出或不同题目验证计算。稳定率的分母只计已跨 3 天实际回访的知识点。</p>
 ${areas.map((name,i)=>{const pool=points.filter(c=>c.area===i),xs=values.filter(x=>x.area===i),due=xs.filter(x=>x.lastDay-x.initial>=3);return `<details class="nw-item"><summary><b>${name}</b>　${xs.length}/${pool.length}<div class="nw-bar"><i style="width:${100*xs.length/(pool.length||1)}%"></i></div><small>覆盖 ${pct(xs.length,pool.length)}　独立 ${pct(xs.filter(x=>x.days).length,xs.length)}　稳定 ${pct(due.filter(x=>x.stable).length,due.length)}</small></summary><div class="nw-map">${pool.map(c=>{const x=data.get(c.key);return `<span>${esc(c.label)} · ${x?['待修复','辨认 / 待验证','能回忆','跨日通过','稳定'][x.level]:'未测'}</span>`}).join('')}</div></details>`}).join('')}</section>
 <section class="panel lesson"><h2>下一轮优先回访</h2>${risks.slice(0,6).map(x=>`<p>${esc(x.label)} · ${esc(x.reason)}${x.last.detail?' · '+esc(x.last.detail):''}</p>`).join('')||'<p>暂无到期项，先探测未练内容。</p>'}<h3>最近 7 天 · 错题与不确定项</h3>${list(week.filter(h=>!h.correct||h.unsure||h.hinted).reverse().slice(0,20))||'<p class="sub">暂时没有需要回看的题。</p>'}<h3>周末收藏 · ${w.saved.length}</h3>${w.saved.map(id=>{const q=byId.get(id);return q?`<details class="nw-item"><summary>${esc(q.prompt)}</summary><p>${esc(answer(q))} · ${esc(q.explain)}</p>${btn('移出收藏','nw-remove',`data-id="${esc(id)}"`,'light small')}</details>`:''}).join('')||'<p class="sub">答题后点「周末再看」，在这里集中复盘。</p>'}</section>
 <section class="panel lesson"><h2>考试与范围</h2><label>期末日期 <input id="nw-date" type="date" value="${esc(w.exam)}"></label><div class="nw-actions">${units.map(u=>`<label><input type="checkbox" name="nw-unit" value="${u}" ${w.units.includes(u)?'checked':''}> ${u}</label>`).join('')}</div><p class="sub">动词表和完成时始终保留。未选单元的独有题不抽取；某类题不足时补入其他类型。考前 13 天提高到期回访优先级。设置从下一组生效。限组与档案保存在本浏览器。</p>${btn('保存范围','nw-settings','','nw-go')}</section>`
 }
 return {daily,settings,home,plan,limit,stats,byId,index,play,finish,radar,clock,diagnose,probe,date,units,answer};
};
