import {tx,nf,poly,sh,deg,ri,pick,sl,val,watch,plane} from '../core.js';

export const widget=el=>{el.innerHTML=`<div class="eq" id="eq"></div><div class="fig"><svg id="sv"></svg></div><div class="ctl">${sl("b","b",-6,6,1,-1)}${sl("c","c",-8,8,1,-6)}</div>`;
  const sv=el.querySelector("#sv"),d=()=>{const b=val(el,"b"),c=val(el,"c"),D=b*b-4*c,r=D>=0?[(-b-Math.sqrt(D))/2,(-b+Math.sqrt(D))/2]:[];
    el.querySelector("#eq").innerHTML=`${poly([[1,"x²"],[b,"x"],[c,""]])} = 0<small>D = b² − 4c = ${nf(D)} → ${D>0?tx("zwei Lösungen","two solutions")+": x₁ = "+nf(r[0])+", x₂ = "+nf(r[1]):D===0?tx("eine Lösung","one solution")+": x = "+nf(r[0]):tx("keine Lösung (Parabel erreicht die x-Achse nicht)","no solution (the parabola never reaches the x-axis)")}</small>`;
    plane(sv,[-7,7],[-9,6],h=>h.curve(x=>x*x+b*x+c)+(D>0?h.pt(r[0],0,"x₁","var(--red)",-10,-12)+h.pt(r[1],0,"x₂"):D===0?h.pt(r[0],0,"x"):""))};
  el.addEventListener("input",d);watch(sv,d)};

export const gen=()=>{let r1=ri(-6,6),r2=ri(-6,6);if(r1>r2)[r1,r2]=[r2,r1];const b=-(r1+r2),c=r1*r2,D=b*b-4*c;
  return{q:tx("Löse ","Solve ")+`${poly([[1,"x²"],[b,"x"],[c,""]])} = 0.${r1===r2?tx(" (Gibt es nur eine Lösung, trage sie in beide Felder ein.)"," (If there is only one solution, enter it in both boxes.)"):""}`,f:[[tx("x₁ (kleinere)","x₁ (smaller)"),r1],[tx("x₂ (grössere)","x₂ (larger)"),r2]],s:[`b = ${nf(b)}, c = ${nf(c)}`,`D = b² − 4c = ${nf(b*b)} − ${nf(4*c)} = ${nf(D)}, √D = ${nf(Math.sqrt(D))}`,`x = (−b ± √D) / 2 = (${nf(-b)} ± ${nf(Math.sqrt(D))}) / 2`,`x₁ = ${nf(r1)}, x₂ = ${nf(r2)}. `+tx("Probe","Check")+`: ${nf(r1)} · ${nf(r2)} = ${nf(c)} = c ✓`]}};

export const text={de:["Die Lösungen von x² + bx + c = 0 sind genau die Stellen, an denen die Parabel y = x² + bx + c die x-Achse schneidet.",["Bringe die Gleichung auf die Form x² + bx + c = 0, rechts muss 0 stehen.","Diskriminante D = b² − 4c: D > 0 zwei Lösungen, D = 0 eine, D < 0 keine.","x₁,₂ = (−b ± √D) / 2. Mit Faktor vor x²: D = b² − 4ac, dann durch 2a teilen."],"Das Minus vor b vergessen: bei x² − 5x + 6 = 0 ist b = −5, also −b = +5."],
 en:["The solutions of x² + bx + c = 0 are exactly where the parabola y = x² + bx + c crosses the x-axis.",["Rearrange to x² + bx + c = 0, with 0 on the right.","Discriminant D = b² − 4c: D > 0 two solutions, D = 0 one, D < 0 none.","x₁,₂ = (−b ± √D) / 2. With a factor in front of x²: D = b² − 4ac, then divide by 2a."],"Forgetting the minus in front of b: in x² − 5x + 6 = 0, b = −5, so −b = +5."]};
