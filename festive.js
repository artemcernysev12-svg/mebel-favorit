/* Новогоднее оформление: снег, сугробы, гирлянда на шапке, ветки в фильтрах, товаре и корзине, зимняя полоса внизу.
   Подключается из site-ui.js только с 15 декабря по 14 января. Удалить: убрать загрузчик и этот файл.
   Выбор посетителя: localStorage mf_snow = 1 | 0. Ссылка с ?sneg=1 или ?sneg=0 задаёт его сразу. */
(function(){
'use strict';
if(window.__MF_FEST__)return;window.__MF_FEST__=1;
var KEY='mf_snow',CARDS='.pcard,.tilex,.hi-c,.favTrustCard';
var ICON='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2 3.8 16.8M9.4 4l2.6 2.4L14.6 4M9.4 20l2.6-2.4 2.6 2.4M3.6 10.7l3.4-1-.8-3.4M20.4 13.3l-3.4 1 .8 3.4M20.4 10.7l-3.4-1 .8-3.4M3.6 13.3l3.4 1-.8 3.4"/></svg>';
var HAT="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 32'%3E%3Cpath d='M6 23C8 10 17 3 27 5c5 1 8 5 8 11-3-3-6-4-8-3 2 3 3 6 3 10z' fill='%23d8323a'/%3E%3Cpath d='M20 5c4 1 6 4 7 8 1 3 3 6 3 10h-6C24 16 23 10 20 5z' fill='%23b3222b'/%3E%3Crect x='3' y='21' width='30' height='8' rx='4' fill='%23fff'/%3E%3Ccircle cx='35' cy='18' r='4.4' fill='%23fff'/%3E%3C/svg%3E\")";

var FLAKE="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%239fb6d6' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2 3.8 16.8M9.4 4l2.6 2.4L14.6 4M9.4 20l2.6-2.4 2.6 2.4'/%3E%3C/svg%3E\")";

var css=document.createElement('style');
css.textContent=
'#festSnow{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:80}'+
'#festCaps{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:5}'+
'#festCaps svg{position:absolute;left:0;top:0;overflow:visible;display:block}'+
'#festCaps g{transform:scaleY(0);transform-origin:0 0}'+
'#festCaps g.grow{transform:scaleY(1);transition:transform 30s cubic-bezier(.16,.6,.5,1)}'+
'.hero{position:relative}'+
'.festGar{position:absolute;left:0;top:100%;width:100%;height:40px;overflow:hidden;pointer-events:none}'+
'.festGar svg{position:absolute;left:0;top:0;transition:opacity .35s,transform .35s}'+
'.festGar .sm,.fest-low .festGar .lg{opacity:0;transform:translateY(-8px)}.fest-low .festGar .sm{opacity:1;transform:none}'+
'.fest-on .festGar .b{animation:festTw 3.6s ease-in-out infinite}'+
'.fest-on .festGar .b1{animation-delay:-1.2s}.fest-on .festGar .b2{animation-delay:-2.4s}'+
'.festTop{position:sticky;top:0;height:0;margin:0 -16px;z-index:6;pointer-events:none}'+
'.festTop svg{position:absolute;top:-17px}.festTop .rim{left:0;width:100%;height:12px}.festTop .fir{right:14px}'+
'@media(max-width:860px){.festTop .fir{right:76px}}'+
'.fsep{position:relative}.fsep::after{content:"";position:absolute;left:50%;top:-7px;width:30px;height:15px;margin-left:-15px;background:var(--bg2) '+FLAKE+' center/13px no-repeat}'+
'#mOv .mBox{isolation:isolate}'+
'#festIn{position:sticky;top:0;width:100%;height:0;flex:none;z-index:-1;pointer-events:none}'+
'#festIn canvas{position:absolute;left:0;top:0;width:100%}.festCorner{position:absolute;left:0;top:0;z-index:-1;pointer-events:none}.festCorner svg{display:block}'+
'@media(max-width:860px){.festCorner .fir{width:104px;height:auto}}'+
'.mCta{position:relative}'+
'.festBtnCap{position:absolute;left:0;top:-6px;width:100%;height:14px;z-index:2;pointer-events:none;transform-origin:0 11px;transition:transform 9s cubic-bezier(.16,.6,.5,1)}.festBtnCap.off{transform:scaleY(0);transition:none}'+
'#festFx{position:absolute;left:0;top:-24px;width:100%;height:150px;z-index:3;pointer-events:none}'+
'#festBtnF{display:none;align-items:center;gap:6px;height:38px;padding:0 12px;margin:0 auto 0 12px;border-radius:11px;border:1px solid var(--line);background:rgba(255,255,255,.05);font-size:13.5px;font-weight:700;white-space:nowrap;cursor:pointer}'+
'.fest-mb #festBtnF{display:inline-flex}.fest-mb .festTop .fir{width:62px;height:auto}'+
'@media(max-width:860px){.fest-mb .festTop .fir{right:70px}}@media(max-width:340px){.fest-mb .festTop .fir{display:none}}'+
'.festEdge{position:absolute;pointer-events:none;overflow:visible;z-index:3}'+
'html:not(.fest-on) :is(.festEdge,.festBtnCap,.festTop .rim){display:none}'+
'#festFoot{position:relative;height:166px;overflow:hidden}#festFoot>svg{display:block}'+
'.cb.festCb{padding-bottom:0;overflow-x:clip}.festCb #festFoot{width:100vw;max-width:none;margin-left:calc(50% - 50vw)}'+
'#festFoot .sn{transition:opacity 5s}#festFoot .bare .sn{opacity:0;transition:none}'+
'#festSanta{position:absolute;left:0;top:6px;pointer-events:none}#festSanta svg,.festGift svg{display:block}'+
'.festGift{position:absolute;opacity:0;pointer-events:none}'+
'@keyframes festTw{0%,100%{opacity:1}50%{opacity:.38}}'+
'.logo-i,.mss-logo-i{position:relative;overflow:visible!important}'+
'.logo-i::after,.mss-logo-i::after{content:"";position:absolute;left:-7px;top:-9px;width:27px;height:22px;background:'+HAT+' center/contain no-repeat;transform:rotate(-20deg);pointer-events:none}'+
'.festBtn{color:var(--muted);padding:0;font-family:inherit}'+
'.festBtn[aria-pressed=true]{color:#dcecff;border-color:rgba(190,220,255,.45);background:rgba(150,195,255,.16)}'+
'.festBtn:focus-visible{outline:2px solid var(--accent);outline-offset:2px}'+
'@media(max-width:960px){#festBtn{display:none}}'+
'#festBtnM{position:absolute;right:18px;bottom:40px;display:none;align-items:center;gap:7px;height:44px;padding:0 13px;border-radius:12px;border:1px solid var(--line);background:rgba(255,255,255,.05);font-size:14px;font-weight:700;cursor:pointer}'+
'#festBtnM[aria-pressed=true],#festBtnF[aria-pressed=true]{background:rgba(150,195,255,.16)}';
document.head.appendChild(css);

/* ---------- выбор посетителя ---------- */
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,q=/[?&]sneg=([01])/.exec(location.search),saved=q&&q[1];
try{if(q)localStorage.setItem(KEY,q[1]);else saved=localStorage.getItem(KEY);}catch(_){}
var on=saved==null?!calm:saved==='1';

function makeBtn(id,cls,label){
  var b=document.createElement('button');b.type='button';b.id=id;b.className=cls+' festBtn';b.innerHTML=ICON+(label?'<span>'+label+'</span>':'');
  b.addEventListener('click',function(){on=!on;try{localStorage.setItem(KEY,on?'1':'0');}catch(_){}apply();});return b;
}
var btnD=makeBtn('festBtn','hdrCartBtn',''),btnM=makeBtn('festBtnM','','Снег'),btnF=makeBtn('festBtnF','','Снег');
var cart=document.getElementById('hdrCartBtn'),hero=document.querySelector('.hero');
if(cart)cart.parentNode.insertBefore(btnD,cart);
if(hero)hero.appendChild(btnM);

/* ---------- гирлянда на шапке: вверху страницы пышная, при прокрутке тонкая ---------- */
var COL=['#FFD54F','#ff6b5e','#FFE9B0','#5fd08a'];
function wireSvg(W,cls,step,sag,z){
  var n=Math.max(2,Math.round(W/step)),s=W/n,wire='M0 1',bulbs='',k=0;
  for(var i=0;i<n;i++){
    wire+='Q'+(i*s+s/2).toFixed(1)+' '+(1+sag*2)+' '+((i+1)*s).toFixed(1)+' 1';
    for(var j=1;j<=5;j++){
      var t=j/6,x=(i+t)*s,y=1+sag*4*t*(1-t),a=(t-.5)*-26,c=COL[k%4];
      bulbs+='<g class="b b'+(k%3)+'" transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+a.toFixed(0)+') scale('+z+')"><circle cy="8" r="13" fill="'+c+'" opacity=".13"/><circle cy="8" r="8" fill="'+c+'" opacity=".2"/><rect x="-2" y="0" width="4" height="4" rx="1" fill="#3c4a3f"/><path d="M0 14C-4.6 11-4 4-2 3.4h4C4 4 4.6 11 0 14z" fill="'+c+'"/></g>';k++;
    }
  }
  return '<svg class="'+cls+'" width="'+W+'" height="40"><path d="'+wire+'" fill="none" stroke="#3f5a49" stroke-width="'+(z<1?1.2:1.6)+'"/>'+bulbs+'</svg>';
}
var gars=[document.querySelector('header'),document.getElementById('mobStickySearch')].filter(Boolean).map(function(h){
  var g=document.createElement('div');g.className='festGar';g.setAttribute('aria-hidden','true');h.insertBefore(g,h.firstChild);return g;});
function garland(){
  var W=document.documentElement.clientWidth;
  gars.forEach(function(g){g.innerHTML=wireSvg(W,'lg',190,14,1)+wireSvg(W,'sm',150,5,.62);});
}
function low(){document.documentElement.classList.toggle('fest-low',scrollY>70);}
addEventListener('scroll',low,{passive:true});low();

/* ---------- еловая ветка с шарами ---------- */
var GR=['#1d5638','#2c7450','#429a68'];
function fir(w,h,branches,balls){
  var p=['','',''],stem='',snow='';
  branches.forEach(function(b){ // [x,y,угол,длина,провисание]
    var N=Math.round(b[3]/2.6),x=b[0],y=b[1],a=b[2];stem+='M'+x+' '+y;
    for(var i=0;i<=N;i++){
      var t=i/N,L=(1-t*.62)*b[3]*.2+3;
      [-1,1].forEach(function(s){var q=a+s*(.62+Math.random()*.25);p[(i+(s>0?1:0)+(Math.random()*2|0))%3]+='M'+x.toFixed(1)+' '+y.toFixed(1)+'l'+(Math.cos(q)*L).toFixed(1)+' '+(Math.sin(q)*L).toFixed(1);});
      if(i%5===2)snow+='<ellipse cx="'+x.toFixed(1)+'" cy="'+(y-2).toFixed(1)+'" rx="'+(5-t*2.5).toFixed(1)+'" ry="1.9" fill="#f1f7ff" opacity=".92"/>';
      a+=b[4]/N;x+=Math.cos(a)*2.6;y+=Math.sin(a)*2.6;stem+='L'+x.toFixed(1)+' '+y.toFixed(1);
    }
  });
  var o='<svg class="fir" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" aria-hidden="true"><path d="'+stem+'" stroke="#5a4030" stroke-width="2" fill="none"/>';
  p.forEach(function(d,i){o+='<path d="'+d+'" stroke="'+GR[i]+'" stroke-width="1.5" stroke-linecap="round" fill="none"/>';});
  o+=snow;
  balls.forEach(function(b){ // [x,y ветки,длина нити,радиус,цвет,тень]
    var cy=b[1]+b[2]+b[3];
    o+='<path d="M'+b[0]+' '+b[1]+'V'+(cy-b[3])+'" stroke="#d9c07a" stroke-width=".8"/><circle cx="'+b[0]+'" cy="'+cy+'" r="'+b[3]+'" fill="'+b[4]+'"/><path d="M'+(b[0]-b[3]*.2)+' '+(cy+b[3]*.94)+'A'+b[3]+' '+b[3]+' 0 0 0 '+(b[0]+b[3]*.94)+' '+(cy-b[3]*.3)+'A'+b[3]*1.3+' '+b[3]*1.3+' 0 0 1 '+(b[0]-b[3]*.2)+' '+(cy+b[3]*.94)+'" fill="'+b[5]+'"/><ellipse cx="'+(b[0]-b[3]*.35)+'" cy="'+(cy-b[3]*.4)+'" rx="'+b[3]*.26+'" ry="'+b[3]*.17+'" fill="#fff" opacity=".75"/><rect x="'+(b[0]-1.8)+'" y="'+(cy-b[3]-2)+'" width="3.6" height="3" rx=".8" fill="#d9c07a"/>';
  });
  return o+'</svg>';
}
var RED=['#d8323a','#9d1f29'],GOLD=['#FFD54F','#d39a1c'];
function firTop(){return fir(124,66,[[70,-3,2.75,62,-.5],[66,-3,.35,56,.35],[70,-4,1.75,30,.2]],[[34,15,5,6.5].concat(RED),[70,18,13,7.5].concat(GOLD),[101,14,4,5].concat(RED)]);}
function firCorner(){return fir(190,150,[[-4,-2,.12,165,.28],[-3,-2,1.45,122,-.3],[-4,-4,.75,104,.1]],[[118,22,12,9].concat(GOLD),[62,50,10,10].concat(RED),[20,84,12,8].concat(GOLD)]);}
function rim(){ // снег, свисающий с верхней кромки внутрь панели
  var d='M0 0H400V4',x=400;while(x>0){var s=Math.min(x,16+Math.random()*26);d+='q'+(-s/2).toFixed(1)+' '+(3+Math.random()*7).toFixed(1)+' '+(-s).toFixed(1)+' 0';x-=s;}
  return '<svg class="rim" viewBox="0 0 400 12" preserveAspectRatio="none" aria-hidden="true"><path d="'+d+'Z" fill="#eef5ff"/></svg>';
}
function uri(svg){return 'url("data:image/svg+xml,'+encodeURIComponent(svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))+'")';}
(function(){ // подсказки поиска и все окна «Опции»: снежная кромка и ветка фоном, разметка магазина не трогается
  var f=uri(firTop()),r=uri(rim().replace('viewBox="0 0 400 12"','width="400" height="12" viewBox="0 0 400 12"')),e=document.createElement('style');
  e.textContent='.ssug{background-image:'+r+','+f+'!important;background-repeat:repeat-x,no-repeat!important;background-position:0 0,right 34px top 0!important;background-size:400px 11px,78px auto!important;padding-top:15px}'+
  '.kf-dialog .kf-head{background-image:'+r+','+f+';background-repeat:repeat-x,no-repeat;background-position:0 0,right 84px top 0;background-size:400px 12px,124px auto}'+
  '@media(max-width:600px){.kf-dialog .kf-head{background-position:0 0,right 60px top 0;background-size:400px 10px,66px auto}}@media(max-width:380px){.kf-dialog .kf-head{background-size:400px 10px,0 0}}';
  document.head.appendChild(e);
})();
function deco(cls,html){var e=document.createElement('div');e.className=cls;e.setAttribute('aria-hidden','true');e.innerHTML=html;return e;}

/* ---------- фильтры: на телефоне кнопка снега рядом с заголовком ---------- */
var side=document.getElementById('sidebar');
if(side){
  var sh=side.querySelector('.sb-head');if(sh)sh.insertBefore(btnF,sh.children[1]||null);
  side.insertBefore(deco('festTop',rim()+firTop()),side.firstChild);
}

/* ---------- зимняя сцена внизу блока «Нужна консультация»: домики, ёлки, Санта ---------- */
var cb=document.getElementById('cbBlock'),foot=document.querySelector('body>footer'),fd=null,homes=[],santa=null,seen=false,flight=0;
if(cb||foot){fd=deco('','');fd.id='festFoot';if(cb){cb.classList.add('festCb');cb.appendChild(fd);}else foot.parentNode.insertBefore(fd,foot);}
function deer(x,red){
  return '<g transform="translate('+x+' 0)" fill="#a9744a" stroke="#a9744a" stroke-linecap="round" stroke-linejoin="round"><path d="M14 26q14-5 25 0 4 6-1 10-12 4-24 1-5-5 0-11z" stroke-width="1"/><path d="M34 29L44 13l7 3-9 19z" stroke-width="1"/><ellipse cx="52" cy="14.5" rx="7.5" ry="4" transform="rotate(16 52 14.5)" stroke="none"/><path d="M45 11l-5-1 4 4z" stroke-width="1"/>'+
  '<g fill="none" stroke-width="2.4"><path d="M38 35l9 6 7-3M35 36l6 9 8 2M17 35l-8 7-8 1M20 37l-5 9-8 4M13 27l-4-3"/></g><path d="M47 10q-5-4-3-10M44.500 5l-5-2M49 10q0-6 5-9M51 4.500l5 .5" fill="none" stroke="#e3c9a2" stroke-width="1.500"/><path d="M33 26l7 11M20 25v12" fill="none" stroke="#d8323a" stroke-width="2.200"/><circle cx="54" cy="13" r=".9" fill="#1b1b1b" stroke="none"/>'+
  (red?'<circle cx="59.500" cy="16.500" r="6" fill="#ff5148" opacity=".28" stroke="none"/><circle cx="59.500" cy="16.500" r="2.300" fill="#ff4438" stroke="none"/>':'<circle cx="59.300" cy="16.500" r="1.600" fill="#3a2618" stroke="none"/>')+'</g>';
}
function box3(x,y,s,c,l){return '<g transform="translate('+x+' '+y+')"><rect width="'+s+'" height="'+s+'" rx="1.500" fill="'+c+'"/><path d="M'+s/2+' 0v'+s+'M0 '+s/2+'h'+s+'" stroke="'+l+'" stroke-width="2"/><path d="M'+s/2+' 0q-5-5-5-1 1 2 5 1 5-5 5-1-1 2-5 1" fill="none" stroke="'+l+'" stroke-width="1.400"/></g>';}
function santaSvg(n){
  var w=92+n*46+22,o='<svg width="'+w+'" height="66" viewBox="0 -6 '+w+' 66">';
  o+='<path d="M66 24Q90 34 '+(92+(n-1)*46+36)+' 27" fill="none" stroke="#d9c07a" stroke-width="1.200"/>';
  for(var i=0;i<n;i++)o+=deer(92+i*46,i===n-1);
  o+=box3(9,3,10,'#2f7a50','#FFD54F')+box3(21,-1,11,'#3a6fd0','#fff')+'<path d="M6 27Q2 9 18 9q17 0 15 18z" fill="#8a5a34"/><path d="M8 14q9 4 21 0" fill="none" stroke="#6b4425" stroke-width="1.500"/>'+
  '<path d="M35 27q-1-17 11-17t12 17z" fill="#d8323a"/><path d="M52 17q7 3 13 5" stroke="#d8323a" stroke-width="5" stroke-linecap="round"/><circle cx="66" cy="22.500" r="2.800" fill="#fff"/><circle cx="48" cy="5" r="6" fill="#f3c6a5"/><path d="M42 5q0 11 8 11 6-2 5-9-3 2-6 0-3 1-7-2z" fill="#fff"/><circle cx="51" cy="4" r=".9" fill="#222"/><circle cx="54" cy="6" r="1.500" fill="#e58f77"/><path d="M41 2Q42-7 50-6q5 1 5 7z" fill="#d8323a"/><path d="M44-3q-7 0-8 5" fill="none" stroke="#d8323a" stroke-width="4" stroke-linecap="round"/><circle cx="35.500" cy="3.500" r="2.600" fill="#fff"/><rect x="40" y="-.5" width="16" height="3.600" rx="1.800" fill="#fff"/>'+
  '<path d="M3 21q1 19 14 21h38q13-1 15-20-6 5-12 4H24Q8 27 3 21z" fill="#b3222b"/><path d="M3 21q5 6 21 6h34q6 0 12-5" fill="none" stroke="#FFD54F" stroke-width="2.200" stroke-linecap="round"/><path d="M18 42v7M52 42v7M5 49h58q10 0 11-9" fill="none" stroke="#FFD54F" stroke-width="2.400" stroke-linecap="round"/>';
  return o+'</svg>';
}
function footer(){
  if(!fd)return;var W=document.documentElement.clientWidth,o='',x,i=0,X0=Math.min(150,W*.3);homes=[];
  function tree(x,y,h,c){var r='',n='';for(var k=0;k<3;k++){var w=h*(.2+k*.1),t=y-h+k*h*.24;r+='M'+x+' '+t.toFixed(1)+'l'+w.toFixed(1)+' '+(h*.4).toFixed(1)+'h'+(-2*w).toFixed(1)+'z';
      if(k)n+='M'+(x-w*.95).toFixed(1)+' '+(t+h*.39).toFixed(1)+'l'+(w*.4).toFixed(1)+' '+(-h*.17).toFixed(1)+'q'+(w*.1).toFixed(1)+' '+(h*.12).toFixed(1)+' '+(w*.5).toFixed(1)+' '+(h*.15).toFixed(1)+'z';}
    return '<g class="tree"><path d="'+r+'" fill="'+c+'"/><path class="sn" d="M'+x+' '+(y-h)+'l'+(h*.09)+' '+(h*.18)+'q'+(-h*.09)+' '+(h*.05)+' '+(-h*.18)+' 0z'+n+'" fill="#dfeaf8"/></g>';}
  function house(x,y){homes.push(x+13);return '<path d="M'+(x-24)+' '+y+'v-26l24-17 24 17v26z" fill="#1a2438"/><path d="M'+(x+10)+' '+(y-48)+'h8v18l-8-6z" fill="#2a3750"/><rect x="'+(x+8.5)+'" y="'+(y-50)+'" width="11" height="3.500" rx="1.700" fill="#e6effa"/><path d="M'+(x-30)+' '+(y-23)+'l30-22 30 22-4 3-26-18-26 18z" fill="#e6effa"/><rect x="'+(x-15)+'" y="'+(y-23)+'" width="12" height="12" rx="1.500" fill="#FFD54F"/><rect x="'+(x+4)+'" y="'+(y-23)+'" width="12" height="12" rx="1.500" fill="#FFD54F"/><path d="M'+(x-9)+' '+(y-23)+'v12M'+(x+10)+' '+(y-23)+'v12" stroke="#1a2438" stroke-width="1.400"/>';}
  for(x=18;x<W;x+=34+(i*37%29),i++)o+=tree(x,150,30+(i*23%26),i%2?'#1b3348':'#1f4058');
  for(x=X0;x<W-40;x+=390)o+=house(x,150);
  for(x=70,i=0;x<W;x+=150+(i*53%70),i++)if(Math.abs((x-X0+195)%390-195)>46)o+=tree(x,156,38+(i*17%18),'#1d4a3a');
  var d='M0 152';for(x=0;x<W;x+=180)d+='q45 -14 90 -3t90 3';
  fd.innerHTML='<svg width="'+W+'" height="166">'+o+'<path d="'+d+'V166H0z" fill="#dfe9f6"/></svg>';
  santa=deco('',santaSvg(W<700?2:3));santa.id='festSanta';fd.appendChild(santa);fly();
}
// Санта пролетает над домиками и бросает подарки в трубы; летает, только пока блок на экране
function fly(){
  clearTimeout(flight);if(!santa)return;
  fd.querySelectorAll('.festGift').forEach(function(g){g.remove();});santa.getAnimations&&santa.getAnimations().forEach(function(a){a.cancel();});
  var W=document.documentElement.clientWidth,z=W<700?.8:1,L=santa.offsetWidth;
  santa.style.transformOrigin='0 0';santa.style.transform='translateX('+Math.max(0,W-L*z-24)+'px) scale('+z+')';
  if(!on||!seen||!santa.animate||!W)return;
  var from=-L*z-10,path=W+10-from,T=Math.max(9,path/95)*1000,k=[];
  for(var i=0;i<=12;i++)k.push({transform:'translate('+(from+path*i/12).toFixed(1)+'px,'+(12+Math.sin(i*1.5)*9).toFixed(1)+'px) scale('+z+') rotate('+(Math.cos(i*1.5)*2.5).toFixed(1)+'deg)'});
  santa.animate(k,{duration:T,fill:'both'});
  homes.forEach(function(x,i){
    var g=deco('festGift','<svg width="15" height="18" viewBox="-1 -5 15 18">'+box3(0,0,13,['#d8323a','#2f7a50','#3a6fd0','#b98420'][i%4],i%2?'#fff':'#FFE9B0')+'</svg>');g.style.left=(x-7)+'px';g.style.top='0';fd.appendChild(g);
    if(g.animate)g.animate([{transform:'translateY(44px) rotate(-14deg)',opacity:1},{transform:'translateY(68px) rotate(10deg)',opacity:1,offset:.55},{transform:'translateY(88px) rotate(0)',opacity:1,offset:.93},{transform:'translateY(96px) scale(.3)',opacity:0}],{duration:1300,delay:T*(x-from-20*z)/path,easing:'ease-in'});
  });
  flight=setTimeout(fly,T+5000);
}
if(fd&&window.IntersectionObserver)new IntersectionObserver(function(e){var v=e[e.length-1].isIntersecting;if(v!==seen){seen=v;fly();}}).observe(fd);
function shake(g){
  if(!on||g.classList.contains('bare'))return;
  var r=g.getBoundingClientRect();g.classList.add('bare');setTimeout(function(){g.classList.remove('bare');},2500);
  for(var i=0;i<34;i++){var t=Math.random();page.b.push({x:r.left+r.width/2+(Math.random()-.5)*r.width*t,y:r.top+r.height*t*.85,vx:(Math.random()-.5)*40,vy:-Math.random()*30,g:210,r:.8+Math.random()*1.7,t:0,life:.6+Math.random()*.7});}
}

/* ---------- сугробы ---------- */
var layer=document.createElement('div');layer.id='festCaps';layer.setAttribute('aria-hidden','true');document.body.appendChild(layer);
var caps=new Map(),hovered=null,NS='http://www.w3.org/2000/svg';
function capPath(w){
  // верх волнистый, низ чуть заходит на карточку, по краям повторяет её скругление
  var n=Math.max(5,Math.round(w/24)),st=(w-12)/n,p=[],i,h=5+Math.random()*2;
  for(i=0;i<=n;i++){h+=(Math.random()-.5)*6;h=Math.max(4,Math.min(12,h));p.push([6+i*st,-h*Math.min(1,.45+Math.min(i,n-i)*.4)]);}
  var d='M2 7Q2 '+p[0][1].toFixed(1)+' '+p[0][0]+' '+p[0][1].toFixed(1);
  for(i=1;i<=n;i++){var a=p[i-1],b=p[i],m=((a[0]+b[0])/2).toFixed(1);d+='C'+m+' '+a[1].toFixed(1)+' '+m+' '+b[1].toFixed(1)+' '+b[0].toFixed(1)+' '+b[1].toFixed(1);}
  d+='Q'+(w-2)+' '+p[n][1].toFixed(1)+' '+(w-2)+' 7Q'+(w-7)+' 2 '+(w-14)+' 2.5';
  var x=w-14;while(x>40){var s=14+Math.random()*16;if(x-s<14)break;d+='q'+(-s/2).toFixed(1)+' '+(Math.random()*4.5).toFixed(1)+' '+(-s).toFixed(1)+' 0';x-=s;}
  return {d:d+'L14 2.5Q7 2 2 7Z',p:p};
}
function addCap(el,w){
  var svg=document.createElementNS(NS,'svg'),path=capPath(w);
  svg.setAttribute('width',w);svg.setAttribute('height',1);
  svg.innerHTML='<g><path d="'+path.d+'" fill="url(#festG)"/></g>';
  layer.appendChild(svg);
  var c={el:el,svg:svg,g:svg.firstChild,p:path.p,w:w,x:0,y:0,wait:0};
  caps.set(el,c);return c;
}
function dropCap(c){c.svg.remove();caps.delete(c.el);}
function scan(){
  // только карточки рядом с экраном; позиции в координатах страницы, поэтому прокрутка идёт без дрожания
  var o=layer.getBoundingClientRect(),H=innerHeight,now=performance.now(),seen=new Set();
  document.querySelectorAll(CARDS).forEach(function(el){
    var r=el.getBoundingClientRect();if(!r.width||r.bottom<-200||r.top>H+200)return;
    seen.add(el);var c=caps.get(el),w=Math.round(r.width);
    if(c&&Math.abs(c.w-w)>2){dropCap(c);c=null;}
    if(!c){c=addCap(el,w);c.wait=now+80;}
    // пока карточка приподнята наведением, сугроба на ней нет: сдвиг не заметен
    var x=r.left-o.left,y=r.top-o.top;
    if(x!==c.x||y!==c.y){c.x=x;c.y=y;c.svg.style.transform='translate('+x+'px,'+y+'px)';}
    if(c.wait&&now>c.wait&&el!==hovered){c.wait=0;c.g.classList.add('grow');}
  });
  caps.forEach(function(c){if(!seen.has(c.el))dropCap(c);});
}
function shed(el){
  var c=caps.get(el);if(!c)return;
  var k=0;try{k=new DOMMatrix(getComputedStyle(c.g).transform).d;}catch(_){}
  c.g.classList.remove('grow');c.wait=performance.now()+2200;
  if(k<.08)return;
  var r=el.getBoundingClientRect();
  for(var x=4;x<r.width-4;x+=6){
    var i=Math.min(c.p.length-1,Math.round((x-6)/((c.w-12)/(c.p.length-1)))),h=-c.p[Math.max(0,i)][1]*k;
    for(var m=0;m<1+h/5;m++)page.b.push({x:r.left+x+Math.random()*5,y:r.top-Math.random()*h,vx:(Math.random()-.5)*46,vy:-Math.random()*50,g:520,r:.9+Math.random()*(1+h*.24),t:0,life:.7+Math.random()*.8});
  }
  if(page.b.length>900)page.b.splice(0,page.b.length-900);
}

/* ---------- снегопад: одна сцена на страницу, вторая внутри окна товара позади фото и текста ---------- */
var raf=0,last=0,scanAt=0,slow=0,share=1,sy=scrollY;
function sprite(draw){var c=document.createElement('canvas');c.width=c.height=48;var g=c.getContext('2d');g.translate(24,24);draw(g);return c;}
var DOT=sprite(function(g){var a=g.createRadialGradient(0,0,0,0,0,23);a.addColorStop(0,'rgba(255,255,255,1)');a.addColorStop(.35,'rgba(240,247,255,.85)');a.addColorStop(1,'rgba(220,235,255,0)');g.fillStyle=a;g.fillRect(-24,-24,48,48);});
var STAR=sprite(function(g){g.strokeStyle='#eef6ff';g.lineWidth=4;g.lineCap='round';for(var i=0;i<6;i++){g.rotate(Math.PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-21);g.moveTo(-6,-18);g.lineTo(0,-12);g.lineTo(6,-18);g.stroke();}});
function Scene(cv,dens,min){this.cv=cv;this.cx=cv.getContext('2d');this.dens=dens;this.min=min;this.W=this.H=0;this.f=[];this.b=[];}
Scene.prototype={
  flake:function(f,top){
    var z=Math.random();f.z=z;f.star=Math.random()<.13;f.r=f.star?5+z*3:1.3+z*z*3;f.v=22+z*48;f.a=.35+z*.55;
    f.x=Math.random()*this.W;f.y=top?-10-Math.random()*60:Math.random()*this.H;f.ph=Math.random()*6.3;f.w=.4+Math.random()*.7;f.rot=Math.random()*6;return f;
  },
  size:function(W,H){
    var d=Math.min(1.5,devicePixelRatio||1);this.W=W;this.H=H;this.cv.width=W*d;this.cv.height=H*d;this.cx.imageSmoothingQuality='high';this.cx.setTransform(d,0,0,d,0,0);
    var n=Math.round(Math.max(this.min,Math.min(120,W*H/this.dens))*share);while(this.f.length<n)this.f.push(this.flake({},false));this.f.length=n;
  },
  clear:function(){this.cx.clearRect(0,0,this.W,this.H);},
  hit:function(x0,y0,x1,y1,R,dt){
    var S=this,dx=x1-x0,dy=y1-y0,l=dx*dx+dy*dy,cl=function(v){return Math.max(-500,Math.min(500,v));},vx=cl(dx/dt),vy=cl(dy/dt);
    S.f.forEach(function(f){var t=l?Math.max(0,Math.min(1,((f.x-x0)*dx+(f.y-y0)*dy)/l)):0,ax=f.x-x0-t*dx,ay=f.y-y0-t*dy;
      if(ax*ax+ay*ay>=R*R)return;
      for(var i=0,n=f.star?9:5;i<n;i++){var a=Math.random()*6.3,s=25+Math.random()*75;S.b.push({x:f.x,y:f.y,vx:Math.cos(a)*s+vx*.22,vy:Math.sin(a)*s+vy*.22,g:130,r:.7+Math.random()*1.1,t:0,life:.45+Math.random()*.5});}
      S.flake(f,true);});
  },
  draw:function(dt,ds,tops,quiet){
    var S=this,cx=S.cx,W=S.W,H=S.H;S.clear();
    S.f.forEach(function(f){
      var py=f.y,i,c,a=f.a;f.ph+=dt*f.w;f.y+=f.v*dt;f.x+=Math.sin(f.ph)*14*dt;
      if(ds&&Math.abs(ds)<400)f.y-=ds*(.15+f.z*.25);
      if(!ds)for(i=0;i<tops.length;i++){c=tops[i];if(py<c[1]&&f.y>=c[1]&&f.x>c[0]&&f.x<c[0]+c[2]&&Math.random()<.75){S.flake(f,true);break;}}
      if(f.y>H+12)S.flake(f,true);else if(f.y<-90)f.y=H+8;
      if(f.x<-10)f.x=W+8;else if(f.x>W+10)f.x=-8;
      if(quiet&&f.x>quiet.left&&f.x<quiet.right&&f.y>quiet.top&&f.y<quiet.bottom)a*=.28; // над полями фильтра снег еле заметен
      cx.globalAlpha=a;
      if(f.star){f.rot+=dt*.5;cx.save();cx.translate(f.x,f.y);cx.rotate(f.rot);cx.drawImage(STAR,-f.r,-f.r,f.r*2,f.r*2);cx.restore();}
      else cx.drawImage(DOT,f.x-f.r,f.y-f.r,f.r*2,f.r*2);
    });
    cx.fillStyle='#f3f8ff';
    S.b=S.b.filter(function(b){
      b.t+=dt;if(b.t>b.life)return false;b.vy+=b.g*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
      cx.globalAlpha=Math.min(1,(1-b.t/b.life)*1.6);cx.beginPath();cx.arc(b.x,b.y,b.r,0,6.3);cx.fill();return true;
    });
    cx.globalAlpha=1;
  }
};
var cv=document.createElement('canvas');cv.id='festSnow';cv.setAttribute('aria-hidden','true');
var page=new Scene(cv,10500,26);
function size(){page.size(document.documentElement.clientWidth,innerHeight);}

/* ---------- окно товара ---------- */
var ov=document.getElementById('mOv'),box=ov&&ov.querySelector('.mBox'),inner=null,item=null,btnCap=null,fx=null;
if(box){
  inner=deco('','');inner.id='festIn';var corner=deco('festCorner',firCorner());box.insertBefore(corner,box.firstChild);var ic=document.createElement('canvas');inner.insertBefore(ic,inner.firstChild);box.insertBefore(inner,box.firstChild);
  item=new Scene(ic,9000,22);
  var cta=box.querySelector('.mCta');
  if(cta)cta.appendChild(btnCap=deco('festBtnCap','<svg width="100%" height="14" viewBox="0 0 400 14" preserveAspectRatio="none"><path d="M5 11Q4 4 20 4C60 5 70 1 110 2S170 5 210 3 280 0 320 2 370 5 384 4Q396 4 395 11 388 7 376 8q-10 6-22 0-14 4-30 0-12 5-26 0-20 3-44 0-12 6-26 0-22 3-46 0-14 5-28 0-20 4-44 0-12 5-24 0-22 3-40 0Q12 7 5 11Z" fill="#f4f9ff"/></svg>'));
  var add=document.getElementById('mAddCart');
  if(cta&&add){
    fx=new Scene(document.createElement('canvas'),1e9,0);fx.cv.id='festFx';cta.appendChild(fx.cv);
    var drop=function(){
      if(!on||btnCap.classList.contains('off'))return;
      var w=add.offsetWidth,k=1;try{k=new DOMMatrix(getComputedStyle(btnCap).transform).d;}catch(_){}if(k<.15)return;
      fx.size(cta.clientWidth,150);btnCap.classList.add('off');setTimeout(function(){btnCap.classList.remove('off');},2000);
      for(var x=6;x<w-6;x+=5)for(var m=0;m<3*k;m++)fx.b.push({x:x+Math.random()*5,y:20+Math.random()*8,vx:(Math.random()-.5)*44,vy:-Math.random()*45,g:430,r:.9+Math.random()*2.1,t:0,life:.6+Math.random()*.6});
    };
    add.addEventListener('pointerenter',drop);add.addEventListener('pointerdown',drop);
  }
  topEdge(ov,box);
}
function itemOpen(){return !!(ov&&ov.classList.contains('open'));}
// сугроб на верхней кромке окна; на телефоне окно во весь экран, кромки нет
function topEdge(host,el){
  var e=deco('festEdge',''),w=0;host.appendChild(e);
  function put(){
    var r=el.getBoundingClientRect(),o=host.getBoundingClientRect(),top=(o.height-el.offsetHeight)/2;
    if(!r.width)return;e.style.display=top<12?'none':'';
    // пока окно появляется с анимацией, берём его обычные размеры
    e.style.left=(o.width-el.offsetWidth)/2+'px';e.style.top=top+'px';
    if(w!==el.offsetWidth){w=el.offsetWidth;e.innerHTML='<svg width="'+w+'" height="1" style="overflow:visible;display:block"><path d="'+capPath(w).d+'" fill="url(#festG)"/></svg>';}
  }
  if(window.ResizeObserver){var ro=new ResizeObserver(put);ro.observe(el);ro.observe(host);}
  put();return put;
}
/* корзина и прочие окошки создаются заново при каждом открытии */
function dialog(){
  var d=document.getElementById('favInfoDlg'),b=d&&d.firstElementChild;if(!b||d.__fest)return;d.__fest=1;
  var head=b.firstElementChild;if(head){head.style.position='relative';var f=deco('',firTop());f.style.cssText='position:absolute;right:72px;top:-1px;pointer-events:none';head.appendChild(f);}
  topEdge(d,b);
}
new MutationObserver(dialog).observe(document.body,{childList:true});dialog();

function frame(t){
  raf=0;if(!on)return;
  var inItem=itemOpen();
  if(document.hidden||(!inItem&&document.body.style.overflow==='hidden')||document.getElementById('favInfoDlg')){page.clear();last=0;setTimeout(kick,350);return;}
  raf=requestAnimationFrame(frame);
  var dt=last?Math.min(.05,(t-last)/1000):.016,real=last?t-last:16;last=t;
  // слабое устройство: снега меньше
  slow=real>30&&real<400?slow+1:Math.max(0,slow-.5);if(slow>50&&share>.4){share*=.6;slow=0;size();if(item)item.W=0;}
  if(inItem){
    var w=box.clientWidth,h=Math.min(box.clientHeight,innerHeight);
    if(Math.abs(w-item.W)>1||Math.abs(h-item.H)>1){item.size(w,h);item.cv.style.height=h+'px';page.clear();}
    item.draw(dt,0,[],null);if(fx&&fx.b.length)fx.draw(dt,0,[],null);sy=scrollY;return;
  }
  if(t>scanAt){scanAt=t+250;scan();}
  var ds=scrollY-sy;sy=scrollY;
  var tops=[],o=layer.getBoundingClientRect(),q=side&&side.getBoundingClientRect();
  caps.forEach(function(c){if(c.el!==hovered)tops.push([c.x+o.left,c.y+o.top,c.w]);});
  page.draw(dt,ds,tops,q);
}
function kick(){if(on&&!raf)raf=requestAnimationFrame(frame);}

/* ---------- мышь и палец ---------- */
var mx=null,my=0,mt=0;
function strike(x0,y0,x1,y1,R,dt){
  if(itemOpen()){var r=box.getBoundingClientRect();item.hit(x0-r.left,y0-r.top,x1-r.left,y1-r.top,R,dt);}
  else if(document.body.style.overflow!=='hidden')page.hit(x0,y0,x1,y1,R,dt);
}
addEventListener('pointermove',function(e){
  if(!on||e.pointerType==='touch')return;var t=e.timeStamp;
  if(mx!==null&&t-mt<200)strike(mx,my,e.clientX,e.clientY,24,Math.max(.008,(t-mt)/1000));
  mx=e.clientX;my=e.clientY;mt=t;
},{passive:true});
// палец: при прокрутке браузер отменяет pointermove, а touchmove продолжает приходить (реже, поэтому допуск больше)
var tx=null,ty=0,tt=0,tc=null;
addEventListener('touchstart',function(e){var f=e.touches[0];tx=f.clientX;ty=f.clientY;tt=e.timeStamp;tc=null;},{passive:true});
addEventListener('touchmove',function(e){
  if(!on||tx===null)return;var f=e.touches[0],t=e.timeStamp;
  strike(tx,ty,f.clientX,f.clientY,42,Math.max(.016,Math.min(.25,(t-tt)/1000)));tx=f.clientX;ty=f.clientY;tt=t;
  if(itemOpen())return;var el=document.elementFromPoint(tx,ty),c=el&&el.closest?el.closest(CARDS+',.tree'):null;
  if(c&&c!==tc){tc=c;c.matches('.tree')?shake(c):shed(c);}
},{passive:true});
function card(e){return e.target&&e.target.closest?e.target.closest(CARDS):null;}
addEventListener('pointerover',function(e){
  if(!on||e.pointerType==='touch')return;var tr=e.target&&e.target.closest&&e.target.closest('.tree');if(tr)shake(tr);var c=card(e);if(c===hovered)return;
  if(hovered&&caps.get(hovered))caps.get(hovered).wait=performance.now()+1500;
  hovered=c;if(c)shed(c);
},{passive:true});
addEventListener('pointerdown',function(e){
  if(!on)return;strike(e.clientX,e.clientY,e.clientX,e.clientY,55,1);var tr=e.target&&e.target.closest&&e.target.closest('.tree');if(tr)shake(tr);var c=card(e);if(c)shed(c);
},{passive:true});

/* ---------- включение ---------- */
function place(){var hid=!btnD.offsetParent;btnM.style.display=hid?'inline-flex':'none';document.documentElement.classList.toggle('fest-mb',hid);}
function apply(){
  document.documentElement.classList.toggle('fest-on',on);
  var name=on?'Выключить снег':'Включить снег';
  [btnD,btnM,btnF].forEach(function(b){b.setAttribute('aria-pressed',on);b.title=name;});
  [btnD,btnM,btnF].forEach(function(b){b.setAttribute('aria-label','Снег на сайте');});
  if(typeof fly==='function')fly();
  if(on){if(!cv.parentNode)document.body.appendChild(cv);size();last=0;sy=scrollY;kick();}
  else{cancelAnimationFrame(raf);raf=0;page.b=[];if(item){item.b=[];item.clear();}if(fx){fx.b=[];fx.clear();}cv.remove();caps.forEach(dropCap);hovered=null;}
}
var defs=document.createElementNS(NS,'svg');defs.setAttribute('width',0);defs.setAttribute('height',0);
defs.innerHTML='<defs><linearGradient id="festG" gradientUnits="userSpaceOnUse" x1="0" y1="-12" x2="0" y2="7"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#eef5ff"/><stop offset="1" stop-color="#b9cde6"/></linearGradient></defs>';
layer.appendChild(defs);
var rt,rw=0;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){place();if(innerWidth!==rw){rw=innerWidth;garland();footer();}if(on)size();},150);});
rw=innerWidth;garland();footer();place();apply();
})();
