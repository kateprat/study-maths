import {tx,nf,ri,sl,val,watch,deg} from '../core.js';

export const widget=el=>{el.innerHTML=`<div class="eq" id="eq"></div><div class="fig"><svg id="sv"></svg></div><div class="ctl">${sl("k",tx("Faktor k = ZA′ : ZA","Factor k = ZA′ : ZA"),1.25,3,.25,2)}${sl("w",tx("Winkel bei Z in °","Angle at Z in °"),15,70,1,35)}</div>`;
  const sv=el.querySelector("#sv"),d=()=>{const k=val(el,"k"),w=val(el,"w"),Wd=sv.clientWidth,H=sv.clientHeight;if(!Wd)return;
    const ZA=4,ZB=5,AB=Math.sqrt(ZA*ZA+ZB*ZB-2*ZA*ZB*Math.cos(w*deg)),u=[Math.cos(w/2*deg),-Math.sin(w/2*deg)],v=[Math.cos(w/2*deg),Math.sin(w/2*deg)];
    const P={Z:[0,0],A:[ZA*u[0],ZA*u[1]],B:[ZB*v[0],ZB*v[1]]};P.A2=[k*P.A[0],k*P.A[1]];P.B2=[k*P.B[0],k*P.B[1]];
    const xs=Object.values(P).map(p=>p[0]),ys=Object.values(P).map(p=>p[1]),s=Math.min((Wd-80)/(Math.max(...xs)+.5),(H-60)/(Math.max(...ys)-Math.min(...ys))),ox=40,oy=H/2-(Math.max(...ys)+Math.min(...ys))/2*s,X=p=>[ox+p[0]*s,oy+p[1]*s];
    const ln=(a,b,c,w2=2.5,ex="")=>`<line x1="${X(P[a])[0]}" y1="${X(P[a])[1]}" x2="${X(P[b])[0]}" y2="${X(P[b])[1]}" stroke="${c}" stroke-width="${w2}" ${ex}/>`;
    const lb=(p,t,dx,dy)=>`<circle cx="${X(P[p])[0]}" cy="${X(P[p])[1]}" r="5" fill="var(--ink)"/><text x="${X(P[p])[0]+dx}" y="${X(P[p])[1]+dy}" font-weight="600">${t}</text>`;
    el.querySelector("#eq").innerHTML=`ZA′ : ZA = ZB′ : ZB = A′B′ : AB = ${nf(k)}<small>ZA = ${ZA}, ZA′ = ${nf(k*ZA)} · ZB = ${ZB}, ZB′ = ${nf(k*ZB)} · AB = ${nf(AB)}, A′B′ = ${nf(k*AB)}</small>`;
    sv.innerHTML=ln("Z","A2","var(--mut)",2)+ln("Z","B2","var(--mut)",2)+ln("A","B","var(--pen)",4)+ln("A2","B2","var(--red)",4)+lb("Z","Z",-18,5)+lb("A","A",-6,-12)+lb("B","B",-6,24)+lb("A2","A′",6,-12)+lb("B2","B′",6,24)};
  el.addEventListener("input",d);watch(sv,d)};

export const gen=()=>{const za=ri(2,6),aa=ri(1,5),zb=ri(3,8),ab=ri(2,6),k=(za+aa)/za;
  return{q:tx(`Zwei Strahlen gehen von Z aus, AB ∥ A′B′. ZA = ${za} cm, AA′ = ${aa} cm, ZB = ${zb} cm, AB = ${ab} cm. Berechne ZB′ und A′B′.`,`Two rays start at Z, AB ∥ A′B′. ZA = ${za} cm, AA′ = ${aa} cm, ZB = ${zb} cm, AB = ${ab} cm. Calculate ZB′ and A′B′.`),f:[["ZB′ in cm",zb*k,.02],["A′B′ in cm",ab*k,.02]],s:[`ZA′ = ZA + AA′ = ${za} + ${aa} = ${za+aa} cm`,tx("1. Strahlensatz","1st intercept theorem")+`: ZB′ / ZB = ZA′ / ZA → ZB′ = ${zb} · ${za+aa} / ${za} = ${nf(zb*k)} cm`,tx("2. Strahlensatz (Strecken immer von Z aus messen!)","2nd intercept theorem (always measure from Z!)")+`: A′B′ / AB = ZA′ / ZA → A′B′ = ${ab} · ${za+aa} / ${za} = ${nf(ab*k)} cm`]}};

export const text={
de:["Zwei Strahlen aus einem Punkt Z werden von zwei parallelen Geraden geschnitten. Dann wachsen alle Strecken im gleichen Verhältnis k: was doppelt so weit von Z weg ist, ist auch doppelt so lang.",["1. Strahlensatz: ZA′ : ZA = ZB′ : ZB (Abschnitte auf den Strahlen).","2. Strahlensatz: A′B′ : AB = ZA′ : ZA (die parallelen Strecken).","Gleichung mit einem Verhältnis aufstellen und nach der gesuchten Strecke auflösen."],"Beim 2. Strahlensatz AA′ statt ZA′ nehmen. Die parallelen Strecken muss man immer mit Strecken ab Z vergleichen."],
en:["Two rays from a point Z are cut by two parallel lines. Then every length grows by the same factor k: twice as far from Z means twice as long.",["1st theorem: ZA′ : ZA = ZB′ : ZB (sections along the rays).","2nd theorem: A′B′ : AB = ZA′ : ZA (the parallel segments).","Set up one ratio equation and solve for the length you want."],"Using AA′ instead of ZA′ in the 2nd theorem. The parallel segments must always be compared with lengths measured from Z."]};
