const assert=require('node:assert/strict');global.window=global;global.localStorage={getItem:()=>null};
for(const f of ['data','modules/catalog','modules/unit3-handout','modules/u2-classroom','content','dialogues','dialogue04','review-mode','ipa-data','modules/term-data','modules/term','modules/smart','modules/time-data','modules/time-coach','modules/time-lab','modules/paper23-data','modules/paper23','modules/night','modules/lex-families','modules/lex'])require('./'+f+'.js');
const lex=createWordLab({esc:String});
let t=+new Date(2026,11,18,21);Date.now=()=>t;const w=createWatch(REVIEW_DATA,{}),s={history:[],mistakes:{}};assert.equal(w.limit(),1);
for(let i=0;i<100;i++){const p=w.plan(s,i%4);assert.equal(p.length,8);assert.equal(new Set(p.map(x=>x.id)).size,8);assert.deepEqual(p.map(x=>x.area),[0,0,1,2,3,4,5,6]);assert(p.every(x=>!w.byId.get(x.id).cloze))}
const item=[...w.index.values()].find(x=>x.area===0&&x.q.type==='dictation'&&x.label==='camera'),record=(correct,unsure=false)=>s.history.push({qid:item.q.id,time:t,correct,unsure});const stats=()=>w.stats(s).get(item.key);
record(false);t+=86400000;assert.equal(w.limit(),4);assert(w.plan(s).some(x=>x.key===item.key));record(true,true);assert.equal(stats().days,0);record(true);record(true);assert.equal(stats().days,1);t+=86400000;record(true);assert(!stats().stable);t+=2*86400000;record(true);assert(stats().stable);record(false);assert.equal(stats().reason,'延迟回忆失误');
for(const u of w.units){s.watch.units=[u];const p=w.plan(s);assert(p.every(x=>[u,'动词表','完成时'].includes(w.byId.get(x.id).unit)||w.byId.get(x.id).alsoUnits?.includes(u)));assert.equal(p.length,8)}
console.log('PASS: scope, daily mix, repair, spacing, weekends',w.index.size,new Set([...w.index.values()].map(x=>x.key)).size)

