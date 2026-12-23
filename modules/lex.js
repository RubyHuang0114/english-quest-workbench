window.createWordLab=({esc,phonetic})=>{
 const M=window.REVIEW_MODE,D=window.REVIEW_DATA,entries=M.entries;
 const pos={n:'n. 名词',v:'v. 动词',a:'adj. 形容词',d:'adv. 副词',g:'动名词 / gerund',nv:'n. 名词 / v. 动词',an:'adj. 形容词 / n. 名词',va:'v. 动词 / adj. 形容词'};
 const names={'v.':'动词','n.':'名词','adj.':'形容词','adv.':'副词','phr.':'短语','prep.':'介词','pron.':'代词','det.':'限定词','conj.':'连词'};
 const bilingual=s=>String(s||'').replace(/(?:adj|adv|pron|phr|prep|det|conj|n|v)\./g,x=>x+' '+names[x]);
 const key=w=>String(w||'').trim().toLowerCase();const family=new Map(),forms=new Map(),units=['Starter','U1','U2','unit3','U4','U5','U6'];
 for(const l of window.SCHOOL_FAMILIES.trim().split(/\n+/)){
  const [raw,logic,example]=l.split('|'),members=raw.split(' ').map(w=>{const [term,p,z]=w.split(':');return {term,p,z}});const group={members,logic,example};
  for(const m of members){if(m.term==='life'&&family.has('life'))continue;family.set(m.term,group);forms.set(m.term,m)}
 }
 const core=new Set(window.TERM_DATA.words.slice(0,258).map(([n,w])=>units[n]+'|'+key(w)));
 const bold={U1:'curious magazine test feeling brave challenge machine traffic board print improve camp grow power discuss everywhere impossible fail pizza burn separate succeed stick away creative handle',U2:'radio deal fear deep ourselves weak heart honest alive dream final later news funny instead ring decide become through breath bright coach enter design chance past while'};
 const compounds={newspaper:'news 新闻 + paper 纸 → 报纸',hairpin:'hair 头发 + pin 别针 → 发夹',fireman:'fire 火 + man 人 → 消防员，复数 firemen',railway:'rail 铁轨 + way 道路 → 铁路',hairdresser:'hair 头发 + dresser 整理者 → 理发师',deskmate:'desk 书桌 + mate 同伴 → 同桌',bedroom:'bed 床 + room 房间 → 卧室',bathroom:'bath 沐浴 + room 房间 → 浴室',weekday:'week 星期 + day 天 → 工作日',weekend:'week 星期 + end 末尾 → 周末',website:'web 网络 + site 站点 → 网站',subtitle:'sub- 在下方 + title 标题 → 字幕',everywhere:'every 每个 + where 地方 → 到处',everything:'every 每个 + thing 事物 → 每件事',windsurf:'wind 风 + surf 冲浪 → 做帆板运动',waterfall:'water 水 + fall 落下 → 瀑布',riverside:'river 河 + side 边 → 河畔',kilometre:'kilo- 千 + metre 米 → 千米',ourselves:'our 我们的 + selves 自己（复数）→ 我们自己',itself:'it 它 + self 自己 → 它自己',maybe:'may 可能 + be 是 → maybe 也许；may be 分写时是动词结构。',downtown:'down + town → 市中心；go downtown 不用 to。',lifeblood:'life 生命 + blood 血液 → 生命线', 'make-up':'make + up → make-up 化妆品；put on make-up 化妆。'};
 const chunks={magazine:'mag·a·zine',machine:'ma·chine',traffic:'traf·fic',umbrella:'um·brel·la',cotton:'cot·ton',ancient:'an·cient',progress:'pro·gress',studio:'stu·di·o',camera:'cam·er·a',restaurant:'res·tau·rant',dictionary:'dic·tion·ar·y',audience:'au·di·ence',schedule:'sched·ule',programme:'pro·gramme',mascot:'mas·cot',accessory:'ac·ces·so·ry',costume:'cos·tume',element:'el·e·ment',silver:'sil·ver',material:'ma·te·ri·al',energy:'en·er·gy',spider:'spi·der',dabbawala:'dab·ba·wa·la',radio:'ra·di·o',generation:'gen·er·a·tion',career:'ca·reer',common:'com·mon',pizza:'piz·za',control:'con·trol',hobby:'hob·by',already:'al·read·y',talent:'tal·ent',special:'spe·cial',ocean:'o·cean',scarf:'sc·arf'};
 const fix={art:['n.','艺术；美术'],engine:['n.','发动机；引擎'],architecture:['n.','建筑学；建筑风格'],know:['v.','知道；了解'],practice:['n. / v.','练习；实践（英式名词；美式也作动词）'],power:['n. / v.','力量；供能；驱动'],train:['n. / v.','火车；训练'],act:['v.','行动；扮演'],guide:['n. / v.','向导；指南；指导'],ready:['adj.','准备好的；乐意的'],taste:['v. / n.','尝起来；品尝；味道'],past:['adj. / prep.','过去的；经过'],while:['n. / conj.','一会儿；当……时；然而'],officer:['n.','长官；警官'],aloud:['adv.','出声地；大声地'],meaningful:['adj.','有意义的'],design:['n. / v.','设计；设计图样'],trust:['n. / v.','信任；相信'],respect:['n. / v.','尊重；尊敬'],above:['adv. / prep.','在上方；超过'],influence:['n. / v.','影响'],live:['v. / adj.','居住；生活（/lɪv/）；现场直播的（/laɪv/）'],address:['n. / v.','地址；写地址；致辞'],return:['n. / v.','回来；归还'],sense:['n. / v.','感觉；意识到'],order:['n. / v.','顺序；订单；订购'],freshness:['n.','新鲜；新鲜度']};
 const phrasal={ 'take up':'开始从事','succeed in':'成功做成','fail to':'未能做到','take pride in':'为……自豪','keep on':'继续','make a mistake':'犯错','look forward to':'期待','get along with':'与……相处','do well in':'擅长','make up my mind':'下定决心','be afraid of':'害怕','calm down':'冷静下来','learn from':'向……学习','keep silent':'保持沉默','in the face of':'面对','give up':'放弃','break a leg':'祝演出成功','stay in shape':'保持体形','move on to':'转到下一项','start all over again':'从头再来','take care of':'照料','put on make-up':'化妆','take photos':'拍照','be proud of':'为……自豪','match with':'与……搭配','match A with B':'把 A 与 B 搭配','prepare for':'为……准备','proud of':'为……自豪','pride in':'对……的自豪'};
 const examples={'give up':'give up doing sth. 放弃做某事','deal with':'deal with + 问题；过去式 dealt with','look forward to':'to 是介词，后接名词或 doing。','instead of':'of 是介词，后接名词或 doing。','be proud of':'be + 形容词 + of，对比 take + 名词 + in。','take pride in':'take + 名词 + in，对比 be + 形容词 + of。','pride in':'take pride in 中 take 后需要名词。','depend on':'on 后接依靠的人或事。','on time':'on time 准时；in time 及时。','arrive at':'具体地点用 at，城市或国家常用 in。','arrive in':'城市或国家常用 in，车站等具体地点常用 at。','keep on':'keep (on) doing sth. 继续做某事。','be located in':'整体表示坐落于，注意 be 随主语变化。','break a leg':'演出前的祝福，不能按字面逐词翻译。','take part in':'take part in + 活动；加入组织常用 join。','had better':'后接动词原形，否定在 better 后加 not。','one of the':'one of the + 最高级 + 可数名词复数。','my cup of tea':'表示自己喜欢的事物，不一定真的在说茶。'};
 const phraseKeys=['stay in shape','move on to','start all over again','take care of','put on make-up','take photos','be proud of','match with'];
 const toLex=q=>q.source==='lex7'||q.module==='family'||q.id.includes(':family-')||q.id.includes(':word-form-')||/^q060[2-6]$/.test(q.id);
 const target=q=>key(q.options?q.options[q.answer]:q.answer?.[0]);
 const getGroup=w=>{const word=key(w);if(family.has(word))return family.get(word);if(!word.includes(' '))return null;
  const tokens=word.match(/[a-z]+/g)||[];for(const t of tokens){if(['take','make','work','go','be','do','get','use','have','keep','well','a','on','in','to','of','my','your','it','at','by'].includes(t))continue;for(const a of [t,t.replace(/s$/,''),t.replace(/ies$/,'y'),t.replace(/ed$/,''),t.replace(/ing$/,''),t.replace(/ing$/,'e')])if(family.has(a))return family.get(a)}return null};
 for(const [id,v] of entries){const w=key(v.word);if(v.unit==='动词表')continue;
  if(fix[w]){[v.pos,v.meaning]=fix[w];if(w==='live')v.ipa='/lɪv/ · /laɪv/'}
  v.meaning=[...new Set(v.meaning.split('；'))].join('；');
  if(w==='deal with challenge'){v.note='可数名词单数前需限定词：deal with a challenge；也可用 deal with challenges。'}
  if(bold[v.unit]?.split(' ').includes(w))v.priority='讲义加粗';else if(core.has(id))v.priority='单元核心词表';else if(v.unit==='Starter')v.priority='Starter 精选';
 }
 for(const base of ['lie','hang']){const all=D.verbs.filter(v=>v.base===base),v=entries.get('动词表|'+base);v.meaning=all.map(x=>x.meaning).join(' / ');v.example=all.map(x=>`${x.meaning}：${x.base} → ${x.past} → ${x.pp}`).join('；');delete v.forms;v.note='先看词义，再决定三态。'}
 Object.assign(window.REVIEW_IPA,{excite:'/ɪkˈsaɪt/',worry:'/ˈwɜːri/',afraid:'/əˈfreɪd/',from:'/frɒm/',leg:'/leɡ/',move:'/muːv/',start:'/stɑːt/',again:'/əˈɡen/',photos:'/ˈfəʊtəʊz/',match:'/mætʃ/',strange:'/streɪndʒ/',heat:'/hiːt/',person:'/ˈpɜːsn/',mean:'/miːn/',polite:'/pəˈlaɪt/',fluent:'/ˈfluːənt/',translate:'/trænsˈleɪt/',exhibit:'/ɪɡˈzɪbɪt/',create:'/kriˈeɪt/',success:'/səkˈses/',possible:'/ˈpɒsəbl/',friend:'/frend/',high:'/haɪ/',long:'/lɒŋ/',attract:'/əˈtrækt/'});
 D.sources.push({id:'lex7',name:'七上课堂词族 · 语境迁移练习',path:'Starter—U6 · 按课内词族编写，非原题',chars:0});
 window.LEX_CONTEXT.split('\n').forEach((line,i)=>{const [unit,base,out,prompt,explain]=line.split('|');D.questions.push({id:'lex7-'+i,unit,source:'lex7',origin:'工作台语境改编',type:'fill',level:2,skill:'vocab',answer:[out],prompt:prompt+' ('+base+')',reviewTerm:base,explain,hint:'先看空格的作用，再定词形。'})});
 const transfer=[];
 for(const q of D.questions){if(q.paper||q.clock)continue;const isForm=toLex(q);if(!isForm&&!['vocab','listening','verbs'].includes(q.skill)&&q.group!=='degree')continue;
  const a=target(q);let w=key(M.term(q)||a);if(q.id.startsWith('unit3-jobs:phrase-'))w=phraseKeys[Number(q.id.split('-').at(-1))-1];
  
  if(isForm){w=key(q.reviewTerm||q.prompt.match(/([a-z]+)\s*→/i)?.[1]||q.prompt.match(/\(([a-z]+)\)/i)?.[1]||a);transfer.push(q)}
  if(q.skill==='verbs')w=key(q.explain.split('→')[0]);
  if(q.group==='degree')w=q.id.split('-')[2];
  if(/^q06[456]\d$/.test(q.id)&&q.skill==='vocab')w=({'succeeded in':'succeed in','failed to':'fail to',reminds:'remind'})[a]||a;
  q.lex=w;q.isForm=isForm;
  if(!entries.has(q.unit+'|'+w)&&q.skill!=='verbs'&&q.group!=='degree'){
   const e=forms.get(w),m=phrasal[w]||e?.z||q.clue||q.prompt.split('表达：')[1]||q.prompt.match(/（([^）]+)）/)?.[1];if(m&&w.length>1){entries.set(q.unit+'|'+w,{unit:q.unit,word:w,meaning:m,pos:e?pos[e.p]:w.includes(' ')?'phr.':'v.',note:'',example:''})}
  }
  if(q.skill==='vocab'&&entries.has(q.unit+'|'+w)&&(!M.term(q)||q.id.startsWith('unit3-jobs:phrase-')||/^q06[456]\d$/.test(q.id)))q.reviewTerm=w;
  if(q.isForm&&q.skill==='grammar'&&q.module!=='family')q.module='wordforms';
 }
 M.modules.wordforms={title:'词性转换 · 从空格前后找依据',points:['先找空格要补的成分，再判断名词、动词、形容词或副词。'],tips:['同一词族先比较词义，再看前后缀与拼写。'],traps:['-ly 不一定是副词，例如 friendly、lively。']};
 const lookup=(q,w)=>entries.get(q.unit+'|'+w)||[...entries.values()].find(v=>key(v.word)===w);
 const unitName=u=>u==='unit3'?'U3':u;
 function badge(v){return v?.priority?`<span class="lex-tag" title="${esc(v.priority)}">${v.unit==='Starter'?'精选词':'单元重点'} · ${v.priority==='讲义加粗'?'加粗':'词表'}</span>`:''}
 function logic(v,g){const w=key(v.word),phrase=w.includes(' ');if(v.unit==='动词表')return v.example+'。'+(g?.logic||'按原形、过去式、过去分词连读，分清它们表示的时间和用法。');
  if(phrase){const match=Object.keys(examples).find(k=>w===k||w.startsWith(k+' '));return (match?examples[match]:`按搭配记：${v.word.split(/\s+/).join(' · ')}。先遮住${/\b(of|on|at|in|from|with|for|to)\b/.test(w)?'介词':'最后一个实词'}再补全。`)+(g?' 其中：'+g.logic:'')}
  if(g)return g.logic;if(compounds[w])return compounds[w];
  if(chunks[w])return `拼写分块：${chunks[w]}。分块帮助拼写，不代表词根词缀。读一遍，遮住中间部分再写。`;
  return '这项按整词记。'+(v.pos?.startsWith('n.')?'用名词前的限定词和单复数帮助回忆。':v.pos?.startsWith('v.')?'先说动作，再用主语和时间决定动词形式。':v.pos?.startsWith('adj.')?'试着把它放在名词前，或放在 be 后说明状态。':'先想它在句中说明什么，再遮住英文回忆。')
 }
 const label=v=>/名词|形容词|动词|副词/.test(v.pos)?v.pos:bilingual(v.pos);
 function card(v,open=false,focus='',compact=false){if(!v)return '';const w=key(v.word),g=getGroup(w)||getGroup(focus);const list=g?.members||[];
  return `<details class="lex-info" ${open?'open':''}><summary>${w.includes(' ')?'搭配拆解':g||compounds[w]?'构词与词性':'整词记忆'}${list.length?' · '+list.length+' 个关联词':''}</summary><p>${esc(logic(v,g))}</p>${list.length?`<div class="lex-list">${list.map(m=>`<div class="${(focus||w)===m.term?'lex-focus':''}"><button type="button" data-say="${esc(m.term)}" title="点读">▶ ${esc(m.term)}</button><span>${pos[m.p]} · ${esc(m.z)}</span></div>`).join('')}</div><div class="lex-example">${esc(g.example)}</div>`:''}${!compact&&list.length>1?`<details class="lex-try"><summary>遮住答案 · 试着换词性</summary>${list.filter(m=>m.term!==w).map(m=>`<details><summary>${esc(pos[m.p])} · ${esc(m.z)}</summary><b>${esc(m.term)}</b></details>`).join('')}</details>`:''}</details>`}
 function hint(q){if(!q.lex)return q.hint;const a=target(q),w=q.lex,g=getGroup(w)||getGroup(a),m=forms.get(a);let t='';
  if(q.group==='degree')return q.hint;
  if(q.skill==='verbs')return '先看中文词义和题目要哪一态。一般过去时用过去式；完成时的助动词后用过去分词。'+(w==='lie'||w==='hang'?'这个动词有两组变化，不能只看原形。':'先在脑中按三态连读，再写指定位置。');
  if(q.isForm){
   if(a===w)return '先检查原词本身的词性。括号给出的词不一定要变形，结合前后成分再决定。';
   if(q.id.includes('word-form-')&&/^(not go|feared|staying|travelling|finish)$/.test(a))return '这道题先看时间和前面的搭配，再选原形、过去式或 -ing 形式。它考的是动词形式，不一定改变词性。';
   if(a==='trustworthy'||a==='trustful'||a==='respective'||a==='respectful')return '目标是形容词。同样的词基可以构成意思不同的形容词，先判断说的是谁对谁。';
   if(a==='breath'||a==='breathe')return '先辨名词还是动作。两种写法相差一个不发音的末尾字母，读音也会变化。';
   if(['decision','choice','height','length','pride','proud','belief','knowledge','truth','simplicity','practice'].includes(a))return '先定名词或形容词。这组要换拼写，不能直接把常见后缀接在原词后。';
   const clue={a:'形容词常在名词前或系动词后。',d:'副词常说明动作怎样发生。',n:'冠词或形容词之后常需要名词。',v:'动词说明动作，检查时态和主语。',g:'介词后若用动词，考虑 -ing 形式。'}[m?.p]||'先判断句子缺的是人、事物、动作还是性质。';
   if(/^un|^dis|^impo|^incorr|^indepen/.test(a))t='需要否定或相反含义，先考虑前缀，再检查词尾。';
   else if(/(ed|ing)$/.test(a)&&m?.p==='a')t='分清是感受到某种情绪，还是让人产生这种情绪。';
   else if(m?.p==='d'&&a.endsWith('ly'))t='想一想副词后缀，检查词基末尾 y 是否要变化。';
   else if(/(er|or|ist|ian)$/.test(a)&&m?.p==='n')t='若指人，比较 -er、-or、-ist 等职业词尾。';
   else if(m?.p==='n')t='表示性质、状态或过程时，可考虑 -ness、-tion、-ment 等；有些词需要换形。';
   else if(m?.p==='a')t='比较 -ful、-less、-ive、-al 等词尾的含义，别只看最后几个字母。';
   else t='先看前后搭配，再判断是否要改变拼写。';return clue+t}
  const e=lookup(q,w);if(w.includes(' '))t='把搭配按意群回忆，先想核心词，再检查介词和动词形式。';else if(compounds[w])t='这是复合词。试着按两个意思分块，再合成一个词。';else if(g&&m&&m.p==='d')t='想它修饰什么动作；副词常由形容词加后缀构成。';else if(g&&m&&m.p==='a')t='想同族名词或动词，再比较表示性质或相反含义的词缀。';else if(g&&m&&m.p==='n')t='回忆词族中的动作或性质，判断这里是人、事物还是抽象概念。';else if(chunks[w])t='可分成 '+chunks[w].split('·').length+' 个拼写块。先默读，再检查中间的元音。';else t='先确定词性和意思，再按读音回想首尾字母。';
  if(!w.includes(' ')&&g&&q.type!=='choice'){
   const affixes=[['fully','尾部是表示“有……性质”的 -ful 再接副词后缀 -ly，检查相邻的两个 l。'],['less','后缀 -less 常表示缺少或没有。'],['ness','后缀 -ness 表性质或状态，检查前面的 y 是否改写。'],['ment','后缀 -ment 常表示过程或结果。'],['tion','听末尾的音，注意名词词尾 -tion。'],['sion','注意名词词尾 -sion，不直接拼接原动词。'],['ful','形容词后缀 -ful 只有一个 l。'],['ous','形容词后缀 -ous，注意元音次序。'],['ive','观察表示性质的词尾 -ive。'],['ly','留意 -ly；先判断是形容词还是副词。'],['ist','想想职业名词后缀 -ist。'],['able','-able 常表示“可以……的”。']];
   const end=affixes.find(([tail])=>w.endsWith(tail)&&w.length>tail.length+2);if(end)t+=' '+end[1];
   if(['dishonest','dishonesty','disadvantage'].includes(w))t+=' 想表示否定的 dis-。';else if(['impossible','impolite'].includes(w))t+=' p 前的否定前缀用 im-。';else if(['unhealthy','unfriendly','uncomfortable','unhappy'].includes(w))t+=' 用 un- 表示相反含义。';
  }return (e?label(e)+' · ':'')+t+(q.type==='spell'||q.type==='dictation'?' 共 '+a.replace(/[^a-z]/g,'').length+' 个字母。':'')
 }
 function feedback(q,h){if(!q.lex)return '';const w=q.lex,a=target(q),v=lookup(q,w),g=getGroup(w)||getGroup(a);let tip='';const m=forms.get(a),input=key(q.options?q.options[h.input]:h.input),other=forms.get(input);
  if(!h.correct&&other&&m&&g?.members.some(t=>t.term===input))tip=`你填的是 ${input}（${pos[other.p]}，${other.z}），这里要 ${a}（${pos[m.p]}，${m.z}）。`;
  else if(!h.correct&&!q.options&&a&&input){let j=0;while(j<input.length&&input[j]===a[j])j++;if(j<a.length||j<input.length)tip=`从第 ${j+1} 个字符开始对照：${input[j]||'漏写'} → ${a[j]||'多写'}。`}
  if(q.group==='degree')return `<p>${esc(tip)} 比较等级改变程度，通常不改变词性。</p>`;
  if(q.isForm&&a===w)tip+=' 这里保留原词，不能见到括号就加后缀。';
  const detail=card(v||{word:w,unit:q.unit,pos:'',meaning:''},!h.correct,a==='not go'?'go':a,true);
  return `<div class="lex-feedback">${tip?`<p><b>再看这里：</b>${esc(tip)}</p>`:''}${detail}</div>`
 }
 function searchText(v){const g=getGroup(v.word);return [v.unit,unitName(v.unit),v.word,v.meaning,label(v),v.priority,g?.logic,g?.members.map(m=>m.term+' '+m.z+' '+pos[m.p]).join(' ')].join(' ').toLowerCase()}
 function go(start,s,unit='all'){
  const hist=new Map();for(const h of s.history){const old=hist.get(h.qid);hist.set(h.qid,{n:(old?.n||0)+1,time:h.time,ok:h.correct&&!h.hinted})}
  const rank=q=>{const x=hist.get(q.id);return !x?(q.source==='lex7'?0:1):x.ok?x.n+2:-1};
  const pool=transfer.filter(q=>unit==='all'||q.unit===unit).sort((a,b)=>rank(a)-rank(b)||(hist.get(a.id)?.time||0)-(hist.get(b.id)?.time||0));if(!pool.length)return false;
  const queue=[],cards=[],used=new Set();for(const q of pool){const v=lookup(q,q.lex);if(!v||used.has(q.lex))continue;queue.push(q);used.add(q.lex);cards.push(v);if(cards.length===5)break}
  if(!queue.length)return false;start('vocab',queue.length,unit,'all',queue,'sequence',{cards,modules:[]});return true
 }
 return {badge,card,hint,feedback,searchText,go,label,transfer,family,forms,lookup,units};
};
