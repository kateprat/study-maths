import {tx,nf,ri,pick,sl,val,watch,plane} from '../core.js';

const F={sq:{f:x=>x*x,s:(i,u)=>u?`(${i})²`:"x²",n:"x²"},abs:{f:Math.abs,s:i=>`|${i}|`,n:"|x|"},rt:{f:x=>x>=0?Math.sqrt(x):NaN,s:i=>`√(${i})`,n:"√x"},cu:{f:x=>x**3,s:(i,u)=>u?`(${i})³`:"x³",n:"x³"}};
const expr=(k,a,u,v)=>{const i=u===0?"x":`x ${u>0?"−":"+"} ${nf(Math.abs(u))}`,A=a===1?"":a===-1?"−":nf(a)+" · ";return `${A}${F[k].s(i,u)}${v>0?" + "+nf(v):v<0?" − "+nf(-v):""}`};

export const widget=el=>{let k="abs";
  el.innerHTML=`<div class="chips" id="bf">${Object.keys(F).map(x=>`<button class="chip" data-b="${x}">f(x) = ${F[x].n}</button>`).join("")}</div><div class="eq" id="eq"></div><div class="fig"><svg id="sv"></svg></div><div class="ctl">${sl("a",tx("Streckung a","Stretch a"),-3,3,.5,2)}${sl("u",tx("nach rechts u","right u"),-4,4,1,1)}${sl("v",tx("nach oben v","up v"),-4,4,1,-2)}</div>`;
  const sv=el.querySelector("#sv"),d=()=>{const a=val(el,"a"),u=val(el,"u"),v=val(el,"v");
    el.querySelectorAll("[data-b]").forEach(b=>b.classList.toggle("on",b.dataset.b===k));
    el.querySelector("#eq").innerHTML=`g(x) = ${expr(k,a,u,v)}<small>${tx(`${u>=0?nf(u)+" nach rechts":nf(-u)+" nach links"}, ${v>=0?nf(v)+" nach oben":nf(-v)+" nach unten"}, ${a<0?"an der x-Achse gespiegelt, ":""}y-Werte mal ${nf(Math.abs(a))}`,`${u>=0?nf(u)+" right":nf(-u)+" left"}, ${v>=0?nf(v)+" up":nf(-v)+" down"}, ${a<0?"reflected in the x-axis, ":""}y-values times ${nf(Math.abs(a))}`)}</small>`;
    plane(sv,[-6,6],[-5,5],h=>h.curve(F[k].f,"var(--line)",2)+h.curve(x=>a*F[k].f(x-u)+v)+h.pt(u,v,`(${nf(u)}|${nf(v)})`))};
  el.addEventListener("click",e=>{const b=e.target.closest("[data-b]");if(b){k=b.dataset.b;d()}});
  el.addEventListener("input",d);watch(sv,d)};

export const gen=()=>{const k=pick(["sq","abs"]),u=ri(-3,3),v=ri(-4,4),a=pick([-2,-1,2,3,.5]),x0=ri(-2,4),g=a*F[k].f(x0-u)+v;
  const how=tx(`${u>=0?"um "+u+" nach rechts":"um "+(-u)+" nach links"} und ${v>=0?"um "+v+" nach oben":"um "+(-v)+" nach unten"} verschoben und mit dem Faktor ${nf(a)} gestreckt`,`shifted ${u>=0?u+" to the right":(-u)+" to the left"} and ${v>=0?v+" up":(-v)+" down"}, and stretched by the factor ${nf(a)}`);
  return{q:tx(`Der Graph von f(x) = ${F[k].n} wird ${how}. Berechne g(${x0}).`,`The graph of f(x) = ${F[k].n} is ${how}. Calculate g(${x0}).`),f:[[`g(${x0})`,g]],s:[tx("Nach rechts heisst x − u in der Klammer, nach oben heisst + v hinten.","Right means x − u inside, up means + v at the end."),`g(x) = ${expr(k,a,u,v)}`,`g(${x0}) = ${nf(a)} · f(${x0} ${u>=0?"−":"+"} ${Math.abs(u)}) ${v>=0?"+":"−"} ${Math.abs(v)} = ${nf(a)} · ${nf(F[k].f(x0-u))} ${v>=0?"+":"−"} ${Math.abs(v)} = ${nf(g)}`]}};

export const text={
de:["Mit drei Zahlen verschiebst und streckst du jeden Graphen: g(x) = a · f(x − u) + v. Das funktioniert für Parabeln, Betrag, Wurzel und alle anderen Funktionen gleich.",["u verschiebt nach rechts (bei x − u) oder links (bei x + u). Achtung: umgekehrt, als man denkt.","v verschiebt nach oben (+ v) oder unten (− v).","a streckt in y-Richtung. Ist a negativ, wird der Graph an der x-Achse gespiegelt."],"Bei f(x + 3) nach rechts schieben. Richtig ist nach links: der Punkt, der vorher bei x = 0 war, liegt jetzt bei x = −3."],
en:["Three numbers shift and stretch any graph: g(x) = a · f(x − u) + v. It works the same for parabolas, absolute value, roots and every other function.",["u shifts right (with x − u) or left (with x + u). Careful: the opposite of what you might expect.","v shifts up (+ v) or down (− v).","a stretches in the y-direction. If a is negative, the graph is reflected in the x-axis."],"Shifting f(x + 3) to the right. It goes left: the point that was at x = 0 is now at x = −3."]};
