import {tx,nf,poly,ri,sl,val,watch,plane} from '../core.js';

const side=(a,b)=>poly([[a,"x"],[b,""]]);

export const widget=el=>{el.innerHTML=`<div class="eq" id="eq"></div><div class="fig"><svg id="sv"></svg></div><div class="ctl">${sl("a","a",-4,4,1,3)}${sl("b","b",-5,5,1,-2)}${sl("c","c",-4,4,1,1)}${sl("d","d",-5,5,1,4)}</div>`;
  const sv=el.querySelector("#sv"),d=()=>{const a=val(el,"a"),b=val(el,"b"),c=val(el,"c"),dd=val(el,"d"),x=a!==c?(dd-b)/(a-c):null;
    const steps=a!==c?`${side(a-c,0)} = ${nf(dd-b)} → x = ${nf(x)}`:dd===b?tx("immer wahr: unendlich viele Lösungen","always true: infinitely many solutions"):tx(`${nf(b)} = ${nf(dd)} ist falsch: keine Lösung`,`${nf(b)} = ${nf(dd)} is false: no solution`);
    el.querySelector("#eq").innerHTML=`${side(a,b)} = ${side(c,dd)}<small>${tx("x-Terme links, Zahlen rechts","x terms left, numbers right")}: ${steps}</small>`;
    plane(sv,[-6,6],[-6,6],h=>h.curve(t=>a*t+b)+h.curve(t=>c*t+dd,"var(--red)")+(x!==null?`<line x1="${h.X(x)}" y1="${h.Y(a*x+b)}" x2="${h.X(x)}" y2="${h.Y(0)}" stroke="var(--ok)" stroke-dasharray="5 4" stroke-width="2"/>`+h.pt(x,0,"x = "+nf(x),"var(--ok)",8,22)+h.pt(x,a*x+b,"","var(--ink)"):""))};
  el.addEventListener("input",d);watch(sv,d)};

export const gen=()=>{let a,c;do{a=ri(-6,8);c=ri(-6,8)}while(a===c||!a);const x=ri(-6,6),b=ri(-9,9),d=a*x+b-c*x;
  return{q:tx(`Löse die Gleichung ${side(a,b)} = ${side(c,d)}.`,`Solve the equation ${side(a,b)} = ${side(c,d)}.`),f:[["x",x]],s:[tx(`Auf beiden Seiten ${c<0?"+ "+nf(-c)+"x":"− "+nf(c)+"x"} rechnen`,`${c<0?"Add "+nf(-c)+"x":"Subtract "+nf(c)+"x"} on both sides`)+`: ${side(a-c,b)} = ${nf(d)}`,tx(`Auf beiden Seiten ${b<0?"+ "+nf(-b):"− "+nf(b)} rechnen`,`${b<0?"Add "+nf(-b):"Subtract "+nf(b)} on both sides`)+`: ${side(a-c,0)} = ${nf(d-b)}`,tx(`Durch ${nf(a-c)} teilen`,`Divide by ${nf(a-c)}`)+`: x = ${nf(x)}`,tx("Probe","Check")+`: ${nf(a*x+b)} = ${nf(c*x+d)} ✓`]}};

export const text={
de:["Eine Gleichung ist wie eine Waage im Gleichgewicht. Was du auf einer Seite machst, musst du auf der anderen auch machen. Ziel: x allein auf einer Seite.",["Alle x-Terme auf eine Seite bringen (auf beiden Seiten dasselbe abziehen oder addieren).","Alle Zahlen auf die andere Seite bringen.","Durch die Zahl vor x teilen. Zum Schluss die Probe: x in beide Seiten einsetzen."],"Nur eine Seite verändern. Wenn du links − 3 rechnest, musst du rechts auch − 3 rechnen."],
en:["An equation is like a balanced scale. Whatever you do to one side, you must do to the other. Goal: x alone on one side.",["Move all x terms to one side (subtract or add the same thing on both sides).","Move all numbers to the other side.","Divide by the number in front of x. Finally check: put x into both sides."],"Changing only one side. If you subtract 3 on the left, you must subtract 3 on the right too."]};
