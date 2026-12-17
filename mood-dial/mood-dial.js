/* mood-dial: drop on any page that uses CSS variables. Configure with window.MOOD_DIAL before this file loads. */
(()=>{
const C=window.MOOD_DIAL;if(!C)return console.warn('mood-dial: set window.MOOD_DIAL first');
const root=document.documentElement,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const locked={};let x=C.start?.[0]??.5,y=C.start?.[1]??.5;
let live=false; // nothing on the page changes until the user moves something
// the position carries over to other pages with the same dial, until the tab closes
const KEY='mood-dial:'+JSON.stringify([C.x,C.y,C.vars]);
try{const m=JSON.parse(sessionStorage.getItem(KEY));if(m){live=true;x=m.x;y=m.y;Object.assign(locked,m.locked)}}catch{}
const keep=()=>{try{live?sessionStorage.setItem(KEY,JSON.stringify({x,y,locked})):sessionStorage.removeItem(KEY)}catch{}};
// corners: [top-left, top-right, bottom-left, bottom-right]
const mix=([a,b,c,d])=>(a*(1-x)+b*x)*(1-y)+(c*(1-x)+d*x)*y;
const dp=v=>v.step<1?String(v.step).split('.')[1].length:0;
const val=v=>+(v.name in locked?locked[v.name]:Math.round(mix(v.corners)/v.step)*v.step).toFixed(dp(v));
const host=document.createElement('div');document.body.append(host);
const s=host.attachShadow({mode:'open'});
s.innerHTML=`<style>
:host{all:initial}*{box-sizing:border-box}
.p{position:fixed;right:18px;bottom:18px;width:276px;max-height:calc(100vh - 36px);overflow:auto;background:#16181b;color:#eceef0;border-radius:16px;padding:14px;font:13px/1.35 system-ui,sans-serif;box-shadow:0 18px 50px -12px rgb(0 0 0/.45);z-index:2147483000}
.p.min>:not(.h){display:none}.h{display:flex;justify-content:space-between;align-items:center;font-weight:600;margin-bottom:10px}.min .h{margin:0}
button{font:600 12.5px/1 system-ui;color:#eceef0;background:#2a2e33;border:0;border-radius:8px;padding:10px;cursor:pointer}button:hover{background:#363b41}
:focus-visible{outline:2px solid #9cc7ff;outline-offset:2px}.h button{padding:6px 9px}
.pad{position:relative;height:186px;border-radius:12px;background-color:#22262a;background-image:radial-gradient(#4a5159 1px,transparent 1.2px);background-size:18px 18px;background-position:center;touch-action:none;cursor:crosshair}
.pad span{position:absolute;color:#aab1b9;font-size:12px;pointer-events:none}.l{left:9px;top:50%;transform:translateY(-50%)}.r{right:9px;top:50%;transform:translateY(-50%)}.t{top:7px;left:50%;transform:translateX(-50%)}.b{bottom:7px;left:50%;transform:translateX(-50%)}
.k{all:unset;position:absolute;width:26px;height:26px;margin:-13px;border-radius:50%;background:#fff;box-shadow:0 2px 10px rgb(0 0 0/.5);pointer-events:none}.k:focus-visible{outline:3px solid #9cc7ff;outline-offset:3px}
details{margin:12px 0}summary{cursor:pointer;color:#aab1b9}.row{display:grid;grid-template-columns:82px 1fr 46px;gap:8px;align-items:center;margin-top:9px}.row input{width:100%;accent-color:#9cc7ff;margin:0}.row output{text-align:right;font-variant-numeric:tabular-nums;color:#aab1b9}.row.on output{color:#9cc7ff}
.f{display:grid;grid-template-columns:1fr 1fr;gap:8px}.f .c{grid-column:1/-1;background:#eceef0;color:#16181b}.f .c:hover{background:#fff}
</style><div class="p"><div class="h"><span>Mood dial</span><button class="m" aria-expanded="true">Hide</button></div>
<div class="pad"><span class="l"></span><span class="r"></span><span class="t"></span><span class="b"></span><button class="k" aria-label="Mood. Use the arrow keys to move"></button></div>
<details><summary>Fine-tune one thing</summary><div class="rows"></div></details>
<div class="f"><button class="o">Hold for original</button><button class="z">Start over</button><button class="c">Copy for Claude</button></div></div>`;
const $=q=>s.querySelector(q),pad=$('.pad'),k=$('.k');
[['.l',C.x[0]],['.r',C.x[1]],['.t',C.y[0]],['.b',C.y[1]]].forEach(([q,t])=>$(q).textContent=t);
$('.rows').innerHTML=C.vars.map((v,i)=>`<label class="row"><span></span><input type="range" data-i="${i}" min="${Math.min(...v.corners)}" max="${Math.max(...v.corners)}" step="${v.step}"><output></output></label>`).join('');
const rows=[...s.querySelectorAll('.row')];rows.forEach((r,i)=>r.firstChild.textContent=C.vars[i].label);
function draw(){k.style.left=x*100+'%';k.style.top=y*100+'%';C.vars.forEach((v,i)=>{const n=val(v);if(live)root.style.setProperty(v.name,n+(v.unit||''));rows[i].children[1].value=n;rows[i].children[2].textContent=n+(v.unit||'');rows[i].classList.toggle('on',v.name in locked)});keep()}
const move=e=>{live=true;const b=pad.getBoundingClientRect();x=clamp((e.clientX-b.left)/b.width,0,1);y=clamp((e.clientY-b.top)/b.height,0,1);draw()};
pad.addEventListener('pointerdown',e=>{pad.setPointerCapture(e.pointerId);move(e);pad.onpointermove=move;k.focus({preventScroll:true})});
for(const e of['pointerup','pointercancel'])pad.addEventListener(e,()=>pad.onpointermove=null);
k.addEventListener('keydown',e=>{const d={ArrowLeft:[-.05,0],ArrowRight:[.05,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[e.key];if(d){e.preventDefault();live=true;x=clamp(x+d[0],0,1);y=clamp(y+d[1],0,1);draw()}});
$('.rows').addEventListener('input',e=>{live=true;locked[C.vars[e.target.dataset.i].name]=+e.target.value;draw()});
const o=$('.o'),off=()=>C.vars.forEach(v=>root.style.removeProperty(v.name));
o.onpointerdown=off;o.onpointerup=o.onpointerleave=o.onblur=draw;o.onkeydown=e=>{if(e.key===' '||e.key==='Enter')off()};o.onkeyup=draw;
$('.z').onclick=()=>{for(const n in locked)delete locked[n];[x,y]=C.start||[.5,.5];live=false;off();draw()};
$('.m').onclick=e=>{const c=$('.p').classList.toggle('min');e.target.textContent=c?'Show':'Hide';e.target.setAttribute('aria-expanded',!c)};
$('.c').onclick=async e=>{if(!live){e.target.textContent='Drag the dot first';return setTimeout(()=>e.target.textContent='Copy for Claude',1900)}const t=`Apply this mood to ${C.file||'the page'}. Update these CSS variables at their source, then remove mood-dial:\n\n:root {\n${C.vars.map(v=>`  ${v.name}: ${val(v)}${v.unit||''};`).join('\n')}\n}`;try{await navigator.clipboard.writeText(t);e.target.textContent='Copied. Paste it to Claude'}catch{e.target.textContent='Copy was blocked by the browser'}setTimeout(()=>e.target.textContent='Copy for Claude',1900)};
window.moodDial={set(a,b){live=true;x=a;y=b;draw()}};draw();
})();
