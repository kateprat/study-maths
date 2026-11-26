import {tx,nf,poly,ri,pick,sl,val,watch,plane} from '../core.js';

export const widget=el=>{let k="lin";
  const FN={lin:{n:tx("Gerade","Line")},sq:{n:"x² (x ≥ 0)"},ex:{n:"2ˣ"}};
  el.innerHTML=`<div class="chips">${Object.keys(FN).map(x=>`<button class="chip" data-f="${x}">${FN[x].n}</button>`).join("")}</div><div class="eq" id="eq"></div><div class="fig"><svg id="sv"></svg></div><div class="ctl">${sl("m",tx("Gerade: m","Line: m"),-3,3,.5,2)}${sl("q",tx("Gerade: q","Line: q"),-3,3,1,-1)}${sl("p",tx("Punkt: x","Point: x"),-2,3,.5,1)}</div>`;
  const sv=el.querySelector("#sv"),d=()=>{const m=val(el,"m"),q=val(el,"q"),p=val(el,"p");
    el.querySelectorAll("[data-f]").forEach(b=>b.classList.toggle("on",b.dataset.f===k));
    let f,g,ef,eg;
    if(k==="lin"){f=x=>m*x+q;g=m?x=>(x-q)/m:null;ef=`f(x) = ${poly([[m,"x"],[q,""]])}`;eg=m?`f⁻¹(x) = ${poly([[1/m,"x"],[-q/m,""]])}`:tx("m = 0: keine Umkehrfunktion (waagrecht)","m = 0: no inverse (horizontal)")}
    else if(k==="sq"){f=x=>x>=0?x*x:NaN;g=x=>x>=0?Math.sqrt(x):NaN;ef="f(x) = x², x ≥ 0";eg="f⁻¹(x) = √x"}
    else{f=x=>2**x;g=x=>x>0?Math.log2(x):NaN;ef="f(x) = 2ˣ";eg="f⁻¹(x) = log₂ x"}
    const fp=f(p),okp=isFinite(fp);
    el.querySelector("#eq").innerHTML=`${ef} → ${eg}<small>${tx("Spiegeln an y = x: aus jedem Punkt (a|b) wird (b|a)","Reflect in y = x: every point (a|b) becomes (b|a)")}${okp?` · (${nf(p)}|${nf(fp)}) → (${nf(fp)}|${nf(p)})`:""}</small>`;
    plane(sv,[-5,5],[-5,5],h=>h.curve(x=>x,"var(--mut)",1.5).replace("<path",'<path stroke-dasharray="6 5"')+h.curve(f)+(g?h.curve(g,"var(--red)"):"")+(okp&&g?h.pt(p,fp,"P","var(--pen)")+h.pt(fp,p,"P′"):"")+`<text x="${h.X(h.x1)-10}" y="${h.Y(h.x1)+24}" text-anchor="end" fill="var(--mut)">y = x</text>`)};
  el.addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(b){k=b.dataset.f;d()}});
  el.addEventListener("input",d);watch(sv,d)};

export const gen=()=>{const m=pick([2,4,-2,.5,-4,5,-.5]),q=ri(-5,5)||3;
  return{q:tx(`Bestimme die Umkehrfunktion von f(x) = ${poly([[m,"x"],[q,""]])}. Gib Steigung und y-Achsenabschnitt von f⁻¹ an.`,`Find the inverse of f(x) = ${poly([[m,"x"],[q,""]])}. Give the slope and y-intercept of f⁻¹.`),f:[[tx("Steigung","Slope"),1/m],[tx("y-Achsenabschnitt","y-intercept"),-q/m]],s:[`y = ${poly([[m,"x"],[q,""]])}`,tx("Nach x auflösen","Solve for x")+`: x = (y ${q<0?"+ "+nf(-q):"− "+nf(q)}) / ${nf(m)}`,tx("x und y tauschen","Swap x and y")+`: f⁻¹(x) = ${poly([[1/m,"x"],[-q/m,""]])}`,tx(`Kontrolle: die Steigung von f⁻¹ ist der Kehrwert 1/${nf(m)}.`,`Check: the slope of f⁻¹ is the reciprocal 1/${nf(m)}.`)]}};

export const text={
de:["Die Umkehrfunktion f⁻¹ macht f rückgängig: Wenn f aus 2 die 7 macht, macht f⁻¹ aus 7 die 2. Ihr Graph ist der Graph von f, gespiegelt an der Geraden y = x.",["Gleichung y = f(x) nach x auflösen.","Dann x und y vertauschen. Das Ergebnis ist f⁻¹(x).","Es gibt sie nur, wenn jeder y-Wert höchstens einmal vorkommt. Bei x² schränkt man deshalb auf x ≥ 0 ein."],"f⁻¹(x) mit 1 / f(x) verwechseln. Die Umkehrfunktion von 2x ist x / 2, nicht 1 / (2x)."],
en:["The inverse function f⁻¹ undoes f: if f turns 2 into 7, f⁻¹ turns 7 into 2. Its graph is the graph of f reflected in the line y = x.",["Solve y = f(x) for x.","Then swap x and y. The result is f⁻¹(x).","It only exists if each y-value appears at most once. That's why x² is restricted to x ≥ 0."],"Confusing f⁻¹(x) with 1 / f(x). The inverse of 2x is x / 2, not 1 / (2x)."]};
