/* ---- Owner configuration (edit before sharing) ---- */
const CFG={ownerEmail:"",endpoint:"",song:{title:"Add song title",artist:"Add artist",link:"",why:"Add why this song matters to you."}};
const PASS="2022";
const ACTS=[
{id:"breakfast",n:"01",t:"Start somewhere familiar",d:"Have breakfast at your favourite spot.",q:"How did you enjoy starting your day?"},
{id:"song",n:"02",t:"A soundtrack to your day",d:"Play your favourite morning or night song on your way.",q:"What does this song mean to you?"},
{id:"care",n:"03",t:"Take care of yourself",d:"Take yourself on a self-care trip.",q:"What does taking care of yourself look like to you?"},
{id:"hobby",n:"04",t:"Try something new",d:"Learn a new hobby.",q:"Would you try this again?"},
{id:"journal",n:"05",t:"Pause and reflect",d:"Take a little time to journal your thoughts.",q:"What did you notice when you slowed down?"},
{id:"lens",n:"06",t:"A moment through my eyes",d:"Capture a moment today when you felt most like me.",q:"Why did this moment remind you of me?",req:1}];
const SURP={a:{l:"Surprise A",t:"An evening of laughter",d:"Attend a stand-up comedy show. Example: Comedy Pod.",r:"Make the arrangements that work for your date and location."},b:{l:"Surprise B",t:"Something to grow",d:"Plant or make a terrarium. Example: Bonne Cafe &amp; Garden.",r:"Create something living, carefully and creatively."}};
const RULES=["No changing the other person’s chosen activities without a good reason.","No judging or comparing the experiences.","Take at least five photographs throughout the day.","Try to understand the reasoning behind each choice.","Don’t reveal the entire itinerary beforehand."];
const STAGES=["The Invitation","My World","Your World","The Reflection","The Exchange","The Keepsake"];
const CATS=["Place","Activity","Treat","Reflection","Surprise"];
const WLETTER=[["w1","What do you hope I’ll discover about you?"],["w2","What part of your life might surprise me?"],["w3","What do you enjoy that I might not immediately understand?"],["w4","What would you like me to remember?"]];
const JR=[["j1","My proudest achievement so far"],["j2","A moment that changed me"],["j3","Something I learned from our journey"],["j4","Something I want to experience next"],["j5","A message to my future self"]];
const EX=[["A","Experiencing each other",["What surprised you most about my way of celebrating?","What did you understand about me that you didn’t understand before?","Which activity felt most unlike you?","Which activity would you actually adopt for yourself?","What did you appreciate about experiencing my perspective?","What part of my day would you like to experience with me rather than alone?"]],["B","Looking back",["What was most memorable?","Did the experience change how you think about celebrating achievements?","Was there something you expected to dislike but ended up appreciating?","What did the experience teach you about differences?"]],["C","Looking ahead",["What would you like us to experience together?","Is there a tradition worth repeating?","What should the next chapter look like?"]]];
const KEY="tye-v1";
let S={authed:false,stage:0,max:0,name:"",opened:false,act:{},revealed:false,photos:[],items:[],letter:{},versions:[],journal:{},notes:{},final:null,editing:null,preview:false,msg:""};
try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){S.msg="Storage is full. Remove a photo to keep saving."}}
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const A=id=>S.act[id]||(S.act[id]={});
const done=()=>ACTS.every(a=>A(a.id).done);
function go(n){S.stage=n;S.max=Math.max(S.max,n);save();render();scrollTo(0,0)}
function nav(){return `<nav><ol>${STAGES.map((s,i)=>`<li class="${i<S.max?"done":""} ${i==S.stage?"cur":""}"><button data-go="${i}">${s}</button></li>`).join("")}</ol></nav>`}
function fld(path,label,val,ta){const f=ta?`<textarea data-k="${path}">${esc(val)}</textarea>`:`<input data-k="${path}" value="${esc(val)}">`;return `<label>${label}${f}</label>`}
function setK(path,v){const p=path.split(".");let o=S;for(let i=0;i<p.length-1;i++)o=o[p[i]]=o[p[i]]||{};o[p.at(-1)]=v;save()}

function gate(){return `<main class="gate"><div><svg class="eye" viewBox="0 0 220 120" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" role="img" aria-label="A simple sketched eye"><path d="M10 62 Q110 -4 210 62"/><path d="M12 64 Q108 0 208 60" opacity=".45"/><path d="M10 62 Q110 122 210 62"/><path d="M14 60 Q112 118 206 64" opacity=".45"/><circle cx="110" cy="62" r="27"/><circle cx="111" cy="61" r="25.5" opacity=".45"/><circle cx="110" cy="62" r="10" fill="currentColor"/><circle cx="116" cy="55" r="3.2" fill="var(--ivory)" stroke="none"/><g stroke="var(--gold)" stroke-width="1.2"><path d="M110 40 V48"/><path d="M110 76 V84"/><path d="M89 62 H97"/><path d="M123 62 H131"/><path d="M95 47 L100 52"/><path d="M125 47 L120 52"/><path d="M95 77 L100 72"/><path d="M125 77 L120 72"/></g><path d="M62 36.6 L54 25"/><path d="M86 30.9 L82 18"/><path d="M110 29 V16"/><path d="M134 30.9 L138 18"/><path d="M158 36.6 L166 25"/></svg><h1 class="ar">من عيوني</h1><p class="muted" style="margin:0 auto 1.5rem">An invitation to experience the little things that make us who we are.</p>
<form id="gf"><label id="pl">Four-digit code</label><div class="pins ${S.gerr?"shake":""}" role="group" aria-labelledby="pl">${[0,1,2,3].map(i=>`<input class="pb" inputmode="numeric" maxlength="1" autocomplete="off" aria-label="Digit ${i+1}" data-pb="${i}">`).join("")}</div>${S.gerr?`<div class="pop" role="alert"><b>${esc(S.gerr)}</b>${S.hint?"<br>Hint: Remember when it all started.":""}</div>`:""}<button class="p">Enter</button></form></div></main>`}

function intro(){return `<h2>An invitation</h2>
${S.opened?`<div class="letter"><p>Some achievements deserve more than a simple congratulations.</p><p>We’ve spent time growing, learning, challenging ourselves, pursuing ideas, and reaching milestones. Some of these achievements are still works in progress, some are personal, and some are difficult to measure. But I think the journey itself deserves to be celebrated.</p><p>So, instead of celebrating together in the usual way, I thought it would be interesting to exchange perspectives.</p><p>For one day, I’d like you to experience how I celebrate, what I enjoy, what makes me happy, and the little things that make up my world. And in return, I’ll do the same for you.</p><p>This isn’t about liking everything the other person likes. It’s about being curious enough to understand why they do.</p><p>No expectations of perfection. Just an opportunity to experience something different, appreciate the little things, and perhaps understand each other a little better.</p><p>Welcome to my perspective.</p></div>
<div class="card" style="margin-top:1.5rem">${fld("name","Your name",S.name)}<button class="p" data-go="1">Begin with my world</button></div>`
:`<button class="env" data-open aria-label="Open the letter"><i class="f ft"></i><i class="f fl"></i><i class="f fr"></i><i class="f fb"></i><i class="paper"></i></button><p class="muted" style="text-align:center">Tap the envelope.</p>`}<div style="text-align:center;margin-top:1.5rem"><button class="s" data-lock>Fold the letter and go home</button></div>`}

function rules(){return `<h2>A few gentle rules</h2><ul style="padding-left:1.2rem;max-width:62ch">${RULES.map(r=>`<li style="margin-bottom:.5rem">${r}</li>`).join("")}</ul><div class="card"><label style="display:flex;align-items:flex-start;gap:.6rem;opacity:1"><input type="checkbox" data-ack ${S.ackChk?"checked":""} style="width:auto;margin:.35rem 0 0"><span>I acknowledge the spirit of the experience.</span></label><button class="p" data-ackgo ${S.ackChk?"":"disabled"} style="margin-top:1rem">Continue to my world</button></div>`}
function world(){if(!S.ack)return rules();
return `<h2>My world</h2><p>Six stops, in any order. Mark each one when you’ve done it.</p>
${ACTS.map(a=>{const s=A(a.id);return `<section class="card ${s.done?"done":""}"><div class="row sp"><h3>${a.n} · ${a.t}</h3>${s.done?'<span class="tag g">Completed</span>':a.req?'<span class="tag">Required</span>':""}</div><p>${a.d}</p>
${a.id=="song"?`<div class="note"><b>${esc(CFG.song.title)}</b>, ${esc(CFG.song.artist)}${CFG.song.link?` · <a href="${esc(CFG.song.link)}" target="_blank" rel="noopener">Listen</a>`:""}<br>${esc(CFG.song.why)}</div>`:""}
${fld(`act.${a.id}.note`,a.q,s.note,1)}
<div class="row"><button class="${s.done?"":"p"} s" data-done="${a.id}">${s.done?"Reopen":"Mark completed"}</button>${a.id=="lens"?'<button class="s" data-go="1.5">Add the photograph below</button>':""}</div>
${s.done?`<label>Would you normally choose this?<select data-k="act.${a.id}.choice"><option value="">Skip</option>${["Absolutely.","Maybe.","Probably not, but I enjoyed it."].map(o=>`<option ${s.choice==o?"selected":""}>${o}</option>`).join("")}</select></label>`:""}</section>`}).join("")}
<h3 style="margin-top:2rem">Something unexpected</h3><p>Choose the surprise card assigned to you, then reveal it when you reach this part of the day.</p>
${["a","b"].map(k=>{const x=SURP[k],on=(S.rev||{})[k];return `<div class="card surprise"><span class="tag">${x.l}</span>${on?`<h3 style="margin-top:.6rem">${x.t}</h3><p style="margin:0 auto 1rem">${x.d}</p><div class="note">Your surprise: ${x.t}. ${x.r}</div>`:`<p class="muted" style="margin:.8rem auto 1rem">Sealed</p><button class="p" data-reveal="${k}" ${done()?"":"disabled"}>Reveal this surprise</button>`}</div>`}).join("")}
${done()?"":'<p class="muted">The cards unlock once all six stops are completed.</p>'}
${Object.keys(S.rev||{}).length?`<div class="card"><label>Which surprise did you experience?<select data-k="act.surprise.which"><option value="">Select one</option>${["Surprise A","Surprise B"].map(o=>`<option ${A("surprise").which==o?"selected":""}>${o}</option>`).join("")}</select></label>${fld("act.surprise.note","What made this surprise feel like something I would choose for you?",A("surprise").note,1)}</div>`:""}
<h2 id="photos" style="margin-top:2.5rem">Moments Through My Lens</h2><p>Capture at least five photographs throughout the day. Add a caption to each one.</p>
<div class="row" style="margin-bottom:1rem"><label class="muted">Choose or take a photo<input type="file" accept="image/jpeg,image/png,image/webp" capture="environment" data-up></label></div>
${S.perr?`<p class="err" role="alert">${esc(S.perr)}</p>`:""}
<div class="grid">${S.photos.map((p,i)=>`<div class="ph ${p.special?"sp2":""}"><img src="${p.src}" alt="${esc(p.cap||"Photograph")}">${p.special?'<span class="tag" style="margin-top:.5rem">Felt most like me</span>':""}
${fld(`photos.${i}.cap`,"Caption",p.cap)}${fld(`photos.${i}.loc`,"Place and time (optional)",p.loc)}${fld(`photos.${i}.why`,p.special?"A moment today when you felt most like me — why?":"Why it matters",p.why,1)}
<div class="row"><button class="s" data-mv="${i},-1" aria-label="Move earlier">↑</button><button class="s" data-mv="${i},1" aria-label="Move later">↓</button><button class="s" data-sp="${i}">${p.special?"Unmark":"Felt most like me"}</button><button class="s" data-rm="${i}">Delete</button></div></div>`).join("")}</div>
<p class="muted">${S.photos.length} photographs added · 5 required${S.photos.some(p=>p.special)?"":" · special photograph not chosen"}</p>
<button class="p" data-go="2">Continue to your world</button>`}

function plan(){const e=S.editing,it=e!=null?S.items[e]||{}:{};const cur=S.versions.at(-1);const dirty=!cur||JSON.stringify([S.items,S.letter])!==cur.snap;
const form=S.formOpen||e!=null;
return `<h2>Your world</h2><p>Build the day you’d plan for yourself. Add as many stops as you like.</p>
<div class="card"><h3>${e!=null?"Edit stop":"New stop"}</h3><form id="itf">
<label>Title<input name="title" required value="${esc(it.title)}"></label>
<label>Category<select name="cat">${CATS.map(c=>`<option ${it.cat==c?"selected":""}>${c}</option>`).join("")}</select></label>
<label>Description<textarea name="desc">${esc(it.desc)}</textarea></label>
<label>Why you chose it<textarea name="why">${esc(it.why)}</textarea></label>
<label>Suggested timing<input name="when" value="${esc(it.when)}"></label>
<label>Reference link<input name="link" type="url" value="${esc(it.link)}"></label>
<label>Photograph (optional)<input name="img" type="file" accept="image/*"></label>
<label>Visibility<select name="vis"><option value="open" ${it.vis!="closed"?"selected":""}>Open: visible to you in the plan</option><option value="closed" ${it.vis=="closed"?"selected":""}>Closed: stays sealed until the day</option></select></label>
<div class="row"><button class="p">${e!=null?"Save changes":"Add to plan"}</button>${e!=null?'<button type="button" data-cancel>Cancel</button>':""}</div></form></div>
<div class="row sp"><h3>Your itinerary (${S.items.length})</h3><button class="s" data-pv>${S.preview?"Back to editing":"Preview"}</button></div>
${S.items.map((x,i)=>`<div class="card"><div class="row sp"><b>${esc(x.title)}</b><span><span class="tag">${x.cat}</span> <span class="tag ${x.vis=="closed"?"":"g"}">${x.vis=="closed"?"Closed":"Open"}</span></span></div>
${x.vis=="closed"&&S.preview?'<p class="muted">Sealed until the day.</p>':`${x.when?`<p class="muted">${esc(x.when)}</p>`:""}<p>${esc(x.desc)}</p>${x.why?`<p class="muted">Why: ${esc(x.why)}</p>`:""}${x.link?`<a href="${esc(x.link)}" target="_blank" rel="noopener">Reference</a>`:""}${x.img?`<img src="${x.img}" alt="" style="max-width:200px;display:block;margin-top:.5rem">`:""}`}
${S.preview?"":`<div class="row"><button class="s" data-pm="${i},-1">↑</button><button class="s" data-pm="${i},1">↓</button><button class="s" data-ed="${i}">Edit</button><button class="s" data-del="${i}">Delete</button></div>`}</div>`).join("")||'<p class="muted">Nothing here yet. Add your first stop above.</p>'}
<h3 style="margin-top:2rem">A letter to go with it</h3>${WLETTER.map(([k,q])=>fld("letter."+k,q,S.letter[k],1)).join("")}
<p class="muted">This plan goes into your final PDF.</p>
<button data-go="3">Continue to the reflection</button>`}

function refl(){return `<h2>The reflection</h2><p>Write slowly. Everything saves as you type.</p>${JR.map(([k,q])=>`<h3>${q}</h3><textarea style="min-height:10em" data-k="journal.${k}" aria-label="${q}">${esc(S.journal[k])}</textarea>`).join("")}<button class="p" data-go="4">Continue to the exchange</button>`}

function exch(){return `<h2>The exchange</h2><div class="note">These are prompts for when we meet. Jot a note if something comes to mind, or leave them blank.</div>${EX.map(([p,t,qs])=>`<h3>${t}</h3>${qs.map((q,i)=>`<label>${q}<textarea data-k="notes.${p+i}">${esc(S.notes[p+i])}</textarea></label>`).join("")}`).join("")}<button class="p" data-go="5">Continue to the keepsake</button>`}

let VIDS=[];
const fn=()=>`Through-Your-Eyes_${(S.name||'experience').replace(/[^\w\u0600-\u06FF-]+/g,'-')}_${new Date().toISOString().slice(0,10)}.pdf`;
const loadImg=s=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
const dB=u=>{const b=atob(u.split(',')[1]);return new Blob([Uint8Array.from(b,c=>c.charCodeAt(0))],{type:'image/jpeg'})};
const probs=()=>{const p=[];if(!S.name)p.push('Add your name.');if(ACTS.some(a=>!A(a.id).done))p.push('Complete all six activities.');if(S.photos.filter(x=>x.cap).length<5)p.push('Add five photographs, each with a caption.');const sp=S.photos.find(x=>x.special);if(!sp||!sp.why)p.push('Mark and explain your “felt most like me” photograph.');if(!S.items.length)p.push('Add at least one stop to your celebration plan.');if(JR.some(([k])=>!S.journal[k]))p.push('Answer all five reflection prompts.');if(!S.overall)p.push('Write your final description of the overall experience.');return p};
async function buildPDF(ts){
if(!window.jspdf)throw new Error('The PDF library did not load. Check your connection and try again.');
await Promise.all(['500 40px "Cormorant Garamond"','400 20px Inter','400 30px "Noto Naskh Arabic"'].map(f=>document.fonts.load(f,'م Aa')));
const W=1240,H=1754,M=110,CW=W-2*M,pg=[],SF='"Cormorant Garamond",serif',IF='Inter,sans-serif';let c,x,y;
const np=()=>{c=document.createElement('canvas');c.width=W;c.height=H;x=c.getContext('2d');x.fillStyle='#F8F6F1';x.fillRect(0,0,W,H);y=M;pg.push(c)};
const AR=t=>/[\u0600-\u06FF]/.test(t);
const txt=(t,s,fam,w,col,gap,L=M,Wd=CW)=>{const lh=s*1.5;for(const para of String(t||'').split('\n')){const rtl=AR(para);let line='';const out=l=>{if(y+lh>H-M)np();x.font=`${w} ${s}px ${fam}`;x.fillStyle=col;x.direction=rtl?'rtl':'ltr';x.textAlign=rtl?'right':'left';x.fillText(l,rtl?L+Wd:L,y+s);y+=lh};x.font=`${w} ${s}px ${fam}`;for(const wd of para.split(' ')){const t2=line?line+' '+wd:wd;if(line&&x.measureText(t2).width>Wd){out(line);line=wd}else line=t2}out(line)}y+=gap??10};
const H1=t=>{if(y+160>H-M)np();txt(t,54,SF,500,'#403A36',8)};
const H2=t=>{if(y+110>H-M)np();y+=22;txt(t,34,SF,600,'#8c7653',4)};
const P=t=>txt(t,24,IF,400,'#403A36',14);
const Q=(q,a)=>{if(!a)return;txt(q,19,IF,500,'#857a72',0);P(a)};
const ctr=(t,s,fam,col,adv)=>{x.font=`400 ${s}px ${fam}`;x.fillStyle=col;x.textAlign='center';x.direction=AR(t)?'rtl':'ltr';x.fillText(t,W/2,y+s);y+=adv};
np();y=360;
ctr('من عيوني',120,'"Noto Naskh Arabic",serif','#403A36',190);
ctr('Through Your Eyes',82,SF,'#403A36',130);ctr('A day, through my eyes.',40,SF,'#8c7653',150);
x.fillStyle='#B49A72';x.fillRect(W/2-60,y,120,2);y+=70;
ctr(S.name,38,IF,'#403A36',70);ctr(new Date(ts).toLocaleString(),24,IF,'#857a72',50);
np();H1('The activities');
ACTS.forEach(a=>{const s=A(a.id);H2(`${a.n} · ${a.t}`);P(a.d+(s.done?'  (Completed)':'  (Not completed)'));Q(a.q,s.note);Q('Would you normally choose this?',s.choice)});
const rv=Object.keys(S.rev||{});if(rv.length){H2('Something unexpected');rv.forEach(k=>P(`${SURP[k].l}: ${SURP[k].t}. ${SURP[k].d.replace(/&amp;/g,'&')}`));Q('Which surprise did you experience?',A('surprise').which);Q('What made this surprise feel like something I would choose for you?',A('surprise').note)}
np();H1('Moments Through My Lens');
const gw=(CW-40)/2;
for(let i=0;i<S.photos.length;i+=2){const pr=await Promise.all([S.photos[i],S.photos[i+1]].filter(Boolean).map(async p=>({p,im:await loadImg(p.src)})));const hs=pr.map(o=>o.im?gw*o.im.height/o.im.width:0);if(y+Math.max(...hs)+300>H-M)np();const y0=y;let my=y0;pr.forEach((o,k)=>{const px=M+k*(gw+40);if(o.im)x.drawImage(o.im,px,y0,gw,hs[k]);y=y0+hs[k]+16;if(o.p.special)txt('Felt most like me',18,IF,500,'#8c7653',0,px,gw);txt(o.p.cap,24,IF,500,'#403A36',0,px,gw);txt([o.p.loc,o.p.why].filter(Boolean).join('\n'),20,IF,400,'#857a72',0,px,gw);my=Math.max(my,y)});y=my+36}
np();H1('A day, through my eyes.');Q('Favourite moments',S.fav);Q('Personal observations',S.obs);Q('The overall experience',S.overall);if(VIDS.length)Q('Videos, sent separately',VIDS.map(v=>v.name).join(', '));
H1('The reflection');JR.forEach(([k,q])=>Q(q,S.journal[k]));
np();H1('My celebration plan for you');S.items.forEach((it,i)=>{H2(`${i+1}. ${it.title}`);P(`${it.cat} · ${it.vis=='closed'?'Closed':'Open'}${it.when?' · '+it.when:''}`);Q('Description',it.desc);Q('Why I chose it',it.why);Q('Link',it.link)});
WLETTER.forEach(([k,q])=>Q(q,S.letter[k]));
if(Object.values(S.notes).some(Boolean)){np();H1('Discussion notes');EX.forEach(([p,t,qs])=>qs.forEach((q,i)=>Q(q,S.notes[p+i])))}
pg.forEach((cv,i)=>{if(!i)return;const g=cv.getContext('2d');g.font='400 18px Inter,sans-serif';g.fillStyle='#9a8f86';g.textAlign='center';g.direction='ltr';g.fillText(`Through Your Eyes | ${i+1}/${pg.length}`,W/2,H-50)});
const {jsPDF}=window.jspdf;const pdf=new jsPDF({unit:'pt',format:'a4',compress:true});
pg.forEach((cv,i)=>{if(i)pdf.addPage();pdf.addImage(cv.toDataURL('image/jpeg',.85),'JPEG',0,0,595.28,841.89)});
return pdf.output('blob')}
async function saveBlob(b,n){if(window.claude){const d=await claude.use('downloads');if(!d)return false;try{await d.save({filename:n,data:b});return true}catch(e){return false}}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();a.remove();return true}
async function submit(){S.msg='';S.busy=1;render();
try{S.sid=S.sid||'TYE-'+Date.now().toString(36).toUpperCase();const ts=Date.now(),name=fn(),blob=await buildPDF(ts);let dl='not sent';
if(CFG.endpoint){try{const f=new FormData();f.append('name',S.name);f.append('submitted_at',new Date(ts).toISOString());f.append('id',S.sid);f.append('report',blob,name);S.photos.forEach((p,i)=>f.append('photo'+(i+1),dB(p.src),'photo'+(i+1)+'.jpg'));const r=await fetch(CFG.endpoint,{method:'POST',body:f});dl=r.ok?'delivered':'failed ('+r.status+')'}catch(e){dl='failed'}}
if(!(await saveBlob(blob,name))){S.msg='The PDF wasn’t saved. Nothing was lost, so you can try again.';S.busy=0;render();return}
S.final={id:S.sid,ts,delivery:dl,file:name};S.busy=0;save();render();scrollTo(0,0)}
catch(e){S.msg='The report couldn’t be built: '+e.message;S.busy=0;render()}}
async function exportPDF(){try{if(!(await saveBlob(await buildPDF(S.final.ts),S.final.file))){S.msg='The PDF wasn’t saved.';render()}}catch(e){S.msg=e.message;render()}}
async function sharePDF(){try{const b=await buildPDF(S.final.ts),f=new File([b],S.final.file,{type:'application/pdf'}),files=[f,...VIDS];if(navigator.canShare&&navigator.canShare({files}))await navigator.share({files,title:'Through Your Eyes | '+S.name});else{S.msg='Sharing files isn’t available here. Use Download and send the PDF yourself.';render()}}catch(e){if(e.name!=='AbortError'){S.msg='Sharing didn’t go through. Use Download instead.';render()}}}
function fin(){const f=S.final,m=CFG.ownerEmail;return `<h2>Your perspective has been captured.</h2><div class='letter'><p>Every photograph, thought, activity, and little detail has become part of this experience.</p><p>Thank you for taking the time to step into my world. I’m looking forward to sharing yours.</p><p>Until we meet, these are two perspectives worth remembering.</p></div><div class='card' style='margin-top:1.5rem'><p><b>${esc(f.file)}</b><br><span class='muted'>Completed ${new Date(f.ts).toLocaleString()}</span></p><p>${f.delivery=='delivered'?'Your report was delivered. ':''}When you’re ready to discuss and combine the two worlds, share this PDF with me.</p>${S.msg?`<p class='err' role='alert'>${esc(S.msg)}</p>`:''}<div class='row'><button class='p' data-dl>Download again</button><button data-share>Share</button>${m?`<a href='mailto:${esc(m)}?subject=${encodeURIComponent('Through Your Eyes | '+S.name)}&body=${encodeURIComponent('Attach '+f.file+' before sending.')}'>Email draft</a>`:''}</div></div><p class='muted'>Your answers are still stored in this browser. <button class='s' data-clr>${S.clrAsk?'Confirm: clear everything':'Clear this device'}</button></p>`}
function keep(){if(S.final)return fin();const ph=S.photos,pr=probs(),jn=JR.filter(([k])=>S.journal[k]).length,nq=Object.values(S.notes).filter(Boolean).length,na=ACTS.filter(a=>A(a.id).done).length;
const T=[['Activities completed',na+' of 6',na/6,1],['Reflections completed',jn+' of 5',jn/5,3],['Photographs uploaded',ph.length+' (5 needed)',Math.min(ph.length,5)/5,'1.5'],['Celebration itinerary',S.items.length+' stops',S.items.length?1:0,2],['Discussion questions',nq+' of 13',nq/13,4]];
return `<h2>A day, through my eyes.</h2><p>Bring the day together. Everything below goes into your PDF.</p>
<div class='grid'>${ph.map(p=>`<figure class='ph ${p.special?'sp2':''}' style='margin:0'><img src='${p.src}' alt='${esc(p.cap)}'><figcaption style='padding:.6rem .3rem 0;font-size:.9rem'>${p.special?'<span class="tag">Felt most like me</span><br>':''}${esc(p.cap)||'<i class="muted">No caption yet</i>'}</figcaption></figure>`).join('')||'<p class="muted">No photographs yet.</p>'}</div>
<div style='margin:1rem 0 2rem'><button class='s' data-go='1.5'>Edit photographs</button></div>
${fld('fav','Favourite moments',S.fav,1)}${fld('obs','Personal observations',S.obs,1)}${fld('overall','The overall experience, in your own words',S.overall,1)}

<h3 style='margin-top:2rem'>Progress</h3>${T.map(([l,v,p,g])=>`<div style='margin-bottom:.9rem'><div class='row sp'><span>${l} · <span class='muted'>${v}</span></span><button class='s' data-go='${g}'>Edit</button></div><div style='height:6px;background:var(--beige);border-radius:3px'><div style='width:${p*100}%;height:100%;background:var(--sage);border-radius:3px'></div></div></div>`).join('')}
${fld('name','Your name',S.name)}
${pr.length?`<div class='note'>${pr.join('<br>')}</div>`:''}${S.msg?`<p class='err' role='alert'>${esc(S.msg)}</p>`:''}
<button class='p' data-final ${pr.length||S.busy?'disabled':''}>${S.busy?'Preparing your report…':'Send my experience'}</button>
<p class='muted' style='margin-top:.8rem'>${CFG.endpoint?'Your report and photographs will be posted to the configured destination, and you’ll get a copy to save.':'You’ll receive a PDF to keep. Share it when you’re ready to discuss and combine the two worlds.'}</p>`}
function keepOld(){const ph=S.photos,sp=ph.find(p=>p.special),cnt=ACTS.filter(a=>A(a.id).done).length,cur=S.versions.at(-1);
const probs=[];if(ph.length<5)probs.push("Add at least five photographs.");if(!sp)probs.push("Mark your “felt most like me” photograph and explain it.");if(sp&&!sp.why)probs.push("Explain the special photograph.");if(!cur)probs.push("Send your celebration plan first.");
if(S.final)return `<div class="letter"><p><b>Sent.</b> Submission ${S.final.id}, ${new Date(S.final.ts).toLocaleString()}.</p>${closing()}</div>`;
return `<h2>The keepsake</h2><div class="card"><p>Stops completed: ${cnt} of ${ACTS.length}${Object.keys(S.rev||{}).length?" · surprise opened":""}</p><p>Photographs: ${ph.length}${sp?" · special photograph chosen":""}</p><p>Journal: ${JR.filter(([k])=>S.journal[k]).length} of 5 written</p><p>Discussion notes: ${Object.values(S.notes).filter(Boolean).length}</p><p>Celebration plan: ${cur?`sent, version ${cur.v}`:"not sent"}</p></div>
<div class="grid" style="margin-bottom:1rem">${ph.map(p=>`<div class="ph ${p.special?"sp2":""}"><img src="${p.src}" alt=""><small>${esc(p.cap)}</small></div>`).join("")}</div>
${probs.length?`<div class="note">${probs.join("<br>")}</div>`:""}${S.msg?`<p class="err" role="alert">${esc(S.msg)}</p>`:""}
<button class="p" data-final ${probs.length?"disabled":""}>Send my experience</button>`}

function closing(){return `<p>Thank you for taking a step into my world. I’ve shared the little things that make me who I am. You’ve shared the things that make you who you are.</p><p>Perhaps the most interesting part isn’t how similar or different we are, but what we learn by seeing things from another perspective.</p><p>Some experiences deserve to be remembered. Others deserve to be discussed.</p><p>I’m looking forward to both.</p><p class="ar" style="text-align:right">من عيوني.</p>`}

function owner(){const c=S.versions.at(-1);return `<div class="wrap"><h2>Owner dashboard</h2><div class="note">Preview only. This reads from this browser, so it shows what a real backend dashboard would hold.</div>
<div class="card"><p>Recipient: ${esc(S.name||"not entered")}</p><p>Progress: ${ACTS.filter(a=>A(a.id).done).length}/6 stops · ${S.photos.length} photographs</p><p>Plan: ${c?`version ${c.v}, ${new Date(c.ts).toLocaleString()}`:"not submitted"}</p><p>Final: ${S.final?`${S.final.id}, ${new Date(S.final.ts).toLocaleString()}`:"not submitted"}</p><p>Email: not connected</p></div>
<h3>Plan versions</h3>${S.versions.map(v=>`<div class="card">Version ${v.v} · ${new Date(v.ts).toLocaleString()} · ${JSON.parse(v.snap)[0].length} stops</div>`).join("")||"<p class='muted'>None.</p>"}<a href="#">Back to site</a></div>`}

function render(){const root=$("#app");

if(!S.authed){root.innerHTML=gate();return}
const st=[intro,world,plan,refl,exch,keep][Math.floor(S.stage)];
root.innerHTML=nav()+`<div class="wrap">${st()}</div>`}

document.addEventListener("click",async e=>{const t=e.target.closest("button");if(!t)return;const d=t.dataset;
if("go" in d){S.msg="";const n=parseFloat(d.go);go(Math.floor(n));if(n==1.5)setTimeout(()=>$("#photos")?.scrollIntoView(),50);return}
if("open" in d){t.classList.add('unfold');t.style.pointerEvents='none';setTimeout(()=>{S.opened=true;save();render()},matchMedia('(prefers-reduced-motion: reduce)').matches?0:2200)}
if("lock" in d){S.opened=false;S.authed=false;S.gerr="";save();render();scrollTo(0,0)}
if(d.done){const s=A(d.done);if(d.done=="lens"&&!s.done&&!S.photos.some(p=>p.special)){S.perr="Add and mark your special photograph before completing this stop.";render();return}s.done=!s.done;save();render()}
if("reveal" in d){S.rev=Object.assign(S.rev||{},{[d.reveal]:true});save();render()}
if("ackgo" in d){S.ack=true;save();render();scrollTo(0,0)}
if(d.mv){const[i,k]=d.mv.split(",").map(Number),j=i+k;if(S.photos[j]){[S.photos[i],S.photos[j]]=[S.photos[j],S.photos[i]];save();render()}}
if(d.sp){S.photos.forEach((p,i)=>p.special=i==d.sp&&!p.special);S.perr="";save();render()}
if(d.rm){S.photos.splice(d.rm,1);save();render()}
if(d.pm){const[i,k]=d.pm.split(",").map(Number),j=i+k;if(S.items[j]){[S.items[i],S.items[j]]=[S.items[j],S.items[i]];save();render()}}
if(d.ed){S.editing=+d.ed;render();scrollTo(0,200)}
if(d.del){S.items.splice(d.del,1);S.editing=null;save();render()}
if("cancel" in d){S.editing=null;render()}
if("pv" in d){S.preview=!S.preview;render()}
if("sendplan" in d){const v=S.versions.length+1;S.versions.push({v,ts:Date.now(),snap:JSON.stringify([S.items,S.letter])});S.msg="";save();render()}
if("final" in d)submit();
if("dl" in d)exportPDF();
if("share" in d)sharePDF();
if("clr" in d){if(!S.clrAsk){S.clrAsk=true;render()}else{try{localStorage.removeItem(KEY)}catch(e){}location.reload()}}
if(d.vrm){VIDS.splice(+d.vrm,1);render()}});
document.addEventListener("input",e=>{const k=e.target.dataset.k;if(k&&!e.target.type?.match(/file/))setK(k,e.target.value)});
document.addEventListener("change",async e=>{const t=e.target;
if("ack" in t.dataset){S.ackChk=t.checked;save();render();return}
if("vid" in t.dataset&&t.files[0]){VIDS.push(t.files[0]);render();return}
if(t.dataset.k&&t.tagName=="SELECT"){setK(t.dataset.k,t.value)}
if(t.dataset.k&&t.dataset.k.startsWith("act.")&&t.tagName=="TEXTAREA")return;
if("up" in t.dataset&&t.files[0]){const f=t.files[0];if(!/^image\/(jpeg|png|webp)$/.test(f.type)){S.perr="Use a JPEG, PNG or WebP image.";render();return}if(f.size>12e6){S.perr="That file is over 12 MB.";render();return}S.perr="";S.photos.push({src:await shrink(f),cap:"",loc:"",why:"",ts:Date.now()});save();render()}});
document.addEventListener("submit",async e=>{e.preventDefault();
if(e.target.id=="gf")tryPin(PB().map(x=>x.value).join(""));
if(e.target.id=="itf"){const f=new FormData(e.target.closest("form")),o=Object.fromEntries(f);const file=f.get("img");const prev=S.editing!=null?S.items[S.editing]:{};o.img=file&&file.size?await shrink(file,500):prev.img;if(S.editing!=null)S.items[S.editing]=o;else S.items.push(o);S.editing=null;save();render()}});
addEventListener("hashchange",render);
const PB=()=>[...document.querySelectorAll('.pb')];
function tryPin(v){if(v===PASS){S.authed=true;S.gerr='';save();render()}else{S.gerr=v.length<4?'Enter all four digits.':'That code isn’t right.';S.hint=v.length===4;render();setTimeout(()=>PB()[0]?.focus(),30)}}
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.pb===undefined)return;t.value=t.value.replace(/\D/g,'').slice(-1);if(S.gerr){S.gerr='';document.querySelector('.pop')?.remove()}const b=PB(),i=+t.dataset.pb;if(t.value&&b[i+1])b[i+1].focus();if(b.every(x=>x.value))tryPin(b.map(x=>x.value).join(''))});
document.addEventListener('keydown',e=>{const t=e.target;if(t.dataset.pb===undefined||e.key!=='Backspace'||t.value)return;const p=PB()[+t.dataset.pb-1];if(p){p.value='';p.focus()}});
document.addEventListener('paste',e=>{if(e.target.dataset.pb===undefined)return;e.preventDefault();const d=(e.clipboardData.getData('text')||'').replace(/\D/g,'').slice(0,4),b=PB();d.split('').forEach((c,i)=>b[i].value=c);if(d.length===4)tryPin(d)});
function shrink(f,m=800){return new Promise(r=>{const i=new Image,u=URL.createObjectURL(f);i.onload=()=>{const s=Math.min(1,m/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=i.width*s;c.height=i.height*s;c.getContext("2d").drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);r(c.toDataURL("image/jpeg",.7))};i.src=u})}
render();
