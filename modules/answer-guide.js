// Match expressions only in the context of the prompt. Never use edit distance for marking.
window.createAnswerGuide=({questions,esc,btn})=>{
 const extras=`q0348|show|fair
q0360|loudly
q0378|courageous
q0381|imaginative
q0393|enhance
q0408|target|aim
term-w2-spell-competition|contest
q0438|problem|challenge
q0441|fortunately
q0501|reply
q0516|participate
q0519|suggestions
q0525|concerned|anxious
q0531|quiet
q0612|Please read this story aloud|Read this story aloud, please|Please read aloud this story
q0613|We feel proud of our team|We are so proud of our team|We are very proud of our team
q0614|Please remind me to bring this book|Remind me to bring this book, please|Could you please remind me to bring this book|Can you remind me to bring this book, please
q0618|Please take a deep breath|Take a deep breath, please
q0620|I have finished my homework already
q0642|start|begin
q0643|look after|take care of
q0645|were successful in
q0646|did not manage to|was unable to|could not
q0649|keep|continue|go on
q0650|set a target|set an aim
q0652|am looking forward to
q0655|get on with
q0656|are good at
q0658|fear|be scared of
q0659|rather than
q0661|get ready for
q0663|concentrate on
q0665|be quiet|keep quiet|stay quiet|stay silent|be silent
q0666|when facing|when faced with
q0668|rely on
q0669|good luck|best of luck
unit3-jobs:translate-3|They love their work
unit3-jobs:phrase-6|pictures
unit3-jobs:word-15-spell|practise
unit3-jobs:word-15-listen|practise
unit3-handout-7pages:grammar-9|in order to|so as to
term-smart-5|alert|warn
term-smart-7|a warning message|an alert message|a notification|notifications
term-smart-22|are going to install
term-smart-28|cooked
term-smart-29|has been monitoring
term-smart-36|is checking
term-smart-38|will boil
term-smart-57|raise an alarm|sound the alarm|give an alarm|send out an alarm|set the alarm off|send a warning
term-smart-59|warn|notify
term-smart-60|measures|checks
term-smart-66|sense|identify
term-smart-68|conserves
term-smart-71|power off|shut down
term-smart-76|tells
term-smart-85|noticed
term-smart-87|turns itself off|switches itself off|shuts itself off|automatically shuts down
term-smart-89|have been studying|have studied
tf-9|After I had finished washing the dishes, I went for a walk|After I had done the dishes, I went out for a walk|After I had washed the dishes, I took a walk|After I had done the washing-up, I went for a walk
tf-21|He had hardly gotten home when it started to rain heavily|He had hardly got home when it started raining heavily|He had hardly arrived home when it began raining heavily|He had hardly reached home when it started to rain heavily|He had hardly arrived home when it started raining heavily|He had hardly got home when it began raining heavily|He had hardly got home when it began to pour
tf-22|I had hardly lain down when I went to sleep|I had hardly lain down when I fell fast asleep
tf-61|had lived
paper1223-18|what visitors can see there|what tourists can see at the festival|what people can see at the folk customs festival|what visitors can see at the folk festival
paper1223-19|How beautiful they are|How wonderful they are|What beautiful works these are|What amazing works these are|How lovely these works are|What wonderful works they are
paper1223-21|I am afraid they are not|I am afraid not|I am afraid they are not passed down today
paper1223-22|I am not certain|I am not sure about that|It is hard to say|I do not know|I am not sure whether they will
paper1223-23|What do you need to do to become a police officer|What do you need to do to be a police officer
paper1223-24|Why do you like this career|Why do you like this profession
paper1223-25|What is your hobby, Li Hua
paper1223-26|When did you start to play it|When did you start learning to play the guitar
paper1223-27|How often do you practise the guitar|How often do you practise playing it
paper1223-28|had better keep on practising|had better keep on practising it|had better practise every day|had better not give up
paper1223-29|No, I will not join the school hiking club|No, I will not join you|No, I will not join the hiking club
paper1223-30|I have never been hiking for long distances|I have never been on a long-distance hike|I have never gone on a long hike|I have never gone long-distance hiking
paper1223-31|Why not go on short hikes after school|Shall we go on a short hike after class|How about practising short hikes after school
paper1223-32|When shall we start our first practice|When can we start our training|When shall we start our training
paper1223-33|Shall we start training after finishing our homework|Can we start training after we finish our homework|Shall we practise after finishing our homework
paper1223-58|The Mid-Autumn Festival falls on the fifteenth day of the eighth lunar month|The fifteenth day of the eighth lunar month is the Mid-Autumn Festival|The Mid-Autumn Festival is on the 15th day of the 8th lunar month
paper1223-59|According to the posters on the wall, we should warm up before doing sports|According to the poster on the wall, we should warm up before we exercise|According to the poster on the wall, we should warm up before exercising
paper1223-61|With a history of thousands of years, the Mid-Autumn Festival is a time for family reunions|With a history of thousands of years, the Mid-Autumn Festival is a day for families to get together
paper1223-62|With a common goal, generations of Chinese artists have managed to keep it alive|Generations of Chinese artists have managed to keep it alive with a common goal
01-1|What is wrong with you|What is the matter with you|What is up|Are you OK|Are you all right|What happened|What happened to you|Is anything wrong
01-2|how to deal with stress|how I can reduce stress|how to deal with the stress|how I can deal with stress|how to relax|what I should do|how to reduce my stress
01-3|Shall we study together|Can we study together|How about studying together|Why not study together|Do you want to study with me|Would you like to study together|Why don't we study together
01-4|When can we meet|When should we meet|What time shall we meet|What time can we meet|When do you want to meet|What time should we meet
01-5|Can we meet at the library|How about meeting at the library|What about meeting in the library|Shall we meet in the library|Could we meet at the library|Is it OK to meet in the library
02-1|Did the Palace Museum have a well-designed central axis|Did the designers build the Palace Museum with a well-designed central axis
02-2|Why can't birds land on the roof tiles|Why can't birds land on the roof tiles of the buildings
02-3|Yes, you can|Yes, we can|Yes, of course you can|Of course you can
02-4|How about looking at these carvings to feel ancient Chinese culture|What about looking at these carvings to feel ancient Chinese culture|Let's look at these carvings to feel ancient Chinese culture
02-5|I think it's a pity that we can't visit every hall in one trip|I think that it is a pity that we cannot visit every hall in one trip
03-1|What activities do you do|What do you usually do|What activities do you have
03-3|you do not need to|you needn't|you do not need any special skills
03-4|How often do you get together|How often do you meet each other
04-1|I will visit|I am planning to visit|I would like to visit|I am going to|I am visiting
04-3|by car or by bus|by bus or car|by car or bus
04-4|Not at all|My pleasure|It's my pleasure|No problem|Don't mention it|That's all right
05-1|What did you two argue about|What was the argument about|What did you argue over
05-2|How long have you two been friends
05-3|No, she hasn't apologized yet|No, she has not done so
05-4|Why don't you talk to her calmly|How about talking to her calmly|You could talk to her calmly|You should have a talk with her
05-5|My pleasure|No problem|Don't mention it|I'm glad to help
06-2|Could you please say that again|Can you say that again|Can you repeat that|Could you repeat that, please|Pardon me|I beg your pardon|Sorry, what did you say
06-3|Where can we find them|Where can we get two more|Where can we find two more bottles
06-4|That sounds great|Sounds good|Sounds great|I agree|That is a good idea|Great idea
07-1|What can I do for you|How may I help you|How can I help
07-2|That's all right|That's OK|Never mind|No problem
07-3|It is difficult to choose|It's not easy to choose|It is hard for me to choose
07-4|I will remember them|I will keep your advice in mind|I will remember your advice
07-5|I'm happy to help|I'm happy to help you|Glad to help|I'm always glad to help
08-1|How can we make our neighbourhood greener|What can we do to build a green neighbourhood
08-2|Could you repeat that|Could you say it again|Can you say that again|Sorry, could you repeat that|I beg your pardon
08-3|There is an environmental class|There are classes on the environment
08-4|I'm afraid I can't|I'm sorry, I can't|Sorry, I cannot make it|I'm afraid I can't make it
08-5|When does the class start|When does the class begin|What time does the class begin
09-1|I'm sorry I missed your call|Sorry I missed your call|Sorry for not answering your call|I'm sorry I didn't answer your call
09-4|Could you give us a hand|Can you help us|Could you help us|Would you like to help us
09-5|What a meaningful activity|How meaningful the activity is|How meaningful this activity is
10-1|What's the matter|What's wrong|What happened to you
10-2|What exactly did you do|How did you help him|What did you do to help him
10-3|Is he fine|Is the old man all right|Is the old man OK
10-4|I'd like to help people in need too|I want to help people in need too
10-5|Shall we take a first-aid course together|How about taking a first-aid course together|Why not take a first-aid course together
11-2|What is your mother's favourite kind of music|What kind of music is your mother's favourite
11-4|both kinds of music|both types of music
11-5|When do you listen to music|What time do you usually listen to music
12-1|What are you going to do to look after the plants
12-4|How fast the flowers grow
12-5|Who knows more about plants, Li Ming or Zhang Hua
13-1|What do we need to bring|What should I bring with me|What do I need to bring|What should we prepare
13-2|you do not need any experience|you do not need to have any climbing experience|you do not need to have climbing experience
13-3|Is it too high|Is the climbing wall high|Is the wall very high
13-4|When should we go|What time can we go|What time should we go|When do we go
14-1|What are your plans for this winter holiday|What will you do this winter holiday
14-2|Why must you stay here|Why do you have to stay in Shanghai
14-4|How did you celebrate Chinese New Year last year
14-5|Yes, I'd love to|I'd love to|Sure, I'd love to|I'd like to|Yes, I'd like to
15-1|Is the park in Pudong|Is it in Pudong
15-2|What are we going to do there
15-4|I promise I won't do that again|I promise to stay with the group|I promise I will stay with you
15-5|When should we meet|When shall we meet|What time shall we meet
16-1|Is it good for us|Is playing basketball good for our health|Is exercise good for our health
16-2|How often is the sports meeting held|How often do you hold the sports meeting
16-3|Not at all|Certainly not|No, not at all|No, of course not|No, I wouldn't
16-4|When will we start having the Frisbee class|How soon will the Frisbee class start|When will the Frisbee class begin
16-6|How exciting it is|What an exciting sport|How exciting that is
17-1|What a great idea|What a wonderful idea|What a good idea it is|How great the idea is
17-2|whether we will be able to finish it
17-3|Which one do you prefer|Which would you prefer|Which do you like better
17-4|Don't be nervous|Take it easy|Don't worry about it|You'll be fine
17-5|Could we ask our class teacher for help|Shall we ask our class teacher for help|Can we ask our class teacher to help us
18-1|Yes, I'd like to|Sure, I'd love to|Yes, please|Of course
18-2|What kind of shoes would you choose|Which type of shoes would you choose
18-3|Would you like to decorate them|Do you want to decorate your shoes
18-4|What decorations do you like best|What kind of decorations do you like|What type of decorations do you prefer
18-5|Let's visit the exhibition hall|Let's go to the exhibition hall together|Let's go and find out more
19-2|Are you saving up money now|Are you saving any money now
19-3|How do you spend your pocket money|What do you usually do with your pocket money
19-4|so that I can buy my favorite books|in order that I can buy my favourite books
19-5|What a wonderful plan|What a great plan|How great your plan is|What a good plan it is
20-1|Which club do you want to join|What club would you like to join|Which club would you like to join
20-3|I like the photography club better than the drama club
20-4|I don't think so|I'm afraid I disagree|I'm sorry, but I don't agree with you
20-5|so that we can have the most fun|so that we can enjoy ourselves the most
21-1|What will we do|What shall we do|What are we going to do
21-2|Which one do you prefer|Which do you like better|Which would you prefer
21-4|How often will we`;
 const alternatives=new Map(extras.split('\n').map(l=>{const [id,...answers]=l.split('|');return [/^\d\d-/.test(id)?'d04-'+id:id,answers]}));
 const byId=new Map(questions.map(q=>[q.id,q]));
 const spelling={centre:'center',kilometre:'kilometer',metre:'meter',colour:'color',favourite:'favorite',theatre:'theater',neighbourhood:'neighborhood',programme:'program',enrol:'enroll',practising:'practicing',practised:'practiced',practise:'practice',apologised:'apologized',apologise:'apologize',travelling:'traveling',traveller:'traveler',realise:'realize',organise:'organize','make-up':'makeup','film-makers':'filmmakers'};
 const normal=s=>String(s).normalize('NFKC').toLowerCase().replace(/[‘’ʼ]/g,"'").replace(/[‐‑‒–]/g,'-').replace(/[“”"]/g,'').replace(/[.,!?;:。！？、]+/g,' ').replace(/\s+/g,' ').trim();
 const full={"i'm":'i am',"we're":'we are',"you're":'you are',"they're":'they are',"i've":'i have',"we've":'we have',"you've":'you have',"they've":'they have',"won't":'will not',"can't":'cannot',"shan't":'shall not',"let's":'let us'};
 function canonical(v,q){let s=normal(v);if(q.id==='tf-19')return s;
  if(q.id==='q0621')s=s.replace(/\bhe'd left\b/g,'he had left');
  if(q.id==='tf-21'||q.id==='tf-22'||q.id==='tf-24')s=s.replace(/^(he|i|she)'d hardly /,'$1 had hardly ');
  if(!['spell','dictation'].includes(q.type)){
   s=s.replace(/\b(?:i'm|we're|you're|they're|i've|we've|you've|they've|won't|can't|shan't|let's)\b/g,x=>full[x]).replace(/\b(can) not\b/g,'cannot')
    .replace(/\b(do|does|did|is|are|was|were|has|have|had|would|should|could|must|need|might)n't\b/g,'$1 not')
    .replace(/\b(i|he|she|it|we|you|they|that|there|what)'ll\b/g,'$1 will')
    .replace(/\b(i|he|she|it|we|you|they)'d (?=better\b|hardly\b|already\b|never\b)/g,'$1 had ')
    .replace(/\b(i|he|she|it|we|you|they)'d (?=like\b|love\b|prefer\b|rather\b)/g,'$1 would ')
    .replace(/\b(she|he|it|that|there|what|where|when|how|who)'s (?=a |an |the |your |my |his |her |our |their |wrong\b|all right\b|ok\b|not |good\b|hard\b|difficult\b|great\b|fine\b|easy\b|right\b|very |really |in |at |on )/g,'$1 is ')
    .replace(/\b(he|she|it)'s (?=been\b|already\b|never\b|gone\b|just\b)/g,'$1 has ');
   if(q.openExpression)s=s.replace(/\b(neighbourhood|favourite|apologised|practise|practising|travelling|theatre|colour)\b/g,x=>spelling[x]);
  }
  return s;
 }
 const choiceRules={
  'q0298':[[2],'shown 是常用形式；showed 作过去分词也可接受。'],
  'tf-46':[[2],'两个动作持续重叠，when 和 while 都能引出背景。while 更直接强调并行。注意保留 were doing。'],
  'tf-49':[[2],'两种连接词在这里都能成立。while 更突出两件事同时进行；when 也可以接持续动作。'],
  'tf-45':[[0],'when 和 while 均可引出一段持续时间。这里用 while 更突出两个动作同时进行。']
 };
 for(const [id,[indices,reason]] of Object.entries(choiceRules)){const q=byId.get(id);if(!q)continue;q.alsoCorrect=indices;q.explain=reason;if(q.repair)q.prompt=q.prompt.replace(/（[^）]*）$/,'（两段动作持续重叠，选出能表达这一意思的完整结构）')}
 for(const [id,note] of Object.entries({q0553:'（爸爸买模型送给我）',q0578:'（选现在完成时，强调现在的结果）',q0606:'（用形容词表示担忧的状态）','term-smart-45':'（强调停电时正在安装）','tf-61':'（可概述这段经历，也可从搬离时回看）'})){
  const q=byId.get(id);if(q)q.prompt+=note
 }
 const equivalent={'tf-61':'这里按整段已结束的经历可用 lived；若从 2020 年搬走的时点回看此前的二十年，也可用 had lived。','term-smart-28':'was cooking 强调到家时正在做饭；cooked 可以表示到家时做了饭，视角不同。','term-smart-38':'will have boiled 突出回家之前已经烧好；will boil 表示预期到那时烧开。','q0643':'care for、take care of、look after 在本句都能表示照看。','q0656':'do well in 与 be good at 都可接动名词；主语 We 要用 are。','q0613':'be proud of 和 feel proud of 都可表达自豪；保留题目指定的 proud。','unit3-jobs:word-15-spell':'中文未指定词性：名词为 practice，英式动词为 practise，美式动词为 practice。'};
 const clockOverride={'clock-15-6':'先确定动作先后。要求从 after / before 中选择，不能换成其他连接词。'};
 for(const q of questions){
  if(q.options)continue;
  q.openExpression=q.type==='dialoguefill'||q.type==='translate'||/^q06(?:4[2-9]|[56]\d)$/.test(q.id)||q.id==='tf-9';
  const original=q.answer[0],more=alternatives.get(q.id)||[];
  if(q.type==='dictation')q.answer=[q.audio||original];
  if(q.id==='q0606')q.explain='本题指定描述担忧的状态，用 worried。is worrying about 也可描述正在担忧这个动作。';
  if(['dictation','spell','fill'].includes(q.type)&&!/(英式|美式|英标|美标|名词形式|英美拼写)/.test(q.prompt)){
   for(const [uk,us] of Object.entries(spelling)){
    if(uk==='practise'&&!(q.type==='dictation'||q.id==='unit3-jobs:word-15-spell'||q.answer.includes('practise')))continue;
    const change=original.replace(/[a-z]+(?:-[a-z]+)*/gi,w=>w.toLowerCase()===uk?us:w.toLowerCase()===us?uk:w);
    if(change!==original)more.push(change);
   }
  }
  q.answer=[...new Set([...q.answer,...more])];
  if(equivalent[q.id])q.explain+=' '+equivalent[q.id];
  if(clockOverride[q.id])q.hint=clockOverride[q.id];
 }
 // The climbing dialogue is shared with the themed exercise, although the two views have separate objects.
 for(const item of window.PAPER23?.questions||[]){const original=byId.get(item.id);if(original&&original!==item){item.answer=original.answer;item.openExpression=original.openExpression}}
 function match(q,input){if(q.options)return input===q.answer||!!q.alsoCorrect?.includes(input);
  if(q.count){const parts=input.split(/\s*[;；]\s*/);return parts.length===q.count&&q.answer.some(a=>a.split('; ').every((x,i)=>normal(parts[i])===normal(x)))}
  const u=canonical(input,q);
  if(!u)return false;
  if(q.answer.some(a=>canonical(a,q)===u))return true;
  if(q.id==='tf-21')return /^he had hardly (?:got|gotten|arrived|reached) home when it (?:began|started) (?:raining|to rain) (?:heavily|hard)$/.test(u);
  if(q.id==='tf-9')return /^after i had (?:washed (?:all )?the dishes|done the (?:dishes|washing-up)|finished washing (?:the )?dishes) i (?:went (?:out )?for a walk|took a walk)$/.test(u);
  if(q.id==='paper1223-58')return /^(?:the )?mid-autumn festival (?:is|falls) on the (?:15th|fifteenth) day of the (?:8th|eighth) lunar month$/.test(u);
  if(q.id==='paper1223-59')return /^according to the posters? on the wall we should (?:warm up|do (?:some )?warm-up exercises) before (?:we (?:do sports|exercise|play sports)|doing sports|exercising|playing sports)$/.test(u);
  if(q.id==='paper1223-60')return /^the spring festival is as important to (?:the )?chinese people as christmas (?:is )?to (?:the )?westerners on chinese new year's eve (?:the whole family celebrates?|all the family members celebrate) the arrival of (?:the )?new year by (?:getting|coming) together (?:for a (?:big meal|feast)|to feast|to have a big meal) and (?:setting|letting) off firecrackers$/.test(u);
  return false;
 }
 function compare(q,answer){return `<section class="feedback hw-compare"><h3>这句和参考写法不同，先核对</h3><p>你的作答：${esc(answer)}</p><p>参考：${esc(q.answer[0])}</p><p>${esc(q.originalExplain||q.explain)}</p><p>意思、时态和题目指定的句型都符合吗？如果只是措辞不同，先留待核对，不计错、不增加正确率。</p><div class="chips">${btn('我需要回练','alt-wrong','','light small')}${btn('保留待核对','alt-pending','','light small')}${btn('修改回答','alt-edit','','light small')}</div></section>`}
 function pending(state){const rows=Object.entries(state.openReview||{}).filter(([id])=>byId.has(id));return rows.length?`<section class="panel lesson"><h2>表达待核对 · ${rows.length}</h2><p class="sub">未计入对错。对照要求后可以独立重写。</p>${rows.map(([id,v])=>{const q=byId.get(id);return `<details class="nw-item"><summary>${esc(q.title||q.prompt)}</summary><p>${esc(q.passage?.join(' ')||q.prompt)}</p><p>上次作答：${esc(v)}</p><p>参考：${esc(q.answer[0])}</p><p>${esc(q.originalExplain||q.explain)}</p>${btn('重新练习','single',`data-id="${esc(id)}"`,'light small')}</details>`}).join('')}</section>`:''}
 function choiceNote(q){return q.alsoCorrect?`<p>本题也接受：${q.alsoCorrect.map(i=>esc(q.options[i])).join(' / ')}</p>`:''}
 return {match,compare,pending,choiceNote};
};
