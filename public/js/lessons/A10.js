import {tx,nf,ri,pick,sl,val,watch,plane} from '../core.js';

const root=n=>n===2?"√":n===3?"∛":"∜";
const sup=(p,n)=>`<sup>${p<0?"−":""}${Math.abs(p)}/${n}</sup>`;

export const widget=el=>{el.innerHTML=`<div class="eq" id="eq"></div><div class="fig"><svg id="sv"></svg></div><div class="ctl">${sl("a",tx("Basis a","Base a"),1,16,1,8)}${sl("p",tx("Zähler p","Numerator p"),-3,4,1,2)}${sl("n",tx("Nenner n (Wurzel)","Denominator n (root)"),2,4,1,3)}</div>`;
  const sv=el.querySelector("#sv"),d=()=>{const a=val(el,"a"),p=val(el,"p"),n=val(el,"n"),e=p/n,v=a**e;
    el.querySelector("#eq").innerHTML=`a${sup(p,n)} = ${root(n)}(a${p===1?"":"<sup>"+(p<0?"−":"")+Math.abs(p)+"</sup>"}) = ${nf(v,3)}<small>${tx("Nenner = welche Wurzel, Zähler = welche Potenz","Denominator = which root, numerator = which power")} · ${a}${sup(p,n)} = (${root(n)}${a})${p===1?"":"<sup>"+(p<0?"−":"")+Math.abs(p)+"</sup>"} = ${nf(a**(1/n),3)}${p===1?"":"<sup>"+(p<0?"−":"")+Math.abs(p)+"</sup>"}${p<0?" · "+tx("negativer Exponent = Kehrwert","negative exponent = reciprocal"):""}</small>`;
    plane(sv,[-1,17],[-1,9],h=>h.curve(x=>x>0?x**e:NaN)+(v<=h.y1?h.pt(a,v,`(${a}|${nf(v)})`):""))};
  el.addEventListener("input",d);watch(sv,d)};

export const gen=()=>{const r=pick([2,3,4,5]),n=r===5?2:pick([2,3]),a=r**n,p=pick([1,2,3,-1,-2]),v=r**p;
  const vs=p<0?`1/${r**-p}`:nf(v);
  return{q:tx(`Berechne ohne Taschenrechner: ${a}${sup(p,n)}`,`Calculate without a calculator: ${a}${sup(p,n)}`),f:[[tx("Wert","Value"),v]],s:[tx(`Nenner ${n}: ${n===2?"Quadratwurzel":"Kubikwurzel"} ziehen, ${root(n)}${a} = ${r}`,`Denominator ${n}: take the ${n===2?"square":"cube"} root, ${root(n)}${a} = ${r}`),tx(`Zähler ${p}: hoch ${p} rechnen, ${r}<sup>${p}</sup> = ${vs}`,`Numerator ${p}: raise to the power ${p}, ${r}<sup>${p}</sup> = ${vs}`),p<0?tx("Negativer Exponent: Kehrwert nehmen.","Negative exponent: take the reciprocal."):tx("Tipp: zuerst die Wurzel, dann die Potenz. So bleiben die Zahlen klein.","Tip: root first, then the power. That keeps the numbers small.")]}};

export const text={
de:["Ein Bruch im Exponenten ist eine Wurzel: a^(p/n) heisst «n-te Wurzel von a, hoch p». So gelten alle Potenzgesetze auch für Wurzeln.",["Nenner n = welche Wurzel: a^(1/2) = √a, a^(1/3) = ∛a.","Zähler p = welche Potenz: a^(2/3) = (∛a)² = ∛(a²).","Negativer Exponent heisst Kehrwert: a^(−p/n) = 1 / a^(p/n)."],"Zähler und Nenner vertauschen: 8^(2/3) ist (∛8)² = 4, nicht (√8)³."],
en:["A fraction in the exponent is a root: a^(p/n) means «the n-th root of a, to the power p». So all the laws of exponents also work for roots.",["Denominator n = which root: a^(1/2) = √a, a^(1/3) = ∛a.","Numerator p = which power: a^(2/3) = (∛a)² = ∛(a²).","A negative exponent means reciprocal: a^(−p/n) = 1 / a^(p/n)."],"Swapping numerator and denominator: 8^(2/3) is (∛8)² = 4, not (√8)³."]};
