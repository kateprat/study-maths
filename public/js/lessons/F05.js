import {tx,nf,pick,sl,val,watch,plane} from '../core.js';

const pw=n=>n===1?"x":`x<sup>${n<0?"−":""}${Math.abs(n)}</sup>`;

export const widget=el=>{el.innerHTML=`<div class="eq" id="eq"></div><div class="fig"><svg id="sv"></svg></div><div class="ctl">${sl("n",tx("Exponent n","Exponent n"),-3,5,1,3)}</div>`;
  const sv=el.querySelector("#sv"),d=()=>{const n=val(el,"n");
    const info=n===0?tx("n = 0: y = 1, eine waagrechte Gerade","n = 0: y = 1, a horizontal line"):(n%2===0?tx("gerade: symmetrisch zur y-Achse, geht durch (−1|1) und (1|1)","even: symmetric about the y-axis, passes through (−1|1) and (1|1)"):tx("ungerade: punktsymmetrisch zum Ursprung, geht durch (−1|−1) und (1|1)","odd: symmetric about the origin, passes through (−1|−1) and (1|1)"))+(n<0?tx(" · negativ: Hyperbel, x = 0 und y = 0 sind Asymptoten"," · negative: hyperbola, x = 0 and y = 0 are asymptotes"):"");
    el.querySelector("#eq").innerHTML=`y = ${pw(n)}<small>${info}</small>`;
    plane(sv,[-4,4],[-4,4],h=>[2,3,-1].filter(m=>m!==n).map(m=>h.curve(x=>x**m,"var(--line)",1.5)).join("")+h.curve(x=>n<0&&Math.abs(x)<0.02?NaN:x**n)+h.pt(1,1,"(1|1)")+(n!==0?h.pt(-1,(-1)**n,`(−1|${(-1)**n<0?"−1":"1"})`,"var(--red)",-12,-10):""))};
  el.addEventListener("input",d);watch(sv,d)};

export const gen=()=>{const n=pick([-3,-2,-1,2,3,4,5]),k=2**n,ks=n<0?`1/${2**-n}`:String(k),m=(-1)**n;
  return{q:tx(`Die Potenzfunktion f(x) = xⁿ geht durch P(2|${ks}). Bestimme n und f(−1).`,`The power function f(x) = xⁿ passes through P(2|${ks}). Find n and f(−1).`),f:[["n",n],["f(−1)",m]],s:[`2ⁿ = ${ks} → n = ${n}${n<0?tx(" (Kehrwert heisst negativer Exponent)"," (reciprocal means negative exponent)"):""}`,`f(−1) = (−1)<sup>${n}</sup> = ${m}`,n%2===0?tx("n gerade → f(−1) = f(1) = 1","n even → f(−1) = f(1) = 1"):tx("n ungerade → f(−1) = −f(1) = −1","n odd → f(−1) = −f(1) = −1")]}};

export const text={
de:["Potenzfunktionen y = xⁿ sehen je nach n ganz verschieden aus. Am wichtigsten ist, ob n gerade oder ungerade und ob n positiv oder negativ ist.",["Alle gehen durch (1|1).","n gerade: Form wie eine Parabel, symmetrisch zur y-Achse. n ungerade: Form wie x³, punktsymmetrisch zum Ursprung.","n negativ: Hyperbel. y = x⁻ⁿ = 1 / xⁿ, nicht definiert bei x = 0."],"x⁻² mit −x² verwechseln. x⁻² = 1 / x² ist immer positiv, −x² ist immer negativ."],
en:["Power functions y = xⁿ look very different depending on n. What matters most is whether n is even or odd, and positive or negative.",["All of them pass through (1|1).","n even: shaped like a parabola, symmetric about the y-axis. n odd: shaped like x³, symmetric about the origin.","n negative: a hyperbola. y = x⁻ⁿ = 1 / xⁿ, undefined at x = 0."],"Confusing x⁻² with −x². x⁻² = 1 / x² is always positive, −x² is always negative."]};
