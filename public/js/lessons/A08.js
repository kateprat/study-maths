import {tx,nf,poly,ri,sl,val,watch,plane} from '../core.js';

const eq=(a,b,c)=>`${poly([[a,"x"],[b,"y"]])} = ${nf(c)}`;

export const widget=el=>{el.innerHTML=`<div class="eq" id="eq"></div><div class="fig"><svg id="sv"></svg></div><div class="ctl">${sl("a1","I: a",-4,4,1,1)}${sl("b1","I: b",-4,4,1,1)}${sl("c1","I: c",-6,6,1,4)}${sl("a2","II: a",-4,4,1,2)}${sl("b2","II: b",-4,4,1,-1)}${sl("c2","II: c",-6,6,1,2)}</div>`;
  const sv=el.querySelector("#sv"),d=()=>{const[a1,b1,c1,a2,b2,c2]=["a1","b1","c1","a2","b2","c2"].map(k=>val(el,k)),D=a1*b2-a2*b1;
    let res;if(D!==0)res=tx("genau eine Lösung","exactly one solution")+`: x = ${nf((c1*b2-c2*b1)/D)}, y = ${nf((a1*c2-a2*c1)/D)}`;else{const same=a1*c2===a2*c1&&b1*c2===b2*c1;res=same?tx("gleiche Gerade: unendlich viele Lösungen","same line: infinitely many solutions"):tx("parallel: keine Lösung","parallel: no solution")}
    el.querySelector("#eq").innerHTML=`I: ${eq(a1,b1,c1)} · II: ${eq(a2,b2,c2)}<small>${res}</small>`;
    const line=(a,b,c,col)=>h=>b!==0?h.curve(x=>(c-a*x)/b,col):a!==0?`<line x1="${h.X(c/a)}" y1="0" x2="${h.X(c/a)}" y2="${h.H}" stroke="${col}" stroke-width="3"/>`:"";
    plane(sv,[-6,6],[-6,6],h=>line(a1,b1,c1,"var(--pen)")(h)+line(a2,b2,c2,"var(--red)")(h)+(D!==0?h.pt((c1*b2-c2*b1)/D,(a1*c2-a2*c1)/D,`(${nf((c1*b2-c2*b1)/D)}|${nf((a1*c2-a2*c1)/D)})`,"var(--ok)"):""))};
  el.addEventListener("input",d);watch(sv,d)};

export const gen=()=>{let a1,b1,a2,b2;const nz=()=>{let v;do v=ri(-5,5);while(!v);return v};do{a1=nz();b1=nz();a2=nz();b2=nz()}while(a1*b2-a2*b1===0);
  const x=ri(-5,5),y=ri(-5,5),c1=a1*x+b1*y,c2=a2*x+b2*y;
  return{q:tx(`Löse das Gleichungssystem I: ${eq(a1,b1,c1)} und II: ${eq(a2,b2,c2)}.`,`Solve the system I: ${eq(a1,b1,c1)} and II: ${eq(a2,b2,c2)}.`),f:[["x",x],["y",y]],s:[tx(`Additionsverfahren: I mal ${nf(b2)}, II mal ${nf(b1)}, dann subtrahieren, damit y wegfällt`,`Elimination: I times ${nf(b2)}, II times ${nf(b1)}, then subtract so that y cancels`),`${nf(a1*b2-a2*b1)}x = ${nf(c1*b2-c2*b1)} → x = ${nf(x)}`,tx(`x in I einsetzen: ${nf(a1)} · ${nf(x)} + ${nf(b1)}y = ${nf(c1)} → y = ${nf(y)}`,`Substitute x into I: ${nf(a1)} · ${nf(x)} + ${nf(b1)}y = ${nf(c1)} → y = ${nf(y)}`),tx("Probe in II","Check in II")+`: ${nf(a2)} · ${nf(x)} + ${nf(b2)} · ${nf(y)} = ${nf(c2)} ✓`]}};

export const text={
de:["Jede lineare Gleichung mit x und y ist eine Gerade. Die Lösung des Systems ist der Punkt, der auf beiden Geraden liegt: ihr Schnittpunkt.",["Additionsverfahren: Gleichungen so multiplizieren, dass beim Addieren oder Subtrahieren eine Variable wegfällt.","Einsetzungsverfahren: eine Gleichung nach y auflösen und in die andere einsetzen.","Parallele Geraden: keine Lösung. Gleiche Gerade: unendlich viele."],"Beim Multiplizieren einer Gleichung die rechte Seite vergessen. Alles mal 3 heisst auch die Zahl rechts mal 3."],
en:["Every linear equation in x and y is a line. The solution of the system is the point on both lines: where they intersect.",["Elimination: multiply the equations so that adding or subtracting removes one variable.","Substitution: solve one equation for y and substitute into the other.","Parallel lines: no solution. The same line: infinitely many."],"Forgetting the right side when multiplying an equation. Times 3 means the number on the right times 3 too."]};
