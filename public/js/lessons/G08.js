import {tx,nf,ri,pick,sl,val,watch,plane} from '../core.js';

const TRI=[[1,1],[3,1],[1.5,2.5]];

export const widget=el=>{el.innerHTML=`<div class="eq" id="eq"></div><div class="fig"><svg id="sv"></svg></div><div class="ctl">${sl("k",tx("Streckfaktor k","Scale factor k"),-2,2.5,.25,2)}</div>`;
  const sv=el.querySelector("#sv"),d=()=>{const k=val(el,"k"),img=TRI.map(([x,y])=>[k*x,k*y]);
    el.querySelector("#eq").innerHTML=`k = ${nf(k)}<small>${tx(`Längen mal ${nf(Math.abs(k))}, Fläche mal k² = ${nf(k*k)}, Winkel bleiben gleich`,`Lengths times ${nf(Math.abs(k))}, area times k² = ${nf(k*k)}, angles stay the same`)}${k<0?tx(" · k negativ: das Bild liegt auf der anderen Seite von Z"," · k negative: the image is on the other side of Z"):""}</small>`;
    plane(sv,[-5,6],[-5,6],h=>{const poly=(pts,c,f)=>`<polygon points="${pts.map(p=>h.X(p[0])+","+h.Y(p[1])).join(" ")}" fill="${f}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
      return TRI.map((p,i)=>`<line x1="${h.X(0)}" y1="${h.Y(0)}" x2="${h.X(img[i][0])}" y2="${h.Y(img[i][1])}" stroke="var(--mut)" stroke-dasharray="4 4"/>`).join("")+poly(TRI,"var(--pen)","color-mix(in srgb,var(--pen) 15%,transparent)")+poly(img,"var(--red)","color-mix(in srgb,var(--red) 12%,transparent)")+h.pt(0,0,"Z","var(--ink)",-14,-8)})};
  el.addEventListener("input",d);watch(sv,d)};

export const gen=()=>{const L=ri(2,9),F=ri(3,20),k=pick([2,3,.5,1.5,-2]);
  return{q:tx(`Ein Dreieck hat eine Seite von ${L} cm und die Fläche ${F} cm². Es wird zentrisch gestreckt mit k = ${nf(k)}. Wie lang ist die Bildseite, wie gross die Bildfläche?`,`A triangle has a side of ${L} cm and an area of ${F} cm². It is enlarged from a centre with k = ${nf(k)}. How long is the image side, how big the image area?`),f:[[tx("Seite in cm","Side in cm"),Math.abs(k)*L],[tx("Fläche in cm²","Area in cm²"),k*k*F]],s:[tx(`Längen mal |k|: ${L} · ${nf(Math.abs(k))} = ${nf(Math.abs(k)*L)} cm`,`Lengths times |k|: ${L} · ${nf(Math.abs(k))} = ${nf(Math.abs(k)*L)} cm`),tx(`Flächen mal k²: ${F} · ${nf(k*k)} = ${nf(k*k*F)} cm²`,`Areas times k²: ${F} · ${nf(k*k)} = ${nf(k*k*F)} cm²`),tx("Warum k²? Die Fläche wächst in zwei Richtungen, also zweimal mit k.","Why k²? Area grows in two directions, so by k twice.")]}};

export const text={
de:["Eine zentrische Streckung vergrössert oder verkleinert eine Figur von einem Zentrum Z aus. Das Bild ist ähnlich: gleiche Form, gleiche Winkel, andere Grösse.",["Jeder Punkt P wandert auf dem Strahl ZP: ZP′ = k · ZP.","Alle Längen werden mit |k| multipliziert, Flächen mit k², Volumen mit |k|³.","Zwei Figuren sind ähnlich, wenn sie in allen Winkeln übereinstimmen. Dann stehen entsprechende Seiten im selben Verhältnis."],"Die Fläche auch nur mit k multiplizieren. Doppelte Seitenlänge heisst vierfache Fläche."],
en:["An enlargement makes a figure bigger or smaller from a centre Z. The image is similar: same shape, same angles, different size.",["Each point P moves along the ray ZP: ZP′ = k · ZP.","All lengths are multiplied by |k|, areas by k², volumes by |k|³.","Two figures are similar if all their angles match. Then corresponding sides are in the same ratio."],"Multiplying the area by k too. Double the side length means four times the area."]};
