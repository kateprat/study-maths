import {AREAS,T,BY,ZH,yearsOf} from './data.js';
import {P,save,st,tx,nm,note,an,$,ev,clearROS} from './core.js';
import {LESSONS as LES} from './lessons/index.js';

// ---------- rendering ----------
const stDot=id=>`<span class="st ${st(id)}" aria-label="${st(id)==="ok"?tx("kann ich","know it"):st(id)==="unsure"?tx("unsicher","unsure"):tx("offen","open")}"></span>`;
const inZH=t=>Object.values(ZH).some(s=>s.y[t.id]);
const zs=()=>ZH[P.zs]?P.zs:"MNG";
const inCur=(t,k)=>k==="SG"?t.sg>0:k==="ZH"?inZH(t):k==="IB"?!!t.ib:true;
const bandTxt=b=>b==="U"?tx("Unterstufe (Langgymnasium)","lower school (6-year track)"):b.includes("–")?tx(b.replace("–",".–")+". Klasse","years "+b):tx(b+". Klasse","year "+b);
const yrTxt=t=>[t.sg?"SG "+t.sg:"",inZH(t)?"ZH":"",t.ib?"IB":""].filter(Boolean).join(" · ");
const ipill=id=>LES[id]?` <span class="pill">${tx("interaktiv","interactive")}</span>`:"";
const ico={auto:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',light:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>',dark:'<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>'};
const HOST_THEME=document.documentElement.getAttribute("data-theme");
function applyTheme(){const r=document.documentElement;if(P.th==="auto"){if(HOST_THEME)r.setAttribute("data-theme",HOST_THEME);else r.removeAttribute("data-theme")}else r.setAttribute("data-theme",P.th)}
function chrome(){
  document.documentElement.lang=P.lang==="en"?"en":"de-CH";
  $("#tog").innerHTML=`<div class="seg" role="group" aria-label="${tx("Sprache","Language")}">${["de","en"].map(l=>`<button data-lang="${l}" class="${P.lang===l?"on":""}" aria-pressed="${P.lang===l}">${l.toUpperCase()}</button>`).join("")}</div><div class="seg" role="group" aria-label="${tx("Darstellung","Theme")}">${[["auto",tx("Wie System","Match system")],["light",tx("Hell","Light")],["dark",tx("Dunkel","Dark")]].map(([k,l])=>`<button data-th="${k}" class="${P.th===k?"on":""}" title="${l}" aria-label="${l}" aria-pressed="${P.th===k}">${ico[k]}</button>`).join("")}</div>`;
  document.querySelectorAll("[data-i]").forEach(e=>{e.textContent={start:"Start",path:tx("Lernpfad","Path"),topics:tx("Themen","Topics"),gap:tx("Lücke finden","Find the gap")}[e.dataset.i]});
  $("#q").placeholder=tx("Thema suchen, z. B. Parabel","Search topics, e.g. parabola");$("#q").setAttribute("aria-label",tx("Thema suchen","Search topics"));
}
function renderList(){
  const q=$("#q").value.trim().toLowerCase(),cur=location.hash.slice(1);
  $("#cf").innerHTML=["Alle","SG","ZH","IB"].map(k=>`<button class="chip ${P.f===k?"on":""}" data-f="${k}">${k==="Alle"?tx("Alle Lehrpläne","All curricula"):k==="SG"?"St. Gallen":k==="ZH"?tx("Zürich","Zurich"):"IB"}</button>`).join("");
  $("#list").innerHTML=Object.keys(AREAS).map(a=>{const ts=T.filter(t=>t.a===a&&inCur(t,P.f)&&(!q||nm(t).toLowerCase().includes(q)||t.n.toLowerCase().includes(q))).sort((x,y)=>x.o-y.o);if(!ts.length)return"";
    return `<div class="grp"><span class="dot" style="background:${AREAS[a]}"></span>${an(a)}</div>`+ts.map(t=>`<button class="ti ${cur==="t-"+t.id.toLowerCase()?"on":""}" data-t="${t.id}">${stDot(t.id)}<span class="n">${nm(t)}${ipill(t.id)}</span><span class="yr">${yrTxt(t)}</span></button>`).join("")}).join("")||`<p class="sub" style="margin-top:16px">${tx("Kein Thema gefunden.","No topic found.")}</p>`;
}
// main: what this curriculum teaches in year y; extra: topics it doesn't teach at all that others teach in year y
function routeFor(k,y){const s=ZH[zs()].y,elseIn=t=>t.sg===y||Object.values(ZH).some(z=>yearsOf(z.y[t.id]).includes(y));
  const main=T.filter(t=>k==="SG"?t.sg===y:k==="ZH"?yearsOf(s[t.id]).includes(y):!!t.ib).sort((a,b)=>a.o-b.o);
  const extra=k==="IB"?[]:T.filter(t=>!main.includes(t)&&(k==="SG"?!t.sg&&elseIn(t):!s[t.id]&&elseIn(t))).sort((a,b)=>a.o-b.o);return{main,extra}}
const routeLi=t=>`<li>${stDot(t.id)}<button data-t="${t.id}"><span class="n">${nm(t)}</span>${ipill(t.id)}<span class="sub" style="width:100%">${an(t.a)}${note(t)?" · "+note(t):""}</span></button></li>`;
const lk=(href,label,cls="btn")=>`<a class="${cls}" href="${href}" style="display:inline-flex;align-items:center;text-decoration:none">${label}</a>`;
function home(){
  const {main,extra}=routeFor(P.k,P.y),ok=main.filter(t=>st(t.id)==="ok").length,nextT=main.find(t=>st(t.id)!=="ok");
  const yrs=P.k==="IB"?"":[1,2,3,4].map(y=>`<button class="chip ${P.y===y?"on":""}" data-y="${y}">${tx(y+". Klasse","Year "+y)}</button>`).join("");
  const head=P.k==="IB"?tx("IB-Themen (letzte zwei Jahre)","IB topics (last two years)"):P.k==="ZH"?ZH[zs()].name+", "+tx(P.y+". Klasse","year "+P.y):tx("St. Gallen, "+P.y+". Klasse","St. Gallen, year "+P.y);
  $("#main").innerHTML=`<h1>${tx("Dein Lernpfad","Your learning path")}</h1><p class="sub">${tx("Wähle deinen Lehrplan und dein Schuljahr. Die Reihenfolge folgt dem, was worauf aufbaut.","Choose your curriculum and school year. The order follows what builds on what.")}</p>
  <div class="chips">${["SG","ZH","IB"].map(k=>`<button class="chip ${P.k===k?"on":""}" data-k="${k}">${k==="SG"?"St. Gallen":k==="ZH"?tx("Zürich","Zurich"):"IB Analysis & Approaches"}</button>`).join("")}</div>${P.k==="ZH"?`<div class="chips">${Object.entries(ZH).map(([k,s])=>`<button class="chip ${zs()===k?"on":""}" data-zs="${k}">${s.name}</button>`).join("")}</div>`:""}<div class="chips">${yrs}</div>${P.k==="ZH"?`<p class="sub">${tx("In Zürich hat jedes Gymnasium einen eigenen Lehrplan. Klassen zählen ab dem 1. Jahr Kurzgymnasium.","In Zurich every Gymnasium has its own curriculum. Years count from the first year of the 4-year Gymnasium.")}</p>`:""}
  <div class="home"><section class="card"><h2>${head} · ${main.length} ${tx("Themen","topics")}</h2><ol class="route">${main.map(routeLi).join("")}</ol>
  ${extra.length?`<h3 style="margin-top:20px">${tx("Extras: an anderen Schulen in diesem Jahr","Extras: taught elsewhere in this year")}</h3><p class="sub">${tx("Steht nicht in deinem Lehrplan, wird aber anderswo gelehrt. An manchen Schulen trotzdem Prüfungsstoff.","Not in your curriculum, but taught elsewhere. Some schools still test it.")}</p><ol class="route">${extra.map(routeLi).join("")}</ol>`:""}</section>
  <aside style="display:grid;gap:20px"><section class="card"><h2>${tx("Fortschritt","Progress")}</h2><div class="big">${ok}<span style="font-size:22px;color:var(--mut)"> / ${main.length}</span></div><div class="bar"><i style="width:${main.length?ok/main.length*100:0}%"></i></div><p class="sub">${tx("Ein Thema ist abgehakt, wenn du es als «Kann ich» markierst oder 3 Übungen richtig löst.","A topic is ticked off when you mark it «I know this» or solve 3 exercises correctly.")}</p>${nextT?`<button class="btn p" data-t="${nextT.id}">${tx("Weiter","Next")}: ${nm(nextT)}</button>`:""}</section>
  <section class="card"><h2>${tx("Interaktive Lektionen","Interactive lessons")}</h2><div class="lcards">${(main.some(t=>LES[t.id])?Object.keys(LES).filter(id=>main.some(t=>t.id===id)):Object.keys(LES)).map(id=>`<button class="lc" data-t="${id}"><b>${nm(BY[id])}</b><span class="sub">${yrTxt(BY[id])}</span></button>`).join("")}</div></section>
  <section class="card"><h2>${tx("Hängst du bei einem Thema fest?","Stuck on a topic?")}</h2><p>${tx("Oft liegt das Problem ein Thema weiter vorne. «Lücke finden» testet die Grundlagen davor, eine nach der anderen, und zeigt dir, wo du anfangen solltest.","Often the real problem is an earlier topic. «Find the gap» tests the basics it builds on, one by one, and shows you where to start.")}</p>${lk("#luecke",tx("Lücke finden","Find the gap"))}</section></aside></div>${footer()}`;
}
const footer=()=>`<p class="foot">${tx("Themen nach Lehrplan Gymnasium Kanton St. Gallen (gilt für alle staatlichen Gymnasien SG), Lehrplänen der Zürcher Gymnasien MNG Rämibühl, Kantonsschule Zürich Nord und Kantonsschule Zürcher Unterland sowie IB Mathematics: Analysis & Approaches (Subject Brief). An deiner Schule kann die Reihenfolge anders sein: Richte dich nach deinem Skript. Erklärungen und Aufgaben sind eigene Beispiele, keine Schulunterlagen.","Topics based on the St. Gallen Gymnasium curriculum (applies to all state Gymnasien in SG), the curricula of the Zurich Gymnasien MNG Rämibühl, Kantonsschule Zürich Nord and Kantonsschule Zürcher Unterland, and the IB Mathematics: Analysis & Approaches subject brief. Your school's order may differ: follow your own script. Explanations and exercises are original examples, not school materials.")}</p>`;
function stBtns(id){return `<button class="btn ${st(id)==="ok"?"g":""}" data-s="ok">${st(id)==="ok"?"✓ ":""}${tx("Kann ich","I know this")}</button><button class="btn ${st(id)==="unsure"?"r":""}" data-s="unsure">${tx("Unsicher","Unsure")}</button>`}
function topic(id){
  const t=BY[id];if(!t)return home();const l=LES[id]&&LES[id].text[P.lang];
  const no=tx("nicht im Lehrplan","not in curriculum");
  $("#main").innerHTML=`<a class="btn back" href="#themen" style="text-decoration:none;margin-bottom:12px">← ${tx("Themen","Topics")}</a><p class="sub" style="margin:0 0 4px"><span class="dot" style="display:inline-block;background:${AREAS[t.a]};margin-right:6px"></span>${an(t.a)}</p><h1>${nm(t)}</h1>
  <div class="badges"><span class="bdg"><b>St. Gallen</b> ${t.sg?tx(t.sg+". Klasse","year "+t.sg):no}</span><span class="bdg"><b>${tx("Zürich","Zurich")}</b> ${Object.entries(ZH).filter(([k,s])=>s.y[t.id]).map(([k,s])=>k+" "+bandTxt(s.y[t.id])).join(" · ")||no}</span><span class="bdg"><b>IB AA</b> ${t.ib||tx("nicht im Kurs","not in course")}</span></div>
  ${note(t)?`<p class="sub">${note(t)}</p>`:""}
  <div class="btns" id="stb">${stBtns(id)}</div>
  ${l?`<div class="lesson"><div class="card" id="wg"></div><div class="card"><h2>${tx("Die Idee","The idea")}</h2><p>${l[0]}</p><h3>${tx("So gehst du vor","How to do it")}</h3><ol class="how">${l[1].map(x=>`<li>${x}</li>`).join("")}</ol><div class="warn"><b>${tx("Typischer Fehler","Typical mistake")}:</b> ${l[2]}</div></div></div><section class="card prac" id="pr"></section>`
  :`<section class="card" style="margin-top:18px"><h2>${tx("Diese Lektion ist noch in Arbeit","This lesson is still in progress")}</h2><p>${tx("Die interaktive Seite folgt. Bis dahin: prüfe, ob die Grundlagen sitzen, und markiere oben, wie sicher du bist.","The interactive page is coming. Until then, check that the basics are solid and mark above how confident you are.")}</p>${lk("#luecke-"+id.toLowerCase(),tx("Grundlagen dafür prüfen","Check the basics for this"),"btn p")}</section>`}
  <div class="row2"><section class="card"><h2>${tx("Baut auf","Builds on")}</h2>${t.deps.length?`<div class="links">${t.deps.map(d=>`<button data-t="${d}">${stDot(d)}${nm(BY[d])}</button>`).join("")}</div>`:`<p class="sub">${tx("Startpunkt, braucht keine Vorkenntnisse aus diesem Kurs.","Starting point, needs no earlier topic from this course.")}</p>`}</section>
  <section class="card"><h2>${tx("Führt zu","Leads to")}</h2>${t.next.length?`<div class="links">${t.next.map(d=>`<button data-t="${d}">${stDot(d)}${nm(BY[d])}</button>`).join("")}</div>`:`<p class="sub">${tx("Kein weiteres Thema baut direkt darauf auf.","No other topic builds directly on this one.")}</p>`}</section></div>${footer()}`;
  if(l){LES[id].widget($("#wg"));practice($("#pr"),id)}
}
function problemUI(el,p,onDone,opts={}){
  el.innerHTML=`<p class="q">${p.q}</p><div class="fields">${p.f.map((f,i)=>`<label class="fld">${f[0]}<input id="in${i}" inputmode="decimal" autocomplete="off"></label>`).join("")}</div>
  <div class="btns"><button class="btn p" data-a="check">${tx("Prüfen","Check")}</button>${opts.giveup?`<button class="btn" data-a="giveup">${tx("Weiss ich nicht","I don't know")}</button>`:`<button class="btn" data-a="sol">${tx("Lösungsweg","Solution steps")}</button><button class="btn" data-a="new">${tx("Neue Aufgabe","New exercise")}</button>`}</div><div class="fb" id="fb" role="status"></div><ol class="steps" id="sp" hidden>${p.s.map(x=>`<li>${x}</li>`).join("")}</ol>`;
  el.onclick=e=>{const a=e.target.closest("[data-a]")?.dataset.a;if(!a)return;
    if(a==="check"){let all=true;p.f.forEach((f,i)=>{const inp=el.querySelector("#in"+i),v=ev(inp.value),tol=f[2]||Math.max(.01,Math.abs(f[1])*.002),good=Math.abs(v-f[1])<=tol;inp.className=good?"ok":"bad";all=all&&good});
      const fb=el.querySelector("#fb");fb.className="fb "+(all?"ok":"bad");fb.textContent=all?tx("Richtig!","Correct!"):tx("Noch nicht. Brüche, π und Wurzeln (√) sind erlaubt.","Not yet. Fractions, π and roots (√) are allowed.");if(all)onDone(true)}
    if(a==="sol")el.querySelector("#sp").hidden=false;
    if(a==="new")onDone(null);
    if(a==="giveup")onDone(false)};
  el.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.tagName==="INPUT")el.querySelector('[data-a="check"]').click()});
}
function practice(el,id){
  const cnt=()=>Math.min(P.c[id]||0,3)+tx(" von 3 richtig zum Abhaken"," of 3 correct to tick off");
  const run=()=>{const box=document.createElement("div");el.innerHTML=`<h2>${tx("Üben","Practice")} <span class="sub" style="font-weight:400">${cnt()}</span></h2>`;el.appendChild(box);
    problemUI(box,LES[id].gen(),r=>{if(r===true){P.c[id]=(P.c[id]||0)+1;if(P.c[id]>=3&&st(id)!=="ok"){P.s[id]="ok";renderList();$("#stb").innerHTML=stBtns(id)}save();el.querySelector("h2 .sub").textContent=cnt();const nb=document.createElement("button");nb.className="btn p";nb.textContent=tx("Nächste Aufgabe","Next exercise");nb.style.marginTop="10px";nb.onclick=run;box.appendChild(nb)}else run()})};
  run();
}
// ---------- gap finder ----------
let GAP=null;
function gap(target){
  const opts=T.filter(t=>t.deps.length).sort((a,b)=>a.o-b.o).map(t=>`<option value="${t.id}" ${t.id===target?"selected":""}>${nm(t)}</option>`).join("");
  $("#main").innerHTML=`<h1>${tx("Lücke finden","Find the gap")}</h1><p>${tx("Du hängst bei einem Thema fest, weisst aber nicht warum? Wähle das Thema. Wir testen die Grundlagen, auf denen es aufbaut, eine nach der anderen. Was nicht sitzt, verfolgen wir weiter zurück, bis wir die früheste Lücke finden. Am Schluss zeigen wir dir, mit welchem Thema du anfangen solltest.","Stuck on a topic but not sure why? Pick the topic. We test the basics it builds on, one by one. Anything that isn't solid, we trace further back until we find the earliest gap. At the end we show you which topic to start with.")}</p>
  <div class="btns" style="margin:14px 0"><select class="sel" id="gsel" aria-label="${tx("Thema","Topic")}">${opts}</select><button class="btn p" id="gstart">${tx("Start","Start")}</button></div><div id="gbox"></div>${footer()}`;
  $("#gstart").onclick=()=>startGap($("#gsel").value);if(target)startGap(target);
}
function startGap(id){GAP={target:id,queue:[...BY[id].deps],seen:new Set(BY[id].deps),res:[]};gapStep()}
function gapStep(){
  const box=$("#gbox");if(!box||!GAP)return;const g=GAP;
  const trail=`<ul class="trail">${g.res.map(r=>`<li><span class="st ${r.ok?"ok":"unsure"}"></span>${nm(BY[r.id])}<span class="sub" style="margin-left:auto">${r.ok?tx("sitzt","solid"):tx("Lücke","gap")}</span></li>`).join("")}</ul>`;
  if(!g.queue.length||g.res.length>=12){
    const gaps=g.res.filter(r=>!r.ok).map(r=>r.id),root=gaps.filter(id=>BY[id].deps.every(d=>!gaps.includes(d)));const start=root.length?root.sort((a,b)=>BY[a].o-BY[b].o)[0]:null;
    box.innerHTML=`<section class="card">${start?`<h2>${tx("Hier anfangen","Start here")}: ${nm(BY[start])}</h2><p>${tx(`Das ist die früheste Lücke vor «${nm(BY[g.target])}». Wenn sie sitzt, wird der Rest viel leichter.`,`This is the earliest gap before «${nm(BY[g.target])}». Once it's solid, the rest gets much easier.`)}</p>${lk("#t-"+start.toLowerCase(),tx("Öffnen","Open")+": "+nm(BY[start]),"btn p")}`:`<h2>${tx("Die Grundlagen sitzen","The basics are solid")}</h2><p>${tx(`Du kannst direkt mit «${nm(BY[g.target])}» weitermachen.`,`You can go straight on with «${nm(BY[g.target])}».`)}</p>${lk("#t-"+g.target.toLowerCase(),tx("Zum Thema","Go to topic"),"btn p")}`}${trail}</section>`;return}
  const id=g.queue.shift(),t=BY[id];
  const done=ok=>{g.res.push({id,ok});P.s[id]=ok?"ok":"unsure";save();renderList();if(!ok)t.deps.forEach(d=>{if(!g.seen.has(d)){g.seen.add(d);g.queue.push(d)}});gapStep()};
  box.innerHTML=`<section class="card"><p class="sub" style="margin:0">${tx("Test","Check")} ${g.res.length+1} · ${an(t.a)}</p><h2>${nm(t)}</h2><div id="gq"></div>${trail}</section>`;
  if(LES[id])problemUI($("#gq"),LES[id].gen(),r=>r===null?gapStep():done(r===true),{giveup:true});
  else{$("#gq").innerHTML=`<p>${tx("Wie sicher bist du bei diesem Thema? Sei ehrlich, es geht nur um dich.","How confident are you with this topic? Be honest, this is just for you.")}</p><div class="btns"><button class="btn g" data-g="1">${tx("Sitzt","Solid")}</button><button class="btn r" data-g="0">${tx("Unsicher","Unsure")}</button></div>`;$("#gq").onclick=e=>{const b=e.target.closest("[data-g]");if(b)done(b.dataset.g==="1")}}
}
// ---------- router ----------
function route(){
  clearROS();
  const h=location.hash.slice(1)||"start",v=h.startsWith("t-")?"topic":h.startsWith("luecke")?"luecke":h==="themen"?"themen":"start";
  document.body.className="v-"+v;
  document.querySelectorAll("[data-v]").forEach(a=>a.classList.toggle("on",a.dataset.v===v||(v==="topic"&&a.dataset.v==="themen"&&innerWidth<900)));
  chrome();renderList();
  if(v==="topic")topic(h.slice(2).toUpperCase());else if(v==="luecke")gap(h.length>7?h.slice(7).toUpperCase():null);else if(v==="start"||innerWidth>=900)home();
}
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-t]");if(t){location.hash="t-"+t.dataset.t.toLowerCase();window.scrollTo(0,0);return}
  const lg=e.target.closest("[data-lang]");if(lg){P.lang=lg.dataset.lang;save();GAP=null;route();return}
  const th=e.target.closest("[data-th]");if(th){P.th=th.dataset.th;save();applyTheme();chrome();return}
  const k=e.target.closest("[data-k]");if(k){P.k=k.dataset.k;save();home();return}
  const z=e.target.closest("[data-zs]");if(z){P.zs=z.dataset.zs;save();home();return}
  const y=e.target.closest("[data-y]");if(y){P.y=+y.dataset.y;save();home();return}
  const f=e.target.closest("[data-f]");if(f){P.f=f.dataset.f;save();renderList();return}
  const s=e.target.closest("[data-s]");if(s){const id=location.hash.slice(3).toUpperCase();P.s[id]=P.s[id]===s.dataset.s?"":s.dataset.s;save();renderList();$("#stb").innerHTML=stBtns(id)}
});
$("#q").addEventListener("input",renderList);
addEventListener("hashchange",()=>{route();window.scrollTo(0,0)});
applyTheme();route();