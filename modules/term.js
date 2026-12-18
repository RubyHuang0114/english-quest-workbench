(() => {
if(window.REVIEW_IPA)window.REVIEW_IPA.huadan='/hwɑː dɑːn/';
const {rows,words}=window.TERM_DATA,D=window.REVIEW_DATA,M=window.REVIEW_MODE;
const unit=n=>n===3?'unit3':'U'+n;
const names=['','Trying new things','Strong mind','Jobs','Smart home','Films','Mountains and rivers'];
const rules={
 U4:['现在完成时 · 智能家居','现在仍有关联的经历、结果或持续状态：have / has + 过去分词。','先看时间终点。since 接起点，for 接时长；明确结束的过去时间通常用一般过去时。','has 后不接过去式：has taken，不是 has took。'],
 U5:['比较级与最高级 · 电影','两者比较常用比较级 + than；范围内最高常用 the + 最高级。','辨清比较对象，再判断加后缀还是用 more / most。much 可修饰比较级。','不要双重比较：more interesting，不能写 more interestinger。'],
 U6:['同级比较与不定代词 · 山河','as + 原级 + as；不及用 not as / so + 原级 + as。','先看数量和范围：两者都用 both；两者都不用 neither。复合不定代词作主语通常用单数。','形容词放在复合不定代词后：something interesting。'],
 cloze:['语篇语法选择','通读首尾确定话题和叙述时间。先试填，再比对选项。','圈出空前后的限定词、谓语、时间和连接词，必要时回看上一句。','单元主题不等于每空考点。把选择代回原句，检查人称、数、时态和逻辑。'],
 smart:['智能家居 · 词汇综合运用','情态动词后用原形；一般现在时留意主语单复数。动作承受者作主语时考虑被动。','先圈时间词，再看主语。by + 将来时间强调届时已完成时，可用 will have + 过去分词。','when 引出过去时间，正在进行的背景动作可用 was / were doing；if 引导的条件从句通常用一般现在时表将来。'],
 family:['词转 · 从句子需要的词性出发','先看空位功能，再结合词义区分同一词族。','名词前常用形容词，修饰动作常用副词；注意否定前缀和表示人的后缀。','-ed 常说明感受，-ing 常说明引起感受的特征。']};
for(const [key,[title,point,tip,trap]] of Object.entries(rules))M.modules[key]={title,points:[point],tips:[tip],traps:[trap]};
const src=(id,name)=>D.sources.push({id:'term-'+id,name,path:'期末资料 / '+name,chars:0});
src('core','七年级上册英语单元知识点汇总 · U1—U6');src(4,'7AU4 词性转换 · Smart home');src(5,'7AU5 视听词汇表 · Films');src(6,'学习笔记 · 7AU6 词性转换（实收2页）');
D.scope='Starter—Unit 6 · 期末复习｜含动词三态、现在完成与过去完成；语法选择覆盖 U1—U6。';
for(let n=1;n<=6;n++){
 src('g'+n,`Unit ${n} ${names[n]} · 语法选择热点题型（原题、答案、解析）`);
 if(n>=4){const [title,...points]=rules[unit(n)];D.lessons.push({id:unit(n),title,points,source:'term-core'})}
}
const add=(n,source,id,q)=>D.questions.push({id:'term-'+id,unit:unit(n),source:'term-'+source,origin:'依据讲义整理',level:2,skill:'grammar',type:'fill',hint:'先看空前后的词，再检查词形和句意。',...q});
for(const {u,j,body,o,keys,xp} of rows){
 const label=`U${u} · ${j<=5?'基础':'拔高'} Passage ${(j-1)%5+1}`;
 o.forEach((options,i)=>add(u,'g'+u,`g${u}-${j}-${i+1}`,{cloze:body,group:`g${u}-${j}`,module:'cloze',blank:i+1,origin:'原题 · 原解析',locator:label+` 第${i+1}空`,level:j<=5?2:3,type:'choice',prompt:`${label} · 第 ${i+1} 空`,options,answer:'ABCD'.indexOf(keys[i]),explain:xp[i],sourceNote:['4-1','4-2','4-5','4-7','6-3'].includes(`${u}-${j}`)?'原文空号有重复或跳号，已按题序及解析对齐。':''}));
}
D.verbs.push({base:'sweep',past:'swept',pp:'swept',meaning:'打扫',group:'A—B—B',note:'U4 讲义第 6 页'});
M.entries.set('动词表|sweep',{unit:'动词表',word:'sweep',meaning:'打扫',pos:'v.',forms:['sweep','swept','swept']});
for(const [i,t] of ['过去式','过去分词'].entries())add(4,4,'sweep-'+i,{unit:'动词表',skill:'verbs',reviewTerm:'sweep',prompt:`写出 sweep（打扫）的${t}。`,answer:['swept'],explain:'sweep → swept → swept。过去式和过去分词同形。',hint:'与 sleep → slept 的变化方式相似。'});
const supplements={4:`visit:n./v.参观;answer:n./v.回答;save:v.节省；挽救;safe:adj.安全的;sleep:n./v.睡眠;medicine:n.药物;comment:n./v.评论;truth:n.真相;true:adj.真实的;fridge:n.冰箱;redesign:v.重新设计;design:v.设计;size:n.大小；面积;weight:n.重量;weigh:v.称重;material:n.材料;technology:n.科技;comfortable:adj.舒适的;uncomfortable:adj.不舒适的;experience:n.经历；经验;make your house a smart home:使你的房子成为智能之家;make your life convenient:使你的生活更便捷;use smart devices smartly:明智地使用智能设备;rock sb. to sleep:轻摇某人使其入睡;different shower modes:不同的淋浴模式;prepare sth. for sb.:给某人准备某物;be interested in:对……感兴趣;share information with each other:互相分享信息;feel well:感到身体状况良好;do not have to:没必要做……;manage to do:设法做成某事;not ... at all:一点也不;invite sb. to do sth.:邀请某人做某事;make our life easier:使我们的生活更便捷;listen to each other:彼此倾听;allow sb. to do sth.:允许某人做某事;talk to:和某人交谈`,
5:`expectation:n.期待;please:v.使高兴;mainly:adv.主要地;direct:v.导演;website:n.网站;friendly:adj.友好的;unfriendly:adj.不友好的;truly:adv.真正地;truth:n.真相;wrestler:n.摔跤运动员;weekend:n.周末;common people:普通人;heroes:n.英雄（复数）;foxes:n.狐狸（复数）;meaningless:adj.无意义的;a rich businessman:富有的商人;a rich school life:丰富的学校生活;smart:adj.聪明的;advantage:n.优势;comfortable:adj.舒适的;romantic:adj.浪漫的;industry:n.行业;produce:v.生产；制造;famous:adj.著名的;master:n.大师；专家;successful:adj.成功的;introduce:v.介绍;explore Mars:探索火星;explore space:探索太空;be unhappy about many problems:对许多问题表示不满;types of film:电影种类;deal with the problems:处理问题;a group of scientists:一组科学家;live a pleasant life:过愉快的生活;let sb. down:让某人失望;can't wait to do sth.:迫不及待做某事;talk about which film to watch:谈论看哪部电影;in the cinema:在电影院;at the weekend:在周末;on weekdays:在工作日;tell the truth:说实话;mind doing sth.:介意做某事;cry an ocean:大哭;my cup of tea:我喜欢的事物;change one's mind:改变主意;an experienced director:一名有经验的导演;with a common goal:以一个共同的目标;manage to do:设法做成;generations of Chinese artists:一代代中国艺术家;come out:出版；发行;an animated film:一部动画电影;return to the screen:重回荧幕;be full of fun and imagination:充满乐趣和想象;make the best use of:充分利用;ink wash painting:水墨画;wear huadan make-up:画京剧花旦妆容;traditional customs:传统习俗;Chinese culture:中国文化;a rich taste of traditional Chinese culture:丰富的中国传统文化体验;be proud of:为……感到骄傲;look prettier:看上去更漂亮;live a more pleasant life:过更令人舒适的生活;some of the best-known film-makers:一些最有名的电影制片人;save time:节约时间;one of the most classic animated films:最经典的动画电影之一;the most exciting film:最令人激动的电影;have complete control over:完全控制;love doing sth.:爱做某事;a whole new world of magic:一个全新的魔法世界;make new friends:结交新朋友;look like:看起来像;be born:出生;our own film:我们自己的电影;make sure:确保;make a plan:制定计划;film styles:电影风格;in different countries:在不同的国家;in France:在法国;think of India:想到印度;thousands of films:数以千计的电影`,
6:`be located in:坐落于;in total:总计;have an influence on:对……有影响;provide sb. with sth.:为某人提供某物;scenery:n.风景`};
for(const [n,items] of Object.entries(supplements))for(const item of items.split(';')){
 const [w,z]=item.split(':'),pos=z.match(/^[a-z./]+/)?.[0]||'phr.';
 if(!words.some(x=>x[0]===+n&&x[1]===w))words.push([+n,w,'',pos,z.replace(/^[a-z./]+/,''),n]);
}
const seen=new Set(D.questions.filter(q=>q.type==='spell'||q.type==='dictation').map(q=>q.unit+'|'+q.type+'|'+q.answer[0].toLowerCase()));
for(let [u,word,ipa,pos,meaning,source] of words){
 const w=word.toLowerCase(),key=unit(u)+'|'+w,old=M.entries.get(key);
 if(old){if(ipa)old.ipa=ipa;old.pos=pos;if(!old.meaning.includes(meaning))old.meaning=meaning+'；'+old.meaning}
 else M.entries.set(key,{word,unit:unit(u),ipa,pos,meaning,example:''});
 if(/[()=]|\.\.\.|sb\.|sth\./.test(w))continue;
 const answer=[word];if(w==='at the weekend')answer.push('on the weekend','on weekends','at weekends');if(w==='types of film')answer.push('kinds of film','types of films','kinds of films');const alt={centre:'center',kilometre:'kilometer',metre:'meter',practise:'practice','take cold baths':'take a cold bath','to be a firefighter':'to be a fireman','try something new':'try new things','care for':'take care of'}[w];if(alt)answer.push(alt);
 for(const type of ['spell','dictation']){
 const prior=D.questions.find(q=>q.type===type&&q.answer[0].toLowerCase()===w);
 if(prior&&prior.unit!==unit(u)){prior.alsoUnits=[...new Set([...(prior.alsoUnits||[]),unit(u)])];continue}
 if(seen.has(unit(u)+'|'+type+'|'+w))continue;
 add(u,source||'core',`w${u}-${type}-`+w.replace(/[^a-z]+/g,'-'),{skill:type==='spell'?'vocab':'listening',type,level:1,reviewTerm:w,answer,audio:word,clue:meaning,prompt:type==='spell'?`${pos} ${meaning}（${w[0]}…，${w.split(' ').length} 个词）`:'听读音，写出单词或短语。',hint:`首字母 ${w[0]}，共 ${w.replace(/[^a-z]/g,'').length} 个字母。`,explain:`${word} · ${pos} ${meaning}。${old?.example||''}`});
 }
}
const families={4:`alarm alarmed:惊恐的 alarming:令人惊恐的
strange stranger:陌生人 strangely:奇怪地 strangeness:奇怪之处
explore exploration:探索名词 explorer:探险家
suggest suggestion:建议名词
protect protection:保护名词 protective:保护的
review reviewer:评论者
heat heated:加热的 heating:供暖
 guide guidance:指导名词
person personal:私人的 personally:就个人而言 personality:性格
own owner:主人 ownership:所有权
order orderly:有序的
health healthy:健康的 healthily:健康地 unhealthy:不健康的
sense sensible:明智的 sensitive:敏感的
manage manager:经理 management:管理名词
remind reminder:提醒物
produce product:产品 production:生产名词
store storage:储存名词
sore soreness:疼痛名词
understand understanding:理解力
depend dependent:依赖的 independent:独立的 independently:独立地 independence:独立名词`,6:`locate location:地点 locational:位置的
total totally:完全地 totalize:合计动词
length long:长的 lengthen:加长动词
height high:高的 highly:高度地 heighten:增高动词
influence influential:有影响力的 influentially:有影响地
breathe breath:呼吸名词 breathless:气喘吁吁的 breathlessly:气喘吁吁地
frozen freeze:结冰动词 freezing:极冷的 freezer:冷冻柜
adventure adventurer:冒险家 adventurous:爱冒险的 adventurously:冒险地
poster post:张贴动词 postal:邮政的
woods wood:木材 wooden:木制的
promise promising:有希望的 unpromising:没有希望的 promisingly:有前途地
lifeblood life:生命 blood:血液
tourist tour:旅行名词 tourism:旅游业 touristic:旅游的
attraction attract:吸引动词 attractive:吸引人的 unattractive:不吸引人的 attractively:诱人地
environment environmental:环境的 environmentally:有关环境地 environmentalist:环保人士
scenery scene:场景 scenic:风景优美的
provide provision:供给名词`};
for(const [n,s] of Object.entries(families))for(const line of s.split('\n')){
 const [root,...rest]=line.trim().split(' '),chain=[root,...rest.map(t=>t.replace(':',' · '))].join(' → ');
 for(const t of rest){const [w,z]=t.split(':');add(+n,n,`family-${n}-${w}`,{group:'family'+n,module:'family',prompt:`${root} → ______ （${z}）`,answer:w==='totalize'?[w,'totalise']:[w],explain:chain,hint:'先判断中文要求的词性，注意前缀与后缀。'})}
}
const grades=[['cheap clean cold dark deep fast few great hard light loud low near new quiet rich short smart strong tall thick weak','直接加 -er / -est'],['big fat hot red sad thin wet mad','双写末尾辅音，再加 -er / -est'],['brave close fine large late nice rude safe strange wide wise white','以不发音的 e 结尾，加 -r / -st'],['busy funny dirty dry early easy lucky noisy pretty happy healthy heavy lazy spicy thirsty ugly','辅音字母 + y，改 y 为 i 再加 -er / -est'],['beautiful careful crowded dangerous delicious difficult exciting expensive famous helpful honest tired','前加 more / most'],['bad good little ill many much old well','按讲义记忆整组形式']];
const irregular={bad:'worse worst',good:'better best',little:'less least',ill:'worse worst',many:'more most',much:'more most',old:'older oldest',well:'better best'};
grades.forEach(([list,rule],g)=>list.split(' ').forEach(w=>{
 const pair=[0,1].map(i=>[w+['er','est'][i],w+w.at(-1)+['er','est'][i],w+['r','st'][i],w.slice(0,-1)+['ier','iest'][i],['more ','most '][i]+w,irregular[w]?.split(' ')[i]][g]);
 pair.forEach((a,i)=>add(5,5,`degree-${w}-${i}`,{group:'degree',module:'U5',prompt:`${w}${w==='little'?'（数量少）':w==='old'?'（一般年龄比较）':''} 的${i?'最高级':'比较级'}（按表，不加冠词）`,answer:[a,...(['quiet','loud','common'].includes(w)?[(i?'most ':'more ')+w]:[])],hint:rule,explain:`${w} → ${pair.join(' → ')}。${rule}。`}))
}));
window.TERM={names,unit,grades,families};
})();
