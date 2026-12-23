(() => {
const bank=window.TIME_BANK,D=window.REVIEW_DATA;
D.sources.push({id:'clock',name:'上海五四制七上英语专项复习资料（真题加厚版：易错点与场景写作句式）',path:'讲义第 3—14 章 · 来源按讲义标注',chars:0});
D.questions.push(...bank.questions);
const groups={
 base:['时间介词 · 精确到哪一级？','at 指钟点或固定节点；on 指具体某天及其早晚；in 指年、月、季节或泛指的早晚。','先读到短语末尾：in the morning → on the morning of May 1。in two days 还能表示两天后。','last / next / every 直接限定时间时不加介词。on Monday next week 只在 Monday 前加 on。'],
 span:['时间轴 · 起点、时长与截止','since 标起点，for 量长度，during 指某个时期之内。','画一段线：最迟完成用 by；状态持续到终点用 until；否定句 not … until 表示到那时才做。','for 可以跟过去时。先看动作是否延续到现在，再决定是否用完成时。'],
 join:['时间从句 · 两件事怎样发生？','when 可以接时点或一段时间；while 强调背景或同时；as soon as 表示一……就……。','先找两组主谓，再排先后。谈未来时，时间状语从句常用一般现在时，主句可用 will 或祈使句。','I wonder when he will come. 问的是“他何时来”，是宾语从句，可用 will。since 后面的起点事件常用过去时。'],
 pair:['近似场景 · 换一个条件再判断','读到连接词要追问：后面是名词短语还是主谓齐全的句子？它是在补充时间，还是在回答“知道什么”？','How soon 看多久后，How long 看持续时长，How often 看频率。','不要见到 when 就删 will。before / after 后可接名词、动名词或完整句子。'],
 exam:['上海题例 · 先读句意再排除','把选项填回去，判断是时间、条件、让步，还是宾语从句。','宾语从句用陈述语序。for five minutes 描述持续状态时，想想动作能否维持五分钟。','until 表时间终点，although 表尽管。两个词有时都合语法，但含义不同。'],
 recall:['场景默写 · 从语义还原结构','先圈出时间、动作与结果，再判断需要介词、连词还是代词。','先口头补全，再写空缺部分。遇到否定词 never，注意反意疑问句的极性。','相同的词在不同场景里作用不同：as 可以表示同时，也可以引出原因。']};
const titles=['熊猫观察笔记','书房里的两个动作','毕业、进城与五年','下车提醒里的省略','住院多久？医生还没说','小狗为什么跳起来？'];
titles.forEach((v,i)=>groups['read'+i]=[v,'断：先圈连接词和逗号，分辨完整从句与短语。','找：暂时拿掉附加信息，看谁做了什么。挂：逐段放回，问它修饰哪个动作或名词。','阅读题问谁就回到谁的动作。答案可能在从句里，不要只盯主句。']);
for(const [id,[title,point,tip,trap]] of Object.entries(groups))window.REVIEW_MODE.modules['clock'+id]={title,points:[point],tips:[tip],traps:[trap]};
window.timeWorkshop=({esc,btn,start,getState,coach})=>{
 const button=(g,text)=>btn(text,'time-go',`data-group="${g}"`,'light small');
 const entry=()=>`<button class="time-entry" data-nav="time"><span><small>TIME LAB　 /　期末专项</small><b>时间介词、从句与长难句</b></span><strong>进入专项 ↗</strong></button>`;
 function page(){const s=getState(),last=new Map(s.history.filter(h=>h.qid.startsWith('clock-')).map(h=>[h.qid,h]));
 const progress=key=>{const qs=bank.questions.filter(q=>q.clock===key);return `${qs.filter(q=>last.has(q.id)).length}/${qs.length}`};
 const rows=Object.keys(groups).slice(0,6).map(k=>`<div class="time-row"><div><b>${groups[k][0]}</b><p class="sub">已练 ${progress(k)} · 每组最多 5 题</p></div>${button(k,'开始 →')}</div>`).join('');
 const focus=new Map();for(const [id,h] of last){const q=bank.questions.find(q=>q.id===id);if(q&&(!h.correct||h.hinted||h.unsure))focus.set(q.chunks?titles[+q.clock.slice(-1)]+' · '+q.topic:q.topic,q.clock)}
 return `<section class="time-top"><small>TIME LAB　 /　${last.size} OF ${bank.questions.length}</small><h1>读懂时间，拆开长句</h1><p>先看时间落在哪，再找谁做了什么。每次拆一句，最后换个情境试一试。</p><div class="chips"><button class="btn nw-go" data-action="time-go" data-group="pair">近似句辨析</button>${button('read0','试拆一句')}</div></section>
 ${coach.lookup()}${focus.size?`<section class="panel lesson"><h3>再练一步 · 上次有错或借助提示</h3><div class="chips">${[...focus].map(([t,k])=>btn(esc(t),'time-go',`data-group="${k}" data-topic="${esc(t)}"`,'light small')).join('')}</div></section>`:''}
 <section class="panel lesson"><h2>长难句 · 断 → 找 → 挂 → 用</h2><p class="sub">每句 4 步，逐步揭示结构、译意与依据。题源按讲义标注。</p><div class="time-grid">${titles.map((v,i)=>`<button data-action="time-go" data-group="read${i}"><small>0${i+1}　已练 ${progress('read'+i)}</small><b>${v} ↗</b></button>`).join('')}</div></section>
 <section class="panel lesson"><h2>时间表达 · 从规则到应用</h2>${rows}</section>
 <section class="panel lesson"><h2>换个场景写一写</h2><p class="sub">先独立写 3—5 句，再展开句式和示范自查。草稿保存在本机，不自动判分。</p>${bank.scenes.map(([name,task,frames,model],i)=>`<details class="nw-item"><summary>${esc(name)}</summary><p>${esc(task)}</p><textarea class="time-draft" data-draft="${i}" aria-label="场景 ${i+1} 仿写" maxlength="1800" placeholder="在这里写下你的句子…">${esc(s.timeWriting?.[i])}</textarea><details><summary>看 4 个句式与出处</summary>${frames.map(([x,z])=>`<p><b>${esc(x)}</b><br>${esc(z)}</p>`).join('')}</details><details><summary>${[0,5].includes(i)?'对照修订示范':'对照讲义示范'}</summary><p>${esc(model)}</p><p>自查：时间范围明确吗？主从句动词是否匹配？从句用陈述语序了吗？前置从句后是否加了逗号？</p></details></details>`).join('')}</section>
 <section class="panel lesson"><h2>易错对照 · 先判断，再展开</h2>${bank.traps.map(([,x,y,z])=>`<details class="nw-item"><summary>${esc(x)}</summary><p>${esc(y)}</p><b>${esc(z)}</b></details>`).join('')}</section>
 <section class="panel lesson"><h2>讲义题例索引 · 40 条</h2><p class="sub">按原资料区分试卷、汇编和模拟卷。部分为阅读摘句或答案片段，仅供查阅。</p>${['时间介词与时段','从句、连词与语序','时态与延续性','句型转换'].map((l,i)=>`<details class="nw-item"><summary>${l}</summary>${bank.refs.slice([0,12,24,32][i],[12,24,32,40][i]).map(([src,x,z])=>`<details class="nw-item"><summary>${esc(x)}</summary><p>${esc(z)}</p><small>${esc(src)}</small></details>`).join('')}</details>`).join('')}</section>`}
 function go(key,topic){const s=getState(),pool=bank.questions.filter(q=>q.clock===key),hist=new Map();for(const h of s.history){const old=hist.get(h.qid);hist.set(h.qid,{...h,n:(old?.n||0)+1})}
 const rank=q=>{const h=hist.get(q.id);return topic&&topic===q.topic?(h&&(!h.correct||h.hinted||h.unsure)?-4:-3):!h?0:!h.correct||h.hinted||h.unsure?-1:h.n};
 if(!key.startsWith('read'))pool.sort((a,b)=>rank(a)-rank(b)||(hist.get(a.id)?.time||0)-(hist.get(b.id)?.time||0));
 let queue=pool.slice(0,5);
 if(key==='pair'){
  const blocks=[[0,1],[2,3],[4,5],[6,7,8],[9,10,11]].map(ids=>ids.map(i=>pool.find(q=>q.id==='clock-pair'+i)));
  const blockRank=b=>Math.min(...b.map(rank));blocks.sort((a,b)=>blockRank(a)-blockRank(b)||Math.min(...a.map(q=>hist.get(q.id)?.time||0))-Math.min(...b.map(q=>hist.get(q.id)?.time||0)));
  queue=blocks.shift();const next=blocks.find(b=>b.length+queue.length<=5);if(next)queue=queue.concat(next);
 }
 start('grammar',queue.length,'all','all',queue,'sequence',{cards:[],modules:[{key:'时间专项',...window.REVIEW_MODE.modules['clock'+key]}]})}
 function guide(q,done){if(!q.chunks)return '';const phase=q.step+Number(done);return `<div class="time-guide"><div class="time-stages">${['断 · 边界','找 · 主干','挂 · 关系','用 · 迁移'].map((v,i)=>`<b class="${i===q.step?'live':''}">${v}</b>`).join('')}</div><div class="time-sentence">${q.chunks.map((x,i)=>`<span class="${i===q.cut&&phase>=1?'cut':i===q.main&&phase>=2?'core':phase>=3?'addon':''}">${esc(x)}</span>`).join(phase?' <em>/</em> ':' ')}</div>${phase?'<small>蓝色：连接词所在片段'+(phase>=2?'　绿色：主句核心':'')+(phase>=3?'　橙色：其余信息':'')+'</small>':''}${phase>=3?`<p><b>${esc(coach.labels[+q.clock.slice(-1)])}</b> · ${esc(coach.ties[+q.clock.slice(-1)])}</p><p>${esc(q.translation)}</p>`:''}</div>`}
 return {page,entry,go,guide};
};
})();
