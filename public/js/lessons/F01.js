import {tx,nf,poly,ri,sl,val,watch,plane} from '../core.js';

const REL={
  par:{n:"y = x² − 2",fn:true,hits:x=>[x*x-2]},
  lin:{n:"y = 2x − 1",fn:true,hits:x=>[2*x-1]},
  cir:{n:"x² + y² = 9",fn:false,hits:x=>Math.abs(x)>3?[]:Math.abs(x)===3?[0]:[Math.sqrt(9-x*x),-Math.sqrt(9-x*x)]},
  sid:{n:"x = y²",fn:false,hits:x=>x<0?[]:x===0?[0]:[Math.sqrt(x),-Math.sqrt(x)]}};

export const widget=el=>{let k="cir";
  el.innerHTML=`<div class="chips">${Object.keys(REL).map(r=>`<button class="chip" data-r="${r}">${REL[r].n}</button>`).join("")}</div><div class="eq" id="eq"></div><div class="fig"><svg id="sv"></svg></div><div class="ctl">${sl("x",tx("Senkrechte bei x","Vertical line at x"),-4,4,.5,1)}</div>`;
  const sv=el.querySelector("#sv"),d=()=>{const x=val(el,"x"),R=REL[k],ys=R.hits(x);
    el.querySelectorAll("[data-r]").forEach(b=>b.classList.toggle("on",b.dataset.r===k));
    el.querySelector("#eq").innerHTML=`${R.n}: ${R.fn?tx("Funktion ✓","function ✓"):tx("keine Funktion ✗","not a function ✗")}<small>${tx(`Bei x = ${nf(x)} gibt es ${ys.length} y-Wert${ys.length===1?"":"e"}`,`At x = ${nf(x)} there ${ys.length===1?"is 1 y-value":"are "+ys.length+" y-values"}`)}${ys.length?": "+ys.map(y=>nf(y)).join(", "):""}. ${tx("Eine Funktion braucht für jedes x genau einen y-Wert.","A function needs exactly one y-value for each x.")}</small>`;
    plane(sv,[-5,5],[-5,5],h=>{let g=`<line x1="${h.X(x)}" y1="0" x2="${h.X(x)}" y2="${h.H}" stroke="var(--red)" stroke-width="2" stroke-dasharray="6 4"/>`;
      if(k==="par")g+=h.curve(t=>t*t-2);else if(k==="lin")g+=h.curve(t=>2*t-1);else if(k==="cir")g+=`<circle cx="${h.X(0)}" cy="${h.Y(0)}" r="${3*h.s}" fill="none" stroke="var(--pen)" stroke-width="3"/>`;
      else{let p="";for(let i=0;i<=60;i++){const y=-3+i/10;p+=(i?"L":"M")+h.X(y*y)+" "+h.Y(y)}g+=`<path d="${p}" fill="none" stroke="var(--pen)" stroke-width="3"/>`}
      return g+ys.map(y=>h.pt(x,y,"",ys.length===1?"var(--ok)":"var(--red)")).join("")})};
  el.addEventListener("click",e=>{const b=e.target.closest("[data-r]");if(b){k=b.dataset.r;d()}});
  el.addEventListener("input",d);watch(sv,d)};

export const gen=()=>{const a=ri(-3,3)||1,b=ri(-5,5),c=ri(-6,6),x0=ri(1,4),f=x=>a*x*x+b*x+c;
  return{q:tx(`f(x) = ${poly([[a,"x²"],[b,"x"],[c,""]])}. Berechne f(${x0}) und f(−${x0}).`,`f(x) = ${poly([[a,"x²"],[b,"x"],[c,""]])}. Calculate f(${x0}) and f(−${x0}).`),f:[[`f(${x0})`,f(x0)],[`f(−${x0})`,f(-x0)]],s:[tx("Jedes x durch die Zahl in Klammern ersetzen, negative Zahlen mit Klammern!","Replace every x with the number in brackets, and keep brackets around negative numbers!"),`f(${x0}) = ${nf(a)} · ${x0}² ${b<0?"−":"+"} ${Math.abs(b)} · ${x0} ${c<0?"−":"+"} ${Math.abs(c)} = ${nf(f(x0))}`,`f(−${x0}) = ${nf(a)} · (−${x0})² ${b<0?"−":"+"} ${Math.abs(b)} · (−${x0}) ${c<0?"−":"+"} ${Math.abs(c)} = ${nf(f(-x0))}`]}};

export const text={
de:["Eine Funktion ordnet jedem x genau einen y-Wert zu, wie eine Maschine: x rein, ein Ergebnis raus. Am Graphen siehst du das mit dem Senkrechten-Test.",["Schiebe eine senkrechte Linie über den Graphen. Trifft sie ihn nirgends mehr als einmal, ist es eine Funktion.","f(3) heisst: in der Funktionsgleichung jedes x durch 3 ersetzen und ausrechnen.","Die Menge der erlaubten x heisst Definitionsmenge, die der möglichen y-Werte Wertemenge."],"(−2)² mit −2² verwechseln. Setzt du x = −2 in x² ein, kommt (−2)² = 4 heraus, nicht −4."],
en:["A function assigns exactly one y-value to each x, like a machine: x goes in, one result comes out. On a graph you check this with the vertical line test.",["Slide a vertical line across the graph. If it never hits the graph more than once, it's a function.","f(3) means: replace every x in the formula with 3 and calculate.","The set of allowed x is the domain, the set of possible y-values the range."],"Confusing (−2)² with −2². Putting x = −2 into x² gives (−2)² = 4, not −4."]};
