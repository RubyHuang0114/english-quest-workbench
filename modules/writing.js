window.createWriting=({getState,save,esc,toast})=>{
 const book=window.WRITING_BOOK;
 let unit=0,version=1,tab='read',speed=1,hidden=false,player=null,modelKey='',cursor=0,pause=false,mode='',gap=0,timer=0,token=0;
 const count=s=>(s.match(/C\+\+|\d+(?:,\d{3})*|[A-Za-z]+(?:[’'\-][A-Za-z]+)*/g)||[]).length;
 const normalize=s=>s.toLowerCase().replace(/[’]/g,"'").replace(/[“”.,!?;:，。！？]/g,'').replace(/\s+/g,' ').trim();
 const current=()=>book[unit],model=()=>current().models[version],sid=()=>`u${unit+1}m${version}`;
 const sentences=()=>model().body.split(/(?<=[.!?])\s+/);
 const store=()=>{const s=getState();s.writing??={};return s.writing[unit]??={}};
 const val=k=>esc(store()[k]||'');
 const field=(k,label,rows=2,ph='写下你的想法…')=>`<label class="wb-field">${esc(label)}<textarea data-write="${k}" rows="${rows}" maxlength="${k==='draft'?4500:1000}" placeholder="${esc(ph)}">${val(k)}</textarea></label>`;
 const click=(a,label,cls='')=>`<button type="button" class="wb-button ${cls}" data-wb="${a}">${label}</button>`;
 const sound=(k,label,cls='')=>`<button type="button" class="wb-sound ${cls}" data-voice="${k}" aria-label="${esc(label)}">▶</button>`;
 const entry=()=>`<div class="wb-entries"><button data-nav="compose"><small>WRITE　 /　U1—U6</small><b>作文专题 ↗</b><span>审题 · 19 道仿写 · 独立成篇</span></button><button data-nav="recite"><small>READ ALOUD　 /　12 篇</small><b>写作范文理解背诵 ↗</b><span>点词听音 · 逐句领读 · 遮盖回忆</span></button></div>`;
 function page(reading){const u=current(),m=model();return `<div class="wb"><div class="wb-head"><div><div class="eyebrow">WRITING STUDIO　/　7A</div><h1>${reading?'写作范文理解背诵':'作文专题'}</h1></div>${click('switch',reading?'去同题练写 →':'读同题范文 →')}</div><label class="wb-pick">切换单元 <select id="wb-unit" aria-label="切换写作单元">${book.map((x,i)=>`<option value="${i}" ${unit===i?'selected':''}>U${i+1}　${x.zh}</option>`).join('')}</select></label><div class="wb-units">${book.map((x,i)=>click('unit'+i,`<small>U${i+1}</small>${x.zh}`,unit===i?'active':'')).join('')}</div>
 <div class="wb-topic"><small>UNIT ${unit+1}　 /　${u.unit}　·　讲义第 ${u.pages} 页</small><h2>${u.name}</h2><p>${u.focus}</p>${reading?`<div class="wb-row">${u.models.map((x,i)=>click('version'+i,`${i?'补充':'原文'} · ${x.label}`,i===version?'active':'')).join('')}</div>`:''}</div>
 ${reading?reader(u,m):compose(u)}<div class="source-note">材料：《七上单元英语作文》；原文按讲义转录，学习时按文意分段。补充范文与仿写解答由工作台编写。近两学年对照取自此前提供的专项讲义和 12 月 23 日作业标注，属于考点迁移，不代表全市统一评分细则。</div></div>`}
 const task=u=>`<p>${esc(u.task)}</p><details class="wb-note"><summary>这道题在考什么？</summary><p>${u.exam}</p>${u.check.map((x,i)=>`<div>${i+1}. ${x}</div>`).join('')}</details>`;
 function compose(u){return `<section class="panel lesson"><h2>01　读题，圈出不能漏的内容</h2>${task(u)}</section>
 <section class="panel lesson"><h2>02　用三个问题搭出全文</h2>${u.plan.map((z,i)=>field('idea'+i,['开头','展开','收尾'][i]+' · '+z,2,'先记关键词，中英文都可以')).join('')}<details class="wb-note"><summary>需要一个起点？看三句示范</summary>${model().keys.map(([n,zh,,tip])=>`<p>${sound('s'+n,'听范句')} ${esc(sentences()[n])}<br>${zh}　${tip}</p>`).join('')}</details></section>
 <section class="panel lesson"><h2>03　佳句仿写 · ${u.imit.length} 题</h2><p class="sub">先用自己的英文表达，再对照参考。只要意思和结构成立，就不必逐字一样。</p>${u.imit.map(([cn,en,why],i)=>`<div class="wb-imit">${field('imit'+i,(i+1)+'. '+cn,2,'试着写一句英文…')}<details><summary>看参考写法和用法</summary><p lang="en">${esc(en)}</p><p>${esc(why)}</p></details></div>`).join('')}</section>
 <section class="panel lesson"><h2>04　独立成篇</h2><p>${unit===4?'系统已提供称呼和署名。':''}只统计正文，连字符词、缩写按一个词估算。</p>${unit===4?'<b>Dear Lily,</b>':''}${field('draft','英文正文',9,'把三个问题的答案连成一篇短文…')}${unit===4?'<div class="wb-sign">Tracy</div>':''}<div id="wb-count" aria-live="polite"></div><p class="sub">草稿在本浏览器自动保存。内容改动后，请重新自查。</p><h3>交卷前逐项检查</h3>${[...u.check,'检查动词时态、单复数、大小写与句末标点'].map((x,i)=>`<label class="wb-check"><input type="checkbox" data-wcheck="${i}" ${store()['check'+i]?'checked':''}> ${x}</label>`).join('')}<details class="wb-note"><summary>找出本题的易错写法</summary><s>${esc(u.fix[0])}</s><p>${esc(u.fix[1])}</p>${esc(u.fix[2])}</details><div class="wb-row">${click('review','查看自查结果','active')}${click('switch','去看范文拆解 →')}</div><p id="wb-verdict" role="status"></p></section>`}
 function tally(){const el=document.querySelector('#wb-count');if(!el)return;const u=current(),n=count(store().draft||'');el.textContent=`正文约 ${n} 词　·　`+(u.about?'题目要求约 80 词，重在五项写齐':n>=u.min?'已达到 '+u.min+' 词的长度要求':'离 '+u.min+' 词还差 '+(u.min-n)+' 词')}
 function controls(){return `<div class="wb-player"><div class="wb-row">${click('all','▶ 整篇听','active')}${click('echo','逐句领读','active')}${click('pause','暂停')}${click('again','重听本句')}${click('stop','停止')}<label>语速 <select id="wb-speed">${[.75,.9,1,1.1].map(r=>`<option value="${r}" ${r===speed?'selected':''}>${r}×</option>`).join('')}</select></label></div><div id="wb-status" aria-live="polite">点句子听读，点带下划线的词听发音。领读会留出跟读时间。</div></div>`}
 function marked(text,words){let result='',rest=text;const list=words.map(([w],i)=>[w,i]).sort((a,b)=>b[0].length-a[0].length);
 while(rest){let start=Infinity,hit;for(const [w,i] of list){const at=rest.toLowerCase().indexOf(w.toLowerCase());if(at>=0&&at<start&&!/[a-z]/i.test(rest[at-1]||'')&&!/[a-z]/i.test(rest[at+w.length]||'')){start=at;hit=[w,i]}}if(!hit)return result+esc(rest);const [w,i]=hit;result+=esc(rest.slice(0,start))+`<button class="wb-inline" title="${esc(words[i][1])}" data-voice="w${i}">${esc(rest.slice(start,start+w.length))}</button>`;rest=rest.slice(start+w.length)}return result}
 function article(m,words){let ix=0;return `<article class="panel lesson wb-article"><div class="wb-head"><h2>${m.label}</h2><small>${m.page?'讲义原范文 · 第 '+m.page+' 页':'工作台补充范文'} · 正文约 ${count(m.body)} 词</small></div>${controls()}${unit===4?'<div data-line="hi">Dear Lily,</div>':''}${m.body.split('\n').map((p,i)=>`<p class="wb-para" lang="en">${p.split(/(?<=[.!?])\s+/).map(t=>{const n=ix++;return `<span data-line="s${n}">${sound('s'+n,'播放第 '+(n+1)+' 句','wb-mini')}${hidden?'〈第 '+(n+1)+' 句〉':marked(t,words)}</span>`}).join(' ')}</p>${tab==='study'?`<div class="wb-why"><b>${['起笔','展开','收束'][i]}</b>　${m.notes[i]}</div>`:''}`).join('')}${unit===4?'<div class="wb-sign" data-line="bye">Tracy</div>':''}<div class="wb-row">${click('hide',hidden?'显示英文':'遮住全文口述')}${click('study','逐段分析')}${click('recall','背重点句')}</div></article>`}
 function reader(u,m){const words=m.words.split(';').map(x=>x.split('|')),s=sentences();return `<div class="wb-row wb-tabs">${['read','study','recall'].map((k,i)=>click(k,['01 范文领读','02 理解与拆句','03 重点背诵'][i],tab===k?'active':'')).join('')}</div>
 ${tab!=='recall'?article(m,words):''}
 ${tab==='read'?`<section class="panel lesson"><h2>重点词与词组 · 点读</h2><div class="wb-words">${words.map(([w,z,from],i)=>`<button data-voice="w${i}"><b>▶ ${esc(w)}</b><span>${z} · ${from}</span></button>`).join('')}</div></section><section class="panel lesson"><h2>从题目回看范文</h2>${task(u)}${click('study','理解全文与句子 →','active')}</section>`:''}
 ${tab==='study'?`<section class="panel lesson"><h2>审题与考点</h2>${task(u)}<p>${u.exam}</p><h3>构思这篇文章时，先回答</h3><ol>${u.plan.map(x=>`<li>${x}</li>`).join('')}</ol><h3>文中语法</h3><p>${m.gram}</p><h3>这篇用到的词汇</h3><div class="wb-words">${words.map(([w,z,from],i)=>`<button data-voice="w${i}"><b>▶ ${esc(w)}</b><span>${z} · ${from}</span></button>`).join('')}</div><p class="wb-why">易错：${esc(u.fix[0])}<br>改为：${esc(u.fix[1])}<br>${esc(u.fix[2])}</p></section>
 <section class="panel lesson"><h2>长句拆解　${sound('s'+m.long[0],'听这句')}</h2><p class="wb-para">${m.long[1].split('|').map((x,i)=>`<mark class="wb-c${i}">${esc(x)}</mark>`).join(' / ')}</p>${m.long[2].split('|').map((x,i)=>`<p><b class="wb-c${i}"> ${i+1} </b> ${x}</p>`).join('')}<p class="wb-why">${m.long[3]}</p><h3>读懂了吗？</h3><p>${m.question[0]}</p>${((unit+version)%2?[1,2]:[2,1]).map(i=>click('quiz'+i,esc(m.question[i]),'wb-quiz')).join('')}<div id="wb-reason" role="status"></div></section>`:''}
 ${tab==='recall'?`<section class="panel lesson"><h2>三句重点 · 听、背、写</h2><p>看中文先说一句，再听原句。默写按原文核对，忽略大小写和常用标点，结果不计入考试分数。</p>${m.keys.map(([n,cn,key,tip],i)=>{const k='mem'+version+'-'+i;return `<div class="wb-imit"><div class="wb-head"><b>${i+1}．${cn}</b>${sound('s'+n,'听重点句')}</div><details><summary>给我一点提示</summary><p>${esc(s[n].replace(key,' ______ '))}</p></details>${field(k,'默写整句',2,'写完再核对…')}<div class="wb-row">${click('match'+i,'核对默写','active')}${click('reveal'+i,'看原句与用法')}</div><div class="wb-answer" id="wb-key${i}" role="status"></div></div>`}).join('')}<div class="wb-row">${click('retell','遮住全文再复述')}${click('switch','回到同题写作 →')}</div></section>`:''}
 ${tab!=='recall'&&!hidden?`<section class="panel lesson"><h2>重点结构与背诵例句</h2>${m.keys.map(([n,zh,key,tip])=>`<div class="wb-imit">${sound('s'+n,'听背诵句')} <span lang="en">${esc(s[n]).replace(esc(key),'<b class="wb-c1">'+esc(key)+'</b>')}</span><p>${zh}</p><small>${tip}</small></div>`).join('')}${click('recall','去背这三句 →','active')}</section>`:''}`}
 const el=s=>document.querySelector(s);
 function status(s){const t=el('#wb-status');if(t)t.textContent=s;const p=el('[data-wb=pause]');if(p)p.textContent=pause?'继续':'暂停'}
 function stop(){token++;clearTimeout(timer);if(player){player.onended=player.onerror=null;player.pause();player.removeAttribute('src');player=null}mode='';pause=false;gap=0;document.querySelectorAll('.wb-playing').forEach(x=>x.classList.remove('wb-playing'));status('已停止。')}
 const sequence=()=>[...(unit===4?['hi']:[]),...sentences().map((_,i)=>'s'+i),...(unit===4?['bye']:[])];
 function play(key,kind='single'){
  stop();const stamp=token;mode=kind;const seq=sequence();if(seq.includes(key))cursor=seq.indexOf(key);const p=player=new Audio();modelKey=sid();
  function load(k){if(stamp!==token)return;gap=0;const pos=seq.indexOf(k);if(pos>=0)cursor=pos;document.querySelectorAll('.wb-playing').forEach(x=>x.classList.remove('wb-playing'));const line=el(`[data-line="${k}"]`);if(line){line.classList.add('wb-playing');if(kind!=='single'&&(line.getBoundingClientRect().bottom>innerHeight-100||line.getBoundingClientRect().top<175))line.scrollIntoView({block:'center',behavior:'smooth'})}
  document.querySelectorAll(`[data-voice="${k}"]`).forEach(x=>x.classList.add('wb-playing'));
  const label=pos<0?'重点词':k==='hi'?'称呼':k==='bye'?'署名':`第 ${Number(k.slice(1))+1} / ${sentences().length} 句`;
  status((kind==='echo'?'跟读 · ':'正在播放 · ')+label);
  p.onended=()=>{if(stamp!==token)return;const end=()=>{if(stamp!==token)return;stop();status('播放完毕。')};const advance=()=>{if(stamp!==token)return;if(kind==='single'||cursor>=seq.length-1)end();else load(seq[cursor+1])};if(kind==='echo'){gap=Math.max(1700,p.duration*1000/speed+650);status('轮到你读 · '+label);timer=setTimeout(advance,gap)}else advance()};
  const fail=()=>{if(stamp===token){stop();toast('音频未能播放，请重试或检查浏览器的声音权限。')}};p.onerror=fail;p.src=`modules/voice-writing/${modelKey}${k}.wav`;p.playbackRate=speed;p.play().catch(fail)}load(key)
 }
 function bind(reading,refresh,nav){const root=el('.wb');if(!root)return;const s=store();tally();
  root.querySelectorAll('[data-write]').forEach(x=>x.oninput=()=>{s[x.dataset.write]=x.value;if(x.dataset.write==='draft'){root.querySelectorAll('[data-wcheck]').forEach(c=>{c.checked=false;s['check'+c.dataset.wcheck]=false});el('#wb-verdict').textContent='';tally()}if(x.dataset.write.startsWith('mem'))x.closest('.wb-imit').querySelector('.wb-answer').innerHTML='';save()});
  root.querySelectorAll('[data-wcheck]').forEach(x=>x.onchange=()=>{s['check'+x.dataset.wcheck]=x.checked;el('#wb-verdict').textContent='';save()});
  const picker=el('#wb-unit');if(picker)picker.onchange=()=>root.querySelector('[data-wb="unit'+picker.value+'"]').click();
  const rate=el('#wb-speed');if(rate)rate.onchange=()=>{speed=Number(rate.value);if(player)player.playbackRate=speed};
  root.onclick=e=>{const voice=e.target.closest('[data-voice]'),line=e.target.closest('[data-line]');if(voice||line)return play(voice?.dataset.voice||line.dataset.line);
   const b=e.target.closest('[data-wb]');if(!b)return;const k=b.dataset.wb,i=Number(k.at(-1));
   if(k==='pause'){if(!player)return status('请先选择整篇听或逐句领读。');if(pause){pause=false;if(gap){if(cursor+1>=sequence().length)return stop();return play(sequence()[cursor+1],mode)}player.play().catch(()=>toast('请重听本句。'));status('继续播放')}else{pause=true;clearTimeout(timer);player.pause();status('已暂停 · 点继续恢复')}return}
   if(k==='all'||k==='echo')return play(sequence()[0],k);
   if(k==='again')return play(sequence()[cursor]||sequence()[0],mode==='echo'?'echo':'single');if(k==='stop')return stop();
   if(k==='review'){const u=current(),n=count(s.draft||''),left=[...root.querySelectorAll('[data-wcheck]')].filter(x=>!x.checked);el('#wb-verdict').textContent=!n?'先写一版正文。':!u.about&&n<u.min?'还差 '+(u.min-n)+' 词。选一个动作或理由展开。':left.length?'先补查：'+left[0].parentNode.textContent.trim():'已完成自查。读一遍，看看每个观点是否有细节支持。';return}
   if(k.startsWith('quiz')){const q=model().question;el('#wb-reason').textContent=(i===1?'✓ 判断正确。':'再看证据。')+q[3];return}
   if(k.startsWith('match')||k.startsWith('reveal')){const [n,,key,tip]=model().keys[i],a=sentences()[n],v=s['mem'+version+'-'+i]||'',box=el('#wb-key'+i);if(k.startsWith('match')&&!v.trim()){box.textContent='先试着写一句，或选择看原句。';return}
    const x=normalize(v).split(' '),y=normalize(a).split(' '),at=y.findIndex((w,j)=>w!==x[j]);const message=k.startsWith('reveal')?'原句对照':normalize(a)===normalize(v)?'✓ 与原句一致。':at<0?'末尾比原句多了词。':`从第 ${at+1} 个词开始核对：${x[at]||'未写'} → ${y[at]}。`;
    box.innerHTML=`<p>${esc(message)}</p><p>${esc(a).replace(esc(key),'<b class="wb-c1">'+esc(key)+'</b>')}</p><p>${tip}</p>`;return}
   stop();if(k==='switch'){tab='read';hidden=false;cursor=0;return nav(reading?'compose':'recite')}
   if(k.startsWith('unit')){unit=i;cursor=0;tab='read';hidden=false;version=1}
   else if(k.startsWith('version')){version=i;cursor=0;hidden=false}
   else if(k==='hide'){hidden=!hidden;if(hidden)tab='read'}else if(k==='retell'){tab='read';hidden=true}else{tab=k;hidden=false}
   refresh();if(k!=='hide')rootScroll();
  }
 }
 function rootScroll(){el('.wb')?.scrollIntoView({block:'start'})}
 if(typeof window.addEventListener==='function'){window.addEventListener('pagehide',stop);document.addEventListener('visibilitychange',()=>{if(document.hidden&&player)stop()})}
 return {entry,page,bind,stop,count};
};
