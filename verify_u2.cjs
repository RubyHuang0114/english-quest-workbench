const fs=require('fs'),vm=require('vm'),assert=require('assert');
const c={window:{},console,localStorage:{getItem(){return null},setItem(){}}};
vm.createContext(c);
for(const f of ['data.js','modules/catalog.js','modules/unit3-handout.js','modules/u2-classroom.js','content.js','ipa-data.js','review-mode.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),c);
const p=c.window.REVIEW_MODULES.find(x=>x.id==='u2-classroom-process'),u=c.window.U2_CLASSROOM,d=c.window.REVIEW_DATA,r=c.window.REVIEW_MODE;
let checks=0;const ok=(condition,message)=>{assert(condition,message);checks++};
ok(p&&c.window.CONTENT_API.validate(p),'课堂单模块符合正式题包接口');
ok(u.sections.map(s=>s.id).join('')==='ABCDEF','A—F六板块齐全');
ok(u.sections.reduce((n,s)=>n+s.words.length,0)===66,'原文件词汇表完整');
ok(u.sections.reduce((n,s)=>n+s.phrases.length,0)===40,'原文件词组表完整');
ok(u.sections.reduce((n,s)=>n+s.sentences.length,0)===19,'重点句完整');
ok(u.practiceIndex.length===6,'后半部分练习目录与纳入范围明确');
ok(p.questions.length===25,'4道纠错与21道词形原题节选');
ok(d.questions.filter(q=>q.source==='module:u2-classroom-process').length===25,'原题进入正式题库');
ok(d.sources.some(s=>s.name===p.sourceName),'资料出处进入资料列表');
ok(d.lessons.some(l=>l.title===p.title&&l.points.length===10),'知识清单接入');
ok(p.questions.every(q=>q.sourceNote.includes('未附标准答案')&&q.locator.includes('原题语句节选')),'原题与工作台解析明确区分');
for(const q of d.questions.filter(q=>q.source==='module:u2-classroom-process'&&q.skill==='vocab')){
  const word=r.term(q),card=r.entries.get('U2|'+word);
  ok(card&&card.unit==='U2','词形题能定位到本组U2复习卡：'+q.id);
  ok((card.word.match(/[a-z]+/gi)||[]).every(w=>c.window.REVIEW_IPA[w.toLowerCase()]),'词形复习卡有离线音标：'+q.id);
}
ok(p.questions.find(q=>q.id==='word-form-8').answer.includes('traveling'),'旅行拼写接受英美变体');
console.log(JSON.stringify({result:'PASS',checks,questions:p.questions.length,sections:u.sections.length}));
