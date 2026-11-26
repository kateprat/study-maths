import {tx,nf,poly,ri,sl,val,watch,plane} from '../core.js';

const lhs=a=>a===0?"√x":`√(x ${a>0?"+":"−"} ${nf(Math.abs(a))})`;
const rhs=b=>poly([[1,"x"],[b,""]]);

export const widget=el=>{el.innerHTML=`<div class="eq" id="eq"></div><div class="fig"><svg id="sv"></svg></div><div class="ctl">${sl("a","a",-4,6,1,2)}${sl("b","b",-4,4,1,0)}</div>`;
  const sv=el.querySelector("#sv"),d=()=>{const a=val(el,"a"),b=val(el,"b"),B=2*b-1,C=b*b-a,D=B*B-4*C;
    const xs=D<0?[]:D===0?[-B/2]:[(-B-Math.sqrt(D))/2,(-B+Math.sqrt(D))/2],ok=x=>x+a>=-1e-9&&x+b>=-1e-9;
    const list=xs.map(x=>`x = ${nf(x)} ${ok(x)?"✓":"✗ "+tx("Scheinlösung","false solution")}`).join(" · ")||tx("keine Lösung","no solution");
    el.querySelector("#eq").innerHTML=`${lhs(a)} = ${rhs(b)}<small>${tx("quadriert","squared")}: ${poly([[1,"x"],[a,""]])} = ${b?"("+rhs(b)+")":"x"}² → ${poly([[1,"x²"],[B,"x"],[C,""]])} = 0 → ${list}</small>`;
    plane(sv,[-6,8],[-4,6],h=>h.curve(x=>x+a>=0?Math.sqrt(x+a):NaN)+h.curve(x=>x+b,"var(--red)")+h.curve(x=>x+a>=0?-Math.sqrt(x+a):NaN,"var(--line)",2)+xs.map(x=>ok(x)?h.pt(x,x+b,"✓","var(--ok)"):h.pt(x,x+b,"✗","var(--mut)")).join(""))};
  el.addEventListener("input",d);watch(sv,d)};

export const gen=()=>{let s,b,a,r2;
  for(;;){s=ri(-1,6);b=ri(-3,3);if(s+b<0)continue;a=(s+b)**2-s;r2=1-2*b-s;if(r2!==s&&r2+b<0&&r2+a>=0&&Math.abs(a)<=20)break}
  return{q:tx(`Löse ${lhs(a)} = ${rhs(b)}. Mach die Probe!`,`Solve ${lhs(a)} = ${rhs(b)}. Check your answer!`),f:[["x",s]],s:[tx("Beide Seiten quadrieren","Square both sides")+`: ${poly([[1,"x"],[a,""]])} = (${rhs(b)})² = ${poly([[1,"x²"],[2*b,"x"],[b*b,""]])}`,tx("Alles auf eine Seite","Everything to one side")+`: ${poly([[1,"x²"],[2*b-1,"x"],[b*b-a,""]])} = 0 → x₁ = ${nf(Math.min(s,r2))}, x₂ = ${nf(Math.max(s,r2))}`,tx(`Probe x = ${nf(r2)}: links √${nf(r2+a)} = ${nf(Math.sqrt(r2+a))}, rechts ${nf(r2+b)}. Falsch, also Scheinlösung.`,`Check x = ${nf(r2)}: left √${nf(r2+a)} = ${nf(Math.sqrt(r2+a))}, right ${nf(r2+b)}. Wrong, so a false solution.`),tx(`Probe x = ${nf(s)}: links √${nf(s+a)} = ${nf(s+b)}, rechts ${nf(s+b)} ✓. Lösung: x = ${nf(s)}`,`Check x = ${nf(s)}: left √${nf(s+a)} = ${nf(s+b)}, right ${nf(s+b)} ✓. Solution: x = ${nf(s)}`)]}};

export const text={
de:["Eine Wurzelgleichung löst du, indem du quadrierst. Aber Quadrieren kann falsche Lösungen erzeugen, deshalb ist die Probe Pflicht.",["Die Wurzel allein auf eine Seite bringen.","Beide Seiten quadrieren und die entstehende Gleichung lösen (oft quadratisch).","Jede Lösung in die ursprüngliche Gleichung einsetzen. Was nicht passt, ist eine Scheinlösung. Im Bild: der graue Punkt liegt auf der gespiegelten Wurzelkurve."],"Die Probe weglassen. √(x + 2) = x hat nach dem Quadrieren x = 2 und x = −1, aber nur x = 2 stimmt."],
en:["You solve a radical equation by squaring. But squaring can create false solutions, so checking is a must.",["Get the root alone on one side.","Square both sides and solve the new equation (often quadratic).","Substitute every solution into the original equation. Anything that doesn't fit is a false solution. In the picture, the grey point lies on the mirrored root curve."],"Skipping the check. After squaring, √(x + 2) = x gives x = 2 and x = −1, but only x = 2 works."]};
