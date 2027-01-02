// 使用独立内存档案验证判题与间隔修复，不修改用户浏览器记录。
const fs=require('fs'),vm=require('vm'),assert=require('assert');
let now=1792630800000;
class Clock extends Date{constructor(...args){super(...(args.length?args:[now]))}static now(){return now}}
const nodes=new Map();const node=s=>{if(!nodes.has(s))nodes.set(s,{innerHTML:'',textContent:'',value:'',style:{},classList:{toggle(){}},scrollIntoView(){},blur(){},click(){},append(){},remove(){},files:[]});return nodes.get(s)};
const ctx={console,Date:Clock,setTimeout:()=>1,clearTimeout(){},Blob,URL,SpeechSynthesisUtterance:function(){},document:{documentElement:{dataset:{}},querySelector:node,querySelectorAll:()=>[],addEventListener(){},body:{append(){}},createElement:()=>node('a')},localStorage:{getItem:()=>null,setItem(){}},window:{scrollTo(){}}};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(__dirname+'/data.js','utf8'),ctx);vm.runInContext(fs.readFileSync(__dirname+'/audio.js','utf8'),ctx);
for(const f of ['modules/catalog.js','modules/unit3-handout.js','modules/u2-classroom.js','content.js','dialogues.js','dialogue04.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),ctx);
vm.runInContext(fs.readFileSync(__dirname+'/review-mode.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(__dirname+'/ipa-data.js','utf8'),ctx);
for(const f of ['modules/term-data.js','modules/term.js','modules/smart.js','modules/time-data.js','modules/time-coach.js','modules/time-lab.js','modules/paper23-data.js','modules/paper23.js','modules/tense-repair-data.js','modules/tense-repair.js','modules/night.js','modules/lex-families.js','modules/lex.js','modules/answer-guide.js','modules/arcade-levels.js','modules/arcade.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),ctx);
let code=fs.readFileSync(__dirname+'/app.js','utf8').replace('// 只暴露只读内容计数',`window.__test={start,submit,action,metric,buildQueue,validState,norm,get state(){return state},get session(){return session},choose(a,e,r,h=false){sel=a;tfChoice=current()?.pick??null;evidence=e;relation=r;hintUsed=h},reset(){state={version:1,history:[],mistakes:{},xp:0,theme:'robot',sound:false,streak:0}}};\n// 只暴露只读内容计数`);
vm.runInContext(fs.readFileSync(__dirname+'/rewards.js','utf8'),ctx);vm.runInContext(code,ctx);const t=ctx.window.__test,D=ctx.window.REVIEW_DATA,Q=D.questions;let checks=0;
const check=(condition,message)=>{assert(condition,message);checks++};
check(Q.length>=650,'题库完整');check(D.verbs.length===103,'原表102项全部保留');check(new Set(Q.map(q=>q.id)).size===Q.length,'题目ID唯一');
for(const entry of ctx.window.REVIEW_MODE.entries.values())for(const word of entry.word.match(/[a-z]+/gi)||[])check(!!ctx.window.REVIEW_IPA[word.toLowerCase()],'复习词条有离线音标：'+word);
check(ctx.window.REVIEW_IPA.read==='/ɹid/','read 原形发音与过去式分开');
const dist=[0,0,0,0];
for(const q of Q){check(q.explain&&q.source&&q.prompt,'每题有题干解析出处');if(q.options){check(q.answer>=0&&q.answer<q.options.length,'选择索引有效');check(new Set(q.options).size===q.options.length,'无重复选项');if(q.options.length===4)dist[q.answer]++}else check(q.answer.length>0&&q.answer.every(a=>a&&a!=='/'),'文本答案有效');if(['reading','dialogue'].includes(q.type))check(q.sentences[q.evidence]&&q.relations[q.relation],'阅读证据索引有效')}
check(dist.every(n=>n>15),'正确选项位置分散');
function answer(q,input,hint=false,reason=true){now+=1000;t.start(q.skill,1,'all','all',[q]);node('#answer').value=input??(q.options?'':q.answer[0]);t.choose(q.options?(input??q.answer):null,reason?q.evidence:0,reason?q.relation:(q.relation+1)%3,hint);t.submit()}
t.reset();
for(const q of Q){answer(q);check(t.state.history.at(-1).correct,'标准答案应被接受：'+q.id)}
check(t.state.history.length===Q.length,'每次作答只保存一次');
const v=Q.find(q=>q.skill==='verbs'&&!q.options);t.reset();answer(v,'clearly-wrong');check(t.state.mistakes[v.id].count===1,'答错自动归档');answer(v,undefined,true);check(t.state.mistakes[v.id].successes===0,'有提示不修复');answer(v);check(t.state.mistakes[v.id].successes===1&&!t.state.mistakes[v.id].resolved,'首次独立通过仅进入间隔复查');answer(v);check(!t.state.mistakes[v.id].resolved,'未到期不能提前修复');now+=86400001;answer(v);check(t.state.mistakes[v.id].resolved,'到期第二次独立正确后修复');
const r=Q.find(q=>q.type==='reading');t.reset();answer(r,undefined,false,false);check(t.state.history[0].correct&&!t.state.history[0].reasonCorrect,'答案与思路分别记录');check(t.state.mistakes[r.id]&&!t.state.mistakes[r.id].resolved,'阅读证据有误也归档');
t.reset();for(const q of Q.filter(q=>q.skill==='grammar').slice(0,5))answer(q);check(t.metric('grammar').ready,'不同题且独立次数足够可用于评估');check(t.metric('grammar').score===100,'评估正确率正确');
t.reset();for(let i=0;i<6;i++)answer(v);check(!t.metric('verbs').ready,'反复刷同一题不能建立能力基线');
t.reset();let mix=t.buildQueue('mixed',12);check(new Set(mix.map(q=>q.skill)).size===7,'混合覆盖七维');check(new Set(mix.map(q=>q.id)).size===12,'混合不重复');check(t.buildQueue('verbs',12,'U1','dictation').length===0,'无匹配筛选返回空');
check(t.norm("You've")!==t.norm('You have'),'不盲目接受未支持表达');check(t.norm("We don’t need to leave now!")===t.norm('We do not need to leave now.'),'缩写和标点规范化');check(!t.validState({version:1,history:[null]}),'损坏备份被拒绝');check(t.validState(t.state),'自身档案可再次导入');
for(const skill of ['verbs','vocab','listening']){t.reset();t.start(skill,12);check(t.session.reviewing&&t.session.review.cards.length===5,'词汇类先复习5个目标词：'+skill);check(t.session.queue.every(q=>t.session.review.cards.some(c=>c.word.toLowerCase()===ctx.window.REVIEW_MODE.term(q))),'本组题只考复习词：'+skill)}
for(const skill of ['grammar','tenses']){t.reset();t.start(skill,12);check(t.session.reviewing&&t.session.review.modules.length===1,'语法类先复习一个专题：'+skill);check(t.session.queue.every(q=>ctx.window.REVIEW_MODE.moduleKey(q)===t.session.review.modules[0].key),'题目与专题一致：'+skill)}
t.reset();t.action('u2-source',{dataset:{skill:'vocab'}});check(t.session.reviewing&&t.session.review.cards.length<=5&&t.session.queue.every(q=>q.source==='module:u2-classroom-process'),'U2课堂单词形直达且先复习');
t.action('u2-source',{dataset:{skill:'grammar'}});check(t.session.reviewing&&t.session.review.modules[0].key==='U2'&&t.session.queue.length===4,'U2课堂单语法纠错直达');
node('#review-confirm').checked=false;t.action('begin-review',{});check(t.session.reviewing,'未确认时不可进入练习');node('#review-confirm').checked=true;t.action('begin-review',{});check(!t.session.reviewing,'确认后进入练习');
const bear=D.verbs.find(v=>v.base==='bear');check(bear.pp==='borne','bear 忍受校正');check(!Q.some(q=>q.prompt.includes('can（')&&q.prompt.includes('过去分词')),'情态动词不生成分词默写');

const dialogue=Q.filter(q=>q.skill==='dialogue');
const extra=Q.filter(q=>q.id.startsWith('term-'));
check(extra.filter(q=>q.group==='degree').length===156,'比较等级');
check(extra.filter(q=>q.module==='smart').length===90,'智能家居');
for(let n=1;n<=6;n++)for(let j=1;j<=10;j++){
 const qs=extra.filter(q=>q.group===`g${n}-${j}`);check(qs.length===10&&qs.every((q,i)=>q.blank===i+1&&q.cloze.split('§').length===11&&q.options[q.answer]&&q.explain.length>20),'语篇、空号、选项、解析完整');
}
check(Q.length-Q.filter(q=>q.repair).length-Q.filter(q=>q.source==='lex7').length-Q.filter(q=>q.paper).length-extra.length-Q.filter(q=>q.clock).length-Q.filter(q=>q.source==='watch-core').length===943+ctx.window.REVIEW_MODULES[1].questions.length+ctx.window.REVIEW_MODULES[2].questions.length&&dialogue.length===162,'保留既有题目并接入U2课堂单与U3七页讲义');
for(const u of ['U1','U2','unit3'])check(dialogue.filter(q=>q.unit===u).length===14,'每单元14题');
for(const c of ctx.window.DIALOGUE_CONTENT.cases){const qs=dialogue.filter(q=>q.caseId===c.id);check(qs.length===(c.count||5)&&new Set(qs.map(q=>q.blank)).size===(c.count||5),'每组原题空位齐全');}
const dq=dialogue.find(q=>q.type==='dialogue');t.reset();answer(dq,undefined,false,false);check(t.state.mistakes[dq.id]&&t.metric('dialogue').score===0,'答案对但关联错不能视为掌握');
t.reset();for(const q of dialogue.filter(q=>q.type==='fill'))for(const a of q.answer)answer(q,a);check(t.metric('dialogue').score===100,'语法填空不要求不存在的证据步骤');
t.action('start',{dataset:{skill:'dialogue',count:'12',type:'fill'}});check(t.session.queue.length===12&&t.session.queue.every(q=>q.type==='fill'),'语法按钮只启动填空题');
t.action('dialogue-case',{dataset:{case:'photo'}});check(t.session.queue.map(q=>q.blank).join(',')==='1,2,3,4,5','真题按五空顺序练习');
const raw=fs.existsSync(__dirname+'/sources/29.txt')?fs.readFileSync(__dirname+'/sources/29.txt','utf8'):null;
for(const q of dialogue.filter(q=>q.caseId==='photo'))check(q.originalExplain&&(!raw||raw.includes(q.originalExplain)),'真题原解析完整保留');
check(node('#app').innerHTML.includes('target-blank'),'当前空位突出显示');

const added=Q.filter(q=>q.source==='dialogue04');
check(added.length===104&&ctx.window.DIALOGUE04.cases.length===21,'押题04正文21篇104空全部录入');
const source04=fs.existsSync(__dirname+'/sources/dialogue04-解析版.txt')?fs.readFileSync(__dirname+'/sources/dialogue04-解析版.txt','utf8'):null;
for(const q of added){
 check(q.originalExplain&&(!source04||source04.includes(q.originalExplain)),'原解析逐字保留：'+q.id);
 check(q.passage.join(' ').includes('['+q.blank+']'),'当前空格存在：'+q.id);
 check(q.answer.every(a=>a.length>2&&!a.includes('/')&&!/[一-龥]/.test(a)),'备选答案展开完整：'+q.id);
 for(const a of q.answer){answer(q,a);check(t.state.history.at(-1).correct,'原参考表达均可接受：'+q.id+' '+a)}
}
for(const stage of ['基础入门','进阶拓展','综合实践']){t.action('dialogue04-stage',{dataset:{stage}});check(t.session.queue.length===8&&t.session.queue.every(q=>q.stage===stage&&q.source==='dialogue04'),'分层入口只抽取本层原题');}
t.action('dialogue-case',{dataset:{case:'d04-16'}});check(t.session.queue.length===6&&t.session.queue.at(-1).blank===6,'六空题不截断');
check(node('#app').innerHTML.includes('target-blank')&&!node('#app').innerHTML.includes('原资料解析 · 原文'),'答前高亮空位但不显示原解析');
t.reset();answer(added[0],'This is not a valid answer');check(t.session.compare&&!t.state.history.length,'开放表达不直接判错');t.action('alt-wrong',{});check(t.state.mistakes[added[0].id]&&!t.state.history.at(-1).correct,'新题错答自动归档');
t.action('selfcheck',{});check(t.state.mistakes[added[0].id].reviewFlag&&!t.state.history.at(-1).correct,'待复核不会伪增正确率');
check(added.some(q=>q.segments.flat().some(s=>s.underline&&s.text.includes('because'))),'原画线原因状语保留');
check(added.find(q=>q.id==='d04-02-1').passage[0].startsWith('Situation:'),'故宫题依解析版补齐情景');
console.log(JSON.stringify({checks,questions:Q.length,answerPositionDistribution:dist,result:'PASS'},null,2));
