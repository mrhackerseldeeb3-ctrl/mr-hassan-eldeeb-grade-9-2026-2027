// حطي هنا رابط Google Apps Script (الشرح في ملف «اقرأني»)
const SEND_URL="";
const F=[["النحو: المشتقات","nahw.pdf","اسم الفاعل، اسم المفعول، صيغة المبالغة، اسما الزمان والمكان، اسم الآلة."],
["خريطة المشتقات بخط اليد","mushtaqat.jpeg","ملخص المشتقات ومعاها اسم التفضيل."],
["الأثر البعيد (المغزى)","athar.pdf","٩ نصوص بأسئلتها وإجاباتها. القالب: توحي الكلمة بـ… مما يؤكد أن…"],
["تحليل النص الإقناعي","iqnaa.pdf","الفكرة (الرأي)، الحجج والأدلة، أساليب الإقناع العقلي والعاطفي، الخاتمة."],
["التعبير","taabeer.pdf","قوالب البرقية والدعوة والإعلان والرسالة والنص الإقناعي والتقرير واللافتة."],
["تحليل وتذوق النصوص","maps.pdf","خرائط ذهنية: عناصر التحليل الثمانية وعناصر التذوق."],
["نماذج استرشادية بالإجابات","namazig.pdf","كراسة نذاكر للترم الأول ٢٠٢٧."]];
list.innerHTML=F.map(f=>`<details><summary>${f[0]}</summary><p>${f[2]}</p><a class="btn" href="${f[1]}" target="_blank">افتح الملف</a></details>`).join('');
// أول اختيار في كل سؤال هو الصحيح، والترتيب بيتلخبط تلقائي
const A=[["اسم الفاعل من «أخذ»","آخِذ","مأخوذ","أخّاذ"],
["اسم المفعول من «باع»","مَبيع","بائع","بيّاع"],
["أي كلمة صيغة مبالغة؟","صوّام","صائم","مَصوم"],
["«توحي كلمة السياج» بـ","الحماية والصيانة","السعة والانطلاق","الإغراء والجذب"],
["«السماء تبكي» تعبير","مجازي","حقيقي","معلوماتي"],
["السجع يقع في","النثر","الشعر فقط","عناوين الكتب فقط"]];
const B=[["اسم المفعول من «دعا»","مدعوّ","داعٍ","دعّاء"],
["وزن «مَفعَلة» يدل على","المكان فقط","الزمان فقط","المبالغة"],
["ميم اسم الآلة","مكسورة","مفتوحة","مضمومة"],
["اسم الفاعل من غير الثلاثي يبدأ بـ","ميم مضمومة وكسر ما قبل الآخر","ميم مفتوحة","ميم مضمومة وفتح ما قبل الآخر"],
["«مَنارة» في وصف العقل توحي بـ","الإشراق والهداية","الجمود","التبعثر"],
["شاعر «تحية للشباب»","أحمد شوقي","معروف الرصافي","الإمام علي"],
["من الإقناع العقلي","الأرقام والإحصاءات","النداء المؤثر","الصور البلاغية"],
["الجملة الثانية سبب للأولى، العلاقة","تعليل","نتيجة","إجمال بعد تفصيل"],
["البرقية تتميز بـ","الإيجاز الشديد","التفصيل الطويل","كثرة الحوار"],
["من الأسلوب الإنشائي","الأمر","الخبر المؤكد بإنّ","سرد حقيقة"]];
function draw(box,set,now){box.innerHTML='';set.forEach((q,i)=>{const d=document.createElement('div');d.className='q';d.innerHTML=`<b>${i+1}. ${q[0]}</b><p></p>`;
q.slice(1).map((t,j)=>({t,ok:j==0})).sort(()=>Math.random()-.5).forEach(o=>{const b=document.createElement('button');b.textContent=o.t;b.dataset.ok=o.ok?1:'';
b.onclick=()=>{if(d.dataset.done)return;if(now){mark(d,b)}else{d.querySelectorAll('button').forEach(x=>{x.style.outline='';delete x.dataset.sel});b.dataset.sel=1;b.style.outline='3px solid #d9ab4a'}};d.append(b)});box.append(d)})}
function mark(d,b){d.dataset.done=1;d.querySelectorAll('button').forEach(x=>{if(x.dataset.ok)x.className='ok'});if(b&&!b.dataset.ok)b.className='no';d.querySelector('p').textContent=b&&b.dataset.ok?'✅ صح':'❌ خطأ، الإجابة الصحيحة باللون الأخضر'}
const C={
"النحو":[A[0],A[1],A[2],B[0],B[1],B[2],B[3]],
"الأثر البعيد":[A[3],B[4],["«زِمام» في «ملك زمام حياته» توحي بـ","القيادة والسيطرة","الحجب","الندرة"],["«غشاوة» توحي بـ","الحجاب الذي يمنع الرؤية","السعة","الرعاية"],["«قاطرة» توحي بـ","القوة والقيادة","الاستغناء","العبوس"]],
"النص الإقناعي":[B[6],["من الإقناع العاطفي","مخاطبة المشاعر","الأرقام","ربط السبب بالنتيجة"],["خاتمة النص الإقناعي","تأكيد الرأي والدعوة إلى العمل","طرح قضية جديدة","ذكر اسم الكاتب"],["مقدمة النص الإقناعي","تحديد القضية وإعلان الرأي","الدعوة إلى العمل","تلخيص الأدلة"]],
"التعبير":[B[8],["في ختام الدعوة نكتب","الشكر وتوقيع الداعي والتاريخ","حجج وأدلة","رأيًا مخالفًا"],["اللافتة تكون","موجزة في سطر واحد","في عدة فقرات","على شكل حوار"],["تبدأ الرسالة الشخصية بـ","البسملة والتحية","التوقيع","التاريخ فقط"]],
"تذوق النصوص":[A[4],A[5],B[7],B[9],["التضاد","يوضح المعنى ويبرزه","يؤكده بالترادف","يحدث قافية"]]};
let set=[],k=0,s=0,name="";
for(const n in C){const b=document.createElement('button');b.className='card';b.textContent='امتحان '+n;b.onclick=()=>start(n);menu.append(b)}
function start(n){name=n;set=[...C[n]].sort(()=>Math.random()-.5);k=s=0;menu.hidden=true;play.hidden=false;nx.hidden=false;show();quick.scrollIntoView()}
function show(){pt.textContent=`${name}: سؤال ${k+1} من ${set.length}`;draw(q1,[set[k]],true);nx.textContent=k==set.length-1?'اعرض النتيجة':'السؤال التالي'}
function step(){const d=q1.firstChild;if(!d.dataset.done){d.querySelector('p').textContent='اختار إجابة الأول';return}
if(d.querySelector('.ok')&&!d.querySelector('.no'))s++;if(++k<set.length)return show();
pt.textContent=`خلصت! درجتك ${s} من ${set.length}`;q1.innerHTML='';const b=document.createElement('button');b.textContent='حاول تاني';b.onclick=()=>start(name);q1.append(b);nx.hidden=true}
function back(){menu.hidden=false;play.hidden=true}
function openExam(on){make();ex.hidden=!on;go.hidden=on;exam.scrollIntoView()}
function theme(t){const r=document.documentElement;r.dataset.t=t||(r.dataset.t=='dark'?'light':'dark');try{localStorage.t=r.dataset.t}catch(e){}}
let saved;try{saved=localStorage.t}catch(e){}theme(saved||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
function make(){draw(q2,B,false);score.textContent=''}
function grade(){const all=[...q2.children];if(all.some(d=>!d.querySelector('[data-sel]'))){score.textContent='لسه فيه أسئلة من غير إجابة';return}
let s=0;all.forEach(d=>{const b=d.querySelector('[data-sel]');if(b.dataset.ok)s++;b.style.outline='';mark(d,b)});score.textContent=`درجتك ${s} من ${all.length}`}
async function send(){const t=msg.value.trim();if(!t){st.textContent='اكتب رسالتك الأول';return}
if(!SEND_URL){st.textContent='الإرسال المجهول لسه متفعّلش. استخدم واتساب دلوقتي.';return}
try{await fetch(SEND_URL,{method:'POST',mode:'no-cors',body:t});msg.value='';st.textContent='رسالتك اتبعتت للمستر'}catch(e){st.textContent='الرسالة ما اتبعتتش، اتأكد من النت وجرّب تاني'}}
function wa(){const t=msg.value.trim();if(t)open('https://wa.me/201009474229?text='+encodeURIComponent(t))}
make();