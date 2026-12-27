const assert=require('node:assert/strict');global.window=global;global.localStorage={getItem:()=>null};
for(const f of ['data','modules/catalog','modules/unit3-handout','modules/u2-classroom','content','dialogues','dialogue04','review-mode','ipa-data','modules/term-data','modules/term','modules/smart','modules/time-data','modules/time-coach','modules/time-lab','modules/paper23-data','modules/paper23','modules/tense-repair-data','modules/tense-repair','modules/night','modules/lex-families','modules/lex','modules/answer-guide'])require('./'+f+'.js');
const tf=createTenseRepair({esc:String});const lex=createWordLab({esc:String});
let t=+new Date(2026,11,18,21);Date.now=()=>t;const w=createWatch(REVIEW_DATA,{}),s={history:[],mistakes:{}};assert.equal(w.limit(),1);
createAnswerGuide({questions:REVIEW_DATA.questions,esc:String});
for(let i=0;i<100;i++){const p=w.plan(s,i%4);assert.equal(p.length,8);assert.equal(new Set(p.map(x=>x.id)).size,8);assert.deepEqual(p.map(x=>x.area),[0,0,1,2,3,4,5,6]);assert(p.every(x=>!w.byId.get(x.id).cloze&&!w.byId.get(x.id).openExpression))}
const item=[...w.index.values()].find(x=>x.area===0&&x.q.type==='dictation'&&x.label==='camera'),record=(correct,unsure=false)=>s.history.push({qid:item.q.id,time:t,correct,unsure});const stats=()=>w.stats(s).get(item.key);
record(false);t+=86400000;assert.equal(w.limit(),4);assert(w.plan(s).some(x=>x.key===item.key));record(true,true);assert.equal(stats().days,0);record(true);record(true);assert.equal(stats().days,1);t+=86400000;record(true);assert(!stats().stable);t+=2*86400000;record(true);assert(stats().stable);record(false);assert.equal(stats().reason,'延迟回忆失误');
for(const u of w.units){s.watch.units=[u];const p=w.plan(s);assert(p.every(x=>[u,'动词表','完成时'].includes(w.byId.get(x.id).unit)||w.byId.get(x.id).alsoUnits?.includes(u)));assert.equal(p.length,8)}
console.log('PASS: scope, daily mix, repair, spacing, weekends',w.index.size,new Set([...w.index.values()].map(x=>x.key)).size)

require('./modules/practice-time.js');
const testCards=[...w.index.values()].filter(c=>c.area===4&&c.q.id.endsWith('-0'));
const focus=testCards[0],others=[...new Map(testCards.filter(c=>c.key!==focus.key).map(c=>[c.key,c])).values()].slice(0,4);
function checkPace(sec,correct,count,expected){
 const history=[],rows=[],model={history,mistakes:{},practiceTimes:[{group:'s1',rows}]};
 [focus,...others].slice(0,count).forEach(({q},i)=>{const at=t-86400000+i,ok=i?true:correct;history.push({qid:q.id,time:at,correct:ok});rows.push({id:q.id,i,t:at-10000,at,a:i?10000:sec*1000,f:0,result:ok?'正确':'错误'})});
 const pt=createPracticeTime({state:()=>model,questions:REVIEW_DATA.questions,types:{}}),watch=createWatch(REVIEW_DATA,{cross:pt.cross});
 for(let i=0;i<20;i++){const chosen=watch.plan(model).find(c=>c.area===4);assert.equal(chosen.pace,expected);if(expected){assert.equal(chosen.key,focus.key);assert.notEqual(chosen.id,focus.q.id)}}
 history.push({qid:focus.q.id,time:t,correct:true});assert(!watch.plan(model).some(x=>x.pace));
}
checkPace(3,false,5,'contrast');checkPace(20,false,5,'support');checkPace(20,true,5,'practice');checkPace(3,true,5,undefined);checkPace(3,false,4,undefined);console.log('PASS: adaptive selection uses eligible timed attempts and retires stale signals');

const seeded={history:[],mistakes:{}};tf.seed(seeded);tf.seed(seeded);assert.equal(Object.keys(seeded.mistakes).length,30);assert(!seeded.history.length);assert.equal(tf.qs.length,72);for(const q of tf.qs){assert.equal(Boolean(seeded.mistakes[q.id]),q.kind==='错');assert(q.choices[q.pick]&&q.explain&&q.timeline);if(w.index.has(q.id))assert(!['hard','extra'].includes(q.repair))}console.log('PASS: repair sources, no synthetic attempts, advanced items separated');
