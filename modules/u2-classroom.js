/* 7AU2 课堂过程知识单：A—F板块与可明确核验的原题题干。 */
(() => {
  const sections = [
    {id:'A',title:'Viewing and Listening',words:[
      ['mind','n.','思想'],['special','adj.','特别的'],['deal','v.','处理'],['fear','n.','害怕；恐惧'],['proud','adj.','骄傲的；自豪的'],['doubt','v.','怀疑'],['weakness','n.','弱点'],['choice','n.','选择'],['talent','n.','天赋'],['belief','n.','信念']
    ],phrases:[['go through changes','经历变化'],['deal with challenge','应对挑战'],['set up a special group','建立一个特殊的小组'],['deal with fear','应对恐惧'],['be proud of herself','对她自己感到自豪']],sentences:[
      ['She will talk about how she deals with fear and what she is proud of.','她将讨论她如何应对恐惧和她为什么感到骄傲。'],
      ['I can take my deep, rough voice as a weakness, or I can take it as a special gift.','我可以把低沉、粗糙的嗓音视为弱点，也可以视为特别的天赋。'],
      ['Everyone can be proud of who they are and speak out without fear.','每个人都可以为自己感到自豪，并勇敢表达。']
    ]},
    {id:'B',title:'Speaking',words:[
      ['heart','n.','心脏；内心'],['difficulty','n.','困难'],['teenager','n.','青少年'],['programme','n.','计划；节目'],['encouraging','adj.','鼓励的；促进的'],['fear','n.','害怕；恐惧'],['hobby','n.','业余爱好'],['tradition','n.','传统'],['around','prep.','在周围'],['alive','adj.','活着的；有活力的']
    ],phrases:[['paper cutting','剪纸'],['face many difficulties','面对许多困难'],['take a lot of time','花费很多时间'],['run her programme','经营她的项目'],['collect money','筹集资金'],['write encouraging stories','写励志故事'],['go after their dreams','追寻他们的梦想'],['to be honest','实话说'],['keep on going','继续坚持'],['keep Chinese traditions alive','使中国传统流传下去']],sentences:[
      ['What makes Zhao Peng keep on with paper cutting when he meets with difficulties?','赵鹏遇到困难时，是什么使他继续坚持剪纸？'],
      ['How do you feel about ...?','你对……有什么感受？'],
      ['What do you like best about ...?','你最喜欢……的哪一点？'],
      ["It’s hard to keep on going when it takes so much time and everyone around is doing something else.",'花费这么多时间、周围的人又都在做别的事时，坚持下去很难。']
    ]},
    {id:'C',title:'Reading',words:[
      ['mascot','n.','吉祥物'],['decide','v.','决定'],['dream','v.','梦想；做梦'],['become','v.','变成'],['final','adj.','最终的'],['through','prep.','凭借；通过'],['sink','v.','下沉（sank, sunk）'],['preparation','n.','准备'],['later','adv.','随后；后来'],['breath','n.','呼吸'],['news','n.','消息'],['crowd','n.','观众；人群'],['funny','adj.','滑稽的'],['chant','v.','反复呼喊'],['costume','n.','服装'],['bright','adj.','明亮的；快活的'],['instead','adv.','代替'],['coach','n.','教练'],['disappointment','n.','失望'],['enter','v.','进入；参加'],['respond','v.','作出反应'],['design','v.','设计'],['ring','v.','回响（rang, rung）'],['competition','n.','比赛'],['chance','n.','机会']
    ],phrases:[['dream of doing','梦想做……'],['enter for','报名参加'],['instead of doing','代替做……'],["go one's way",'如愿进展'],['had better (not) do','最好（不）做'],["It’s all to do with",'与……有关'],['after all','毕竟'],["ring in one's head",'在脑中回响']],sentences:[
      ['But when she saw the word “Mascot” next to her name in the final team list, her heart sank.','她在最终名单上看到自己名字旁的“吉祥物”时，心沉了下去。'],
      ["Things won’t always go your way, but disappointment can be good for you. It’s all to do with how you respond.",'事情不一定如愿，但失望也可能有益；关键在于如何回应。'],
      ['After all, players and mascots perform on the same field, don’t they?','毕竟，球员和吉祥物都在同一片场地上亮相，不是吗？'],
      ['With every disappointment comes a new chance.','每一次失望都可能带来新机会。']
    ]},
    {id:'D',title:'Grammar',words:[['blindly','adv.','盲目地'],['ability','n.','能力'],['necessary','adj.','必要的'],['calm','adj.','冷静的'],['silent','adj.','寂静的'],['height','n.','高度'],['waste','v.','浪费'],['worried','adj.','担忧的']],phrases:[['had better do sth.','最好做某事'],['needn’t do sth.','不必做某事'],['make fun of','取笑'],['keep doing sth.','持续做某事'],['cool down','冷静下来'],['focus on','关注'],['spelling competition','拼写比赛']],sentences:[
      ["He’d better not follow others blindly and make fun of that poor kid again.",'他最好别再盲目跟随别人，取笑那个孩子。'],
      ["You’d better write a diary to cool down.",'你最好写日记，让自己冷静下来。'],
      ["She needn’t focus on how she looks. She should think of what she is good at.",'她不必过分关注外貌，而应该想想自己擅长什么。'],
      ['My friend did better than me in the spelling competition last week.','上周的拼写比赛中，我朋友表现得比我好。']
    ]},
    {id:'E',title:'Writing',words:[['past','adj. / prep.','过去的；经过'],['while','n. / conj.','一会儿；然而'],['firmly','adv.','坚定地']],phrases:[['keep pulling my hair','持续拉扯我的头发'],['get worse','变得更糟'],['after thinking for a while','思考片刻后'],['stop doing that','停止那样做'],['go away','消失']],sentences:[
      ['It is helpful to speak out bravely instead of keeping back our feelings.','勇敢表达而不是压抑感受是有帮助的。']
    ]},
    {id:'F',title:'Project',words:[['forward','adv.','向前；向将来'],['deal','v.','解决'],['pressure','n.','压力'],['mistake','n.','失误'],['failure','n.','失败'],['challenge','n.','挑战'],['chain','n.','链'],['control','v.','控制'],['feeling','n.','感受'],['attractive','adj.','有吸引力的']],phrases:[['deal with','解决'],['fall down','跌倒；失败；倒塌'],['ask for help','寻求帮助'],['focus on','专注于'],['on the top of','在……顶端']],sentences:[
      ['Talk with friends and families about how we feel and ask for help.','与朋友和家人谈谈感受并寻求帮助。'],
      ['You feel it hard to take control of your feelings.','你觉得难以控制自己的情绪。'],
      ["We’d better focus on our progress instead of comparing ourselves with others.",'我们最好关注自己的进步，而不是与别人比较。']
    ]}
  ];
  const sourceName='7AU2 课堂过程知识单.docx（A—F课堂过程知识单、词汇补充练习与F.Revision）';
  const points=[
    'A 视听：deal with fear；take ... as ...；be proud of who they are；面对恐惧与自我接纳。',
    'B 口语：How do you feel about ...? / What do you like best about ...?；keep on going；go after their dreams。',
    'C 阅读：her heart sank 是情绪变化；Things won’t always go your way 与后文回应构成转折；With every disappointment comes a new chance。',
    'C 阅读词形：sink → sank → sunk；ring → rang → rung；instead of 后接名词或动名词；dream of doing。',
    'D 语法：had better (not) + 动词原形；needn’t + 动词原形；不加 to，第三人称也不加 -s。',
    'E 写作：It is helpful to ...；instead of doing；stop doing 与 keep doing 表示不同动作状态。',
    'F 项目：talk with ... about ...；ask for help；take control of；focus on progress instead of comparing ourselves with others。',
    'F 词转：weak → weakness，honest → honestly，deep → deeply，decide → decision，disappoint → disappointed，final → finally。',
    '阅读方法：先定位角色的愿望、挫折、回应与结果；根据上下文推断词义，不凭孤立词判断。',
    '资料说明：本文件没有附标准答案或解析；工作台所收录原题的答案、解析均按句法和语境核验。'
  ];
  const pack={schemaVersion:1,id:'u2-classroom-process',unit:'U2',title:'Unit 2 · A—F课堂过程知识单',sourceName,points,questions:[]};
  const add=(id,skill,type,prompt,answer,explain,section,level=2)=>pack.questions.push({id,skill,type,prompt,answer:[answer],explain,level,locator:`7AU2 课堂过程知识单 · ${section} · 原题语句节选`,sourceNote:'原文件未附标准答案与解析；题干取自原题语句，答案和解析由工作台按语法与上下文核验。'});
  const grammar=[
    ["We would better go to bed earlier.","had","had better 是固定结构，would better 不成立。"],
    ["They'd better not to play computer games all day.","play","had better not 后接动词原形 play，不加 to。"],
    ["You needn't to help me with my homework. I can finish it myself.","help","needn’t 是情态动词结构，后直接接动词原形 help。"],
    ["She needn't goes to the doctor.","go","needn’t 后用动词原形 go，不能加 -s。"]
  ];
  grammar.forEach(([sentence,answer,explain],i)=>add(`grammar-correct-${i+2}`,'grammar','fill',`找出并改正错误词，只填写正确形式：${sentence}`,answer,explain,'Grammar · 纠错第'+(i+2)+'题'));
  const forms=[
    ['Judy answered all the questions with ________ and courage. (honest)','honesty','with 后需要名词；honest → honesty。','B Speaking · 词形第1题'],
    ['We believe that you are ________ with us. Some information you told us is not true. (honest)','dishonest','后句说明信息不真实，故用反义形容词 dishonest。','B Speaking · 词形第2题'],
    ['Doctors kept him ________ on a life-support machine. (live)','alive','keep sb + 形容词，表示保持生命状态，用 alive。','B Speaking · 词形第3题'],
    ['Being a ________ can be both exciting and challenging. (teenage)','teenager','不定冠词 a 后需可数名词单数 teenager。','B Speaking · 词形第4题'],
    ['Did you have any ________ finding the bookstore? (difficult)','difficulty','have difficulty doing sth 是固定搭配。','B Speaking · 词形第5题'],
    ['Instead of ________ at home, she went to the cinema with her sister. (stay)','staying','instead of 中 of 是介词，后接动名词。','C Reading · 词形第5题'],
    ['You had better ________ your homework before you watch TV. (finish)','finish','had better 后接动词原形。','C Reading · 词形第6题'],
    ['She often dreams of ________ around the world. (travel)','travelling','dream of 后接动名词；这里采用资料英式拼写 travelling。','C Reading · 词形第9题'],
    ["You had better ________ out alone at night. It’s dangerous. (not go)",'not go','had better not + 动词原形。','C Reading · 词形第10题'],
    ['This is the ________ round of the speaking competition. (finally)','final','名词 round 前需形容词 final。','C Reading · 词形第12题'],
    ['Although my father pulled me out quickly, I (1) ________ water from then on. (fear)','feared','语段叙述过去经历；fear 作动词，过去式 feared。','F Revision · 语篇填空第1空'],
    ['I told her my story (2) ________. (honest)','honestly','修饰 told 用副词 honestly。','F Revision · 语篇填空第2空'],
    ['Everyone has a (3) ________. (weak)','weakness','冠词 a 后需单数名词 weakness。','F Revision · 语篇填空第3空'],
    ['Her words touched me (4) ________. (deep)','deeply','修饰动词 touched 用副词 deeply。','F Revision · 语篇填空第4空'],
    ['That night, I made a (5) ________: I would join the team! (decide)','decision','make a decision 是固定搭配。','F Revision · 语篇填空第5空'],
    ['I often felt (6) ________ with myself. (disappointment)','disappointed','人感到失望，用 disappointed；disappointing 描述令人失望的事物。','F Revision · 语篇填空第6空'],
    ['Take a deep (7) ________. (breath)','breath','a deep breath 为固定搭配；breathe 是动词。','F Revision · 语篇填空第7空'],
    ['She said in a (8) ________ voice. (firm)','firm','voice 前需要形容词 firm。','F Revision · 语篇填空第8空'],
    ['I learned to enjoy the feeling of being (9) ________ in the water. (alive)','alive','being 后用表语形容词 alive。','F Revision · 语篇填空第9空'],
    ["With my teacher's and my parents' (10) ________ in me, I kept training. (belief)",'belief','所有格后需名词 belief；belief in sb 表示相信某人。','F Revision · 语篇填空第10空'],
    ['(11) ________, I understood a truth. (final)','Finally','句首修饰整个句子，用副词 finally。','F Revision · 语篇填空第11空']
  ];
  forms.forEach(([prompt,answer,explain,locator],i)=>{
    add(`word-form-${i+1}`,'vocab','fill',prompt,answer,explain,locator);
    pack.questions.at(-1).reviewTerm=(prompt.match(/\(([^)]+)\)\s*$/)?.[1]||'').replace(/^not /,'').toLowerCase();
    if(answer==='travelling')pack.questions.at(-1).answer.push('traveling');
  });
  const practiceIndex=[
    ['A 视听','音标拼写、语境选词、反义词、Joe 演讲听力','听力缺原声音频；未自动判分'],
    ['B 口语','词组补全、词形变化、同义表达改写','词形变化5空已纳入专练'],
    ['C 阅读','情绪朗读与翻译、词形变化、两篇语段选词','答案明确的词形变化5空已纳入专练'],
    ['D 阅读拓展','The Burnt Cake Volcano 阅读填表；dream / decide / enter / chant / chance 词典多义','原文保留在用户资料；不以无答案的开放理解题自动判分'],
    ['Grammar','had better / needn’t 纠错、翻译和情境建议','纠错4题已纳入专练；开放表达不自动判分'],
    ['F Revision','From Fear to Victory 语篇词形填空','11空已纳入专练']
  ];
  window.U2_CLASSROOM={sections,points,practiceIndex};
  window.REVIEW_MODULES.push(pack);
})();
