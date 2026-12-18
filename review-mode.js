(() => {
  const D = window.REVIEW_DATA;
  const handout = window.U3_HANDOUT;
  const entries = new Map();
  const put = (unit, word, meaning, pos, example = '', note = '') => {
    const key = unit + '|' + String(word).toLowerCase();
    if (!entries.has(key)) entries.set(key, {unit, word, meaning, pos, example, note});
    else {
      const old = entries.get(key);
      if (!old.example && example) old.example = example;
      if (!old.pos && pos) old.pos = pos;
    }
  };
  D.vocab.forEach(v => put(v.unit, v.word, v.meaning, '', v.sentence.replace('___', v.word)));
  D.verbs.forEach(v => {
    put('动词表', v.base, v.meaning, 'v.', `${v.base} → ${v.past} → ${v.pp === '/' ? '无过去分词' : v.pp}`, v.note);
    entries.get('动词表|'+v.base.toLowerCase()).forms=[v.base,v.past,v.pp];
  });
  if (handout) {
    handout.sections.forEach(s => {
      s.words.forEach(([w, m, example]) => put('unit3', w, m, '', example));
      s.phrases.forEach(([w, m]) => put('unit3', w, m, 'phr.'));
    });
    handout.families.forEach(([base, derived, meaning, note]) => {
      put('unit3', base, meaning, '', '', note);
      String(derived).split(/[,，、/]/).map(x => x.trim()).filter(x => /^[a-z-]+$/i.test(x)).forEach(w => put('unit3', w, meaning, '', '', note));
    });
  }
  const u2=window.U2_CLASSROOM;
  if(u2){
    u2.sections.forEach(s=>{
      s.words.forEach(([w,pos,meaning])=>put('U2',w,meaning,pos));
      s.phrases.forEach(([w,meaning])=>put('U2',w,meaning,'phr.'));
    });
    [['honest','adj.','诚实的；honesty n. 诚实；dishonest adj. 不诚实的'],['live','v.','生活；alive adj. 活着的'],['teenage','adj.','青少年的；teenager n. 青少年'],['difficult','adj.','困难的；difficulty n. 困难'],['stay','v.','停留；staying 动名词'],['finish','v.','完成'],['travel','v.','旅行；travelling / traveling 动名词'],['go','v.','去；had better not go'],['weak','adj.','薄弱的；weakness n. 弱点'],['deep','adj. / adv.','深的；deeply adv. 深深地'],['disappointment','n.','失望；disappointed adj. 感到失望的'],['firm','adj.','坚定的；firmly adv. 坚定地'],['final','adj.','最终的；finally adv. 最终'],['finally','adv.','最终；由 final 派生']].forEach(([w,pos,m])=>{const [meaning,...note]=m.split('；');put('U2',w,meaning,pos);const card=entries.get('U2|'+w);card.note=note.join('；');if(w==='live')card.ipa='/lɪv/';});
  }
  const partsOfSpeech = {
    'n.':'language exhibition translation volunteer culture magazine newspaper challenge machine traffic model solution goal progress experience skill mistake roof gardening difficulty umbrella cotton course mind fear radio hobby belief teenager breath crowd advice actor photographer director designer keeper owner studio scene alarm shape line moment event camera practice beauty accessory hairpin scarf comment service fireman artist actress engineer officer role page knowledge education biology training train customer market restaurant pride kilometre centre center greeting method railway address guide guidance art action engine architecture architect entertainment arrival biologist readiness communication freshness simplicity addresser',
    'v.':'improve discuss succeed remind separate accept follow face respond prepare design compete decide disappoint perform serve arrive taste greet trust respect live entertain practise practice act educate communicate train guide know',
    'adj.':'official curious brave creative impossible proud ancient basic weak special honest worried calm silent traditional tasty daily artistic biological fresh exact simple lively wonderful practical active educational central methodical trustworthy respectful ready',
    'adv.':'fluently aloud luckily excitedly instead alone maybe above exactly ever downtown proudly',
    'pron.':'yours everything'
  };
  const posMap = new Map(Object.entries(partsOfSpeech).flatMap(([pos,words])=>words.split(' ').map(w=>[w,pos])));
  for (const entry of entries.values()) if (!entry.pos) entry.pos=posMap.get(entry.word.toLowerCase())||'n. / v.';

  const modules = {
    Starter: {title:'Starter · 基础表达', points:['a / an 看发音，不只看字母；时间介词 on / in / at 各有范围。','Why not + 动词原形；What about + doing 表示建议。'], tips:['先判断句子要表达的意思，再检查冠词、介词和动词形式。'], traps:['a useful tool 的 /j/ 是辅音音素；an honest boy 的 h 不发音。']},
    U1: {title:'Unit 1 · 句子结构与词形', points:['双宾语：give sb sth = give sth to sb；buy sb sth = buy sth for sb。','宾语补足语说明宾语的状态或动作：make me happy；make sb do；ask sb to do。','词形转换要先辨句子所缺的词性，再确定派生形式。'], tips:['画出谓语，辨认“给谁什么”还是“让谁怎样”。'], traps:['experience 表经验不可数，表一次经历可数；progress 不可数。']},
    U2: {title:'Unit 2 · 情态动词与表达', points:['needn’t do = don’t need to do；Must I…? 的否定回答用 needn’t / don’t have to。','had better (not) + 动词原形；mind doing；instead of doing。','as…as 中间用形容词或副词原级。'], tips:['先辨“必须、无需、禁止、建议”哪一种语义，再看结构。'], traps:['mustn’t 是禁止，不等于“不必”；had better 不是过去完成时。']},
    unit3: {title:'unit3 · 物主代词与名词所有格', points:['形容词性物主代词后接名词：my job；名词性物主代词独立使用：The job is mine。','有生命者常用 ’s；规则复数以 s 结尾只加撇号；无生命事物可用 of。','职业语境中注意单复数、主宾格和动词第三人称形式。'], tips:['找被拥有的名词：名词还在，用 my / your；名词被代替，用 mine / yours。'], traps:['its 是“它的”，it’s 是 it is / it has；本阶段不把 its 当常见独立名词性物主代词。']},
    完成时: {title:'时间线 · 一般过去、现在完成、过去完成', points:['一般过去：过去明确时间发生的动作；现在完成：have / has + 过去分词，参照点是现在。','过去完成：had + 过去分词，参照点是过去，动作发生在该过去时间之前。','for + 时间段；since + 时间点或过去时从句。'], tips:['先圈出参照点，再排动作先后，最后检查谓语形式。'], traps:['already / before 不能单独定时态；had 也可能只是 have 的过去式；buy 等瞬间动作不能直接搭配持续时间。']}
  };
  const lexical = new Set(['verbs','vocab','listening']);
  const grammar = new Set(['grammar','tenses']);
  const lookup = (q,word) => entries.get(q.unit+'|'+word)||[...entries.values()].find(e=>e.word.toLowerCase()===word);
  function term(q) {
    if(q.reviewTerm)return q.reviewTerm;
    if (q.skill === 'verbs') {
      const base = String(q.explain || '').split('→')[0].trim().toLowerCase();
      return lookup(q,base) ? base : null;
    }
    if (!lexical.has(q.skill)) return null;
    if (q.type === 'dictation') return String(q.audio || q.answer?.[0]).toLowerCase();
    if (q.type === 'choice') return String(q.options?.[q.answer] || '').toLowerCase();
    if (Array.isArray(q.answer)) {
      const found = q.answer.find(a => lookup(q,String(a).toLowerCase()));
      if (found) return String(found).toLowerCase();
    }
    const match = String(q.explain || '').match(/^([a-z -]+)[：:]/i);
    return match ? match[1].toLowerCase() : null;
  }
  function moduleKey(q) {
    if(q.module)return q.module;
    if (q.skill === 'tenses') return '完成时';
    if (q.skill !== 'grammar') return null;
    return modules[q.unit] ? q.unit : '完成时';
  }
  function select(pool, skill, count, order, history) {
    if (lexical.has(skill)) {
      const ids=new Map(pool.map(q=>[q.id,term(q)])),counts=new Map();for(const h of history){const k=ids.get(h.qid);counts.set(k,(counts.get(k)||0)+1)}
      const keys = [...new Set(pool.filter(q=>ids.get(q.id)&&lookup(q,ids.get(q.id))).map(q=>ids.get(q.id)))];
      if (!keys.length) return null;
      const practiced = k => counts.get(k)||0;
      const indexed = keys.map((k, i) => ({k, i, seen:practiced(k), random:Math.random()}));
      indexed.sort((a,b) => a.seen-b.seen || (order === 'shuffle' ? a.random-b.random : a.i-b.i));
      const chosen = indexed.slice(0,5).map(x => x.k);
      const candidates = pool.filter(q => chosen.includes(term(q)));
      candidates.sort((a,b) => chosen.indexOf(term(a))-chosen.indexOf(term(b)) || a.id.localeCompare(b.id));
      const queue = [];
      for (let round=0; queue.length<count && round<4; round++) {
        for (const k of chosen) {
          const q = candidates.filter(x => term(x) === k)[round];
          if (q && queue.length<count) queue.push(q);
        }
      }
      return {queue, cards:chosen.map(k => lookup(pool.find(q=>term(q)===k),k)), modules:[]};
    }
    if (grammar.has(skill)) {
      const keys = [...new Set(pool.map(moduleKey).filter(Boolean))];
      const byId=new Map(pool.map(q=>[q.id,moduleKey(q)])), totals=new Map();for(const h of history){const k=byId.get(h.qid);totals.set(k,(totals.get(k)||0)+1)}
      if (!keys.length) return null;
      const key = order === 'shuffle' ? keys[Math.floor(Math.random()*keys.length)] : keys.sort((a,b) => (totals.get(a)||0)-(totals.get(b)||0))[0];
      const seen=new Map(); for(const h of history)seen.set(h.qid,(seen.get(h.qid)||0)+1);
      const candidates=pool.filter(q=>moduleKey(q)===key); if(order==='shuffle')candidates.sort(()=>Math.random()-.5);
      return {queue:candidates.sort((a,b)=>(seen.get(a.id)||0)-(seen.get(b.id)||0)).slice(0,count), cards:[], modules:[{key,...modules[key]}]};
    }
    return null;
  }
  function preview(queue) {
    const cards = [...new Set(queue.map(term).filter(k => queue.some(q=>term(q)===k&&lookup(q,k))))].slice(0,5).map(k => lookup(queue.find(q=>term(q)===k),k));
    const keys = [...new Set(queue.map(moduleKey).filter(Boolean))];
    return {cards, modules:keys.map(key => ({key,...modules[key]}))};
  }
  window.REVIEW_MODE = {entries, modules, term, moduleKey, select, preview};
})();
