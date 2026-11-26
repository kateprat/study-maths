import {NE,NO,AE} from './data.js';
// ---------- storage ----------
export let P={s:{},c:{},k:"SG",y:2,f:"Alle",lang:"de",th:"auto"};
try{const s=JSON.parse(localStorage.getItem("gymi-mathe")||"null");if(s)P=Object.assign(P,s)}catch(e){}
export const save=()=>{try{localStorage.setItem("gymi-mathe",JSON.stringify(P))}catch(e){}};
export const st=id=>P.s[id]||"";
export const tx=(de,en)=>P.lang==="en"?en:de;

export const nm=t=>P.lang==="en"?NE[t.id]:t.n,note=t=>P.lang==="en"?(NO[t.id]||""):t.note,an=a=>P.lang==="en"?AE[a]:a;
// ---------- helpers ----------
export const $=s=>document.querySelector(s);
export const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
export const pick=a=>a[Math.floor(Math.random()*a.length)];
export const nf=(x,d=2)=>{const r=Math.round(x*10**d)/10**d;return (r<0?"−":"")+Math.abs(r).toLocaleString("de-CH",{maximumFractionDigits:d})};
export const poly=ts=>{let s="";ts.forEach(([c,v])=>{if(!c)return;const a=Math.abs(c),t=(a===1&&v?"":nf(a))+v;s+=s?(c<0?" − ":" + ")+t:(c<0?"−":"")+t});return s||"0"};
export const sh=(v,n)=>v===0?n:`(${n} ${v>0?"−":"+"} ${nf(Math.abs(v))})`;
export const deg=Math.PI/180;
export let ROS=[];
export const clearROS=()=>{ROS.forEach(r=>r.disconnect());ROS.length=0};
export const watch=(el,fn)=>{const ro=new ResizeObserver(fn);ro.observe(el);ROS.push(ro)};
export function ev(src){ // tiny safe parser: numbers, + − * / ^, (), π, √
  let s=String(src).trim().replace(/\s+/g,"").replace(/,/g,".").replace(/[−–]/g,"-").replace(/[·×]/g,"*").replace(/:/g,"/").replace(/pi|π/gi,"p").replace(/sqrt|√/gi,"r");
  if(!s)return NaN;let i=0;const peek=()=>s[i];
  const atom=()=>{const c=peek();if(c==="("){i++;const v=expr();if(s[i]!==")")throw 0;i++;return v}
    if(c==="p"){i++;return Math.PI}if(c==="r"){i++;return Math.sqrt(power())}
    const m=s.slice(i).match(/^\d+(\.\d+)?|^\.\d+/);if(!m)throw 0;i+=m[0].length;return parseFloat(m[0])};
  const power=()=>{let b=atom();if(peek()==="^"){i++;return b**unary()}return b};
  const unary=()=>{if(peek()==="-"){i++;return -unary()}if(peek()==="+"){i++;return unary()}return power()};
  const term=()=>{let v=unary();for(;;){const c=peek();if(c==="*"){i++;v*=unary()}else if(c==="/"){i++;v/=unary()}else if(c&&/[\d(pr.]/.test(c)){v*=unary()}else return v}};
  const expr=()=>{let v=term();for(;;){if(peek()==="+"){i++;v+=term()}else if(peek()==="-"){i++;v-=term()}else return v}};
  try{const v=expr();return i===s.length?v:NaN}catch(e){return NaN}
}
export const sl=(id,lab,min,max,step,val)=>`<div class="sl"><label for="${id}">${lab}</label><output id="${id}o"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></div>`;
export const val=(el,id)=>{const i=el.querySelector("#"+id);el.querySelector("#"+id+"o").textContent=nf(+i.value);return +i.value};

// coordinate plane with equal scale
export function plane(svg,xr,yr,extra){
  const W=svg.clientWidth,H=svg.clientHeight;if(!W||!H)return;
  const s=Math.min(W/(xr[1]-xr[0]),H/(yr[1]-yr[0])),cx=(xr[0]+xr[1])/2,cy=(yr[0]+yr[1])/2;
  const X=x=>W/2+(x-cx)*s,Y=y=>H/2-(y-cy)*s,x0=cx-W/2/s,x1=cx+W/2/s,y0=cy-H/2/s,y1=cy+H/2/s;
  const stp=s<26?2:1;let g="";
  for(let x=Math.ceil(x0);x<=x1;x++)g+=`<line x1="${X(x)}" y1="0" x2="${X(x)}" y2="${H}" stroke="var(--grid)"/>`;
  for(let y=Math.ceil(y0);y<=y1;y++)g+=`<line x1="0" y1="${Y(y)}" x2="${W}" y2="${Y(y)}" stroke="var(--grid)"/>`;
  g+=`<line x1="0" y1="${Y(0)}" x2="${W}" y2="${Y(0)}" stroke="var(--mut)" stroke-width="1.5"/><line x1="${X(0)}" y1="0" x2="${X(0)}" y2="${H}" stroke="var(--mut)" stroke-width="1.5"/>`;
  for(let x=Math.ceil(x0/stp)*stp;x<=x1-0.5;x+=stp)if(x)g+=`<text x="${X(x)}" y="${Y(0)+18}" text-anchor="middle" font-size="12">${nf(x)}</text>`;
  for(let y=Math.ceil(y0/stp)*stp;y<=y1-0.5;y+=stp)if(y)g+=`<text x="${X(0)-8}" y="${Y(y)+4}" text-anchor="end" font-size="12">${nf(y)}</text>`;
  g+=`<text x="${W-10}" y="${Y(0)-8}" text-anchor="end">x</text><text x="${X(0)+10}" y="16">y</text>`;
  const h={X,Y,s,x0,x1,y0,y1,W,H};
  h.curve=(f,col="var(--pen)",w=3)=>{let d="",pen=false;for(let k=0;k<=240;k++){const x=x0+(x1-x0)*k/240,y=f(x);if(!isFinite(y)||y>y1+20||y<y0-20){pen=false;continue}d+=(pen?"L":"M")+X(x).toFixed(1)+" "+Y(y).toFixed(1);pen=true}return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`};
  h.pt=(x,y,lab,col="var(--red)",dx=10,dy=-10)=>`<circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="${col}" stroke="var(--card)" stroke-width="2"/>`+(lab?`<text x="${X(x)+dx}" y="${Y(y)+dy}" ${dx<0?'text-anchor="end"':""} font-weight="600">${lab}</text>`:"");
  svg.innerHTML=g+extra(h);
}

