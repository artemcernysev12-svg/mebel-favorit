window.__GIZ_BEDS__=Object.assign(window.__GIZ_BEDS__||{},{"id:8219587161": {"mu": "id:8219587161", "cards": {"8219587161": {"baseKey": "ufa-bayan-100"}}, "variants": [{"key": "ufa-bayan-100", "size": "100 см", "w": 100, "cw": 100, "l": 190, "pm": false, "price": 20600, "title": "Диван прямой Баян раскладной", "card": "8219587161", "opt": "", "exec": "", "execShort": "", "sum": "ширина 100 см", "ta": {"Ширина спального места": "100", "Длина спального места": "190"}}, {"key": "ufa-bayan-120", "size": "120 см", "w": 120, "cw": 120, "l": 190, "pm": false, "price": 21600, "title": "Диван прямой Баян раскладной", "card": "8219587161", "opt": "", "exec": "", "execShort": "", "sum": "ширина 120 см", "ta": {"Ширина спального места": "120", "Длина спального места": "190"}}, {"key": "ufa-bayan-140", "size": "140 см", "w": 140, "cw": 140, "l": 190, "pm": false, "price": 22600, "title": "Диван прямой Баян раскладной", "card": "8219587161", "opt": "", "exec": "", "execShort": "", "sum": "ширина 140 см", "ta": {"Ширина спального места": "140", "Длина спального места": "190"}}, {"key": "ufa-bayan-160", "size": "160 см", "w": 160, "cw": 160, "l": 190, "pm": false, "price": 23600, "title": "Диван прямой Баян раскладной", "card": "8219587161", "opt": "", "exec": "", "execShort": "", "sum": "ширина 160 см", "ta": {"Ширина спального места": "160", "Длина спального места": "190"}}], "head": "Комплектация", "kind": "sofa", "addons": [], "keepMulti": false, "sizeLabel": "Ширина", "execLabel": "", "optLabel": ""}});window.__SOFA_TABS__=Object.assign(window.__SOFA_TABS__||{},{'уфа-евротик':true});
const ufaColors=new Map();
if (!document.querySelector('link[href*="korona-bed.css"]')) {
  const bedStyle = document.createElement('link');
  bedStyle.rel = 'stylesheet';
  bedStyle.href = '/korona-bed.css';
  document.head.append(bedStyle);
}
const _loadedScripts=new Map();function loadScriptOnce(src){if(_loadedScripts.has(src))return _loadedScripts.get(src);const p=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.async=true;s.onload=()=>resolve();s.onerror=()=>{_loadedScripts.delete(src);reject(new Error('Не удалось загрузить '+src));};document.head.appendChild(s);});_loadedScripts.set(src,p);return p;}
const KITCHEN_BUILDER_CATS=new Set(['Кухни','Гарнитуры и комплекты','Спальные гарнитуры','Прихожие и обувницы']);function itemNeedsKitchenData(it){if(!it)return false;if(KITCHEN_BUILDER_CATS.has(String(it.c||it.sheet||'')))return true;const rec=(typeof getWardrobeCoupe==='function')?getWardrobeCoupe(it):null;return!!(rec&&rec.display==='kit');}
async function ensureKitchenData(){if(typeof window.__KITCHEN_COMP__!=='undefined'&&typeof window.__KITCHEN_POOL__!=='undefined'&&typeof window.__AGAVA_MODULES__!=='undefined'&&window.__MIF_KITS_MERGED__)return;await Promise.all([loadScriptOnce('catalog-data/kitchen-comp.js?v=9dfde6e9').then(()=>loadScriptOnce('catalog-data/wardrobe-kits-mif.js?v=c5b3faa4')),loadScriptOnce('catalog-data/kitchen-pools.js?v=24235570'),loadScriptOnce('catalog-data/agava-modules.js?v=f239de04')]);}
async function ensureXLSX(){if(typeof XLSX!=='undefined')return;await loadScriptOnce('https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js');}
(function preloadKitchenDataWhenIdle(){const conn=navigator.connection||navigator.mozConnection||navigator.webkitConnection||null;const saveData=!!(conn&&conn.saveData);const slowNet=saveData||(conn&&['slow-2g','2g','3g'].includes(String(conn.effectiveType||'').toLowerCase()));if(slowNet)return;const start=()=>{ensureKitchenData().then(()=>{if(typeof apply==='function')apply();}).catch(()=>{});};const kick=()=>{if('requestIdleCallback'in window){setTimeout(()=>requestIdleCallback(start,{timeout:6000}),3000);}else{setTimeout(start,4000);}};if(document.readyState==='complete')kick();else window.addEventListener('load',kick,{once:true});})();window.SHOP_CONFIG={name:"Мебель Фаворит",city:"Стерлитамак",deliveryNote:"Доставка по Стерлитамаку и районам до 60 км",vkClubUrl:"https://vk.com/club77061353",vkChatUrl:"",avitoShopUrl:"https://www.avito.ru/brands/i257017886/all/mebel_i_interer?sellerId=609e2f55b76a86b717ae9621aae47555",phone:"8 993 052 66 54",maxPhone:"8 999 622 66 54",siteUrl:"https://мебель-фаворит.рф/"};const SEO_BASE_URL='https://мебель-фаворит.рф/';function seoCleanText(v,maxLen){const txt=String(v||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();return maxLen&&txt.length>maxLen?txt.slice(0,maxLen-1).trim()+'…':txt;}
function seoUrl(params){const u=new URL(SEO_BASE_URL);Object.entries(params||{}).forEach(([k,v])=>{if(v!==undefined&&v!==null&&String(v)!=='')u.searchParams.set(k,String(v));});return u.toString();}
function seoUrlItem(it){try{if(typeof chpuItemPath==='function'){var p=chpuItemPath(it);if(p&&p.charAt(0)==='/'&&p!=='/'&&p.indexOf('?')===-1)return SEO_BASE_URL.replace(/\/$/,'')+p;}}catch(_){}return seoUrl({item:it&&it.id});}
function seoUrlCat(cat){try{if(typeof chpuCatPath==='function'){var p=chpuCatPath(cat);if(p&&p.charAt(0)==='/'&&p!=='/'&&p.indexOf('?')===-1)return SEO_BASE_URL.replace(/\/$/,'')+p;}}catch(_){}return seoUrl({cat:cat});}
function seoSetMeta(selector,attr,value){if(value===undefined||value===null)return;let el=document.querySelector(selector);if(!el){el=document.createElement('meta');const mName=selector.match(/meta\[(name|property)=["']([^"']+)["']\]/);if(mName)el.setAttribute(mName[1],mName[2]);document.head.appendChild(el);}
el.setAttribute(attr||'content',String(value));}
function seoSetLink(rel,href){let el=document.querySelector('link[rel="'+rel+'"]');if(!el){el=document.createElement('link');el.rel=rel;document.head.appendChild(el);}
el.href=href;}
function seoItemTitle(it){const bits=[it&&it.t,it&&it.f,it&&it.col,formatMainDimsShort(it)].filter(Boolean);return seoCleanText(bits.join(' · '),95)+' — Мебель Фаворит, Стерлитамак';}
function seoItemDescription(it){const parts=[];if(it&&it.t)parts.push(it.t);if(it&&it.f)parts.push('производитель '+it.f);const dims=formatMainDimsText(it);if(dims)parts.push(dims);if(it&&it.p)parts.push('цена от '+Number(it.p).toLocaleString('ru-RU')+' ₽');parts.push('Мебель Фаворит: доставка по Стерлитамаку и районам до 60 км, консультация в сообщениях.');return seoCleanText(parts.join('. '),180);}
function seoApply({title,description,url,image,type}){title=seoCleanText(title||'Мебель Фаворит — Стерлитамак, каталог мебели',100);description=seoCleanText(description||'Каталог мебели в Стерлитамаке: шкафы, кухни, диваны, кровати. Доставка по Стерлитамаку и районам до 60 км.',180);url=url||SEO_BASE_URL;image=image||(SEO_BASE_URL+'og-preview.jpg?v=369e2ee7');document.title=title;seoSetMeta('meta[name="description"]','content',description);seoSetLink('canonical',url);seoSetMeta('meta[property="og:type"]','content',type||'website');seoSetMeta('meta[property="og:title"]','content',title);seoSetMeta('meta[property="og:description"]','content',description);seoSetMeta('meta[property="og:url"]','content',url);seoSetMeta('meta[property="og:image"]','content',image);seoSetMeta('meta[name="twitter:title"]','content',title);seoSetMeta('meta[name="twitter:description"]','content',description);seoSetMeta('meta[name="twitter:image"]','content',image);}
function seoRemoveProductJsonLd(){const old=document.getElementById('seoProductJsonLd');if(old)old.remove();document.querySelectorAll('meta[property^="product:"]').forEach(el=>el.remove());}
function seoSetProductJsonLd(it){seoRemoveProductJsonLd();if(!it)return;const offer={'@type':'Offer',priceCurrency:'RUB',url:seoUrlItem(it),availability:(function(){if(typeof STOCK==='undefined'||!STOCK.loaded)return'https://schema.org/PreOrder';try{if(typeof getDisplayAvailability==='function'){const st=getDisplayAvailability(it);if(st&&st.loaded)return'https://schema.org/'+(st.className==='instock'?'InStock':'PreOrder');}}catch(_){}
return(it._inStock||(it._stockQty&&Number(it._stockQty)>0))?'https://schema.org/InStock':'https://schema.org/PreOrder';})()};if(it.p)offer.price=String(Number(it.p));if(!offer.availability)delete offer.availability;const data={'@context':'https://schema.org','@type':'Product',name:seoCleanText(it.t||'Товар',120),description:seoItemDescription(it),sku:String(it.art||it.id||''),category:it.c||'',image:it.img?[it.img]:[SEO_BASE_URL+'og-preview.jpg?v=369e2ee7'],brand:it.f?{'@type':'Brand',name:it.f}:undefined,offers:offer};Object.keys(data).forEach(k=>{if(data[k]===undefined||data[k]==='')delete data[k];});const script=document.createElement('script');script.type='application/ld+json';script.id='seoProductJsonLd';script.textContent=JSON.stringify(data);document.head.appendChild(script);}
function updateSeoHome(){seoRemoveProductJsonLd();seoApply({title:'Мебель Фаворит — Стерлитамак, каталог мебели',description:'Мебель Фаворит — каталог мебели в Стерлитамаке: кухни, шкафы, диваны, кровати, столы. Доставка по Стерлитамаку и районам до 60 км.',url:SEO_BASE_URL,type:'website'});}
function updateSeoCategory(cat,count){seoRemoveProductJsonLd();const name=(typeof displayCategoryName==='function'?displayCategoryName(cat):cat)||'Каталог мебели';const n=Number(count||0);seoApply({title:name+' — купить в Стерлитамаке | Мебель Фаворит',description:name+' в каталоге Мебель Фаворит. '+(n?('Найдено '+n+' товаров. '):'')+'Поможем подобрать мебель по размерам, цвету и бюджету. Доставка по Стерлитамаку и районам до 60 км.',url:seoUrlCat(cat),type:'website'});}
function updateSeoProduct(it){if(!it)return;const url=seoUrlItem(it);seoApply({title:seoItemTitle(it),description:seoItemDescription(it),url,image:it.img||(SEO_BASE_URL+'og-preview.jpg?v=369e2ee7'),type:'product'});seoSetProductJsonLd(it);if(it.p){seoSetMeta('meta[property="product:price:amount"]','content',Number(it.p));seoSetMeta('meta[property="product:price:currency"]','content','RUB');}}
function updateSeoForState(){if(document.getElementById('mOv')&&document.getElementById('mOv').classList.contains('open')&&window.__CUR_ITEM__){updateSeoProduct(window.__CUR_ITEM__);}else if(typeof S!=='undefined'&&S.cat){const cnt=(typeof filtered!=='undefined'&&Array.isArray(filtered))?filtered.length:(Array.isArray(window.CATALOG)?CATALOG.filter(x=>favCatHas(S.cat,x)).length:0);let _fdef=null,_fkey='';try{_fkey=(typeof chpuFilterPathForState==='function'?chpuFilterPathForState():'').replace(/^\/|\/$/g,'');_fdef=_fkey&&window.CHPU_FILTERS?window.CHPU_FILTERS[_fkey]:null;}catch(_){}
if(_fdef&&_fdef.n){seoRemoveProductJsonLd();seoApply({title:_fdef.n+' — купить в Стерлитамаке | Мебель Фаворит',description:_fdef.n+' в каталоге «Мебель Фаворит»'+(cnt?(': '+cnt+' товаров с фото и размерами. '):'. ')+'Доставка по Стерлитамаку и районам до 60 км.',url:SEO_BASE_URL.replace(/\/$/,'')+'/'+_fkey+'/',type:'website'});}else updateSeoCategory(S.cat,cnt);}else{updateSeoHome();}}
const ADMIN_CODE='mebel2026';const STATS_KEY='favStatsV1';function statsLoad(){try{const raw=localStorage.getItem(STATS_KEY);if(!raw)return{events:[],counters:{},started:Date.now()};return JSON.parse(raw);}catch(_){return{events:[],counters:{},started:Date.now()};}}
function statsSave(s){try{localStorage.setItem(STATS_KEY,JSON.stringify(s));}catch(_){}}
function getMetrikaGoalAliases(eventName,payload){const goals=[];const p=payload||{};const cat=String(p.c||p.category||p.value||'').toLowerCase();const title=String(p.t||p.title||'').toLowerCase();const isKitchen=cat.includes('кухн')||title.includes('кухн');const isAgava=title.includes('агава')||String(p.series||'').toLowerCase().includes('агава');if(eventName==='view_item'){goals.push('open_product');if(isKitchen)goals.push('open_kitchen');if(isAgava)goals.push('open_agava');}
if(eventName==='filter_used'&&p.type==='category'){goals.push('open_category');if(isKitchen)goals.push('open_kitchen');}
if(['click_phone','click_phone_dial','click_vk_generic','click_vk_product','click_vk_calc','click_max','avito_click'].includes(eventName)){goals.push('lead_any');}
return goals;}
function sendMetrikaGoal(goalName,payload){try{const id=window.__YM_ID__||108770964;if(typeof ym==='function'&&id&&goalName){ym(id,'reachGoal',goalName,payload||{});}}catch(_){}}
window.statsTrack=function(eventName,payload){const data=payload||{};try{const goals=[eventName].concat(getMetrikaGoalAliases(eventName,data));const sent={};goals.forEach(g=>{if(!g||sent[g])return;sent[g]=true;sendMetrikaGoal(g,data);});}catch(_){}
try{const s=statsLoad();s.counters[eventName]=(s.counters[eventName]||0)+1;s.events.push({name:eventName,ts:Date.now(),data:data||null});if(s.events.length>500)s.events=s.events.slice(-500);statsSave(s);}catch(_){}};(function detectYmId(){try{const scripts=document.querySelectorAll('script');for(const s of scripts){const m=(s.textContent||'').match(/ym\(\s*(\d+)\s*,\s*["']init["']/);if(m&&m[1]&&m[1]!=='0'){window.__YM_ID__=parseInt(m[1],10);break;}}}catch(_){}})();function isAdminMode(){try{const params=new URLSearchParams(window.location.search);return params.get('admin')===ADMIN_CODE;}catch(_){return false;}}
function renderAdminPanel(){if(document.getElementById('adminPanel'))return;const s=statsLoad();const counters=s.counters||{};const events=s.events||[];const itemViews={};for(const ev of events){if(ev.name==='view_item'&&ev.data&&ev.data.id){const key=ev.data.id;if(!itemViews[key])itemViews[key]={count:0,title:ev.data.t||'—'};itemViews[key].count++;}}
const topItems=Object.entries(itemViews).sort((a,b)=>b[1].count-a[1].count).slice(0,15);const startDate=new Date(s.started||Date.now()).toLocaleDateString('ru-RU');const cfg=window.SHOP_CONFIG||{};const ymUrl=window.__YM_ID__?'https://metrika.yandex.ru/dashboard?id='+window.__YM_ID__:'https://metrika.yandex.ru/list';const totalEvents=events.length;const tot=(k)=>counters[k]||0;const div=document.createElement('div');div.id='adminPanel';div.innerHTML=`
    <div class="admin-bd"></div>
    <div class="admin-box">
      <div class="admin-h">
        <div>
          <div class="admin-t">📊 Статистика админа</div>
          <div class="admin-sub">Этот браузер · с ${esc(startDate)} · событий: ${totalEvents}</div>
        </div>
        <button class="admin-close" id="adminClose" aria-label="Закрыть">✕</button>
      </div>
      <div class="admin-body">
        <div class="admin-section">
          <div class="admin-section-h">⚡ Действия посетителей</div>
          <div class="admin-grid">
            <div class="admin-stat"><div class="admin-stat-n">${tot('view_item')}</div><div class="admin-stat-l">Открыто карточек</div></div>
            <div class="admin-stat"><div class="admin-stat-n">${tot('click_vk_product')}</div><div class="admin-stat-l">ВК по товару</div></div>
            <div class="admin-stat"><div class="admin-stat-n">${tot('click_vk_generic')}</div><div class="admin-stat-l">ВК общий</div></div>
            <div class="admin-stat"><div class="admin-stat-n">${tot('click_phone')}</div><div class="admin-stat-l">Звонок</div></div>
            <div class="admin-stat"><div class="admin-stat-n">${tot('avito_click')}</div><div class="admin-stat-l">Авито</div></div>
            <div class="admin-stat"><div class="admin-stat-n">${tot('filter_used')}</div><div class="admin-stat-l">Фильтры</div></div>
          </div>
        </div>
        <div class="admin-section">
          <div class="admin-section-h">🔥 Топ-15 просмотренных товаров</div>
          ${topItems.length ? `<table class="admin-table"><thead><tr><th>#</th><th>Товар</th><th>Просм.</th></tr></thead><tbody>${topItems.map(([id,v],i)=>`
                  <tr><td>${i+1}</td><td><a href="?item=${esc(id)}" target="_blank">${esc(v.title)}</a></td><td>${v.count}</td></tr>
                `).join('')}</tbody></table>` : '<div class="admin-empty">Пока никто не открывал карточки</div>'}
        </div>
        <div class="admin-section">
          <div class="admin-section-h">📦 Файл остатков</div>
          ${(()=>{
            const stockLoaded = typeof STOCK !== 'undefined' && STOCK.loaded;
            const date = stockLoaded ? (STOCK.date || '—') : null;
            const stockSize = stockLoaded ? Object.keys(STOCK.map||{}).length : 0;
            const cat = window.CATALOG || [];
            const withArt = cat.filter(i=>i.art).length;
            const matched = cat.filter(i=>i._inStock).length;
            const partial = cat.filter(i=>i.art && i._stockQty > 0).length;
            return stockLoaded ? `<div class="admin-grid"><div class="admin-stat"><div class="admin-stat-n">${stockSize}</div><div class="admin-stat-l">Артикулов в файле</div></div><div class="admin-stat"><div class="admin-stat-n">${matched}</div><div class="admin-stat-l">В наличии</div></div><div class="admin-stat"><div class="admin-stat-n">${withArt}</div><div class="admin-stat-l">Товаров с арт.</div></div><div class="admin-stat"><div class="admin-stat-n">${cat.length-withArt}</div><div class="admin-stat-l">Без артикула</div></div></div><p class="admin-note"style="margin-top:11px">Дата файла:<b>${esc(date)}</b>.Совпало по артикулу:${partial}из ${withArt}.Товары без артикула в каталоге не могут быть привязаны к остаткам автоматически.</p>` : `<p class="admin-warn">⚠ Файл остатков НЕ загружен.Проверь что:<br>1.Файл лежит как<code>stock-data/stock.xlsx</code>в репозитории<br>2.Имя файла именно<code>stock.xlsx</code>(не stock 1.xlsx и т.п.)<br>3.После загрузки прошло 1-2 минуты(GitHub Pages обновляет с задержкой)</p>`;
          })()}
        </div>
        <div class="admin-section">
          <div class="admin-section-h">🌐 Глубокая аналитика — Яндекс.Метрика</div>
          <p class="admin-note">
            Локальный счётчик показывает только то, что делалось в этом браузере.
            Для статистики всех посетителей (откуда пришли, какие города, какие устройства,
            тепловая карта кликов, видеозапись действий) — откройте Метрику:
          </p>
          <a href="${esc(ymUrl)}" target="_blank" rel="noopener" class="admin-btn">
            Открыть Яндекс.Метрику →
          </a>
          ${!window.__YM_ID__ ? `<p class="admin-warn">⚠ Метрика ещё не настроена.Зарегистрируйтесь на metrika.yandex.ru,получите номер счётчика и впишите его в начало index.html
(там указано,куда вставлять).</p>` : `<p class="admin-ok">✓ Метрика подключена(счётчик ${window.__YM_ID__})</p>`}
        </div>
        <div class="admin-section">
          <div class="admin-section-h">⚙ Управление</div>
          <button class="admin-btn-sec" id="adminExport">💾 Скачать события (JSON)</button>
          <button class="admin-btn-sec admin-btn-danger" id="adminClear">🗑 Очистить локальную статистику</button>
        </div>
      </div>
    </div>
  `;document.body.appendChild(div);document.getElementById('adminClose').onclick=()=>{div.remove();};document.getElementById('adminClear').onclick=()=>{if(!confirm('Очистить всю локальную статистику этого браузера?'))return;localStorage.removeItem(STATS_KEY);div.remove();showToast('Статистика очищена');};document.getElementById('adminExport').onclick=()=>{const blob=new Blob([JSON.stringify(statsLoad(),null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='mebel-favorit-stats-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();document.body.removeChild(a);};}
const PG=36;const CI={'Шкафы и буфеты':'🗄️','Комоды и тумбы':'🗃️','Стеллажи и этажерки':'📚','Полки':'📦','Столы':'🪑','Обеденные столы':'🍽️','Журнальные столики':'☕','Туалетные столики':'💄','Компьютерные столы':'💻','Гарнитуры и комплекты':'🏠','Тумбы под телевизор':'📺','Спальные гарнитуры':'🛏️','Кровати':'🛏️','Прихожие и обувницы':'🚪','Гардеробные системы и вешалки':'👔','Тумбы':'🗃️','Прикроватные тумбы':'🌙','Зеркала':'🪞','Кухни':'🍳','Кухонные модули':'🔧','Комплектующие':'⚙️','Диваны':'🛋️','Кресла':'💺','Подвесные кресла':'🪑','Матрасы':'🛌','Стулья':'🪑','Подставки':'📦'};setupBedRanges();const S={q:'',cat:'',fac:'',sort:'',pMin:'',pMax:'',wMin:'',wMax:'',kbBodyMin:'',kbBodyMax:'',kbLengthMin:'',kbLengthMax:'',hMin:'',hMax:'',dMin:'',dMax:'',tvLenMin:'',tvLenMax:'',op:false,od:false,os:false,oa:false,attrs:{},facetSearch:{}};function effPrice(it){const ctx=kbContext(it);if(ctx)return ctx.best.price;if(it&&it.c==='Матрасы'&&typeof mattressMinPrice==='function'){try{const p=Number(mattressMinPrice(it))||0;if(p>0)return p;}catch(_){}}
if(it&&it.c==='Кровати'&&typeof gizFilterContext==='function'){try{const g=gizFilterContext(it);if(g&&g.price>0)return g.price;}catch(_){}}
return(it&&it.p)||0;}
let page=1,filtered=[],mPh=[],mPhI=0;window.showToast=function(text,ms){let t=document.getElementById('favToast');if(!t){t=document.createElement('div');t.id='favToast';t.className='fav-toast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t);}
t.textContent=text||'';t.classList.add('show');clearTimeout(window.__favToastTimer__);window.__favToastTimer__=setTimeout(()=>t.classList.remove('show'),ms||4200);};window.showVkPrepareDialog=function(opts){opts=opts||{};const text=String(opts.text||'');const vkUrl=String(opts.vkUrl||'#');const copied=!!opts.copied;const old=document.getElementById('vkPrepDlg');if(old)old.remove();const wrap=document.createElement('div');wrap.id='vkPrepDlg';wrap.innerHTML=`
    <div class="vkp-bd"></div>
    <div class="vkp-box">
      <button class="vkp-close" type="button" aria-label="Закрыть">✕</button>
      <div class="vkp-h"><img src="assets/icons/vk.png" class="bIco" alt=""> Открыть ВК и отправить</div>
      <div class="vkp-status ${copied ? 'ok' : 'warn'}">
        ${copied
          ? '✅ Сообщение уже скопировано — осталось вставить его в ВК'
          : '⚠ Скопируйте текст ниже вручную (выделите его и зажмите → Копировать)'}
      </div>
      <textarea class="vkp-text" readonly>${esc(text)}</textarea>
      <button class="vkp-copy" type="button">📋 Скопировать текст</button>
      <a class="vkp-go" href="${esc(vkUrl)}" target="_blank" rel="noopener">
        Открыть ВК →
      </a>
      <div class="vkp-hint">
        Откроется чат с магазином. Зажмите поле ввода и выберите <b>«Вставить»</b>,
        затем нажмите отправку.
      </div>
    </div>
  `;document.body.appendChild(wrap);const close=()=>{wrap.remove();document.removeEventListener('keydown',onKey);};wrap.querySelector('.vkp-close').onclick=close;wrap.querySelector('.vkp-bd').onclick=close;const copyBtn=wrap.querySelector('.vkp-copy');copyBtn.onclick=function(){const ok=copyTextSync(text);if(ok){copyBtn.textContent='✅ Скопировано!';setTimeout(()=>{copyBtn.textContent='📋 Скопировать текст';},2000);}else{const ta=wrap.querySelector('.vkp-text');ta.focus();ta.select();showToast('Зажмите выделенный текст и выберите "Копировать"',5000);}};wrap.querySelector('.vkp-go').onclick=()=>{setTimeout(close,200);};const onKey=(e)=>{if(e.key==='Escape'){close();}};document.addEventListener('keydown',onKey);};function deb(fn,ms){let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),ms)}}
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
function uniq(arr){return[...new Set(arr.filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b),'ru'))}
function imgU(src,w){return src||'';}
function imgAttrs(src,w){if(!src)return'';return`src="${esc(src)}" data-orig="${esc(src)}" loading="lazy" decoding="async" referrerpolicy="no-referrer"`;}
function thumbU(src){return/\/items\/.+\/[^/]+\.(?:jpe?g|png|webp)$/i.test(src||'')?src.replace(/\/[^/]+$/,'/thumb.webp'):(src||'');}
function imgAttrsThumb(src){if(!src)return'';return`src="${esc(thumbU(src))}" data-orig="${esc(src)}" loading="lazy" decoding="async" referrerpolicy="no-referrer"`;}
function digitsOnly(v){return String(v||'').replace(/\D+/g,'')}
function phoneHref(v){const d=digitsOnly(v);if(!d)return'#';if(d.length===11&&d[0]==='8')return'tel:+7'+d.slice(1);if(d.length===11&&d[0]==='7')return'tel:+'+d;return'tel:+'+d;}
function openPhoneDlg(){const cfg=window.SHOP_CONFIG||{};const dlg=document.getElementById('phoneDlg');if(!dlg)return;const main=document.getElementById('phoneDlgMain');if(main&&cfg.phone){main.textContent=cfg.phone;main.href=phoneHref(cfg.phone);main.dataset.num=cfg.phone;}
const hint=document.getElementById('phoneDlgHint');const isMobile=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);if(hint){hint.textContent=isMobile?'Нажмите на номер, чтобы позвонить':'Нажмите на номер — он скопируется в буфер';}
dlg.classList.add('open');try{if(window.statsTrack)statsTrack('click_phone');}catch(_){}}
function closePhoneDlg(){document.getElementById('phoneDlg').classList.remove('open');}
function phoneDlgOutClick(e){if(e.target.id==='phoneDlg')closePhoneDlg();}
function onPhoneNumClick(e,el){const cfg=window.SHOP_CONFIG||{};const isMobile=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);try{if(window.statsTrack)statsTrack('click_phone_dial');}catch(_){}
if(isMobile){return;}
e.preventDefault();const num=(el&&el.dataset.num)||cfg.phone||'';if(!num)return;const ok=copyTextSync(num);if(ok&&el){const original=el.textContent;el.textContent='✅ Скопировано!';setTimeout(()=>{el.textContent=original;},1800);}else if(el){showToast('Не удалось скопировать. Номер: '+num,5000);}}
function makeMaxShareUrl(phone){const txt='Здравствуйте! Хочу уточнить наличие мебели. Контакт MAX: '+String(phone||'');return'https://max.ru/:share?text='+encodeURIComponent(txt);}
function copyTextSync(text){const value=String(text||'');if(!value)return false;let ok=false;let savedRange=null;try{const sel=window.getSelection();if(sel&&sel.rangeCount>0)savedRange=sel.getRangeAt(0).cloneRange();}catch(_){}
try{const ta=document.createElement('textarea');ta.value=value;ta.style.cssText='position:fixed;top:0;left:0;width:1em;height:1em;padding:0;border:none;outline:none;boxShadow:none;background:transparent;opacity:0';ta.setAttribute('readonly','');ta.contentEditable='true';document.body.appendChild(ta);if(/iPad|iPhone|iPod/.test(navigator.userAgent)&&!window.MSStream){const range=document.createRange();range.selectNodeContents(ta);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);ta.setSelectionRange(0,value.length);}else{ta.focus();ta.select();try{ta.setSelectionRange(0,value.length);}catch(_){}}
ok=document.execCommand('copy');document.body.removeChild(ta);}catch(err){ok=false;}
try{if(savedRange){const sel=window.getSelection();sel.removeAllRanges();sel.addRange(savedRange);}}catch(_){}
try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(value).catch(()=>{});}}catch(_){}
return ok;}
function copyText(text){return Promise.resolve(copyTextSync(text));}
function getVkDialogId(url){const raw=String(url||'');const patterns=[/[?&]sel=(-?\d+)/i,/\/im\/convo\/(-?\d+)/i,/\/write(-?\d+)/i,/\/club(\d+)/i,/\/public(\d+)/i,/\/gim(\d+)/i];for(const re of patterns){const m=raw.match(re);if(m&&m[1]){let id=m[1];if(/\/(club|public|gim)\d+/i.test(raw)&&!id.startsWith('-')){id='-'+id;}
return id;}}
return'';}
function makeVkChatUrl(baseUrl){const cfg=window.SHOP_CONFIG||{};if(cfg.vkChatUrl)return cfg.vkChatUrl;const src=baseUrl||cfg.vkClubUrl||'';if(!src)return'#';const id=getVkDialogId(src);if(id){const num=id.replace(/^-/,'');return'https://vk.com/write-'+num;}
return src;}
function getProductVkMessage(it,avUrl){if(typeof hasMattressOptions==='function'&&hasMattressOptions(it)){try{const _r=getMattressOptions(it);const _c=getMattressChoice(it,_r);const _v=findMattressVariant(_r,_c.size,_c.ftype);if(_v)return mattressVkMessage(it,_v);}catch(_){}}
const coupeMsg=(typeof getWardrobeCoupeMessageInfo==='function')?getWardrobeCoupeMessageInfo(it):null;const waMsg=(typeof getWardrobeAtticMessageInfo==='function')?getWardrobeAtticMessageInfo(it):null;const kbMsg=(window.koronaBed&&window.koronaBed.message)?window.koronaBed.message(it):null;const bedMsg=kbMsg||((typeof getBedOptionMessageInfo==='function')?getBedOptionMessageInfo(it):null);const gizMsg=(typeof getGizBedMessageInfo==='function')?getGizBedMessageInfo(it):null;const seatMsg=(typeof getSeatOptionMessageInfo==='function')?getSeatOptionMessageInfo(it):null;const kitCfg=mfKitCart(it);const kitMsg=kitCfg?{price:kitCfg.total,lines:kitCfg.text?kitCfg.text.split('; ').map(l=>'• '+l):[]}:null;const optionMsg=kitMsg||coupeMsg||gizMsg||bedMsg||waMsg||seatMsg;const priceStr=optionMsg&&optionMsg.price?rub(optionMsg.price):(it&&it.p?(it.p.toLocaleString('ru-RU')+' ₽'):'цену уточнить');let title=(it&&it.t)?it.t:'товар';try{if(window.koronaBed&&window.koronaBed.has(it)){title=window.koronaBed.title(it)||title;}else if(typeof getGizBeds==='function'&&typeof gizTitleFor==='function'){const _gtr=getGizBeds(it);if(_gtr){const _gtv=gizVariant(_gtr,gizStateOf(it,_gtr).key);if(_gtv)title=gizTitleFor(it,_gtv);}}}catch(_){}
if(seatMsg&&seatMsg.titleSuffix)title+=seatMsg.titleSuffix;const art=(it&&it.art)||(it&&it.a&&(it.a['Артикул']||it.a['Артикул поставщика']))||'';const link=avUrl||'';const lines=[];lines.push('Здравствуйте! Интересует товар:');lines.push('• '+title);let _detailIt=it;try{if(window.koronaBed&&window.koronaBed.has(it)){_detailIt=window.koronaBed.patchedItem(it)||it;}else if(typeof getGizBeds==='function'){const _gr=getGizBeds(it);if(_gr){const _gs=gizStateOf(it,_gr);const _gv=gizVariant(_gr,_gs.key);if(_gv)_detailIt=gizPatchedWithAddons(it,_gr,_gs);}}}catch(_){}
const productDetailLines=(typeof getProductVkMessageDetailLines==='function')?getProductVkMessageDetailLines(_detailIt):[];if(productDetailLines&&productDetailLines.length)lines.push(...productDetailLines);if(art)lines.push('• Арт: '+art);lines.push('• Цена: '+priceStr);if(optionMsg&&optionMsg.lines&&optionMsg.lines.length)lines.push(...optionMsg.lines);if(link)lines.push('• Ссылка: '+link);lines.push('');lines.push('Подскажите как сделать заказ?');return lines.join('\n');}
function getGenericVkMessage(){return'Здравствуйте! Пишу с сайта Мебель Фаворит. Подскажите по наличию и доставке.';}
function getCalcVkMessage(){const items=(typeof BUILDER_CART==='object'&&BUILDER_CART)?Object.values(BUILDER_CART):[];const cur=window.__CUR_ITEM__;const lines=[];if(cur){const priceStr=cur.p?(cur.p.toLocaleString('ru-RU')+' ₽'):'цену уточнить';const avLink=cur.avito||'';lines.push('Здравствуйте! Интересует товар:');lines.push('• '+(cur.t||'товар'));const art=cur.art||(cur.a&&(cur.a['Артикул']||cur.a['Артикул поставщика']));if(art)lines.push('• Арт: '+art);lines.push('• Цена: '+priceStr);if(avLink)lines.push('• Ссылка: '+avLink);}else{lines.push('Здравствуйте! Интересует комплект:');}
if(items.length){const order={top:0,bottom:1,'living-width':1,'bedroom-width':1,'hallway-width':1,other:2};const sorted=items.slice().sort((a,b)=>{const ga=order[moduleWidthGroup(a.m)]??2;const gb=order[moduleWidthGroup(b.m)]??2;if(ga!==gb)return ga-gb;return String(a.m.title||'').localeCompare(String(b.m.title||''),'ru');});lines.push('');lines.push('Подбор из модулей:');for(const{qty,m}of sorted){const linkedItem=m&&m.id?findItemById(m.id):null;lines.push(formatModuleMessageLine(qty,m));if(linkedItem&&shouldShowBedOptions(linkedItem)){const optText=getBedOptionShortText(linkedItem);if(optText)lines.push('   '+optText);}}
let summary=null;try{if(typeof calcSummary==='function')summary=calcSummary();}catch(_){}
if(summary){lines.push('');const widthStr=summary.width?` · Ширина: ${formatCmNumber(summary.width)} см`:'';lines.push(`Итого: ${summary.count} модулей${widthStr} · Сумма: ${summary.sum.toLocaleString('ru-RU')} ₽`);}}
lines.push('');lines.push('Подскажите как сделать заказ?');return lines.join('\n');}
function bindMaxButton(el){if(!el)return;const cfg=window.SHOP_CONFIG||{};const maxPhone=cfg.maxPhone||'';if(!maxPhone){el.style.display='none';return;}
el.style.display='';el.addEventListener('click',async function(e){e.preventDefault();try{if(window.statsTrack)statsTrack('click_max');}catch(_){}
try{await copyText(maxPhone);showToast('Номер MAX скопирован: '+maxPhone+'. Вставьте его в приложении MAX.');}
catch(_){showToast('Номер MAX: '+maxPhone);}
try{window.open(makeMaxShareUrl(maxPhone),'_blank','noopener');}catch(_){}});}
const LOGICAL_CAT_ORDER=["Диваны","Кресла","Подвесные кресла","Тумбы под телевизор","Кровати","Матрасы","Прикроватные тумбы","Спальные гарнитуры","Шкафы и буфеты","Комоды и тумбы","Тумбы","Прихожие и обувницы","Гардеробные системы и вешалки","Стеллажи и этажерки","Полки","Кухни","Кухонные модули","Комплектующие","Столы","Обеденные столы","Журнальные столики","Туалетные столики","Компьютерные столы","Стулья","Зеркала","Подставки","Гарнитуры и комплекты"];const FAV_CAT_HUBS={'Столы':['Обеденные столы','Журнальные столики','Туалетные столики']};const FAV_HUB_DESC={'Обеденные столы':'Для кухни и столовой','Журнальные столики':'Для гостиной','Туалетные столики':'Гримёрные столы и консоли'};function favCatHas(cat,it){return!!it&&(it.c===cat||(FAV_CAT_HUBS[cat]||[]).indexOf(it.c)>=0);}
const CATEGORY_FILTER_LABELS={'Комоды и тумбы':'Комоды','Тумбы':'Тумбы и Обувницы','Прихожие и обувницы':'Прихожие'};function displayCategoryName(cat){return CATEGORY_FILTER_LABELS[cat]||cat||'';}
function formatFacetValue(cat,key,value){if(cat==='Тумбы'&&key==='Подтип тумбы'&&String(value).trim()==='Тумбы')return'Консоль';return value;}
function orderCategories(cats){const present=new Set(cats);const ordered=LOGICAL_CAT_ORDER.filter(c=>present.has(c));const extras=cats.filter(c=>!LOGICAL_CAT_ORDER.includes(c)).sort((a,b)=>String(a).localeCompare(String(b),'ru'));return ordered.concat(extras);}
const INTRA_RULES={"Шкафы и буфеты":{key:"Тип шкафов",order:["Шкаф","Антресоль","надстройка","Надстройка","Другой"]}};function intraRank(it){if(!S.cat)return 0;const rule=INTRA_RULES[S.cat];if(!rule)return 0;const v=String((it.a&&it.a[rule.key])||'').trim();if(!v)return 999;const ix=rule.order.findIndex(x=>x.toLowerCase()===v.toLowerCase());return ix>=0?ix:500;}
function initSelects(){const cats=orderCategories(uniq(CATALOG.map(i=>i.c).concat(Object.keys(FAV_CAT_HUBS).filter(h=>CATALOG.some(i=>favCatHas(h,i))))));const cs=document.getElementById('catSel');const GROUPS=[['Гостиная',['Диваны','Кресла','Подвесные кресла','Тумбы под телевизор','Гарнитуры и комплекты']],['Спальня',['Кровати','Матрасы','Прикроватные тумбы','Спальные гарнитуры']],['Хранение и прихожая',['Шкафы и буфеты','Комоды и тумбы','Тумбы','Прихожие и обувницы','Гардеробные системы и вешалки','Стеллажи и этажерки','Полки','Зеркала']],['Кухня',['Кухни','Кухонные модули','Комплектующие']],['Столы и рабочая зона',['Столы','Обеденные столы','Журнальные столики','Туалетные столики','Компьютерные столы','Стулья']],['Другое',['Подставки']]];const present=new Set(cats);const used=new Set();GROUPS.forEach(([label,items])=>{const available=items.filter(c=>present.has(c));if(!available.length)return;const grp=document.createElement('optgroup');grp.label=label;available.forEach(c=>{const o=document.createElement('option');o.value=c;o.textContent=displayCategoryName(c);grp.appendChild(o);used.add(c);});cs.appendChild(grp);});const extras=cats.filter(c=>!used.has(c));if(extras.length){const grp=document.createElement('optgroup');grp.label='Остальное';extras.forEach(c=>{const o=document.createElement('option');o.value=c;o.textContent=displayCategoryName(c);grp.appendChild(o);});cs.appendChild(grp);}
updateFactoryOptions('');}
function updateFactoryOptions(cat){const fs=document.getElementById('facSel');if(!fs)return;const current=S.fac||'';const pool=cat?CATALOG.filter(i=>i.c===cat):CATALOG;const facs=uniq(pool.map(i=>i.f).filter(Boolean)).sort((a,b)=>String(a).localeCompare(String(b),'ru'));fs.innerHTML='<option value="">Все</option>'+facs.map(f=>`<option value="${esc(f)}">${esc(f)}</option>`).join('');if(current&&facs.includes(current)){fs.value=current;}else{S.fac='';fs.value='';}}
function setCat(cat){if(cat!=='Кровати')for(const k of ['kbBodyMin','kbBodyMax','kbLengthMin','kbLengthMax'])document.getElementById(k).value=S[k]='';S.cat=cat;S.attrs={};S.facetSearch={};S.tvLenMin='';S.tvLenMax='';document.getElementById('catSel').value=cat;updateFactoryOptions(cat);page=1;buildFacets();apply();try{if(window.statsTrack&&cat)statsTrack('filter_used',{type:'category',value:cat});}catch(_){}}
function initHero(){const TILE_CATS=["Диваны","Кухни","Шкафы и буфеты","Кровати","Комоды и тумбы","Тумбы под телевизор",];const box=document.getElementById('heroImgs');if(!box)return;function pickPhotos(cat,max){const items=CATALOG.filter(i=>i.c===cat&&i.img);for(let i=items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]];}
return items.slice(0,max).map(i=>i.img);}
box.innerHTML='';TILE_CATS.forEach(cat=>{const items=CATALOG.filter(i=>i.c===cat);if(!items.length)return;const photos=pickPhotos(cat,4);if(!photos.length)return;const tile=document.createElement('a');tile.className='hi-c';tile.href=(typeof chpuCatPath==='function')?chpuCatPath(cat):'#';tile.style.textDecoration='none';tile.style.color='inherit';tile.onclick=(e)=>chpuTileNav(e,cat);const ph=document.createElement('div');ph.className='hi-ph';photos.forEach((src,i)=>{const img=document.createElement('img');img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';img.alt=cat;img.dataset.orig=src;img.src=thumbU(src);if(i===0)img.classList.add('on');ph.appendChild(img);});tile.appendChild(ph);const tag=document.createElement('span');tag.className='hi-tag';tag.textContent=cat;tile.appendChild(tag);box.appendChild(tile);if(photos.length>1){let idx=0;const imgs=ph.querySelectorAll('img');setInterval(()=>{const next=(idx+1)%imgs.length;imgs[idx].classList.remove('on');imgs[next].classList.add('on');idx=next;},3500+Math.random()*1500);}});}
function buildPopularTiles(){const grid=document.getElementById('tilesGrid');if(!grid||!Array.isArray(window.CATALOG))return;const POP=[["Гарнитуры и комплекты","Гарнитуры и комплекты","Готовые наборы в одном стиле"],["Кухни","Кухни","Готовые решения и модули"],["Прихожие и обувницы","Прихожие","Компактные решения для входной зоны"],["Спальные гарнитуры","Спальные гарнитуры","Полные комплекты для спальни"],["Компьютерные столы","Компьютерные столы","Для дома, офиса и учебы"],["Стеллажи и этажерки","Стеллажи","Открытое хранение и декор"],["Диваны","Диваны","Лучшие варианты для гостиной"],["Столы","Столы","Обеденные, журнальные и туалетные"],["Шкафы и буфеты","Шкафы","Купе, распашные, пеналы"],["Кровати","Кровати","Спальни и отдельные модели"],["Комоды и тумбы","Комоды","Практичные решения для хранения"],["Тумбы под телевизор","Тумбы под ТВ","Современные ТВ-зоны"]];grid.innerHTML='';POP.forEach(([cat,title,desc])=>{const items=CATALOG.filter(i=>favCatHas(cat,i));if(!items.length)return;grid.appendChild(favMakeCatTile(cat,title,desc,items));});}
function favMakeCatTile(cat,title,desc,items){const tile=document.createElement('a');tile.className='tilex';tile.href=(typeof chpuCatPath==='function')?chpuCatPath(cat):'#';tile.style.textDecoration='none';tile.style.color='inherit';tile.setAttribute('aria-label','Открыть категорию '+title);tile.addEventListener('click',(e)=>{chpuTileNav(e,cat);});tile.addEventListener('keydown',(e)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setCat(cat);goCat();}});const photosWrap=document.createElement('div');photosWrap.className='tilex-photos';const pool=items.filter(i=>i.img).slice();for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
const photos=pool.slice(0,4).map(i=>i.img).filter(Boolean);photos.forEach((src,idx)=>{const img=document.createElement('img');img.dataset.orig=src;img.src=imgU(src,400);img.alt=title;img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';if(idx===0)img.classList.add('on');photosWrap.appendChild(img);});tile.appendChild(photosWrap);const body=document.createElement('div');body.className='tilex-body';body.innerHTML=`
    <div class="tilex-top">
      <div class="tilex-ico">${esc(CI[cat] || '📦')}</div>
      <div class="tilex-count">${items.length} шт.</div>
    </div>
    <div>
      <div class="tilex-title">${esc(title)}</div>
      <div class="tilex-desc">${esc(desc)}</div>
    </div>`;tile.appendChild(body);if(photos.length>1){let ix=0;const imgs=photosWrap.querySelectorAll('img');const tid=setInterval(()=>{if(!tile.isConnected&&tile.dataset.shown){clearInterval(tid);return;}
if(tile.isConnected)tile.dataset.shown='1';const next=(ix+1)%imgs.length;imgs[ix].classList.remove('on');imgs[next].classList.add('on');ix=next;},3500+Math.random()*1500);}
return tile;}
function buildQuickFactories(){const wrap=document.getElementById('quickFactoryWrap');const caseBox=document.getElementById('quickFactoryCaseChips');const softBox=document.getElementById('quickFactorySoftChips');const caseGroup=document.getElementById('quickFactoryCaseGroup');const softGroup=document.getElementById('quickFactorySoftGroup');if(!wrap||!caseBox||!softBox||!Array.isArray(window.CATALOG))return;const softCats=new Set(['Диваны','Кресла','Подвесные кресла']);const caseCnt=new Map();const softCnt=new Map();CATALOG.forEach(it=>{if(!it.f)return;const target=softCats.has(it.c)?softCnt:caseCnt;target.set(it.f,(target.get(it.f)||0)+1);});const caseTop=[...caseCnt.entries()].sort((a,b)=>b[1]-a[1]).slice(0,8);const softTop=[...softCnt.entries()].sort((a,b)=>b[1]-a[1]).slice(0,8);if(!caseTop.length&&!softTop.length){wrap.style.display='none';return;}
wrap.style.display='';caseBox.innerHTML='';softBox.innerHTML='';const makeBtn=(factory,num,mountPoint)=>{const btn=document.createElement('button');btn.type='button';btn.className='quickx-chip';btn.textContent=factory+' · '+num;btn.addEventListener('click',()=>{S.fac=factory;const fs=document.getElementById('facSel');if(fs)fs.value=factory;page=1;apply();if(window.matchMedia('(max-width:991px)').matches)goCat();});mountPoint.appendChild(btn);};caseTop.forEach(([factory,num])=>makeBtn(factory,num,caseBox));softTop.forEach(([factory,num])=>makeBtn(factory,num,softBox));if(caseGroup)caseGroup.style.display=caseTop.length?'':'none';if(softGroup)softGroup.style.display=softTop.length?'':'none';}
function initScrollTools(){const btn=document.getElementById('toTopBtn');if(!btn)return;const onScroll=()=>{if(window.scrollY>650)btn.classList.add('show');else btn.classList.remove('show');};window.addEventListener('scroll',onScroll,{passive:true});onScroll();btn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));}
function formatCmNumber(value){const n=Number(value);if(Number.isFinite(n)){const rounded=Math.round(n*10)/10;return String(rounded).replace(/\.0$/,'').replace('.',',');}
return String(value||'').replace(/\.0$/,'');}
function dimsLookLikeMm(w,h,d){const W=Number(w)||0;const H=Number(h)||0;return W>=450||H>=350;}
function cmValueFromMaybeMm(it,value){if(value===undefined||value===null||String(value).trim()==='')return'';const n=Number(value);if(!Number.isFinite(n))return value;return dimsLookLikeMm(it&&it.w,it&&it.h,it&&it.d)?(n/10):n;}
function formatMainDimValue(it,value){if(value===undefined||value===null||String(value).trim()==='')return'';return formatCmNumber(cmValueFromMaybeMm(it,value))+' см';}
function formatMainDimsShort(it){const parts=[];if(it&&it.w)parts.push(formatCmNumber(cmValueFromMaybeMm(it,it.w))+'Ш');if(it&&it.h)parts.push(formatCmNumber(cmValueFromMaybeMm(it,it.h))+'В');if(it&&it.d)parts.push(formatCmNumber(cmValueFromMaybeMm(it,it.d))+'Г');return parts.length?(parts.join('×')+' см'):'';}
function formatMainDimsText(it){const parts=[];if(it&&it.w)parts.push('ширина '+formatMainDimValue(it,it.w));if(it&&it.h)parts.push('высота '+formatMainDimValue(it,it.h));if(it&&it.d)parts.push('глубина '+formatMainDimValue(it,it.d));return parts.join(', ');}
const USEFUL_ATTRS_BY_CATEGORY={'Диваны':['Форма','Угол','Модульный','Раскладной механизм','Тип раскладного механизма','Материал обивки','Спальное место','Ширина спального места','Длина спального места','Особенности'],'Кресла':['Тип мебели','Раскладной механизм','Материал обивки','Спальное место','Особенности'],'Подвесные кресла':['Материал каркаса','Материал сиденья','Количество мест','Установка'],'Кровати':['Тип кровати','Каркас','Наличие подъемного механизма','Матрас в комплекте','Ширина спального места','Длина спального места','Что есть у кровати'],'Матрасы':['Тип матраса','Вид матраса','Пружинный блок','Жёсткость','Одна сторона','Другая сторона','Обивка'],'Спальные гарнитуры':['Состав комплекта','Ширина спального места','Длина спального места','Длина'],'Шкафы и буфеты':['Тип шкафов','Тип дверей','Количество створок','Наполнение','Полки и штанги','Зеркало','Форма','Материал','Назначение','Особенности'],'Комоды и тумбы':['Тип комодов','Материал','Что есть у товара'],'Тумбы':['Подтип тумбы','Материал','Что есть у товара'],'Тумбы под телевизор':['Тип расположения','Материал','Кол-во ящиков','Ниша','Основной цвет','Распашные дверцы'],'Прикроватные тумбы':['Подтип тумбы','Материал','Что есть у товара'],'Прихожие и обувницы':['Тип прихожих и обувниц','Материал','Что есть у товара'],'Гардеробные системы и вешалки':['Тип гардеробов','Тип размещения','Материал'],'Стеллажи и этажерки':['Тип стеллажей','Крепление','Материал','Что есть у товара'],'Полки':['Тип полки','Тип размещения','Материал','Что есть у товара'],'Гарнитуры и комплекты':['Состав комплекта','Подсветка'],'Кухни':['Тип кухни','Форма кухни','Материал фасада','Поверхность фасада','Столешница в комплекте','Материал столешницы','Цвет столешницы','Остров в комплекте','Комплектация'],'Кухонные модули':['Тип шкафов','Тип дверей','Форма','Количество створок','Материал'],'Столы':['Тип стола','Форма','Раскладной механизм','Материал столешницы','Материал основания','Ширина в разложенном виде','Что есть у товара'],'Обеденные столы':['Тип стола','Форма','Раскладной механизм','Материал столешницы','Материал основания','Ширина в разложенном виде','Что есть у товара'],'Журнальные столики':['Тип стола','Форма','Раскладной механизм','Материал столешницы','Материал основания','Ширина в разложенном виде','Что есть у товара'],'Туалетные столики':['Тип стола','Форма','Раскладной механизм','Материал столешницы','Материал основания','Ширина в разложенном виде','Что есть у товара'],'Компьютерные столы':['Тип стола','Форма','Регулировка высоты','Материал столешницы','Материал основания','Что есть у стола'],'Стулья':['Тип стула','Материал сиденья','Материал основания','Количество стульев','Складной','Что есть у стула'],'Зеркала':['Тип зеркала','Расположение','Подсветка','Форма','Рама/Окантовка'],'Комплектующие':['Тип товара','Тип комплектующих'],'Подставки':['Подтип подставки и полки']};const DETAIL_ATTR_SKIP=new Set(['вид товара','подвид товара','тип товара','категория','цена','фабрика','шаблон ссылок github','уникальный идентификатор объявления','номер объявления на авито','ссылки на фото','название мультиобъявления','ширина','высота','глубина','длина','ширина, см','длина, см','высота, см','поместится ли товар в одну коробку?','ширина коробки','бренд','арт поставщика','артикул поставщика','целевая аудитория','название модели']);function getCategoryUsefulAttrKeys(cat){return USEFUL_ATTRS_BY_CATEGORY[cat]||[];}
function getUsefulAttrPairs(it,limit){const attrs=it&&it.a?it.a:{};const out=[];const usedLabels=new Set();const usedValues=new Set();const EXEMPT_FROM_VALUE_DEDUP=new Set(['цвет от производителя','цвет производителя','тип расположения','материал','кол-во ящиков','ниша','распашные дверцы','длина под тв (см)','ширина','высота','глубина','длина','ширина спального места','длина спального места','подсветка','основание','раскладной механизм','наличие подъемного механизма','зеркало','матрас в комплекте','основание','дно для белья']);function valueKey(v){return String(v===undefined||v===null?'':v).replace(/\s+/g,' ').trim().toLowerCase();}
function add(label,value){const cleanLabel=String(label||'').trim();const cleanValue=String(value===undefined||value===null?'':value).replace(/\s+/g,' ').trim();if(!cleanLabel||!cleanValue)return;const lv=cleanLabel.toLowerCase();const vv=valueKey(cleanValue);if(usedLabels.has(lv))return;if(usedValues.has(vv)&&!EXEMPT_FROM_VALUE_DEDUP.has(lv))return;usedLabels.add(lv);usedValues.add(vv);out.push([cleanLabel,cleanValue]);}
if(String((it&&(it.sheet||it.c))||'').trim()==='Тумбы под телевизор'){if(it&&it.w)add('Ширина',formatMainDimValue(it,it.w));if(it&&it.h)add('Высота',formatMainDimValue(it,it.h));if(it&&it.d)add('Глубина',formatMainDimValue(it,it.d));add('Длина под ТВ (см)',attrs['Длина под ТВ (см)']);add('Тип расположения',attrs['Тип расположения']);add('Материал',attrs['Материал']);const emptyish=(s)=>{const n=String(s==null?'':s).trim().toLowerCase().replace(/ё/g,'е');return!n||/^0(\s|шт|$)/.test(n)||n==='нет'||n==='-'||n==='—';};if(!emptyish(attrs['Кол-во ящиков']))add('Кол-во ящиков',String(attrs['Кол-во ящиков']).trim());if(!emptyish(attrs['Ниша']))add('Ниша',String(attrs['Ниша']).trim());if(!emptyish(attrs['Распашные дверцы']))add('Распашные дверцы',String(attrs['Распашные дверцы']).trim());if(it&&it.f)add('Производитель',it.f);if(it&&it.col)add('Цвет',it.col);add('Цвет от производителя',attrs['Цвет от производителя']);if(it&&it.art)add('Артикул',it.art);const TV_HIDE=new Set(['подтип тумбы','название модели','кол-во ящиков','ниша','распашные дверцы']);Object.entries(attrs).forEach(([key,val])=>{if(val===undefined||val===null||String(val).trim()==='')return;const lk=String(key).toLowerCase().trim();if(DETAIL_ATTR_SKIP.has(lk)||TV_HIDE.has(lk))return;if(lk==='основной цвет'&&valueKey(val)===valueKey(it&&it.col))return;add(key,val);});return out.slice(0,limit||14);}
const _unf=it&&it.a?String(it.a['Ширина в разложенном виде']||'').trim():'';if(it&&it.w)add('Ширина',formatMainDimValue(it,it.w)+(/^\d+([.,]\d+)?$/.test(_unf)?' ('+_unf+' см)':''));if(it&&it.h)add('Высота',formatMainDimValue(it,it.h));const depthLabel=(String((it&&(it.sheet||it.c))||'').trim()==='Кровати')?'Длина':'Глубина';if(it&&it.d)add(depthLabel,formatMainDimValue(it,it.d));else{const dRaw=attrs['Длина']||attrs['Глубина']||attrs['Длина, см'];const dClean=String(dRaw==null?'':dRaw).trim();if(dClean)add((attrs['Длина']||attrs['Длина, см'])?'Длина':depthLabel,/[а-яёa-z]/i.test(dClean)?dClean:formatMainDimValue(it,dClean));}
const SLEEP_SRC_KEYS=new Set(['спальное место','размер спального места','размер матраса']);let sleepShown=false;{let sw=attrs['Ширина спального места'],sl=attrs['Длина спального места'];if(!sw||!sl){const ex=attrs['Размер спального места']||attrs['Размер матраса'];const m=ex?String(ex).replace(/[xх*]/gi,'×').match(/(\d{2,3})\s*×\s*(\d{2,3})/):null;if(m){sw=sw||m[1];sl=sl||m[2];}}
const smFmt=(v)=>{v=String(v).trim();return/[а-яёa-z]/i.test(v)?v:(v+' см');};if(sw&&sl&&String(sw).trim()&&String(sl).trim()){add('Ширина спального места',smFmt(sw));add('Длина спального места',smFmt(sl));sleepShown=true;}}
let bedSt=null,bedRec=null;try{if(String((it&&(it.sheet||it.c))||'').trim()==='Кровати'&&typeof getBedOptions==='function'){bedRec=getBedOptions(it);if(bedRec)bedSt=getBedChoiceState(it);}}catch(_){bedSt=bedRec=null;}
const KEEP_NO=new Set(['раскладной механизм','наличие подъемного механизма','зеркало','матрас в комплекте']);const isEmptyVal=(lk,val)=>{const v=valueKey(val).replace(/ё/g,'е');if((v==='нет'||v==='0'||v==='-'||v==='—')&&!KEEP_NO.has(lk))return true;if(lk==='возрастная группа'&&v==='взрослая')return true;if(lk==='ширина в разложенном виде'&&it&&it.w)return true;return false;};const mapAttrVal=(lk,val)=>{if(lk==='наличие подъемного механизма'&&bedSt&&bedSt.pm)return'Есть (опция)';if(lk==='ширина в разложенном виде'&&/^\d+([.,]\d+)?$/.test(String(val).trim()))return String(val).trim()+' см';return val;};const preferred=getCategoryUsefulAttrKeys((it&&(it.sheet||it.c))||'');preferred.forEach(key=>{let val=attrs[key];if(val===undefined||val===null||String(val).trim()==='')return;const lk=String(key).toLowerCase().trim();if(sleepShown&&SLEEP_SRC_KEYS.has(lk))return;if(lk==='основной цвет'&&valueKey(val)===valueKey(it&&it.col))return;val=mapAttrVal(lk,val);if(isEmptyVal(lk,val))return;add(key,val);});if(bedSt&&bedRec&&isComboBedRec(bedRec)){add('Основание',bedSt.baseKey==='metal'?'Металл-ортопед (опция)':'Дерево-ортопед');if(bedSt.led)add('Подсветка','Есть (опция)');}else if(bedSt&&bedRec){const bch=bedRec.choices&&bedRec.choices[bedSt.baseKey];if(bch&&bedSt.baseKey!=='base'&&bch.label)add('Основание',bch.label+' (опция)');else if(bedSt.baseKey==='base'&&typeof isFixedPlankBed==='function'&&!isFixedPlankBed(bedRec,it)){add('Основание','Без основания');}
if(bedSt.box)add('Дно для белья','Есть (опция)');}
Object.entries(attrs).forEach(([key,val])=>{if(val===undefined||val===null||String(val).trim()==='')return;const lk=String(key).toLowerCase().trim();if(DETAIL_ATTR_SKIP.has(lk))return;if(sleepShown&&SLEEP_SRC_KEYS.has(lk))return;if(lk==='цвет от производителя'||lk==='артикул')return;if(preferred.includes(key))return;if(lk==='основной цвет'&&valueKey(val)===valueKey(it&&it.col))return;if(valueKey(val)===valueKey(it&&(it.sheet||it.c)))return;val=mapAttrVal(lk,val);if(isEmptyVal(lk,val))return;add(key,val);});const tail=[];const addTail=(l,v)=>{const cl=String(l||'').trim(),cv=String(v==null?'':v).replace(/\s+/g,' ').trim();if(!cl||!cv||usedLabels.has(cl.toLowerCase()))return;usedLabels.add(cl.toLowerCase());tail.push([cl,cv]);};if(it&&it.f)addTail('Производитель',it.f);if(it&&it.col)addTail('Цвет',it.col);addTail('Цвет от производителя',attrs['Цвет от производителя']);addTail('Артикул',(it&&it.art)||attrs['Артикул']);const lim=limit||14;return out.slice(0,Math.max(0,lim-tail.length)).concat(tail);}
let __attrFlashSnap=null;let __attrFlashPending=null;function attrTileKey(t){return[...t.querySelectorAll('.mA-l')].map(x=>x.textContent).join('|')||t.textContent.slice(0,40);}
function attrsOptionPopupOpen(){const sels=['#bedOptPopup','#bedMiniPopupHost .bedOpt-pop','#seatOptionPopup .wardrobeOpt-pop','#wardrobePopupHost .wardrobeOpt-pop'];return sels.some(s=>{const el=document.querySelector(s);return el&&el.getClientRects().length>0;});}
function attrTileFlash(t){t.classList.remove('mA-flash');void t.offsetWidth;t.classList.add('mA-flash');}
function attrsFlashApply(box,id,highlight){try{const tiles=box.querySelectorAll('.mA');const map={};tiles.forEach(t=>{map[attrTileKey(t)]=t.textContent;});if(window.__attrFlashOnce){highlight=true;window.__attrFlashOnce=false;}
const prev=__attrFlashSnap;if(__attrFlashPending&&String(id)!==__attrFlashPending.id)__attrFlashPending=null;if(highlight&&prev&&prev.id===String(id)){const changed=[];tiles.forEach(t=>{const ls=attrTileKey(t);if(prev.map[ls]!==t.textContent)changed.push(ls);});if(changed.length){if(attrsOptionPopupOpen()){if(!__attrFlashPending)__attrFlashPending={id:String(id||''),keys:new Set()};changed.forEach(k=>__attrFlashPending.keys.add(k));}else{tiles.forEach(t=>{if(changed.indexOf(attrTileKey(t))>=0)attrTileFlash(t);});}}}
__attrFlashSnap={id:String(id||''),map};}catch(_){}}
function attrsFlashReplay(){setTimeout(function(){try{const p=__attrFlashPending;if(!p)return;const it=window.__CUR_ITEM__;const ov=document.getElementById('mOv');if(!it||!ov||!ov.classList.contains('open')||String(it.id)!==p.id)return;if(attrsOptionPopupOpen())return;const box=document.getElementById('mAtt');if(box)box.querySelectorAll('.mA').forEach(t=>{if(p.keys.has(attrTileKey(t)))attrTileFlash(t);});__attrFlashPending=null;}catch(_){}},0);}
function renderModalAttrs(it,opts){const box=document.getElementById('mAtt');if(!box||!it)return;const attrs=getUsefulAttrPairs(it,20);
if(it.kbHeights){const height=attrs.find(([k])=>k==='Высота');if(height)height[1]=it.kbHeights;}
if(it.kbDimNote)attrs.unshift(['Габариты кровати',it.kbDimNote]);
const DIMS_ROW_LABELS=['Ширина','Высота','Глубина','Длина'];const SLEEP_ROW_LABELS=['Ширина спального места','Длина спального места'];const dimPairs=attrs.filter(([l])=>DIMS_ROW_LABELS.includes(l));const sleepPairs=attrs.filter(([l])=>SLEEP_ROW_LABELS.includes(l));const restPairs=attrs.filter(([l])=>!DIMS_ROW_LABELS.includes(l)&&!SLEEP_ROW_LABELS.includes(l));const attTile=([l,v])=>`<div class="mA"><div class="mA-l">${esc(l)}</div><div class="mA-v">${esc(String(v))}</div></div>`;const dimsRowHtml=dimPairs.length>=2?`<div class="mA wide mA-dims">${dimPairs.map(([l,v])=>`<div class="mA-dim"><div class="mA-l">${esc(l)}</div><div class="mA-v">${esc(String(v))}</div></div>`).join('')}</div>`:dimPairs.map(attTile).join('');const sleepRowHtml=sleepPairs.length>=2?`<div class="mA wide mA-dims mA-sleep">${sleepPairs.map(([l,v])=>`<div class="mA-dim"><div class="mA-l">${esc(l)}</div><div class="mA-v">${esc(String(v))}</div></div>`).join('')}</div>`:sleepPairs.map(attTile).join('');box.innerHTML=dimsRowHtml+sleepRowHtml+restPairs.map(attTile).join('');attrsFlashApply(box,it.id,opts&&opts.flash);applyMobileAttrCollapse(box);}
function applyMobileAttrCollapse(box){try{if(!box)return;var old=box.querySelector('.mAttMore');if(old)old.remove();var rows=Array.prototype.slice.call(box.querySelectorAll('.mA:not(.wide)'));rows.forEach(function(r){r.style.display='';});if(!(window.matchMedia&&window.matchMedia('(max-width:860px)').matches))return;var hidden=rows.slice(6);if(hidden.length<2)return;hidden.forEach(function(r){r.style.display='none';});var btn=document.createElement('button');btn.type='button';btn.className='mAttMore';btn.textContent='Все характеристики · '+rows.length+' ▾';btn.onclick=function(){hidden.forEach(function(r){r.style.display='';});btn.remove();};box.appendChild(btn);}catch(_){}}
(function(){try{localStorage.removeItem('mf_mv');}catch(_){}
document.body.dataset.mv='b';})();function syncMobileCardLayout(){try{var gal=document.querySelector('#mOv .mGal'),inf=document.querySelector('#mOv .mInf');if(!gal||!inf)return;var mob=window.matchMedia&&window.matchMedia('(max-width:860px)').matches;var multi=document.getElementById('mMulti');if(!multi)return;if(mob){if(multi.parentNode!==inf)inf.insertBefore(multi,document.getElementById('mAtt'));}else{if(multi.parentNode!==gal)gal.appendChild(multi);}}catch(_){}}
window.addEventListener('resize',function(){clearTimeout(window.__mCardLayoutT);window.__mCardLayoutT=setTimeout(function(){syncMobileCardLayout();if(typeof syncGizToolsPlacement==='function')syncGizToolsPlacement();applyMobileAttrCollapse(document.getElementById('mAtt'));if(typeof setupMobileKitFold==='function')setupMobileKitFold();},150);});try{const __mqCard=window.matchMedia('(max-width:860px)');const __onMqCard=function(){syncMobileCardLayout();if(typeof syncGizToolsPlacement==='function')syncGizToolsPlacement();applyMobileAttrCollapse(document.getElementById('mAtt'));};if(__mqCard.addEventListener)__mqCard.addEventListener('change',__onMqCard);else if(__mqCard.addListener)__mqCard.addListener(__onMqCard);}catch(_){}
const FACET_SKIP_KEYS=new Set(['вид товара','контактное лицо','поместится ли товар в одну коробку?','глубина кухни','глубина нижних шкафов','ширина','высота','глубина','название мультиобъявления','шаблон ссылок github']);const FACET_EXCLUDE_BY_CATEGORY={'Тумбы под телевизор':new Set(['арт поставщика','название модели','подвид товара','цвет от производителя','длина под тв (см)'])};const FACET_DYNAMIC_EXCLUDE=new Set(['Гарнитуры и комплекты','Спальные гарнитуры','Прихожие и обувницы']);const FACET_SEARCHABLE_KEYS=new Set(['цвет от производителя']);function isFacetExcluded(cat,key){const blocked=FACET_EXCLUDE_BY_CATEGORY[cat];return!!(blocked&&blocked.has(facetNorm(key)));}
function facetValueParts(raw,key){const val=String(raw===undefined||raw===null?'':raw).trim();if(!val)return[];if(facetNorm(key)==='основной цвет'){return val.split(/[\\\/|,;]+/).map(x=>x.trim()).filter(Boolean);}
const fk=facetNorm(key);if(fk==='назначение'||fk==='состав комплекта'){const seen=new Set();return val.split(/[|,]+/).map(x=>x.trim()).filter(Boolean).map(x=>x.charAt(0).toUpperCase()+x.slice(1)).filter(x=>{const n=facetNorm(x);if(seen.has(n))return false;seen.add(n);return true;});}
return val.includes('|')?val.split('|').map(x=>x.trim()).filter(Boolean):[val];}
function facetNorm(v){return String(v===undefined||v===null?'':v).toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ').trim();}
function facetNormalizedSet(raw,key){return new Set(facetValueParts(raw,key).map(facetNorm).filter(Boolean));}
function sameFacetSet(left,right){if(left.size!==right.size)return false;for(const value of left){if(!right.has(value))return false;}
return true;}
function isTvCombinationFacet(cat,key){if(cat!=='Тумбы под телевизор')return false;const normalized=facetNorm(key);return normalized==='материал'||normalized==='основной цвет';}
function tvCombinationTargetSet(key,selected){const target=new Set((selected||[]).map(facetNorm).filter(Boolean));if(facetNorm(key)==='материал'&&(target.has('мдф')||target.has('стекло'))){target.add('лдсп');}
return target;}
function tvCombinationMatches(it,key,selected){const target=tvCombinationTargetSet(key,selected);if(!target.size)return true;const actual=facetNormalizedSet(it&&it.a&&it.a[key],key);if(facetNorm(key)==='основной цвет'){for(const value of target){if(!actual.has(value))return false;}
return true;}
return sameFacetSet(actual,target);}
function tvLengthValue(it){const raw=it&&it.a&&it.a['Длина под ТВ (см)'];const value=Number(String(raw===undefined||raw===null?'':raw).replace(',','.'));return Number.isFinite(value)&&value>0?value:NaN;}
function inTvLengthRange(it,mn,mx){if(mn===''&&mx==='')return true;const value=tvLengthValue(it);if(!Number.isFinite(value))return false;return(mn===''||value>=+mn)&&(mx===''||value<=+mx);}
const FACET_COLOR_SWATCH={'бежевый':'#d7c4a5','белый':'#f5f5f2','бирюзовый':'#36b8b2','голубой':'#71b7df','зеленый':'#3f7657','золотой':'linear-gradient(135deg,#f1d17a,#a87520)','коричневый':'#8a5a3b','серебристый':'linear-gradient(135deg,#f2f4f6,#929aa3)','серый':'#777d87','черный':'#20242b'};function facetColorSwatch(value){return FACET_COLOR_SWATCH[facetNorm(value)]||'#8a93a3';}
function kbData(it){return it&&it.c==='Кровати'&&window.__KORONA_BEDS__?.[it.id]}
function kbKey(k){return ({'Ширина спального места':'w','Длина спального места':'sleepLength','Ширина':'bodyWidth','Длина':'d','Глубина':'d','Высота':'h','Тип кровати':'type'})[k]}
function kbRows(it){
 const rec=kbData(it);if(!rec)return [];
 const cache=kbRows.cache||(kbRows.cache=new WeakMap());
 if(cache.has(rec))return cache.get(rec);
 const rows=[];
 for(const [h,hd] of Object.entries(rec.byH))for(const s of hd.sizes)for(const [c,p] of Object.entries(hd.prices[s]||{})){
   const price=Number(p),[w,l]=s.split('x').map(Number);
   if(!(price>0))continue;
   const [bodyWidth,d,height]=(hd.dims?.[s]||[]).map(n=>Math.round(n/10));
   rows.push({ks:s,kh:h,kc:c,size:s.replace('x','×'),price,w,sleepLength:l,bodyWidth,d,h:height,type:w<120?'Односпальная':w<140?'Полуторная':'Двуспальная'});
 }
 cache.set(rec,rows);return rows;
}
function bedRange(v,k,opts){
 if(opts?.excludeRange===k)return true;
 const key=({price:'p',sleepLength:'kbLength',bodyWidth:'kbBody'})[k]||k;
 return (!S[key+'Min']||v>=+S[key+'Min'])&&(!S[key+'Max']||v<=+S[key+'Max']);
}
let KB_MEMO=null;
function kbMemo(key,make){if(!KB_MEMO)return make();if(!KB_MEMO.has(key))KB_MEMO.set(key,make());return KB_MEMO.get(key);}
function bedQueryPairs(q){return [...String(q||'').matchAll(/(?<!\d)(\d{2,3})(?:\s*[x×х]\s*|\s+)(\d{2,3})(?!\d)/gi)].map(m=>[+m[1],+m[2]].sort((a,b)=>a-b)).filter(([w,l])=>w>=70&&l>=160);}
function bedQueryTypes(q){const words=favTok(q).filter(w=>w.length>3).map(w=>w.slice(0,7));return ['односпальная','полуторная','двуспальная'].filter(k=>words.some(w=>k.startsWith(w)));}
function bedPlainType(it){return it.c==='Кровати'&&/^(односпальная|полуторная|двуспальная)$/i.test(it.a?.['Тип кровати']||'');}
// null: размер в запросе не назван; пустой список: назван, но у этой кровати его нет
function kbQueryRows(it){
 if(!S.q)return null;
 return kbMemo('q'+it.id,()=>{
  const all=kbRows(it),widths=gizQuerySizes()||[];
  const pairs=bedQueryPairs(S.q),types=bedQueryTypes(S.q);
  let rows=null;
  if(pairs.length)rows=all.filter(r=>pairs.some(([w,l])=>r.w===w&&r.sleepLength===l));
  else if(all.some(r=>widths.includes(r.w)))rows=all.filter(r=>widths.includes(r.w));
  if(types.length)rows=(rows||all).filter(r=>types.includes(r.type.toLowerCase()));
  return rows;
 });
}
function kbPool(it,opts={}){
 return kbMemo([it.id,opts.excludeRange,opts.excludeAttr].join('|'),()=>{
  const attrs=Object.entries(S.attrs).filter(([k,a])=>k!==opts.excludeAttr&&kbKey(k)&&a?.length);
  return (kbQueryRows(it)||kbRows(it)).filter(r=>['price','w','sleepLength','bodyWidth','h','d'].every(k=>bedRange(r[k],k,opts))&&attrs.every(([k,a])=>a.includes(String(r[kbKey(k)]))));
 });
}
function kbContext(it){
 if(!kbData(it))return null;
 return kbMemo('c'+it.id,()=>{
  const dim=['w','h','d','kbLength','kbBody'].some(k=>S[k+'Min']||S[k+'Max'])||Object.keys(S.attrs).some(k=>kbKey(k)&&S.attrs[k]?.length)||!!kbQueryRows(it);
  const rows=[...kbPool(it)].sort((a,b)=>a.w-b.w||a.sleepLength-b.sleepLength);
  if(!rows.length)return null;
  const best=rows.reduce((a,b)=>a.price<=b.price?a:b);
  const sizes=[...new Set(rows.map(v=>v.size))].map(size=>({size}));
  return {best,sizes,dim,approx:rows.some(r=>r.price!==best.price)};
 });
}
function kbCardTitle(it,ctx){
 if(!ctx)return it.t;
 if(ctx.sizes.length===1)return window.koronaBed?.variantTitle(it,{s:ctx.best.ks})||it.t;
 if(ctx.sizes.length>1)return it.t.replace(/\s*\d{2,3}\s*[×хx]\s*\d{2,3}/i,'').replace(/ (односпальная|полуторная|двуспальная) /i,' ');
 return it.t;
}
function kbLink(it,ctx){
 const path=chpuItemPath(it);if(!ctx)return path;
 const {ks,kh,kc,key}=ctx.best;
 if(key)return path+'?gv='+encodeURIComponent(key);
 return path+'?'+new URLSearchParams({ks,kh,kc});
}
function kbFacetValues(it,k,value,counts){
 const key=kbKey(k);
 if(!key||!kbData(it))return facetValueParts(value,k);
 return [...new Set((counts?kbPool(it,{excludeAttr:k}):kbRows(it)).map(r=>r[key]).filter(Boolean).map(String))];
}
function setupBedRanges(){
 const ref=document.getElementById('wMin')?.closest('.fg');if(!ref)return;
 for(const id of ['kbBody','kbLength']){
 const el=ref.cloneNode(true);el.querySelector('label').id=id+'Label';el.style.display='none';
 el.querySelectorAll('input').forEach(n=>{n.id=id+n.id.slice(1);n.value='';});
 ref.after(el);
 }
}
function updateCategoryRangeLabels(){
 const beds=S.cat==='Кровати';
 for(const [key,name] of Object.entries({w:beds?'Ширина спального места':'Ширина',kbLength:'Длина спального места',kbBody:'Ширина корпуса',h:beds?'Высота корпуса':'Высота',d:beds?'Длина корпуса':'Глубина'})){
 const el=document.getElementById(key+'Min')?.closest('.fg');if(!el)continue;
 if(key.startsWith('kb'))el.style.display=beds?'':'none';
 el.querySelector('.fl').textContent=name+', см';
 el.querySelectorAll('input').forEach(n=>n.setAttribute('aria-label',name+(n.id.endsWith('Min')?' от':' до')+', см'));
 }
}


function isDynamicFacetCategory(cat){return!!cat&&!FACET_DYNAMIC_EXCLUDE.has(cat);}
function bedBodyLength(it){return Number(it.d||it.a?.['Длина']);}
function bedFilterWidth(it){if(it&&it.c==='Кровати'&&it.a){const sw=Number(it.a['Ширина спального места']);if(Number.isFinite(sw)&&sw>0)return sw;}
return Number(it&&it.w);}
const FACET_VALUE_ORDER={'Серия':['Эксклюзив','Элит','Карбон','Линум','Премиум','Анатомик','Джуниор','Кидс','Платинум','Титан','Тренд','Ультра','Эволюшн'],'Для кого':['Взрослым','Детям','Подросткам','Для дачи','Пожилым','Спортсменам','Тяжеловесам'],'Жёсткость':['Жёсткий','Мягкий','Средне-жёсткий','Средне-мягкий','Средний']};function sortFacetValues(key,values){if(key==='Размер спального места'||key==='Ширина спального места'||key==='Длина спального места')return values.slice().sort(function(a,b){return(parseFloat(a)||0)-(parseFloat(b)||0);});const ord=FACET_VALUE_ORDER[key];if(ord)return values.slice().sort(function(a,b){let ia=ord.indexOf(a),ib=ord.indexOf(b);if(ia<0)ia=999;if(ib<0)ib=999;return(ia-ib)||String(a).localeCompare(String(b),'ru');});return values.slice().sort(function(a,b){return String(a).localeCompare(String(b),'ru');});}
function rangeFieldValues(it,dim){
if(kbData(it))return kbPool(it,{excludeRange:dim}).map(r=>r[dim]);
if(dim==='bodyWidth'||dim==='sleepLength'){
const variants=gizSizeFilterMatchVariants(it,{excludeRange:dim});
return (variants?variants.map(v=>gizPatchedItem(it,v)):[it]).map(x=>Number(dim==='bodyWidth'?x.w:x.a?.['Длина спального места']));
}
if(it&&it.c==='Матрасы'&&typeof hasMattressOptions==='function'&&hasMattressOptions(it)){const rec=getMattressOptions(it);const vs=(rec&&rec.variants)||[];if(dim==='w')return vs.map(function(v){return Number(v.w);});if(dim==='h')return vs.map(function(v){return Number(v.h);});if(dim==='d')return vs.map(function(v){return Number(v.l);});}
if(dim==='w'&&it&&it.c==='Кровати'&&typeof gizSizeFilterMatchVariants==='function'){const _gvs=gizSizeFilterMatchVariants(it,{excludeRange:'w'});if(_gvs)return _gvs.map(function(v){return Number(v.w);});}
if(dim==='w')return[bedFilterWidth(it)];if(dim==='h')return[Number(it&&it.h)];if(dim==='d'){if(it&&it.c==='Кровати'){const vs=gizSizeFilterMatchVariants(it,{excludeRange:'d'});return vs?vs.map(function(v){return bedBodyLength(gizPatchedItem(it,v));}):[bedBodyLength(it)];}return[Number(it&&it.d)];}return[];}
function inRange(it,dim,mn,mx){if(mn===''&&mx==='')return true;const vals=rangeFieldValues(it,dim).filter(function(v){return Number.isFinite(v);});if(!vals.length)return false;return vals.some(function(v){return(mn===''||v>=+mn)&&(mx===''||v<=+mx);});}
function matchesCurrentFilters(it,opts){opts=opts||{};if(S.cat&&!favCatHas(S.cat,it))return false;if(S.q&&!favItemMatchesQ(it,S.q))return false;if(S.fac&&it.f!==S.fac)return false;if(kbData(it)){if(!kbPool(it,opts).length)return false;}else{
if(S.cat==='Кровати'&&(S.kbLengthMin||S.kbLengthMax||S.kbBodyMin||S.kbBodyMax||S.dMin||S.dMax)){
 const vs=gizSizeFilterMatchVariants(it,opts);
 if(vs?!vs.length:(!bedRange(it.w,'bodyWidth',opts)||!bedRange(it.a?.['Длина спального места'],'sleepLength',opts)))return false;
}
if(opts.excludeRange!=='price'&&(S.pMin!==''||S.pMax!=='')){const _ep=effPrice(it);if(S.pMin!==''&&!(_ep>=+S.pMin))return false;if(S.pMax!==''&&!(_ep<=+S.pMax))return false;}
if(opts.excludeRange!=='w'){const _gvs=(it.c==='Кровати'&&typeof gizSizeFilterMatchVariants==='function')?gizSizeFilterMatchVariants(it,opts):null;if(_gvs){if((S.wMin!==''||S.wMax!=='')&&!_gvs.length)return false;}
else if(!inRange(it,'w',S.wMin,S.wMax))return false;}
if(opts.excludeRange!=='h'&&!inRange(it,'h',S.hMin,S.hMax))return false;if(opts.excludeRange!=='d'&&!inRange(it,'d',S.dMin,S.dMax))return false;}if(!opts.excludeTvLength&&S.cat==='Тумбы под телевизор'&&!inTvLengthRange(it,S.tvLenMin,S.tvLenMax))return false;if(S.op&&!it.img)return false;if(S.od&&!(it.w||it.h||it.d))return false;if(S.os){const mctx=(it.c==='Матрасы'&&typeof mattressFilterContext==='function')?mattressFilterContext(it):null;if(mctx){if(!mctx.inStockCount)return false;}
else if(!getCatalogAvailability(it).available)return false;}
if(S.oa&&!it.avito)return false;if(Object.keys(S.attrs).length){for(const[k,vals]of Object.entries(S.attrs)){if(kbData(it)&&kbKey(k))continue;if(opts.excludeAttr&&opts.excludeAttr===k)continue;if(!vals||!vals.length)continue;if(isTvCombinationFacet(S.cat,k)){if(!tvCombinationMatches(it,k,vals))return false;continue;}
if((k==='Ширина спального места'||(k==='Тип кровати'&&gizSizeFilterActive()&&bedPlainType(it)))&&it.c==='Кровати'&&typeof gizSizeFilterMatchVariants==='function'){const _gv2=gizSizeFilterMatchVariants(it,opts);if(_gv2){if(!_gv2.length)return false;continue;}}
const pts=facetValueParts(it.a&&it.a[k],k);if(!pts.length)return false;if(!vals.some(v=>pts.includes(v)))return false;}}
return true;}
function updateRangeHints(){updateCategoryRangeLabels();const defs={price:['pMin','pMax','От','До'],w:['wMin','wMax','От','До'],h:['hMin','hMax','От','До'],d:['dMin','dMax','От','До']};if(S.cat==='Кровати'){defs.bodyWidth=['kbBodyMin','kbBodyMax','От','До'];defs.sleepLength=['kbLengthMin','kbLengthMax','От','До'];}Object.entries(defs).forEach(([rangeKey,[minId,maxId,defMin,defMax]])=>{const items=CATALOG.filter(it=>matchesCurrentFilters(it,{excludeRange:rangeKey}));const field=rangeKey==='price'?'p':rangeKey;let vals;if(field==='p'){vals=items.flatMap(it=>kbData(it)?kbPool(it,{excludeRange:'price'}).map(r=>r.price):[Number(effPrice(it))]).filter(v=>Number.isFinite(v)&&v>0);}else{vals=[];items.forEach(function(it){rangeFieldValues(it,field).forEach(function(v){if(Number.isFinite(v)&&v>0)vals.push(v);});});}
const minEl=document.getElementById(minId);const maxEl=document.getElementById(maxId);if(!minEl||!maxEl)return;if(vals.length){const min=Math.min(...vals);const max=Math.max(...vals);minEl.placeholder=`${defMin} ${Math.round(min)}`;maxEl.placeholder=`${defMax} ${Math.round(max)}`;minEl.min=String(Math.round(min));minEl.max=String(Math.round(max));maxEl.min=String(Math.round(min));maxEl.max=String(Math.round(max));minEl.title=`Доступный диапазон: ${Math.round(min)}–${Math.round(max)}`;maxEl.title=`Доступный диапазон: ${Math.round(min)}–${Math.round(max)}`;}else{minEl.placeholder=defMin;maxEl.placeholder=defMax;minEl.removeAttribute('min');minEl.removeAttribute('max');maxEl.removeAttribute('min');maxEl.removeAttribute('max');minEl.removeAttribute('title');maxEl.removeAttribute('title');}});}
function buildTvLengthRangeFacet(){if(S.cat!=='Тумбы под телевизор')return null;const facetKey='Длина под ТВ, см';const sourceItems=CATALOG.filter(it=>matchesCurrentFilters(it,{excludeTvLength:true}));const values=sourceItems.map(tvLengthValue).filter(Number.isFinite);const availableMin=values.length?Math.min(...values):null;const availableMax=values.length?Math.max(...values):null;const active=S.tvLenMin!==''||S.tvLenMax!=='';const det=document.createElement('details');det.className='facet facet-range';det.open=(S.openFacets&&S.openFacets.has(facetKey))||active;det.addEventListener('toggle',function(){if(!S.openFacets)S.openFacets=new Set();if(det.open)S.openFacets.add(facetKey);else S.openFacets.delete(facetKey);});const sum=document.createElement('summary');const summaryRange=active?`${S.tvLenMin || (availableMin===null ? '…' : Math.round(availableMin))}–${S.tvLenMax || (availableMax===null ? '…' : Math.round(availableMax))}`:(availableMin===null?'—':`${Math.round(availableMin)}–${Math.round(availableMax)}`);sum.innerHTML=`<span>${facetKey}</span><span class="fhint">${summaryRange}</span>`;det.appendChild(sum);const body=document.createElement('div');body.className='fbody facet-range-body';const minValue=esc(S.tvLenMin);const maxValue=esc(S.tvLenMax);const minPlaceholder=availableMin===null?'От':`От ${Math.round(availableMin)}`;const maxPlaceholder=availableMax===null?'До':`До ${Math.round(availableMax)}`;const rangeAttrs=availableMin===null?'':` min="${Math.round(availableMin)}" max="${Math.round(availableMax)}"`;body.innerHTML=`
    <div class="frow facet-range-row">
      <label class="facet-range-field">
        <span>От</span>
        <input id="tvLenMin" class="fi" type="number" inputmode="numeric"
          aria-label="Длина под ТВ от, сантиметры" placeholder="${minPlaceholder}"
          value="${minValue}"${rangeAttrs}>
      </label>
      <label class="facet-range-field">
        <span>До</span>
        <input id="tvLenMax" class="fi" type="number" inputmode="numeric"
          aria-label="Длина под ТВ до, сантиметры" placeholder="${maxPlaceholder}"
          value="${maxValue}"${rangeAttrs}>
      </label>
    </div>
    <div class="facet-range-help">${availableMin===null ? 'Нет значений для выбранных фильтров' : `Доступно:${Math.round(availableMin)}–${Math.round(availableMax)}см`}</div>`;const minInput=body.querySelector('#tvLenMin');const maxInput=body.querySelector('#tvLenMax');function syncState(){S.tvLenMin=minInput.value;S.tvLenMax=maxInput.value;}
function commitRange(){syncState();page=1;setTimeout(()=>apply(),0);}
[minInput,maxInput].forEach(input=>{input.addEventListener('input',syncState);input.addEventListener('change',commitRange);input.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();commitRange();input.blur();}});});det.appendChild(body);return det;}
function buildFacets(){enrichMattressFacets();if(!S.openFacets)S.openFacets=new Set();const box=document.getElementById('attrBox');box.innerHTML='';if(!S.cat){box.innerHTML='<div class="fhints">Выберите категорию — появятся дополнительные фильтры по параметрам товара</div>';return;}
const catItems=CATALOG.filter(i=>favCatHas(S.cat,i));const dynamic=isDynamicFacetCategory(S.cat);const km=new Map();catItems.forEach(it=>{if(!it.a)return;Object.entries(it.a).forEach(([k,v])=>{const keyNorm=String(k).toLowerCase().trim();if(!v||FACET_SKIP_KEYS.has(keyNorm)||isFacetExcluded(S.cat,k))return;if(!km.has(k))km.set(k,new Set());kbFacetValues(it,k,v,false).forEach(p=>{if(p)km.get(k).add(p);});});});if(S.cat==='Кровати'&&typeof getGizBeds==='function'&&!isFacetExcluded(S.cat,'Ширина спального места')){catItems.forEach(it=>{const gz=getGizBeds(it);if(!gz)return;if(!km.has('Ширина спального места'))km.set('Ширина спального места',new Set());gz.variants.forEach(v=>{if(String(v.card)===String(it.id))km.get('Ширина спального места').add(String(v.w));});});}
const priority=getCategoryUsefulAttrKeys(S.cat);const pIndex=new Map(priority.map((key,idx)=>[key,idx]));const keys=[...km.keys()].sort((a,b)=>{const ai=pIndex.has(a)?pIndex.get(a):Number.MAX_SAFE_INTEGER;const bi=pIndex.has(b)?pIndex.get(b):Number.MAX_SAFE_INTEGER;if(ai!==bi)return ai-bi;return a.localeCompare(b,'ru');});const nextAttrs={};let added=0;keys.forEach(key=>{const allValues=sortFacetValues(key,[...(km.get(key)||new Set())]);const selected=Array.isArray(S.attrs[key])?S.attrs[key].filter(v=>allValues.includes(v)):[];if(selected.length)nextAttrs[key]=selected.slice();if(allValues.length<2&&!selected.length)return;const keyNorm=facetNorm(key);const searchable=FACET_SEARCHABLE_KEYS.has(keyNorm);if(allValues.length>100&&!selected.length&&!searchable)return;const sourceItems=dynamic?CATALOG.filter(it=>matchesCurrentFilters(it,{excludeAttr:key})):catItems;const counts=new Map();const exactCombinationFacet=isTvCombinationFacet(S.cat,key);if(exactCombinationFacet){allValues.forEach(val=>{const candidate=selected.includes(val)?selected:selected.concat(val);const count=sourceItems.reduce((total,it)=>total+(tvCombinationMatches(it,key,candidate)?1:0),0);counts.set(val,count);});}else{sourceItems.forEach(it=>{if(key==='Ширина спального места'&&S.cat==='Кровати'&&typeof gizSizeFilterMatchVariants==='function'){const gvs=gizSizeFilterMatchVariants(it,dynamic?{excludeAttr:key}:{excludeAttr:key,excludeRange:'w'});if(gvs){const seen={};gvs.forEach(v=>{const w=String(v.w);if(!seen[w]){seen[w]=1;counts.set(w,(counts.get(w)||0)+1);}});return;}}
kbFacetValues(it,key,it.a&&it.a[key],true).forEach(val=>{counts.set(val,(counts.get(val)||0)+1);});});}
const enabledCount=allValues.reduce((acc,val)=>{const cnt=counts.get(val)||0;return acc+((cnt>0||selected.includes(val))?1:0);},0);const det=document.createElement('details');det.className='facet';det.open=(S.openFacets&&S.openFacets.has(key))||selected.length>0;det.addEventListener('toggle',function(){if(!S.openFacets)S.openFacets=new Set();if(det.open)S.openFacets.add(key);else S.openFacets.delete(key);});const sum=document.createElement('summary');const hintVal=dynamic?enabledCount:allValues.length;const facetLabel=S.cat==='Тумбы под телевизор'&&facetNorm(key)==='основной цвет'?'Основные цвета':key;sum.innerHTML=`<span>${esc(facetLabel)}</span><span class="fhint">${hintVal}</span>`;det.appendChild(sum);const isMainColorFacet=S.cat==='Тумбы под телевизор'&&facetNorm(key)==='основной цвет';const body=document.createElement('div');body.className='fbody'+(isMainColorFacet?' facet-color-body':'');let searchInput=null;if(searchable){const searchWrap=document.createElement('div');searchWrap.className='facet-search';searchWrap.innerHTML=`<input type="text" placeholder="Найти цвет..." value="${esc(S.facetSearch[key] || '')}">`;searchInput=searchWrap.querySelector('input');body.appendChild(searchWrap);}
const list=document.createElement('div');if(isMainColorFacet)list.className='facet-color-grid';body.appendChild(list);const empty=document.createElement('div');empty.className='facet-empty';empty.textContent='Ничего не найдено';empty.style.display='none';body.appendChild(empty);allValues.forEach(v=>{const cnt=counts.get(v)||0;const checked=selected.includes(v);const disabled=dynamic&&!checked&&cnt===0;const compatible=exactCombinationFacet&&selected.length>0&&!checked&&cnt>0;const id='c'+Math.random().toString(36).slice(2);const lb=document.createElement('label');lb.className='optl'+(disabled?' off':'')+(compatible?' compatible':'');const isMainColor=isMainColorFacet;if(isMainColor)lb.className+=' facet-color-opt';lb.setAttribute('for',id);lb.dataset.text=facetNorm(formatFacetValue(S.cat,key,v));const displayValue=formatFacetValue(S.cat,key,v);if(isMainColor){lb.title=compatible?`Можно добавить: ${displayValue} — ${cnt} товаров`:`${checked ? 'Выбрано: ' : ''}${displayValue} — ${cnt} товаров`;}else if(compatible){lb.title=`Можно добавить: ${displayValue} — ${cnt} товаров`;}
const colorDot=isMainColor?`<span class="facet-color-dot" style="background:${facetColorSwatch(displayValue)}" aria-hidden="true"><span class="facet-color-check"></span></span>`:'';const ariaLabel=isMainColor?` aria-label="${esc(displayValue)}: ${cnt} товаров${checked ? ', выбран' : compatible ? ', можно сочетать' : ''}"`:'';lb.innerHTML=`<input id="${id}" type="checkbox" data-attr="${esc(key)}" value="${esc(v)}"${ariaLabel}${checked?' checked':''}${disabled?' disabled':''}>${colorDot}<span class="optt">${esc(displayValue)}</span><span class="optc">${cnt}</span>`;list.appendChild(lb);});if(isMainColorFacet){const selection=document.createElement('div');selection.className='facet-color-selection';selection.setAttribute('aria-live','polite');selection.innerHTML=selected.length?`<span>Выбрано:</span> ${selected.map(value=>esc(formatFacetValue(S.cat,key,value))).join(', ')}`:'<span>Можно выбрать несколько сочетающихся цветов</span>';body.insertBefore(selection,empty);}
function applySearchFilter(){const query=facetNorm(searchInput?searchInput.value:'');let visible=0;list.querySelectorAll('.optl').forEach(row=>{const ok=!query||String(row.dataset.text||'').includes(query);row.style.display=ok?'':'none';if(ok)visible++;});empty.style.display=visible?'none':'';}
if(searchInput){searchInput.addEventListener('input',e=>{S.facetSearch[key]=e.target.value||'';applySearchFilter();});applySearchFilter();}
det.appendChild(body);box.appendChild(det);added++;if(S.cat==='Тумбы под телевизор'&&keyNorm==='материал'){const tvLengthFacet=buildTvLengthRangeFacet();if(tvLengthFacet){box.appendChild(tvLengthFacet);added++;}}});S.attrs=nextAttrs;KB_MEMO?.clear();if(!added){box.innerHTML='<div class="fhints">Для этой категории нет дополнительных фильтров</div>';return;}
box.querySelectorAll('input[type=checkbox][data-attr]').forEach(ch=>ch.addEventListener('change',()=>{const k=ch.getAttribute('data-attr'),v=ch.value;if(!S.attrs[k])S.attrs[k]=[];if(ch.checked){if(!S.attrs[k].includes(v))S.attrs[k].push(v);}else{S.attrs[k]=S.attrs[k].filter(x=>x!==v);}
if(!S.attrs[k].length)delete S.attrs[k];page=1;apply();try{if(!window.__ROUTING__&&typeof favWriteUrl==='function')favWriteUrl(null,false);}catch(_){}}));}
function apply(){KB_MEMO=new Map();try{applyNow();}finally{KB_MEMO=null;}}
function applyNow(){var __sy=(typeof window!=='undefined'&&window.scrollY)||0;enrichMattressFacets();let items=CATALOG.filter(it=>matchesCurrentFilters(it));if(S.sort==='pa')items.sort((a,b)=>effPrice(a)-effPrice(b));else if(S.sort==='pd')items.sort((a,b)=>effPrice(b)-effPrice(a));else if(S.sort==='az')items.sort((a,b)=>a.t.localeCompare(b.t,'ru'));else if(S.q){const _qt=favTok(S.q),_ql=S.q.toLowerCase().replace(/\u0451/g,'\u0435');items.forEach(i=>{i.__sc=favScoreItem(i,_qt,_ql);});items.sort((a,b)=>(b.__sc-a.__sc)||((Number(a.ord)||0)-(Number(b.ord)||0)));}
else if(S.cat)items.sort((a,b)=>{const rankDiff=intraRank(a)-intraRank(b);if(rankDiff)return rankDiff;return(Number(a.ord)||0)-(Number(b.ord)||0);});else items.sort((a,b)=>(Number(a.ord)||0)-(Number(b.ord)||0));filtered=items;updateRangeHints();renderGrid();buildFacets();if(typeof updateMattressSeriesTiles==='function')updateMattressSeriesTiles();if(typeof updateSeoForState==='function')updateSeoForState();if(typeof window!=='undefined'&&window.matchMedia&&!window.matchMedia('(max-width:991px)').matches){if(window.__goCatPending__){if(window.__restoreRAF__){cancelAnimationFrame(window.__restoreRAF__);window.__restoreRAF__=0;}}else{if(window.__restoreRAF__)cancelAnimationFrame(window.__restoreRAF__);window.__restoreRAF__=requestAnimationFrame(function(){window.scrollTo(0,__sy);window.__restoreRAF__=0;});}}}
function adaptSingleCardImage(img){if(!img)return;img.classList.remove('fit-cover','fit-contain');img.classList.add('fit-cover');}
function adaptCardImages(scope){const root=scope||document;root.querySelectorAll('.pc-img img').forEach(img=>{if(img.complete&&img.naturalWidth){adaptSingleCardImage(img);}else{img.addEventListener('load',()=>adaptSingleCardImage(img),{once:true});}});}
function renderGrid(){const g=document.getElementById('pgrid'),em=document.getElementById('empty'),lm=document.getElementById('lmW');const ri=document.getElementById('rInfo'),rt=document.getElementById('rTitle'),sc=document.getElementById('sbCnt');const shown=filtered.slice(0,page*PG);ri.textContent='Найдено: '+filtered.length+' товаров';sc.textContent=filtered.length+' товаров';if(typeof updateApplyBtnText==='function')updateApplyBtnText();if(typeof updateFilterBadges==='function')updateFilterBadges();rt.textContent=displayCategoryName(S.cat)||'Все товары';favRenderHub();if(!filtered.length){g.innerHTML='';em.style.display='block';lm.style.display='none';favEmptyExplain(em);return}
em.style.display='none';lm.style.display=shown.length<filtered.length?'block':'none';g.innerHTML=shown.map(it=>{let _gv=null;try{const _gc=(typeof gizFilterContext==='function')?gizFilterContext(it):null;if(_gc)_gv=_gc.best;}catch(_){}
const _kc=kbContext(it);const pr=getItemInitialPriceText(it);const dims=formatMainDimsShort(_kc?{...it,w:_kc.best.bodyWidth,h:_kc.best.h,d:_kc.best.d}:_gv?gizPatchedItem(it,_gv):it);const chips=[];const chipSeen=new Set();function addCardChip(v){const s=String(v||'').trim();if(!s)return;const key=s.toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ');if(chipSeen.has(key))return;chipSeen.add(key);if(chips.length<3)chips.push(s);}
const TILE_CHIP_SHORT={'Независимый пружинный блок':'НПБ','Пенополиуретан (ППУ)':'ППУ'};if(it.a){['Основной цвет','Цвет','Наполнение','Зеркало','Исполнение','Материал','Тип шкафов','Тип стола','Подвид товара'].forEach(k=>addCardChip(k==='Наполнение'&&TILE_CHIP_SHORT[it.a[k]]||it.a[k]))}
return`<a class="pcard" href="${esc(kbLink(it,_kc||(_gv&&{best:_gv})))}" onclick="return pcardNav(event,'${esc(it.id)}')">
<div class="pc-img">${(()=>{ const stockState=getCatalogAvailability(it); return `${it.img?`<img ${imgAttrsThumb(it.img)} alt="${esc(it.t)}" data-cat="${esc(it.c)}">`:`<div class="pc-ph">${CI[it.c]||'📦'}</div>`}${stockState.available?'<span class="pc-stock">В наличии</span>':''}${(stockState.available&&typeof mattressTileGift==='function'&&mattressTileGift(it))?'<span class="pc-gift">Подарок</span>':''}${it.pn>1?`<span class="pc-phocount">${it.pn} фото</span>`:''}`; })()}</div>
<div class="pc-body">
<div class="pc-cat">${esc(it.c)}</div>
<div class="pc-title">${esc(_gv?gizTitleFor(it,_gv):kbCardTitle(it,_kc))}</div>
${(()=>{ const mts=_kc?.dim?_kc:(it.c==='Матрасы'&&typeof mattressTileSizes==='function')?mattressTileSizes(it):null;
  if(mts) return `<div class="pc-meta pc-msizes">📐 ${mts.sizes.map(s=>`<span class="pcms${s.inStock?' in':''}">${mts.stockLoaded&&s.inStock?'✓ ':''}${esc(s.size)}</span>`).join('')}</div>`;
  return dims?`<div class="pc-meta">📐 ${esc(dims)}</div>`:''; })()}
${it.f?`<div class="pc-meta">🏭 ${esc(it.f)}</div>`:''}
${chips.length?`<div class="pc-chips">${chips.map(c=>`<span class="pch">${esc(c)}</span>`).join('')}</div>`:''}
</div>
<div class="pc-foot"><div class="pc-price">${mattressPricePairHtml(String(pr).replace(/^от\s/,'<span class="pc-from">от</span>'),it.c==='Матрасы'?mattressTileRegularPrice(it):(it.f==='Корона' && it.c==='Кровати' ? window.koronaBed?.tileRegular(it) : 0))}</div><button class="btn-ask" onclick="event.preventDefault();event.stopPropagation();openM('${esc(it.id)}',{fromBedTile:true})">Узнать</button></div>
</a>`;}).join('');adaptCardImages(g);}
function favEmptyExplain(em){try{var h=em.querySelector('h3'),p=em.querySelector('p'),b=em.querySelector('.btn-prim');if(!em.__orig)em.__orig={h:h.textContent,p:p.textContent,b:b.textContent,on:b.getAttribute('onclick')};var qOnly=S.q?CATALOG.filter(function(it){return favItemMatchesQ(it,S.q);}).length:0;if(S.q&&qOnly){var why=[];if(S.cat)why.push('категория «'+displayCategoryName(S.cat)+'»');if(S.fac)why.push('фабрика «'+S.fac+'»');if(FAV_RANGE_KEYS.some(function(k){return S[k]!=='';}))why.push('размеры или цена');if(S.os)why.push('«Только в наличии»');if(S.op||S.od||S.oa)why.push('переключатели в фильтрах');if(Object.keys(S.attrs||{}).length)why.push('фильтры в списке слева');h.textContent='«'+S.q+'» есть в каталоге — '+qOnly+' шт., но не с этими фильтрами';p.textContent='Мешает: '+(why.join(', ')||'фильтры')+'.';b.textContent='Показать «'+S.q+'» без фильтров';b.setAttribute('onclick','favDropFiltersKeepQ()');}else{h.textContent=em.__orig.h;p.textContent=em.__orig.p;b.textContent=em.__orig.b;b.setAttribute('onclick',em.__orig.on);}}catch(_){}}
function favRenderHub(){let box=document.getElementById('catHubTiles');const kids=(FAV_CAT_HUBS[S.cat]||[]).filter(c=>CATALOG.some(i=>i.c===c));if(!kids.length||S.q){if(box){box.style.display='none';box.innerHTML='';box.dataset.hub='';}return;}
if(!box){box=document.createElement('div');box.id='catHubTiles';box.className='tilesx-grid cat-hub';const g=document.getElementById('pgrid');g.parentNode.insertBefore(box,g);}
if(box.dataset.hub!==S.cat||!box.children.length){box.innerHTML='';box.dataset.hub=S.cat;kids.forEach(c=>box.appendChild(favMakeCatTile(c,c,FAV_HUB_DESC[c]||'',CATALOG.filter(i=>i.c===c))));}
box.style.display='';}
function loadMore(){page++;renderGrid()}
function tog(k){S[k]=!S[k];const map={op:'togPh',od:'togDm',os:'togSt',oa:'togAv'};const el=document.getElementById(map[k]);if(el)el.classList.toggle('on',S[k]);page=1;apply();}
function resetAll(){['q','cat','fac','sort','pMin','pMax','wMin','wMax','kbBodyMin','kbBodyMax','kbLengthMin','kbLengthMax','hMin','hMax','dMin','dMax','tvLenMin','tvLenMax'].forEach(k=>S[k]='');S.op=false;S.od=false;S.os=false;S.oa=false;S.attrs={};S.facetSearch={};['hQ','sQ','catSel','facSel','sortSel','pMin','pMax','wMin','wMax','kbBodyMin','kbBodyMax','kbLengthMin','kbLengthMax','hMin','hMax','dMin','dMax','tvLenMin','tvLenMax'].forEach(id=>{const el=document.getElementById(id);if(el)el.value=''});['togPh','togDm','togSt','togAv'].forEach(id=>{const el=document.getElementById(id);if(el)el.classList.remove('on');});document.getElementById('attrBox').innerHTML='<div class="fhints">Выберите категорию — появятся дополнительные фильтры по параметрам товара</div>';updateFactoryOptions('');page=1;apply();}
function getModalScrollEl(){return document.querySelector('#mOv .mBox');}
let WARDROBE_ATTIC_CHOICE={};function rub(n){n=Number(n||0);return n?(n.toLocaleString('ru-RU')+' ₽'):'Цена по запросу';}
function getWardrobeAttic(it){if(!it||!window.__WARDROBE_ATTIC__)return null;const rec=window.__WARDROBE_ATTIC__[String(it.id||'')];return(rec&&rec.attic&&rec.attic.atticId)?rec:null;}
function hasWardrobeAtticOption(it){return!!getWardrobeAttic(it);}
function getWardrobeAtticVariants(rec){const base={key:'base',label:'Только шкаф',price:Number((rec.base&&rec.base.price)||0),parts:[],led:false,heightLabel:(rec.base&&rec.base.heightLabel)||''};if(Array.isArray(rec.options)&&rec.options.length){return[base].concat(rec.options.map(o=>({key:String(o.key),label:String(o.label||''),price:Number(o.price||0),parts:Array.isArray(o.parts)?o.parts:[],led:!!o.led,heightLabel:String(o.heightLabel||'')})));}
const a=rec.attic||{};const parts=(Array.isArray(a.parts)&&a.parts.length)?a.parts:[{atticId:a.atticId,atticTitle:a.atticTitle,atticArt:a.atticArt,atticPrice:a.atticPrice,qty:a.atticQty||1,atticWidth:a.atticWidth,atticHeight:a.atticHeight}];return[base,{key:'attic',label:(parts.length>1?'Шкаф + антресоли':'Шкаф + антресоль'),price:Number(a.price||0),parts,led:false,heightLabel:String(a.heightLabel||'')}];}
function getWardrobeAtticVariantByKey(rec,key){const vs=getWardrobeAtticVariants(rec);return vs.find(v=>v.key===key)||vs[0];}
function getWardrobeAtticRadioVariants(rec){return getWardrobeAtticVariants(rec).filter(v=>!v.led);}
function wardrobeRecHasLed(rec){return!!(rec&&Array.isArray(rec.options)&&rec.options.some(o=>o&&o.led));}
function wardrobeRecNoun(rec){return String((rec&&rec.noun)||'Шкаф').trim()||'Шкаф';}
let WARDROBE_LED_CHOICE={};function isWardrobeLedOn(it){const rec=getWardrobeAttic(it);return!!(rec&&wardrobeRecHasLed(rec)&&WARDROBE_LED_CHOICE[String(it.id)]);}
function setWardrobeLedChoice(id,on){WARDROBE_LED_CHOICE[String(id||'')]=!!on;const cur=window.__CUR_ITEM__;if(cur&&String(cur.id)===String(id))updateWardrobeAtticSelection(cur);try{updateMiniWardrobeLedPopup();}catch(_){}
try{refreshBedMiniOptionViews();}catch(_){}
favSyncVariantUrl(id);}
function findWardrobeLedVariant(rec,radioKey){const vs=getWardrobeAtticVariants(rec);const radioV=vs.find(v=>v.key===radioKey)||vs[0];const wantParts=!!(radioV.parts&&radioV.parts.length);return vs.find(v=>v.led&&!!(v.parts&&v.parts.length)===wantParts)||null;}
function getWardrobeLedDelta(it,rec){rec=rec||getWardrobeAttic(it);if(!rec)return null;const radioKey=getWardrobeAtticChoice(it);const ledV=findWardrobeLedVariant(rec,radioKey);if(!ledV)return null;const radioV=getWardrobeAtticVariantByKey(rec,radioKey);return Math.max(0,Number(ledV.price||0)-Number((radioV&&radioV.price)||0));}
function getWardrobeAtticEffectiveKey(it){const rec=getWardrobeAttic(it);if(!rec)return'base';const radio=getWardrobeAtticChoice(it);if(!isWardrobeLedOn(it))return radio;const ledV=findWardrobeLedVariant(rec,radio);return ledV?ledV.key:radio;}
function getWardrobeAtticChoice(it){const rec=getWardrobeAttic(it);if(!rec)return'base';const saved=WARDROBE_ATTIC_CHOICE[String(it.id)]||'base';return getWardrobeAtticRadioVariants(rec).some(v=>v.key===saved)?saved:'base';}
function setWardrobeAtticChoice(id,choice){const it=findItemById(id);const rec=it?getWardrobeAttic(it):null;const ok=rec?getWardrobeAtticRadioVariants(rec).some(v=>v.key===String(choice)):(choice==='attic');WARDROBE_ATTIC_CHOICE[String(id||'')]=ok?String(choice):'base';if(it)updateWardrobeAtticSelection(it);favSyncVariantUrl(id);}
function getWardrobeStockQtyFromArt(art,fallbackItem){if(!STOCK.loaded)return{qty:0,missing:true};const key=(typeof normArt==='function')?normArt(art):String(art||'').replace(/[\s\u00A0]+/g,'').trim();if(key&&STOCK.map&&Object.prototype.hasOwnProperty.call(STOCK.map,key)){return{qty:Math.max(0,Number(STOCK.map[key])||0),missing:false};}
if(fallbackItem&&String(fallbackItem.art||'').trim()){const fkey=(typeof normArt==='function')?normArt(fallbackItem.art):String(fallbackItem.art||'').replace(/[\s\u00A0]+/g,'').trim();if(fkey&&STOCK.map&&Object.prototype.hasOwnProperty.call(STOCK.map,fkey)){return{qty:Math.max(0,Number(STOCK.map[fkey])||0),missing:false};}}
return{qty:0,missing:true};}
function getWardrobeBaseAvailability(it,rec){if(!STOCK.loaded){return{loaded:false,available:false,qty:null,className:'nodata',label:'Остатки не загружены',badgeLabel:'',fromWardrobeAttic:true};}
const q=getWardrobeStockQtyFromArt(rec&&rec.cabinetArt,it);const qty=Math.max(0,Number(q.qty)||0);const available=qty>0&&!q.missing;return{loaded:true,available,qty,className:available?'instock':'preorder',label:available?('✓ В наличии — '+qty+' шт.'):'Под заказ',badgeLabel:available?'В наличии':'',fromWardrobeAttic:true};}
function getWardrobeAtticAvailability(it,rec,choice){if(choice==='base'||!choice)return getWardrobeBaseAvailability(it,rec);if(!rec||!rec.attic){return{loaded:true,available:false,qty:0,className:'preorder',label:'Под заказ',badgeLabel:'',fromWardrobeAttic:true};}
if(!STOCK.loaded){return{loaded:false,available:false,qty:null,className:'nodata',label:'Остатки не загружены',badgeLabel:'',fromWardrobeAttic:true};}
const variant=getWardrobeAtticVariantByKey(rec,choice);const cab=getWardrobeStockQtyFromArt(rec.cabinetArt,it);const cabQty=cab.missing?0:Math.max(0,Number(cab.qty)||0);let kits=cabQty,atticQty=Infinity,needAttic=(variant.parts&&variant.parts.length)?1:0;(variant.parts||[]).forEach(p=>{const need=Math.max(1,Number(p.qty)||1);needAttic=Math.max(needAttic,need);const q=getWardrobeStockQtyFromArt(p.atticArt,findItemById(p.atticId));const have=q.missing?0:Math.max(0,Number(q.qty)||0);kits=Math.min(kits,Math.floor(have/need));atticQty=Math.min(atticQty,have);});if(!isFinite(atticQty))atticQty=0;const available=kits>0;return{loaded:true,available,qty:kits,className:available?'instock':'preorder',label:available?('✓ В наличии — '+kits+' компл.'):'Под заказ',badgeLabel:available?'В наличии':'',fromWardrobeAttic:true,cabinetQty:cabQty,atticQty:atticQty,atticNeed:needAttic};}
function wardrobeAtticStockHtml(state){if(!state)return'<span class="waOpt-choice-stock none">Нет данных</span>';const cls=state.loaded?(state.available?'ok':'none'):'';return`<span class="waOpt-choice-stock ${cls}">${esc(state.loaded ? state.label : 'Остатки не загружены')}</span>`;}
function wardrobeAtticPopupTotalStockHtml(state){if(!state)return'';const cls=state.loaded?(state.available?'ok':'none'):'';return`<span class="wardrobeOpt-pop-total-stock ${cls}">${esc(state.loaded ? state.label : 'Остатки не загружены')}</span>`;}
function updateWardrobeAtticPopupStock(it,rec){const host=document.getElementById('wardrobePopupHost');if(!host||!host.innerHTML||!rec)return;getWardrobeAtticVariants(rec).forEach(v=>{const el=host.querySelector(`[data-wa-stock="${v.key}"]`);if(!el)return;const st=getWardrobeAtticAvailability(it,rec,v.key);el.outerHTML=wardrobeAtticStockHtml(st).replace('<span ',`<span data-wa-stock="${v.key}" `);});}
function updateWardrobeAtticStockBadge(state){const stockEl=document.getElementById('mStock');if(!stockEl||!state)return;if(state.loaded){stockEl.className=state.className==='instock'?'m-stock ok':'m-stock none';stockEl.textContent=state.label;stockEl.style.display='inline-flex';}else{stockEl.style.display='none';}}
function wardrobeAtticIsPair(rec){return!!(rec&&rec.attic&&Array.isArray(rec.attic.parts)&&rec.attic.parts.length>1);}
function wardrobeAtticPartWidthCm(p){const pi=p&&p.atticId?findItemById(p.atticId):null;const w=pi?Number(pi.w):0;if(w>0)return formatCmNumber(w)+' см';return formatMaybeMmWidthCm(p&&p.atticWidth);}
function wardrobeAtticPartsLabel(rec){const parts=(rec&&rec.attic&&rec.attic.parts)||[];return parts.map(p=>wardrobeAtticPartWidthCm(p)).filter(Boolean).join(' + ');}
function getWardrobeAtticMessageInfo(it){const rec=getWardrobeAttic(it);const choice=rec?getWardrobeAtticEffectiveKey(it):'base';if(!rec||choice==='base')return null;const v=getWardrobeAtticVariantByKey(rec,choice);return{price:Number(v.price||(rec.base&&rec.base.price)||it.p||0),lines:['• Комплектация: '+wardrobeVariantDisplayName(v,rec).toLowerCase(),v.heightLabel||''].filter(Boolean)};}
function closeWardrobeOptionWindow(){if(typeof attrsFlashReplay==='function')attrsFlashReplay();const host=document.getElementById('wardrobePopupHost');if(host)host.innerHTML='';}
function wardrobeVariantDisplayName(v,rec){const noun=wardrobeRecNoun(rec);if(v.key==='base')return'Только '+noun.toLowerCase();if(v.led&&v.parts.length)return noun+' + антресоль + подсветка';if(v.led)return noun+' + подсветка';return v.parts.length>1?noun+' + антресоли':noun+' + антресоль';}
function wardrobeVariantMeta(v){if(!v.parts.length)return v.led?'подсветка входит в цену':'';const widths=v.parts.map(p=>wardrobeAtticPartWidthCm(p)).filter(Boolean).join(' + ');const base=v.parts.length>1?widths:(Math.max(1,Number(v.parts[0].qty)||1)+' шт. × '+widths);return v.led?(base+' · подсветка'):base;}
function openWardrobeOptionWindow(it){const rec=getWardrobeAttic(it);const host=document.getElementById('wardrobePopupHost');if(!rec||!host)return;const basePrice=Number((rec.base&&rec.base.price)||it.p||0);const baseImg=(it&&it.img)?it.img:'';const variants=getWardrobeAtticRadioVariants(rec);const choicesHtml=variants.map(v=>{const st=getWardrobeAtticAvailability(it,rec,v.key);const firstPart=v.parts&&v.parts[0];const pi=firstPart?findItemById(firstPart.atticId):null;const img=v.key==='base'?baseImg:((pi&&pi.img)||baseImg);const extra=Math.max(0,Number(v.price||0)-basePrice);const meta=wardrobeVariantMeta(v);return`
        <label class="waOpt-choice" data-choice="${esc(v.key)}">
          <input type="radio" name="waOptPopup" value="${esc(v.key)}" onchange="setWardrobeAtticChoice('${esc(it.id)}','${esc(v.key)}')">
          <span>
            <div class="waOpt-choice-visual">${img ? `<img src="${esc(img)}"alt="${esc(wardrobeVariantDisplayName(v, rec))}"loading="lazy">` : ''}</div>
            <div class="waOpt-choice-copy">
              <div class="waOpt-choice-name">${esc(wardrobeVariantDisplayName(v, rec))}</div>
              <div class="waOpt-choice-price">${extra > 0 ? '+' + rub(extra) : '+0 ₽'}</div>
              ${meta ? `<div class="waOpt-choice-meta">${esc(meta)}</div>` : ''}
              ${wardrobeAtticStockHtml(st).replace('<span ', `<span data-wa-stock="${esc(v.key)}"`)}
            </div>
          </span>
        </label>`;}).join('');const ledHtml=wardrobeRecHasLed(rec)?`
      <div class="bedOpt-addons" style="display:flex">
        <div class="bedOpt-sub">Дополнительные опции</div>
        <div class="bedOpt-checks">
          <label class="bedOpt-check"><input type="checkbox" id="wardrobeOptLedInput" onchange="setWardrobeLedChoice('${esc(it.id)}',this.checked)"> <span class="bedOpt-check-body"><span class="bedOpt-check-line">Подсветка <b id="wardrobeOptLedPrice"></b></span></span></label>
        </div>
        <div class="bedOpt-warn">Подсветку можно добавить к любому варианту — размеры она не меняет.</div>
      </div>`:'';host.innerHTML=`
    <div class="wardrobeOpt-pop-backdrop" onclick="closeWardrobeOptionWindow()"></div>
    <div class="wardrobeOpt-pop">
      <div class="wardrobeOpt-pop-h">
        <div>
          <div class="wardrobeOpt-pop-title">Доп. опции</div>
          <div class="wardrobeOpt-pop-hint">Выберите комплектацию — итоговая цена пересчитается сразу.</div>
        </div>
        <button type="button" class="wardrobeOpt-close" onclick="closeWardrobeOptionWindow()" aria-label="Закрыть">×</button>
      </div>
      <div class="waOpt-choices" style="margin-top:12px">${choicesHtml}</div>
      ${ledHtml}
      <div class="wardrobeOpt-pop-note" id="wardrobeOptPopupNote" style="display:none"></div>
      <div class="wardrobeOpt-pop-actions"><div class="wardrobeOpt-pop-total" id="wardrobeOptPopupTotal">Итог: —</div><button type="button" class="wardrobeOpt-done" onclick="closeWardrobeOptionWindow()">Готово</button></div>
    </div>`;updateWardrobeAtticSelection(it);}
function mountWardrobeOptionToolsHost(){const tools=document.getElementById('mWardrobeOptionTools');if(!tools)return;const sizesSec=document.getElementById('mMultiSizes');const sizesVisible=!!(sizesSec&&sizesSec.style.display!=='none');const inlineHost=sizesVisible?sizesSec.querySelector('.mMulti-controls'):null;if(inlineHost){inlineHost.appendChild(tools);tools.classList.add('wardrobeOptTools-inline');}else{const fallbackHost=document.querySelector('.mGal');if(fallbackHost&&tools.parentNode!==fallbackHost)fallbackHost.appendChild(tools);tools.classList.remove('wardrobeOptTools-inline');}}
function updateWardrobeAtticSelection(it){const rec=getWardrobeAttic(it);const box=document.getElementById('mWardrobeAttic');if(!box||!rec)return;const choice=getWardrobeAtticChoice(it);const effKey=getWardrobeAtticEffectiveKey(it);const variant=getWardrobeAtticVariantByKey(rec,effKey);const price=Number((variant&&variant.price)||it.p||0);const priceEl=document.getElementById('mPri');if(priceEl)priceEl.textContent=rub(price);const state=getWardrobeAtticAvailability(it,rec,effKey);updateWardrobeAtticStockBadge(state);const detail=box.querySelector('#waOptDetail');if(detail){if(effKey!=='base'){const compName=wardrobeVariantDisplayName(variant,rec).toLowerCase();const atticRows=(variant.parts||[]).map(p=>`<div>${esc(p.atticTitle || 'Антресоль')} — ${Math.max(1, Number(p.qty) || 1)} шт.</div>`).join('')
+(variant.led?'<div>Подсветка — входит в комплектацию</div>':'');const atticLinks=(variant.parts||[]).filter(p=>p.atticId).map((p,i,arr)=>`<a class="waOpt-link" href="${esc(chpuItemPathById(p.atticId))}" onclick="return chpuNavCard(event,'${esc(p.atticId)}')">${arr.length > 1 ? 'Антресоль ' + esc(wardrobeAtticPartWidthCm(p)) : 'Посмотреть антресоль'}</a>`).join(' ');detail.innerHTML=`
        <div><b>Итог:</b> ${esc(rec.title || it.t || 'Шкаф')}</div>
        <div class="waOpt-list">
          <div>Комплектация: ${esc(compName)}</div>
          <div style="margin-top:6px;color:var(--muted)">В комплекте:</div>
          <div>${esc(rec.title || it.t || 'Шкаф')} — 1 шт.</div>
          ${atticRows}
          ${variant.heightLabel ? `<div style="margin-top:6px;color:var(--muted)">${esc(variant.heightLabel)}</div>` : ''}
          <div style="margin-top:6px"><b>Наличие комплекта:</b> ${esc(state.loaded ? state.label : 'Остатки не загружены')}</div>
        </div>
        <div class="waOpt-foot">
          ${atticLinks}
          <span class="waOpt-stock ${state.available ? 'ok' : 'none'}">${esc(state.loaded ? state.label : 'Остатки не загружены')}</span>
        </div>`;}else{detail.innerHTML=`
        <div><b>Итог:</b> ${esc(rec.title || it.t || 'Шкаф')}</div>
        <div class="waOpt-list">
          <div>Комплектация: только ${esc(wardrobeRecNoun(rec).toLowerCase())}</div>
          ${rec.base && rec.base.heightLabel ? `<div style="margin-top:6px;color:var(--muted)">${esc(rec.base.heightLabel)}</div>` : ''}
        </div>
        <div class="waOpt-foot"><span class="waOpt-stock ${state.available ? 'ok' : 'none'}">${esc(state.loaded ? state.label : 'Остатки не загружены')}</span></div>`;}}
const tools=document.getElementById('mWardrobeOptionTools');if(tools){const label='Выбрано: '+wardrobeVariantDisplayName(variant,rec).toLowerCase();tools.innerHTML=`<div class="wardrobeOptTools-in"><button type="button" class="wardrobeOpt-open" onclick="event.stopPropagation(); openWardrobeOptionWindow(findItemById('${esc(it.id)}')); return false;">⚙️ Выбрать опции</button><div class="wardrobeOptCurrent">${esc(label)}</div></div>`;tools.style.display='flex';mountWardrobeOptionToolsHost();}
const host=document.getElementById('wardrobePopupHost');if(host&&host.innerHTML){host.querySelectorAll('.waOpt-choice').forEach(el=>el.classList.toggle('on',el.dataset.choice===choice));host.querySelectorAll('input[name="waOptPopup"]').forEach(inp=>{inp.checked=inp.value===choice;});const ledInp=host.querySelector('#wardrobeOptLedInput');if(ledInp)ledInp.checked=isWardrobeLedOn(it);const ledPriceEl=host.querySelector('#wardrobeOptLedPrice');if(ledPriceEl){const d=getWardrobeLedDelta(it,rec);ledPriceEl.textContent=(d!==null&&d>0)?('+'+rub(d)):'';}
const note=host.querySelector('#wardrobeOptPopupNote');if(note){const txt=(effKey!=='base')?((variant&&variant.heightLabel)||''):'';note.textContent=txt;note.style.display=txt?'block':'none';}
updateWardrobeAtticPopupStock(it,rec);const total=host.querySelector('#wardrobeOptPopupTotal');if(total)total.innerHTML=`Итог: <b>${rub(price)}</b>${wardrobeAtticPopupTotalStockHtml(state)}`;}
try{syncWardrobeAtticTabsRow(it);}catch(_){}}
function renderWardrobeAttic(it){const box=document.getElementById('mWardrobeAttic');const tools=document.getElementById('mWardrobeOptionTools');if(!box)return;const rec=getWardrobeAttic(it);if(!rec){box.style.display='none';box.innerHTML='';if(tools){tools.style.display='none';tools.innerHTML='';}closeWardrobeOptionWindow();return;}
box.style.display='flex';box.innerHTML=`
    <div class="waOpt-h">
      <div class="waOpt-title">Итог комплектации</div>
      <div class="waOpt-hint">Цена зависит от выбранной комплектации.</div>
    </div>
    <div class="waOpt-detail" id="waOptDetail"></div>`;updateWardrobeAtticSelection(it);}
let BED_OPTION_CHOICE={};let SEAT_OPTION_CHOICE={};let SEAT_OPTION_VARIANT={};function getSeatVariants(opt){return(opt&&Array.isArray(opt.seatVariants)&&opt.seatVariants.length)?opt.seatVariants:null;}
function getSeatVariantIndex(tumbaId){return Number(SEAT_OPTION_VARIANT[String(tumbaId||'')]||0);}
function getSeatVariantColor(opt,tumbaId){const vs=getSeatVariants(opt);if(!vs)return(opt&&opt.seatColor)||'';const i=getSeatVariantIndex(tumbaId);return(vs[i]&&vs[i].color)||(vs[0]&&vs[0].color)||'';}
function setSeatVariant(tumbaId,idx){SEAT_OPTION_VARIANT[String(tumbaId||'')]=Number(idx)||0;setSeatOptionChoice(tumbaId,true);}
function getSeatOption(tumbaId){if(!tumbaId||!window.__SEAT_OPTIONS__)return null;return window.__SEAT_OPTIONS__[String(tumbaId)]||null;}
function shouldShowSeatOption(it){return!!(it&&getSeatOption(it.id));}
function isSeatOptionOn(tumbaId){return!!SEAT_OPTION_CHOICE[String(tumbaId||'')];}
function getSeatOptionMessageInfo(it){if(!it||!shouldShowSeatOption(it))return null;if(!isSeatOptionOn(it.id))return null;const opt=getSeatOption(it.id);if(!opt)return null;const tumbaPrice=Number(it.p||0);const seatPrice=Number(opt.seatPrice||0);const vColor=getSeatVariantColor(opt,it.id);const colorTag=(getSeatVariants(opt)&&vColor)?(' ('+vColor+')'):'';return{titleSuffix:(opt.optSuffix||' + мягкое сиденье')+colorTag,inlineSuffix:(opt.optInline||' (С мягким сиденьем)'),price:tumbaPrice+seatPrice,lines:[]};}
function getSeatOptionExtraPrice(tumbaId){if(!isSeatOptionOn(tumbaId))return 0;const opt=getSeatOption(tumbaId);return opt?Number(opt.seatPrice||0):0;}
function getSeatStockQty(opt){if(!opt||!opt.seatArt)return 0;if(typeof STOCK==='undefined'||!STOCK||!STOCK.loaded||!STOCK.map)return 0;let qty=0;const arts=(typeof artVariants==='function')?artVariants(opt.seatArt):[opt.seatArt];for(const a of arts){if(Object.prototype.hasOwnProperty.call(STOCK.map,a)){qty+=Number(STOCK.map[a])||0;}}
return Math.max(0,qty);}
function getSeatOptionAvailability(it,opt,withSeat){if(!it){return{loaded:false,available:false,qty:null,className:'nodata',label:'Остатки не загружены'};}
if(typeof STOCK==='undefined'||!STOCK||!STOCK.loaded){return{loaded:false,available:false,qty:null,className:'nodata',label:'Остатки не загружены'};}
const tumbaQty=Math.max(0,Number(it._stockQty)||0);const tumbaOk=!!it._inStock;if(!withSeat){return{loaded:true,available:tumbaOk,qty:tumbaQty,className:tumbaOk?'instock':'preorder',label:tumbaOk?('✓ В наличии'+(tumbaQty?(' — '+tumbaQty+' шт.'):'')):'Под заказ'};}
const seatQty=getSeatStockQty(opt);const seatOk=seatQty>0;const both=tumbaOk&&seatOk;const minQty=Math.min(tumbaQty,seatQty);return{loaded:true,available:both,qty:minQty,className:both?'instock':'preorder',label:(function(){var noun=(opt&&opt.optBadge)||'Сиденье';return both?('✓ Комплект в наличии'+(minQty?(' — '+minQty+' шт.'):'')):(!tumbaOk&&!seatOk?'Комплект под заказ':(!tumbaOk?'Тумба под заказ':noun+' под заказ'));})()};}
function seatOptionAvailabilityHtml(state){if(!state)return'';if(!state.loaded)return`<span class="wardrobeOpt-pop-total-stock">${esc(state.label || 'Остатки не загружены')}</span>`;const cls=state.available?'ok':'none';return`<span class="wardrobeOpt-pop-total-stock ${cls}">${esc(state.label)}</span>`;}
function getSeatOptionShortBadge(it){if(!shouldShowSeatOption(it))return'';const tumbaId=String(it.id||'');const opt=getSeatOption(tumbaId);if(!opt)return'';if(isSeatOptionOn(tumbaId)){return`<span class="kitCard-seatbadge on">+ ${esc(opt.optBadge||'Сиденье')} · ${Number(opt.seatPrice).toLocaleString('ru-RU')} ₽</span>`;}
return`<span class="kitCard-seatbadge off">${esc(opt.optBadge||'Сиденье')} — опция</span>`;}
function setSeatOptionChoice(tumbaId,on){SEAT_OPTION_CHOICE[String(tumbaId||'')]=!!on;updateSeatOptionPopup(String(tumbaId||''));const cur=window.__CUR_ITEM__;if(cur)renderKitComposition(cur);refreshTumbaSeatOptionUI(tumbaId);try{if(typeof renderBuilderGrid==='function')renderBuilderGrid();}catch(_){}
try{if(typeof renderCalcPanel==='function')renderCalcPanel();}catch(_){}
favSyncVariantUrl(tumbaId);}
function updateSeatOptionPopup(tumbaId){const overlay=document.getElementById('seatOptionPopup');if(!overlay)return;const currentlyOn=isSeatOptionOn(tumbaId);const opt=getSeatOption(tumbaId);if(!opt)return;overlay.querySelectorAll('.waOpt-choice').forEach(el=>{const c=el.getAttribute('data-seat-choice');el.classList.toggle('on',(c==='on'&&currentlyOn)||(c==='off'&&!currentlyOn));});overlay.querySelectorAll(`input[name="seatOpt_${tumbaId}"]`).forEach(inp=>{inp.checked=(inp.value==='on'&&currentlyOn)||(inp.value==='off'&&!currentlyOn);});const tumbaItem=(typeof findItemById==='function')?findItemById(tumbaId):null;const stockNo=getSeatOptionAvailability(tumbaItem,opt,false);const stockYes=getSeatOptionAvailability(tumbaItem,opt,true);const noStockEl=overlay.querySelector('[data-seat-stock="off"]');const yesStockEl=overlay.querySelector('[data-seat-stock="on"]');if(noStockEl){noStockEl.className='waOpt-choice-stock '+(stockNo.available?'ok':(stockNo.loaded?'none':''));noStockEl.textContent=stockNo.label;}
if(yesStockEl){yesStockEl.className='waOpt-choice-stock '+(stockYes.available?'ok':(stockYes.loaded?'none':''));yesStockEl.textContent=stockYes.label;}
const tumbaPrice=tumbaItem?Number(tumbaItem.p||0):0;const seatPrice=Number(opt.seatPrice||0);const totalPrice=tumbaPrice+(currentlyOn?seatPrice:0);const totalEl=overlay.querySelector('#seatOptPopupTotal');if(totalEl){const stockHtml=seatOptionAvailabilityHtml(currentlyOn?stockYes:stockNo);totalEl.innerHTML=`Итог: <b>${rub(totalPrice)}</b>${stockHtml}`;}
const ci=getSeatVariantIndex(tumbaId);overlay.querySelectorAll('[data-seat-variant]').forEach(btn=>{const onv=(Number(btn.getAttribute('data-seat-variant'))===ci);btn.style.background=onv?'var(--accent,#0a7d55)':'#fff';btn.style.color=onv?'#fff':'var(--ink,#222)';});}
function renderTumbaSeatOption(it){const box=document.getElementById('mTumbaSeatOption');const tools=document.getElementById('mTumbaSeatOptionTools');if(!box)return;if(!shouldShowSeatOption(it)){box.style.display='none';box.innerHTML='';if(tools){tools.style.display='none';tools.innerHTML='';}
return;}
box.style.display='flex';box.innerHTML=`
    <div class="waOpt-h">
      <div class="waOpt-title">Итог комплектации</div>
      <div class="waOpt-hint">Цена зависит от выбранной комплектации.</div>
    </div>
    <div class="waOpt-detail" id="seatOptDetail"></div>
    <div class="waOpt-actions" id="seatOptActionsHost"></div>`;updateTumbaSeatOptionSelection(it);}
function updateTumbaSeatOptionSelection(it){const opt=getSeatOption(it.id);if(!opt)return;const on=isSeatOptionOn(it.id);const tumbaPrice=Number(it.p||0);const seatPrice=Number(opt.seatPrice||0);const totalPrice=tumbaPrice+(on?seatPrice:0);const priceEl=document.getElementById('mPri');if(priceEl)priceEl.textContent=rub(totalPrice);const state=getSeatOptionAvailability(it,opt,on);if(window.__CUR_ITEM__?.id===it.id)updateBedStockBadge(state);const stateLabel=state.loaded?state.label:'Остатки не загружены';const stateCls=state.available?'ok':(state.loaded?'none':'');const detail=document.getElementById('seatOptDetail');if(detail){if(on){detail.innerHTML=`
        <div><b>Итог:</b> ${esc(it.t || 'Тумба')}</div>
        <div class="waOpt-list">
          <div>Комплектация: ${esc(opt.optSelectedOn||'тумба + мягкое сиденье')}</div>
          <div style="margin-top:6px;color:var(--muted)">В комплекте:</div>
          <div>${esc(it.t || 'Тумба')} — 1 шт.</div>
          <div>${esc(opt.seatTitle || 'Мягкое сиденье')} — 1 шт.</div>
          ${(()=>{ const vc=getSeatVariantColor(opt,it.id); return vc ? `<div style="margin-top:6px;color:var(--muted)">${getSeatVariants(opt)?'Выбран цвет':'Цвет сиденья'}:${esc(vc)}</div>` : ''; })()}
          <div style="margin-top:6px"><b>Наличие комплекта:</b> ${esc(stateLabel)}</div>
        </div>
        <div class="waOpt-foot">
          <span class="waOpt-stock ${stateCls}">${esc(stateLabel)}</span>
        </div>`;}else{detail.innerHTML=`
        <div><b>Итог:</b> ${esc(it.t || 'Тумба')}</div>
        <div class="waOpt-list">
          <div>Комплектация: ${esc(opt.optSelectedOff||'только тумба')}</div>
          <div style="margin-top:6px;color:var(--muted)">${esc(opt.optAddHint||'Мягкое сиденье можно добавить как доп. опцию.')}</div>
        </div>
        <div class="waOpt-foot"><span class="waOpt-stock ${stateCls}">${esc(stateLabel)}</span></div>`;}}
const label=on?('Выбрано: '+(opt.optSelectedOn||'тумба + мягкое сиденье')):('Выбрано: '+(opt.optSelectedOff||'только тумба'));const btnHtml=`<button type="button" class="wardrobeOpt-open" onclick="event.stopPropagation(); openMiniSeatOptionPopup(event,'${esc(it.id)}'); return false;">⚙️ Выбрать опции</button><div class="wardrobeOptCurrent">${esc(label)}</div>`;const inBoxActions=document.getElementById('seatOptActionsHost');if(inBoxActions){inBoxActions.innerHTML=btnHtml;}
const tools=document.getElementById('mTumbaSeatOptionTools');if(tools){tools.style.display='none';tools.innerHTML='';}}
function refreshTumbaSeatOptionUI(tumbaId){const cur=window.__CUR_ITEM__;if(cur&&String(cur.id)===String(tumbaId))updateTumbaSeatOptionSelection(cur);}
window.renderTumbaSeatOption=renderTumbaSeatOption;function openMiniSeatOptionPopup(ev,tumbaId){
 if(window.bedPreviewOptions.menks(ev,tumbaId))return;if(ev){try{ev.stopPropagation();ev.preventDefault();}catch(_){}}
closeMiniSeatOptionPopup();const opt=getSeatOption(tumbaId);if(!opt)return;const currentlyOn=isSeatOptionOn(tumbaId);const tumbaItem=(typeof findItemById==='function')?findItemById(tumbaId):null;const tumbaPrice=tumbaItem?Number(tumbaItem.p||0):0;const seatPrice=Number(opt.seatPrice||0);const overlay=document.createElement('div');overlay.id='seatOptionPopup';const stockNo=getSeatOptionAvailability(tumbaItem,opt,false);const stockYes=getSeatOptionAvailability(tumbaItem,opt,true);const stockNoCls=stockNo.available?'ok':(stockNo.loaded?'none':'');const stockYesCls=stockYes.available?'ok':(stockYes.loaded?'none':'');const noChoice=`
    <label class="waOpt-choice${!currentlyOn?' on':''}" data-seat-choice="off">
      <input type="radio" name="seatOpt_${esc(tumbaId)}" value="off" ${!currentlyOn?'checked':''} onchange="setSeatOptionChoice('${esc(tumbaId)}', false)">
      <span>
        <div class="waOpt-choice-copy">
          <div class="waOpt-choice-name">${esc(opt.optBaseName||'Только тумба')}</div>
          <div class="waOpt-choice-price">+0 ₽</div>
          <div class="waOpt-choice-meta">${esc(opt.optBaseMeta||'Базовая комплектация без мягкого сиденья.')}</div>
          <span class="waOpt-choice-stock ${stockNoCls}" data-seat-stock="off">${esc(stockNo.label)}</span>
        </div>
      </span>
    </label>`;const yesChoice=`
    <label class="waOpt-choice${currentlyOn?' on':''}" data-seat-choice="on">
      <input type="radio" name="seatOpt_${esc(tumbaId)}" value="on" ${currentlyOn?'checked':''} onchange="setSeatOptionChoice('${esc(tumbaId)}', true)">
      <span>
        <div class="waOpt-choice-copy">
          <div class="waOpt-choice-name">${esc(opt.optWithName||'Тумба + мягкое сиденье')}</div>
          <div class="waOpt-choice-price">+${rub(seatPrice)}</div>
          <div class="waOpt-choice-meta">${esc(opt.seatTitle)}${opt.seatColor?(' · '+esc(opt.seatColor)):''}</div>
          <span class="waOpt-choice-stock ${stockYesCls}" data-seat-stock="on">${esc(stockYes.label)}</span>
        </div>
      </span>
    </label>`;const seatVariants=getSeatVariants(opt);const curVarIdx=getSeatVariantIndex(tumbaId);const variantPicker=seatVariants?`
    <div class="waOpt-variants" style="margin:10px 2px 0">
      <div style="font-size:13px;color:var(--muted);margin:0 0 7px">${esc(opt.optWithName||'С опцией')} — выберите цвет:</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        ${seatVariants.map((v,i)=>`<button type="button"data-seat-variant="${i}"onclick="setSeatVariant('${esc(tumbaId)}',${i})"style="border:1px solid var(--line,#dcdcdc);background:${i===curVarIdx?'var(--accent,#0a7d55)':'#fff'};color:${i===curVarIdx?'#fff':'var(--ink,#222)'};border-radius:9px;padding:7px 13px;font-size:13px;font-weight:600;cursor:pointer">${esc(v.color)}</button>`).join('')}
      </div>
    </div>`:'';const totalPrice=tumbaPrice+(currentlyOn?seatPrice:0);const initialStockHtml=seatOptionAvailabilityHtml(currentlyOn?stockYes:stockNo);overlay.innerHTML=`
    <div class="wardrobeOpt-pop-backdrop" onclick="closeMiniSeatOptionPopup()"></div>
    <div class="wardrobeOpt-pop">
      <div class="wardrobeOpt-pop-h">
        <div>
          <div class="wardrobeOpt-pop-title">${esc(opt.optTitle||'Опции тумбы')}</div>
          <div class="wardrobeOpt-pop-hint">${esc(opt.optHint||'Выберите: только тумба или тумба с мягким сиденьем. Итоговая цена справа пересчитается сразу.')}</div>
        </div>
        <button type="button" class="wardrobeOpt-close" onclick="closeMiniSeatOptionPopup()" aria-label="Закрыть">×</button>
      </div>
      <div class="waOpt-choices">${noChoice}${yesChoice}</div>${variantPicker}
      <div class="wardrobeOpt-pop-actions">
        <div class="wardrobeOpt-pop-total" id="seatOptPopupTotal">Итог: <b>${rub(totalPrice)}</b>${initialStockHtml}</div>
        <button type="button" class="wardrobeOpt-done" onclick="closeMiniSeatOptionPopup()">Готово</button>
      </div>
    </div>`;document.body.appendChild(overlay);}
function closeMiniSeatOptionPopup(){if(typeof attrsFlashReplay==='function')attrsFlashReplay();const el=document.getElementById('seatOptionPopup');if(el)el.remove();}
window.openMiniSeatOptionPopup=openMiniSeatOptionPopup;window.closeMiniSeatOptionPopup=closeMiniSeatOptionPopup;window.setSeatOptionChoice=setSeatOptionChoice;window.mfWeldedKits=["7706988052|7995747354", "7707880368|7995747354", "7707952462|7995747354", "7995508237|7995668527", "7995547782|7995668527", "7739861945|7994984491", "7739849330|7994984491", "7739304119|7994984491", "7995241729|7995260495", "7995889090|7995260495", "7995209665|7995260495", "7739240041|7995322665", "7739544987|7995322665", "7995828181|7995044535", "7995839251|7995044535", "7995339428|7995044535", "7739789546|7995660063", "7739391649|7995660063", "7739920524|7995660063", "7579978535|7579790610", "7579312616|7579790610", "7579661162|7579790610"];
// Состав выбранного модуля. В корзине сохраняем ключи, но не остатки.
function mfParts(it){
 if(!it)return null;
 if(shouldShowBedOptions(it)){
   const v=getBedSelectedVariant(it);
   if(!v?.components?.length)return null;
   return v.components.map(c=>({key:c.type==='Корпус кровати'&&c.art?'id:'+it.id:'art:'+normArt(c.art||''),need:Math.max(1,Number(c.qty)||1)}));
 }
 if(shouldShowSeatOption(it)){
   const a=[{key:'id:'+it.id,need:1}];
   if(isSeatOptionOn(it.id)){
    const o=getSeatOption(it.id),colors=getSeatVariants(o);
    const art=colors?colors[getSeatVariantIndex(it.id)]?.art:o.seatArt;
    a.push({key:'seat:'+normArt(art||''),need:1});
   }
   return a;
 }
 return null;
}
function mfStock(key){
 const cut=key.indexOf(':'),k=key.slice(cut+1);
 if(!k)return 0;
 if(key.startsWith('id:'))return Number(findItemById(k)?._stockQty)||0;
 if(key.startsWith('seat:'))return getSeatStockQty({seatArt:k});
 return Math.max(0,Number(STOCK.map?.[k])||0);
}
function mfQty(parts){
 const totals=new Map();
 for(const x of parts)totals.set(x.key,(totals.get(x.key)||0)+x.need);
 return totals.size?Math.min(...Array.from(totals,([k,n])=>Math.floor(mfStock(k)/n))):0;
}
function mfPoolQty(m){
 const parts=m.id&&mfParts(findItemById(m.id));
 return parts?mfQty(parts):Math.max(0,Number(m.stockQty)||0);
}
function mfPoolInStock(m){
 return m.id&&mfParts(findItemById(m.id))?mfPoolQty(m)>0:m.inStock;
}
function mfKitOwner(it){
 return !!it&&['Спальные гарнитуры','Гарнитуры и комплекты','Прихожие и обувницы'].includes(it.c);
}
// Покупатель выбрал другой модуль, чем стоит в комплекте по умолчанию.
function mfRowSwapped(it,row){
 const key=kitCompChoiceKey(it.id,String(row.order)),saved=KIT_COMP_CHOICE[key];
 if(!saved)return false;
 const rows=getKitchenCompRowsForItem(it).filter(r=>String(r.order)===String(row.order));
 delete KIT_COMP_CHOICE[key];
 const def=chooseKitCompRow(rows,it.id,String(row.order));
 KIT_COMP_CHOICE[key]=saved;
 return !!def&&String(def.module_avito_id||def.module_item_id||'')!==String(saved);
}
function mfActiveKit(it,rows){
 if(!mfKitOwner(it))return null;
 const lines=[],parts=[];let total=0,custom=false;
 for(const row of rows){
   const m=getKitRowItem(row),qty=Number(row.qty)||1;
   const unit=m?getModuleCardDisplayPrice(m,row.matched_price||row.price)+getSeatOptionExtraPrice(m.id):Number(row.matched_price||row.price);
   if(!(unit>0))return null;
   total+=unit*qty;
   if(mfRowSwapped(it,row))custom=true;
   const list=mfParts(m);
   if(list){
     custom=true;
     const info=shouldShowBedOptions(m)?getBedOptionShortText(m):isSeatOptionOn(m.id)?getSeatOptionMessageInfo(m)?.titleSuffix:getSeatOption(m.id).optBaseName;
     lines.push([m.t,m.a?.['Цвет от производителя'],info].filter(Boolean).join(' · '));
   }else if(KIT_COMP_CHOICE[kitCompChoiceKey(it.id,String(row.order))])lines.push([m?.t||row.module_title,m?.col].filter(Boolean).join(' · '));
   const src=list||kitRowStockSources(row,m)||[{key:'art:',need:1}];
   for(const x of src)parts.push({key:x.key,need:(x.need||1)*qty});
 }
 return custom?{total,parts,text:lines.join('; ')}:null;
}
function mfKitCart(it){
 return mfKitOwner(it)?mfActiveKit(it,getSmartKitCompositionRows(getKitchenCompRowsForItem(it),it.id)):null;
}
function mfDefaultBed(it){
 const owner=mfScopeOwner();
 if(!owner||owner.c!=='Спальные гарнитуры'||owner.f!=='Велес'||it.f!=='Велес')return null;
 const key=owner.id+'|'+it.id;
 if(!window.mfWeldedKits?.includes(key))return null;
 return {baseKey:'orthoWeld',pm:true,box:false};
}

function mfScopeOwner(){return window.mfStockOwner||window.__CUR_ITEM__;}
function mfBedKey(id){
 const it=mfScopeOwner();
 return (mfKitOwner(it)?it.id+'|':'')+String(id||'');
}

function getBedOptions(it){if(!it||!window.__BED_OPTIONS__)return null;const rec=window.__BED_OPTIONS__[String(it.id||'')];return rec&&rec.choices?rec:null;}
function hasBedOptions(it){const rec=getBedOptions(it);return!!(rec&&Number(rec.basePrice||0)>0);}
function shouldShowBedOptions(it){const rec=getBedOptions(it);return!!(rec&&rec.showOptions&&rec.choices&&Object.keys(rec.choices).length>1);}
function getBedInitialPriceText(it){const rec=getBedOptions(it);if(!rec||!Number(rec.basePrice||0))return rub(it&&it.p);return(rec.showOptions&&!isFixedPlankBed(rec,it))?('от '+rub(rec.basePrice)):rub(rec.basePrice);}
function getWardrobeCoupe(it){if(!it||!window.__WARDROBE_COUPE__)return null;return window.__WARDROBE_COUPE__[String(it.id||'')]||null;}
function hasWardrobeCoupe(it){return!!getWardrobeCoupe(it);}
function getWardrobeCoupePrice(it){const rec=getWardrobeCoupe(it);if(!rec)return Number(it&&it.p||0);if(rec.kind==='mif-kit')return Number(it&&it.p||0)||Number(rec.calcPrice||0);return Number(rec.sitePrice||rec.manualPrice||rec.calcPrice||it.p||0);}
function getWardrobeCoupeComponentStock(comp,it){if(!comp)return{qty:0,missing:true};const art=String(comp.art||'').trim();if(art){const key=(typeof normArt==='function')?normArt(art):art.replace(/[\s ]+/g,'').trim();if(STOCK&&STOCK.map&&Object.prototype.hasOwnProperty.call(STOCK.map,key)){return{qty:Math.max(0,Number(STOCK.map[key])||0),missing:false};}}
return{qty:0,missing:true};}
function coupeComponentArt(c){let art=String((c&&c.art)||'').trim();if(!art&&c&&c.id){const modItem=findItemById(c.id);if(modItem&&modItem.art)art=String(modItem.art).trim();}
return art;}
function getWardrobeCoupeAvailability(it,rec){if(!rec)return getDisplayAvailability(it);if(!STOCK.loaded)return{loaded:false,available:false,qty:null,className:'nodata',label:'Остатки не загружены',badgeLabel:'',fromCoupe:true};const comps=(rec.components||[]).filter(c=>String(c.stock||'').toLowerCase()!=='нет');const byArt=new Map();let missing=false;comps.forEach(c=>{const art=coupeComponentArt(c);const need=Math.max(1,Number(c.qty||1));if(!art){missing=true;return;}
const key=(typeof normArt==='function')?normArt(art):art;const e=byArt.get(key)||{art,need:0,comp:c};e.need+=need;byArt.set(key,e);});let minQty=Infinity;byArt.forEach(e=>{const q=getWardrobeCoupeComponentStock({art:e.art},it);if(q.missing)missing=true;minQty=Math.min(minQty,Math.floor(q.qty/e.need));});if(!comps.length||minQty===Infinity)minQty=0;const available=!missing&&minQty>0;return{loaded:true,available,qty:minQty,className:available?'instock':'preorder',label:available?('✓ В наличии — '+minQty+' шт.'):'Под заказ',badgeLabel:available?'В наличии':'',fromCoupe:true};}
function getCatalogAvailability(it){if(typeof hasWardrobeCoupe==='function'&&hasWardrobeCoupe(it)){return getWardrobeCoupeAvailability(it,getWardrobeCoupe(it));}
return getDisplayAvailability(it);}
function updateWardrobeCoupeStockBadge(state){const stockEl=document.getElementById('mStock');if(!stockEl||!state)return;if(state.loaded){stockEl.className=state.className==='instock'?'m-stock ok':'m-stock none';stockEl.textContent=state.label;stockEl.style.display='inline-flex';}else{stockEl.style.display='none';}}
function cleanCoupeColor(value){let s=String(value||'').trim();s=s.replace(/^фасад\s*\d*\s*,\s*/i,'');s=s.replace(/^корпус\s*,\s*/i,'');s=s.replace(/\s+/g,' ');s=s.replace(/\s*-\s*/g,'-');s=s.replace(/-зеркало/i,'-зеркало');s=s.replace(/-лакобель\s+бел/i,'-Лакобель бел');s=s.replace(/-лакобель\s+чер/i,'-Лакобель чер');s=s.replace(/лакобель\s+бел/i,'Лакобель бел');s=s.replace(/лакобель\s+чер/i,'Лакобель чер');return s.trim();}
function uniqueCleanCoupeColors(list){const out=[];(list||[]).forEach(v=>{const c=cleanCoupeColor(v);if(c&&!out.some(x=>x.toLowerCase()===c.toLowerCase()))out.push(c);});return out;}
function getCoupeVisibleLook(rec){const comps=(rec&&rec.components)||[];const body=comps.find(c=>String(c.type||c.group||'').toLowerCase().includes('корпус'));const facades=comps.filter(c=>String(c.type||c.group||'').toLowerCase().includes('фасад'));const bodyColor=cleanCoupeColor(body&&body.color);const facadeColors=uniqueCleanCoupeColors(facades.map(c=>c.color));let facadeLook=facadeColors.join(' - ');if(!facadeLook)return bodyColor||'';if(!bodyColor)return facadeLook;const b=bodyColor.toLowerCase();const f=facadeLook.toLowerCase();if(f===b||f.startsWith(b+'-')||f.startsWith(b+' '))return facadeLook;return bodyColor+' - '+facadeLook;}
function cleanCoupeComponentName(comp){let s=String((comp&&comp.name)||'').trim();s=s.replace(/\s+/g,' ');s=s.replace(/\s*-\s*купе/g,'-купе');s=s.replace(/Шкаф\s*-купе/i,'Шкаф-купе');s=s.replace(/\s*—\s*/g,' — ');s=s.replace(/\s*,\s*/g,', ');return s.trim();}
function getCoupeComponentRows(rec){return((rec&&rec.components)||[]).filter(c=>String(c.stock||'').toLowerCase()!=='нет').map(c=>{const group=String(c.type||c.group||'').toLowerCase().includes('фасад')?'Фасад':'Корпус';const price=Number(c.sum||(Number(c.price||0)*Math.max(1,Number(c.qty||1)))||c.price||0);return{group,name:cleanCoupeComponentName(c),price};});}
function renderWardrobeCoupeKit(it){const box=document.getElementById('mCoupeKit');if(!box)return;const rec=getWardrobeCoupe(it);if(!rec){box.style.display='none';box.innerHTML='';return;}
if(rec.display==='kit'){const kitPrice=getWardrobeCoupePrice(it);const kitPriceEl=document.getElementById('mPri');if(kitPriceEl)kitPriceEl.textContent=rub(kitPrice);updateWardrobeCoupeStockBadge(getWardrobeCoupeAvailability(it,rec));box.style.display='none';box.innerHTML='';return;}
const price=getWardrobeCoupePrice(it);const priceEl=document.getElementById('mPri');if(priceEl)priceEl.textContent=rub(price);const state=getWardrobeCoupeAvailability(it,rec);updateWardrobeCoupeStockBadge(state);const isMifKit=rec.kind==='mif-kit';const componentRows=isMifKit?(rec.components||[]).map(c=>{const modIt=c.id?findItemById(c.id):null;const unit=modIt?Number(modIt.p||0):Number(c.price||0);const q=Math.max(1,Number(c.qty||1));return{group:String(c.group||c.type||'Модуль'),name:String(c.name||''),price:(unit*q)||Number(c.sum||0)};}):getCoupeComponentRows(rec);const componentHtml=componentRows.map(row=>`<div class="coupeKit-row"><div class="coupeKit-row-k">${esc(row.group)}</div><div class="coupeKit-row-v">${esc(row.name)}</div><div class="coupeKit-row-p">${rub(row.price)}</div></div>`).join('');const rule=rec.rule||(isMifKit?'Комплект в наличии, когда есть все модули':((rec.title||'').toLowerCase().includes('элегант')?'Элегант: 1 корпус + 1 фасад':'Гранд: 1 корпус + 2 фасада'));const calc=Number(rec.calcPrice||0);const manual=rec.manualPrice?Number(rec.manualPrice):0;const priceNote=isMifKit?'Цена указана за готовый комплект.':(manual?'Цена комплекта задана вручную.':'Цена рассчитана по комплектующим.');box.style.display='flex';box.innerHTML=`
    <div class="coupeKit-h">
      <div>
        <div class="coupeKit-title">${isMifKit ? 'Итог комплектации' : 'Итог комплектации шкафа-купе'}</div>
        <div class="coupeKit-tag">${esc(rule)}</div>
      </div>
      <div class="coupeKit-hint">Цена указана за готовый комплект.</div>
    </div>
    <div class="coupeKit-detail">
      <div><b>Итог:</b> ${esc(rec.title || it.t || 'Шкаф-купе')}</div>
      ${componentHtml ? `<div class="coupeKit-list">${componentHtml}</div>` : ''}
      <div class="coupeKit-total"><span class="coupeKit-stock ${state.available ? 'ok' : 'none'}">${esc(state.loaded ? state.label : 'Остатки не загружены')}</span><b>${rub(price)}</b></div>
      <div class="coupeKit-note">${esc(priceNote)}${!isMifKit && calc && price !== calc ? ' Расчёт по деталям: ' + rub(calc) + '.' : ''}</div>
    </div>`;}
function getWardrobeCoupeMessageInfo(it){const rec=getWardrobeCoupe(it);if(!rec)return null;const price=getWardrobeCoupePrice(it);if(rec.kind==='dresser')return null;if(rec.kind==='mif-kit'){const lines=['• Цена за готовый комплект'];(rec.components||[]).forEach(c=>lines.push('• '+String(c.group||c.type||'Модуль')+': '+String(c.name||'')));return{price,lines};}
const rows=getCoupeComponentRows(rec);const lines=['• Цена за комплект: корпус + фасады'];rows.forEach(row=>lines.push('• '+row.group+': '+row.name));return{price,lines};}
function mattressNormFirm(f){return String(f||'').replace(/Жесткий/g,'Жёсткий').replace(/жесткий/g,'жёсткий');}
function buildMattressFacetAttrs(it,rec){const a={};if(rec.series)a['Серия']=rec.series;const ws=[];(rec.variants||[]).forEach(function(v){if(v.w&&ws.indexOf(v.w)<0)ws.push(v.w);});ws.sort(function(x,y){return x-y;});if(ws.length)a['Размер спального места']=ws.join('|');const firms=[];if(rec.firm&&rec.firm!=='Разная'){const f0=mattressNormFirm(rec.firm);if(f0)firms.push(f0);}
else{[rec.s1,rec.s2].forEach(function(f){f=mattressNormFirm(f);if(f&&firms.indexOf(f)<0)firms.push(f);});}
if(firms.length)a['Жёсткость']=firms.join('|');if(rec.block)a['Тип']=rec.block;if(rec.audience&&rec.audience.length)a['Для кого']=rec.audience.join('|');if(rec.features&&rec.features.length)a['Особенности состава']=rec.features.join('|');if(rec.extra&&rec.extra.length)a['Доп. особенности']=rec.extra.join('|');return a;}
function enrichMattressFacets(){if(window.__MAT_FACETS_DONE__)return;if(typeof window.__MATTRESS_OPTIONS__==='undefined')return;if(!Array.isArray(window.CATALOG))return;for(const it of window.CATALOG){if(it.c!=='Матрасы')continue;const rec=window.__MATTRESS_OPTIONS__[String(it.id)];if(rec)it.a=buildMattressFacetAttrs(it,rec);}
window.__MAT_FACETS_DONE__=true;}
var MAT_SERIES=[{n:'Эксклюзив',e:'\uD83D\uDECF\uFE0F',c:'#8a8f9a',d:'Недорогие, пружины «Боннель»'},{n:'Элит',e:'\uD83C\uDFC5',c:'#3b82f6',d:'Независимый блок TFK 500'},{n:'Тренд',e:'\uD83D\uDD25',c:'#f97316',d:'Актуальные и акционные'},{n:'Титан',e:'\uD83D\uDCAA',c:'#eab308',d:'Без ограничения по весу'},{n:'Эволюшн',e:'\u2728',c:'#14b8a6',d:'Повышенный комфорт'},{n:'Анатомик',e:'\uD83E\uDDE9',c:'#84cc16',d:'Зональное распределение веса'},{n:'Карбон',e:'\uD83E\uDEA8',c:'#6b7280',d:'Жёсткие, с угольной пеной'},{n:'Линум',e:'\uD83C\uDF3F',c:'#22c55e',d:'Натуральный льняной чехол'},{n:'Премиум',e:'\uD83D\uDC51',c:'#a855f7',d:'Премиальные, 1000 пружин'},{n:'Платинум',e:'\uD83D\uDC8E',c:'#38bdf8',d:'Комфорт «Royal Sleep»'},{n:'Ультра',e:'\uD83D\uDEE1\uFE0F',c:'#f59e0b',d:'Прочные, беспружинные'},{n:'Джуниор',e:'\uD83D\uDE42',c:'#2dd4bf',d:'Детям от 7 лет'},{n:'Кидс',e:'\uD83D\uDC76',c:'#ec4899',d:'Детям 0–7 лет'}];function renderMattressSeriesTiles(){var box=document.getElementById('mSeriesTiles');if(!box||box.dataset.built)return;var h='<button type="button" class="mst-toggle" onclick="toggleMatSeries()" aria-expanded="false"><span class="mst-h">Серии матрасов</span><span class="mst-chev">\u25be</span></button><div class="mst-grid">';var _ord=(typeof FACET_VALUE_ORDER!=='undefined'&&FACET_VALUE_ORDER['Серия'])||[];var _arr=MAT_SERIES.slice().sort(function(a,b){var ia=_ord.indexOf(a.n),ib=_ord.indexOf(b.n);if(ia<0)ia=999;if(ib<0)ib=999;return ia-ib;});_arr.forEach(function(s){h+='<div class="mst" data-series="'+s.n+'" onclick="selectMattressSeries(\''+s.n+'\')">'
+'<div class="mst-ic" style="background:'+s.c+'26">'+s.e+'</div>'
+'<div><div class="mst-n">'+s.n+'</div><div class="mst-d">'+s.d+'</div></div></div>';});h+='</div>';box.innerHTML=h;box.dataset.built='1';if(window.matchMedia&&window.matchMedia('(max-width:860px)').matches){box.classList.add('mst-collapsed');}}
function toggleMatSeries(){var box=document.getElementById('mSeriesTiles');if(!box)return;var btn=box.querySelector('.mst-toggle');var collapsed=box.classList.toggle('mst-collapsed');if(btn)btn.setAttribute('aria-expanded',collapsed?'false':'true');}
function updateMattressSeriesTiles(){var box=document.getElementById('mSeriesTiles');if(!box)return;if(S.cat==='Матрасы'){renderMattressSeriesTiles();box.style.display='';var active=(S.attrs['Серия']&&S.attrs['Серия'].length===1)?S.attrs['Серия'][0]:'';box.querySelectorAll('.mst').forEach(function(el){el.classList.toggle('active',el.getAttribute('data-series')===active);});}else{box.style.display='none';}}
function selectMattressSeries(series){var cur=(S.attrs['Серия']&&S.attrs['Серия'].length===1)?S.attrs['Серия'][0]:'';S.cat='Матрасы';S.facetSearch={};S.attrs=(cur===series)?{}:{'Серия':[series]};var sel=document.getElementById('catSel');if(sel)sel.value='Матрасы';if(typeof updateFactoryOptions==='function')updateFactoryOptions('Матрасы');page=1;buildFacets();apply();if(!window.__ROUTING__){favWriteUrl(null,true);}
goCat();}
function getItemInitialPriceText(it){const kc=kbContext(it);if(kc)return(kc.approx?'от ':'')+rub(kc.best.price);if(hasMattressOptions(it)){const ctx=(typeof mattressFilterContext==='function')?mattressFilterContext(it):null;if(ctx&&ctx.priceVariants&&ctx.priceVariants.every(v=>v.price===null))return 'Цена по запросу';if(ctx&&ctx.price)return(ctx.approx?'от ':'')+rub(ctx.price);return'от '+rub(mattressMinPrice(it));}
try{const _gctx=(typeof gizFilterContext==='function')?gizFilterContext(it):null;if(_gctx&&_gctx.price)return(_gctx.approx?'от ':'')+rub(_gctx.price);}catch(_){}
if(hasWardrobeCoupe(it))return rub(getWardrobeCoupePrice(it));if(hasWardrobeAtticOption(it))return'от '+rub((getWardrobeAttic(it).base&&getWardrobeAttic(it).base.price)||it.p);if(hasBedOptions(it))return getBedInitialPriceText(it);return rub(it&&it.p);}
function getBedCardDisplayPrice(it,fallback){if(hasBedOptions(it)){const v=getBedSelectedVariant(it)||(getBedOptions(it)&&getBedOptions(it).choices&&getBedOptions(it).choices.base);const pv=Number(v&&v.price||0);if(pv>0)return pv;}
const pf=Number((it&&it.p)||fallback||0);return pf>0?pf:0;}
function getBedCardDisplayPriceText(it,fallback){const p=getBedCardDisplayPrice(it,fallback);return p?(p.toLocaleString('ru-RU')+' ₽'):'—';}
function getModuleCardDisplayPrice(it,fallback){let p=getBedCardDisplayPrice(it,fallback);try{if(it&&typeof hasWardrobeAtticOption==='function'&&hasWardrobeAtticOption(it)){const effKey=getWardrobeAtticEffectiveKey(it);if(effKey!=='base'){const v=getWardrobeAtticVariantByKey(getWardrobeAttic(it),effKey);const pv=Number((v&&v.price)||0);if(pv>0)p=pv;}}}catch(_){}
return p;}
function getBedOptionShortParts(it){const rec=getBedOptions(it);if(!rec)return[];const st=getBedChoiceState(it);if(isComboBedRec(rec)){const parts=[st.baseKey==='metal'?'Металл-ортопед':'Дерево-ортопед'];if(st.pm)parts.push('ПМ');if(st.led)parts.push('Подсветка');return parts;}
const base=(rec.choices&&rec.choices[st.baseKey])||(rec.choices&&rec.choices.base)||null;const baseLabel=String((base&&(base.label||base.rawLabel))||'').toLowerCase().replace(/ё/g,'е');let shortBase='Без осн.';if(baseLabel.includes('настил'))shortBase=baseLabel.includes('лдсп')?'Настил ЛДСП':(baseLabel.includes('дсп')?'Настил ДСП':'Настил');else if(baseLabel.includes('разбор'))shortBase='Орт. разб.';else if(baseLabel.includes('свар'))shortBase='Орт. свар.';else if(baseLabel.includes('ортоп'))shortBase='Ортопед';const parts=[shortBase];if(st.pm||baseLabel.includes('пм')||baseLabel.includes('подъем')||baseLabel.includes('подъём'))parts.push('ПМ');if(st.box||baseLabel.includes('дно')||baseLabel.includes('короб')||baseLabel.includes('ящик'))parts.push('Ящик');return parts;}
function getBedOptionShortText(it){return getBedOptionShortParts(it).join(', ');}
function getBedOptionShortBadge(it){if(!shouldShowBedOptions(it))return'';const txt=getBedOptionShortText(it);return`<div class="kitCard-bedsummary${txt ? '' : ' empty'}">${esc(txt || 'Опции не выбраны')}</div>`;}
function bedStateKey(id){return mfBedKey(id);}
function isComboBedRec(rec){return!!(rec&&rec.mode==='combo');}
function comboBedVariantKey(st){const metal=(st&&st.baseKey)==='metal';const pm=metal&&!!(st&&st.pm);const led=!!(st&&st.led);return(metal?'metal':'wood')+(pm?'Pm':'')+(led?'Led':'');}
function comboBedPrice(rec,st){const v=rec&&rec.choices?rec.choices[comboBedVariantKey(st)]:null;return Number((v&&v.price)||0);}
function comboBedAddonDelta(rec,st,addon){const on={baseKey:st.baseKey,pm:st.pm,led:st.led};const off={baseKey:st.baseKey,pm:st.pm,led:st.led};if(addon==='pm'){on.pm=true;on.baseKey='metal';off.pm=false;}
else if(addon==='led'){on.led=true;off.led=false;}
const pOn=comboBedPrice(rec,on),pOff=comboBedPrice(rec,off);if(!pOn||!pOff)return null;return pOn-pOff;}
function comboBedDeltaText(delta){if(delta===null||delta===undefined)return'';if(delta===0)return'+0 ₽';return(delta>0?'+':'−')+rub(Math.abs(delta));}
function getBedAllowedBaseKeys(rec){const keys=[];if(isComboBedRec(rec)){['wood','metal'].forEach(k=>{if(rec.choices&&rec.choices[k])keys.push(k);});return keys;}
['base','plank','plankLdsp','plankDsp2','ortho','orthoSplit','orthoWeld','orthoPmBox'].forEach(k=>{if(rec&&rec.choices&&rec.choices[k])keys.push(k);});return keys;}
function getBedFullKey(baseKey){if(baseKey==='orthoSplit')return'orthoSplitFull';if(baseKey==='orthoWeld')return'orthoWeldFull';if(baseKey==='ortho')return'orthoFull';return'';}
function findBedAddonComponents(rec,baseKey){const fullKey=getBedFullKey(baseKey);const full=rec&&rec.choices?rec.choices[fullKey]:null;const comps=Array.isArray(full&&full.components)?full.components:[];const pm=comps.find(c=>/под[ъь]е?м|подъем|подъём/i.test(String((c&&(c.type||c.label||c.name))||'')));const box=comps.find(c=>/(короб|дно)/i.test(String((c&&(c.type||c.label||c.name))||'')));return{pm:pm||null,box:box||null,full};}
function canBedBaseHaveAddons(rec,baseKey){if(!rec||!rec.allowAddons)return false;if(!String(baseKey||'').startsWith('ortho'))return false;const a=findBedAddonComponents(rec,baseKey);return!!a.pm;}
function getBedChoiceState(it){const rec=getBedOptions(it);const id=bedStateKey(it&&it.id);const allowed=getBedAllowedBaseKeys(rec);const saved=BED_OPTION_CHOICE[id]||mfDefaultBed(it)||{};if(isComboBedRec(rec)){const baseKey=allowed.includes(saved.baseKey)?saved.baseKey:'wood';const pm=baseKey==='metal'&&!!saved.pm;const led=!!saved.led;return{baseKey,pm,led,box:false};}
let baseKey=allowed.includes(saved.baseKey)?saved.baseKey:(allowed[0]||'base');let pm=!!saved.pm;let box=!!saved.box;if(!canBedBaseHaveAddons(rec,baseKey)){pm=false;box=false;}
if(!pm)box=false;return{baseKey,pm,box};}
function saveBedChoiceState(id,st){BED_OPTION_CHOICE[bedStateKey(id)]={baseKey:st.baseKey||'base',pm:!!st.pm,box:!!st.box,led:!!st.led};}
function bedApplyBaseChoice(rec,st,baseKey){const allowed=getBedAllowedBaseKeys(rec);if(isComboBedRec(rec)){st.baseKey=allowed.includes(baseKey)?baseKey:'wood';if(st.baseKey!=='metal')st.pm=false;return st;}
st.baseKey=allowed.includes(baseKey)?baseKey:(allowed[0]||'base');if(!canBedBaseHaveAddons(rec,st.baseKey)){st.pm=false;st.box=false;}
return st;}
function bedApplyAddon(rec,st,addon,checked){if(isComboBedRec(rec)){if(addon==='pm'){st.pm=!!checked;if(st.pm)st.baseKey='metal';}else if(addon==='led'){st.led=!!checked;}
return st;}
if(!canBedBaseHaveAddons(rec,st.baseKey))return st;if(addon==='pm'){st.pm=!!checked;if(!st.pm)st.box=false;}else if(addon==='box'){st.box=!!checked&&!!st.pm;}
return st;}
function setBedBaseChoice(id,baseKey){const it=findItemById(id);const rec=getBedOptions(it);if(!rec)return;const st=bedApplyBaseChoice(rec,getBedChoiceState(it),baseKey);saveBedChoiceState(id,st);updateBedOptionSelection(it);try{renderModalAttrs(it,{flash:true});}catch(_){}
favSyncVariantUrl(id);}
function setBedAddon(id,addon,checked){const it=findItemById(id);const rec=getBedOptions(it);if(!rec||!rec.allowAddons)return;if(!isComboBedRec(rec)&&!canBedBaseHaveAddons(rec,getBedChoiceState(it).baseKey))return;const st=bedApplyAddon(rec,getBedChoiceState(it),addon,checked);saveBedChoiceState(id,st);updateBedOptionSelection(it);try{renderModalAttrs(it,{flash:true});}catch(_){}
favSyncVariantUrl(id);}
function bedVariantKeyFromState(rec,st){if(isComboBedRec(rec))return comboBedVariantKey(st);const baseKey=(st&&st.baseKey)||'base';if(!rec||!rec.choices)return baseKey;if(rec.allowAddons&&st&&st.pm&&st.box){const fullKey=getBedFullKey(baseKey);if(fullKey&&rec.choices[fullKey])return fullKey;}
return rec.choices[baseKey]?baseKey:(getBedAllowedBaseKeys(rec)[0]||'base');}
function cloneBedComponent(c){return Object.assign({},c||{});}
function buildCustomBedVariant(rec,st){if(!rec||!rec.choices)return null;const baseKey=rec.choices[st.baseKey]?st.baseKey:(getBedAllowedBaseKeys(rec)[0]||'base');const base=rec.choices[baseKey];if(!base)return null;const addon=findBedAddonComponents(rec,baseKey);const comps=(Array.isArray(base.components)?base.components:[]).map(cloneBedComponent);let price=Number(base.price||0);const labels=[String(base.label||base.rawLabel||'Комплектация').trim()];const rawLabels=[String(base.rawLabel||base.label||'Комплектация').trim()];if(canBedBaseHaveAddons(rec,baseKey)&&st.pm&&addon.pm){comps.push(cloneBedComponent(addon.pm));price+=Number(addon.pm.price||0);labels.push('подъёмный механизм');rawLabels.push('ПМ');}
if(canBedBaseHaveAddons(rec,baseKey)&&st.pm&&st.box&&addon.box){comps.push(cloneBedComponent(addon.box));price+=Number(addon.box.price||0);labels.push('короб/дно');rawLabels.push('дно');}
const key=baseKey+(st.pm?'Pm':'')+(st.box?'Box':'');return{key,baseKey,label:labels.join(' + '),rawLabel:rawLabels.join(' + '),hint:base.hint||'',price,composition:comps.map(c=>c.label||c.type||'').filter(Boolean).join(' + '),status:'',availableKits:null,components:comps};}
function getBedSelectedVariant(it){const rec=getBedOptions(it);if(!rec)return null;const st=getBedChoiceState(it);if(isComboBedRec(rec)){return(rec.choices&&(rec.choices[comboBedVariantKey(st)]||rec.choices.wood))||null;}
const fullKey=bedVariantKeyFromState(rec,st);if(st.pm&&st.box&&rec.choices&&rec.choices[fullKey])return rec.choices[fullKey];return buildCustomBedVariant(rec,st)||rec.choices.base||null;}
function isFixedPlankBed(rec,it){if(isComboBedRec(rec))return false;const size=Number((rec&&rec.size)||(it&&(it.sw||it.w))||0);const choices=rec&&rec.choices?Object.keys(rec.choices):[];return size===800&&choices.length===1&&!!(rec&&rec.choices&&rec.choices.base);}
function bedOptionCustomerLabel(rec,variant){if(!variant)return'только кровать';if(variant.key==='base')return isFixedPlankBed(rec,null)?'с настилом':'только кровать';let label=String(variant.label||variant.rawLabel||'комплектация').replace(/\s+/g,' ').trim();const raw=String(variant.rawLabel||'').replace(/ё/g,'е').toLowerCase();const hasBox=raw.includes('дно')||raw.includes('короб')||(Array.isArray(variant.components)&&variant.components.some(c=>/(дно|короб)/i.test(String((c&&(c.type||c.label||c.name))||''))));if(hasBox&&!/(дно|короб)/i.test(label)){label+=' + дно для белья';}else if(hasBox){label=label.replace(/(?<![а-яё])дно(?![а-яё])/gi,'дно для белья').replace(/короб\/?дно/gi,'дно для белья');}
return label.replace(/\s*\+\s*/g,' + ').replace(/\s+/g,' ').trim();}
function getBedComponentQtyFromStock(comp,it){if(!comp)return{qty:0,missing:true};const art=comp.art||'';if(!art)return{qty:0,missing:true};if(comp.type==='Корпус кровати'&&it&&Number.isFinite(Number(it._stockQty))){return{qty:Math.max(0,Number(it._stockQty)||0),missing:false};}
const key=(typeof normArt==='function')?normArt(art):String(art).replace(/[\s\u00A0]+/g,'').trim();if(!STOCK||!STOCK.map||!Object.prototype.hasOwnProperty.call(STOCK.map,key))return{qty:0,missing:true};return{qty:Math.max(0,Number(STOCK.map[key])||0),missing:false};}
function getBedVariantAvailabilityShort(it,variant){if(!variant)return{loaded:false,available:false,text:'',cls:'muted'};if(!STOCK.loaded)return{loaded:false,available:false,text:'Остатки не загружены',cls:'muted'};const comps=Array.isArray(variant.components)?variant.components:[];let missing=false;let minQty=Infinity;comps.forEach(c=>{const q=getBedComponentQtyFromStock(c,it);if(q.missing)missing=true;minQty=Math.min(minQty,q.qty);});if(!comps.length||minQty===Infinity)minQty=0;const ok=!missing&&minQty>0;return{loaded:true,available:ok,qty:minQty,text:ok?'В наличии':'Под заказ',cls:ok?'ok':'none'};}
function getBedComponentAvailabilityShort(it,comp){if(!STOCK.loaded)return{loaded:false,available:false,text:'Остатки не загружены',cls:'muted'};const q=getBedComponentQtyFromStock(comp,it);const ok=!q.missing&&q.qty>0;return{loaded:true,available:ok,qty:q.qty,text:ok?'В наличии':'Под заказ',cls:ok?'ok':'none'};}
function bedOptionAvailabilityHtml(state){if(!state||!state.text)return'';return`<div class="bedOpt-avail ${esc(state.cls || 'muted')}">${esc(state.text)}</div>`;}
function isBedBaseOnlyVariant(variant){const key=String((variant&&variant.key)||'').toLowerCase();return key==='base';}
function getBedOptionAvailability(it,rec,variant){if(!variant)return getDisplayAvailability(it);if(!STOCK.loaded){return{loaded:false,available:false,qty:null,className:'nodata',label:'Остатки не загружены',badgeLabel:'',fromBedOption:true};}
const short=getBedVariantAvailabilityShort(it,variant);const available=!!short.available;const qty=Math.max(0,Number(short.qty)||0);const unit=isBedBaseOnlyVariant(variant)?' шт.':' компл.';return{loaded:true,available,qty,className:available?'instock':'preorder',label:available?('✓ В наличии — '+qty+unit):'Под заказ',badgeLabel:available?'В наличии':'',fromBedOption:true};}
function updateBedStockBadge(state){const stockEl=document.getElementById('mStock');if(!stockEl||!state)return;if(state.loaded){stockEl.className=state.className==='instock'?'m-stock ok':'m-stock none';stockEl.textContent=state.label;stockEl.style.display='inline-flex';}else{stockEl.style.display='none';}}
function bedOptionExtraPrice(rec,price){const basePrice=Number((rec&&rec.choices&&rec.choices.base&&rec.choices.base.price)||rec.basePrice||0);const delta=Math.max(0,Number(price||0)-basePrice);return delta;}
function bedOptionExtraText(rec,price){const delta=bedOptionExtraPrice(rec,price);return delta>0?('+'+rub(delta)):'+0 ₽';}
function renderBedOptionChoice(rec,key,id,it){const v=rec.choices[key];if(!v)return'';const avail=bedOptionAvailabilityHtml(getBedVariantAvailabilityShort(it,v));return`
    <label class="bedOpt-choice" data-choice="${esc(key)}">
      <input type="radio" name="bedBaseOpt" value="${esc(key)}" onchange="setBedBaseChoice('${esc(id)}','${esc(key)}')">
      <span>
        <div class="bedOpt-name">${esc(v.label || v.rawLabel || key)}</div>
        <div class="bedOpt-price">${bedOptionExtraText(rec, v.price)}</div>
        <div data-bed-base-avail="${esc(key)}">${avail}</div>
        ${v.hint ? `<div class="bedOpt-note">${esc(v.hint)}</div>` : ''}
      </span>
    </label>`;}
function mountBedOptionToolsHost(){const tools=document.getElementById('mBedOptionTools');if(!tools)return;const _gcur=window.__CUR_ITEM__;if(_gcur&&((window.koronaBed&&window.koronaBed.has(_gcur))||(typeof getGizBeds==='function'&&getGizBeds(_gcur)))&&typeof placeGizTools==='function'){placeGizTools(document.getElementById('mBedOptions'),tools);return;}
const secW=document.getElementById('mMultiSizes');const inlineHost=document.querySelector('#mMultiSizes .mMulti-controls');if(inlineHost&&secW&&secW.style.display!=='none'){inlineHost.appendChild(tools);tools.classList.add('bedOptTools-inline');return;}
const colors=document.getElementById('mMultiColors');if(colors&&colors.parentNode){colors.parentNode.insertBefore(tools,colors);tools.classList.add('bedOptTools-inline');return;}
const fallbackHost=document.querySelector('.mGal');if(fallbackHost&&tools.parentNode!==fallbackHost)fallbackHost.appendChild(tools);tools.classList.remove('bedOptTools-inline');}
function toggleBedOptionWindow(e,id){if(e)e.preventDefault();
const item=findItemById(id);
if(item && ['Велес','Микон','Миф'].includes(item.f) && getBedOptions(item)){
  window.bedPreviewOptions.openStandard(item,e?.currentTarget);
  return;
}
const pop=document.getElementById('bedOptPopup');const backdrop=document.getElementById('bedOptPopupBackdrop');if(!pop)return;const open=(pop.style.display==='none'||!pop.style.display);if(!open){closeBedOptionWindow();return;}
pop.style.display='block';if(backdrop)backdrop.style.display='block';}
function closeBedOptionWindow(){const pop=document.getElementById('bedOptPopup');const backdrop=document.getElementById('bedOptPopupBackdrop');if(pop)pop.style.display='none';if(backdrop)backdrop.style.display='none';if(typeof attrsFlashReplay==='function')attrsFlashReplay();}
function renderBedOptionTools(it){const tools=document.getElementById('mBedOptionTools');if(!tools)return;const rec=getBedOptions(it);if(!rec||!rec.showOptions||isFixedPlankBed(rec,it)){tools.style.display='none';tools.innerHTML='';tools.classList.remove('bedOptTools-inline');return;}
const id=String(it.id||'');const baseKeys=getBedAllowedBaseKeys(rec);const baseHtml=baseKeys.map(k=>renderBedOptionChoice(rec,k,id,it)).join('');const combo=isComboBedRec(rec);const addonsHtml=combo?`
      <div class="bedOpt-addons" id="bedOptAddons" style="display:none">
        <div class="bedOpt-sub">Дополнительные опции</div>
        <div class="bedOpt-checks">
          <label class="bedOpt-check" data-bed-addon-wrap="pm"><input type="checkbox" data-bed-addon="pm" onchange="setBedAddon('${esc(id)}','pm',this.checked)"> <span class="bedOpt-check-body"><span class="bedOpt-check-line">Подъёмный механизм <b id="bedAddonPmPrice"></b></span><span id="bedAddonPmAvail"></span></span></label>
          <label class="bedOpt-check" data-bed-addon-wrap="led"><input type="checkbox" data-bed-addon="led" onchange="setBedAddon('${esc(id)}','led',this.checked)"> <span class="bedOpt-check-body"><span class="bedOpt-check-line">Подсветка <b id="bedAddonLedPrice"></b></span><span id="bedAddonLedAvail"></span></span></label>
        </div>
        <div class="bedOpt-warn">Подъёмный механизм доступен только с металлическим основанием. Подсветку можно добавить к любому варианту.</div>
      </div>`:`
      <div class="bedOpt-addons" id="bedOptAddons" style="display:none">
        <div class="bedOpt-sub">Дополнительные опции</div>
        <div class="bedOpt-checks">
          <label class="bedOpt-check" data-bed-addon-wrap="pm"><input type="checkbox" data-bed-addon="pm" onchange="setBedAddon('${esc(id)}','pm',this.checked)"> <span>Подъёмный механизм <b id="bedAddonPmPrice"></b><span id="bedAddonPmAvail"></span></span></label>
          <label class="bedOpt-check" data-bed-addon-wrap="box"><input type="checkbox" data-bed-addon="box" onchange="setBedAddon('${esc(id)}','box',this.checked)"> <span>Короб / дно для белья <b id="bedAddonBoxPrice"></b><span id="bedAddonBoxAvail"></span></span></label>
        </div>
        <div class="bedOpt-warn">Короб/дно можно добавить только при выбранном подъёмном механизме. Подъёмник можно выбрать и без дна.</div>
      </div>`;tools.style.display='block';tools.innerHTML=`
    <div class="bedOptTools-in">
      <button type="button" class="bedOpt-open" onclick="toggleBedOptionWindow(event,'${esc(id)}')">Опции кровати ›</button>
      <div class="bedOpt-current" id="bedOptCurrentMini"></div>
    </div>
    <div class="bedOpt-pop-backdrop" id="bedOptPopupBackdrop" style="display:none" onclick="closeBedOptionWindow()"></div>
    <div class="bedOpt-pop" id="bedOptPopup" style="display:none">
      <div class="bedOpt-pop-h">
        <div>
          <div class="bedOpt-pop-title">Опции кровати</div>
          <div class="bedOpt-pop-hint">Выберите основание и дополнительные функции. Итоговая цена пересчитается.</div>
        </div>
        <button type="button" class="bedOpt-close" onclick="closeBedOptionWindow()" aria-label="Закрыть">×</button>
      </div>
      <div class="bedOpt-sub">Основание</div>
      <div class="bedOpt-grid">${baseHtml}</div>
      ${addonsHtml}
      <div class="bedOpt-pop-actions"><div class="bedOpt-pop-total" id="bedOptPopupTotal">Итог: —</div><button type="button" class="bedOpt-done" onclick="closeBedOptionWindow()">Готово</button></div>
    </div>`;mountBedOptionToolsHost();}
function updateBedOptionSelection(it){const rec=getBedOptions(it);const box=document.getElementById('mBedOptions');if(!box||!rec||!rec.showOptions)return;const st=getBedChoiceState(it);const combo=isComboBedRec(rec);const selected=getBedSelectedVariant(it)||(combo?rec.choices.wood:rec.choices.base);document.querySelectorAll('#mBedOptionTools .bedOpt-choice').forEach(el=>el.classList.toggle('on',el.dataset.choice===st.baseKey));document.querySelectorAll('#mBedOptionTools input[name="bedBaseOpt"]').forEach(inp=>{inp.checked=inp.value===st.baseKey;});document.querySelectorAll('#mBedOptionTools [data-bed-base-avail]').forEach(el=>{const key=el.getAttribute('data-bed-base-avail');const v=rec&&rec.choices?rec.choices[key]:null;el.innerHTML=v?bedOptionAvailabilityHtml(getBedVariantAvailabilityShort(it,v)):'';});document.querySelectorAll('#mBedOptionTools input[data-bed-addon]').forEach(inp=>{const a=inp.dataset.bedAddon;inp.checked=a==='pm'?!!st.pm:(a==='led'?!!st.led:!!st.box);});if(combo){const addonsC=document.querySelector('#mBedOptionTools #bedOptAddons');if(addonsC)addonsC.style.display='flex';const woodNow=st.baseKey!=='metal';const pmInp=document.querySelector('#mBedOptionTools input[data-bed-addon="pm"]');const pmWrap=document.querySelector('#mBedOptionTools [data-bed-addon-wrap="pm"]');if(pmInp){pmInp.disabled=woodNow;if(woodNow)pmInp.checked=false;}
if(pmWrap){pmWrap.classList.toggle('off',woodNow);pmWrap.title=woodNow?'Доступно только с металлическим основанием':'';}
const pmEl=document.getElementById('bedAddonPmPrice');const ledEl=document.getElementById('bedAddonLedPrice');if(pmEl)pmEl.textContent=comboBedDeltaText(comboBedAddonDelta(rec,st,'pm'));if(ledEl)ledEl.textContent=comboBedDeltaText(comboBedAddonDelta(rec,st,'led'));const availFor=(addon)=>{const s2={baseKey:st.baseKey,pm:st.pm,led:st.led};if(addon==='pm'){s2.pm=true;s2.baseKey='metal';}else{s2.led=true;}
const v2=rec.choices[comboBedVariantKey(s2)];return v2?bedOptionAvailabilityHtml(getBedVariantAvailabilityShort(it,v2)):'';};const pmAvailEl=document.getElementById('bedAddonPmAvail');const ledAvailEl=document.getElementById('bedAddonLedAvail');if(pmAvailEl)pmAvailEl.innerHTML=availFor('pm');if(ledAvailEl)ledAvailEl.innerHTML=availFor('led');const mini=document.getElementById('bedOptCurrentMini');if(mini&&selected){mini.innerHTML=`Выбрано: <b>${esc(selected.label || '')}</b><br>${rub(selected.price)}`;}
const popupTotal=document.getElementById('bedOptPopupTotal');if(popupTotal&&selected){popupTotal.innerHTML=`Итог: <b>${rub(selected.price)}</b>`;}
const priceEl=document.getElementById('mPri');if(priceEl)priceEl.textContent=selected?rub(selected.price):getBedInitialPriceText(it);const state=getBedOptionAvailability(it,rec,selected);updateBedStockBadge(state);const detail=box.querySelector('#bedOptDetail');if(detail&&selected){const p0=Number(rec.choices.wood&&rec.choices.wood.price||0);const pB=comboBedPrice(rec,{baseKey:st.baseKey,pm:false,led:false});const pP=comboBedPrice(rec,{baseKey:st.baseKey,pm:st.pm,led:false});const baseV=rec.choices[st.baseKey==='metal'?'metal':'wood'];const priceLines=[];if(baseV)priceLines.push(`<div>${esc(baseV.label)} — <b>+${rub(Math.max(0, pB - p0))}</b></div>`);if(st.pm)priceLines.push(`<div>Подъёмный механизм — <b>+${rub(Math.max(0, pP - pB))}</b></div>`);if(st.led)priceLines.push(`<div>Подсветка — <b>+${rub(Math.max(0, selected.price - pP))}</b></div>`);detail.innerHTML=`
        <div><b>Итог:</b> ${esc(it.t || rec.title || 'Кровать')}</div>
        <div class="bedOpt-list">
          <div>Комплектация: ${esc(selected.label || '')}</div>
          ${priceLines.length ? `<div style="margin-top:6px;color:var(--muted)">Доплата по опциям:</div><div style="margin-top:4px;display:grid;gap:3px">${priceLines.join('')}</div>` : ''}
        </div>
        <div class="bedOpt-total">
          <span class="bedOpt-stock ${state.available ? 'ok' : 'none'}">${esc(state.loaded ? state.label : 'Остатки не загружены')}</span>
        </div>`;}
return;}
const addons=document.querySelector('#mBedOptionTools #bedOptAddons');const canAdd=canBedBaseHaveAddons(rec,st.baseKey);if(addons)addons.style.display=canAdd?'flex':'none';const addonComps=findBedAddonComponents(rec,st.baseKey);const pmPriceEl=document.getElementById('bedAddonPmPrice');const boxPriceEl=document.getElementById('bedAddonBoxPrice');if(pmPriceEl)pmPriceEl.textContent=addonComps&&addonComps.pm?('+'+rub(Number(addonComps.pm.price||0))):'';if(boxPriceEl)boxPriceEl.textContent=addonComps&&addonComps.box?('+'+rub(Number(addonComps.box.price||0))):'';const pmAvailEl=document.getElementById('bedAddonPmAvail');const boxAvailEl=document.getElementById('bedAddonBoxAvail');if(pmAvailEl)pmAvailEl.innerHTML=addonComps&&addonComps.pm?bedOptionAvailabilityHtml(getBedComponentAvailabilityShort(it,addonComps.pm)):'';if(boxAvailEl)boxAvailEl.innerHTML=addonComps&&addonComps.box?bedOptionAvailabilityHtml(getBedComponentAvailabilityShort(it,addonComps.box)):'';const boxWrap=document.querySelector('#mBedOptionTools [data-bed-addon-wrap="box"]');const boxInp=document.querySelector('#mBedOptionTools input[data-bed-addon="box"]');if(boxInp){boxInp.disabled=!st.pm;if(!st.pm)boxInp.checked=false;}
if(boxWrap){boxWrap.classList.toggle('off',!st.pm);boxWrap.title=st.pm?'':'Сначала выберите подъёмный механизм';}
const mini=document.getElementById('bedOptCurrentMini');if(mini&&selected){mini.innerHTML=`Выбрано: <b>${esc(bedOptionCustomerLabel(rec, selected))}</b><br>${rub(selected.price)}`;}
const popupTotal=document.getElementById('bedOptPopupTotal');if(popupTotal&&selected){popupTotal.innerHTML=`Итог: <b>${rub(selected.price)}</b>`;}
const priceEl=document.getElementById('mPri');if(priceEl)priceEl.textContent=selected?rub(selected.price):getBedInitialPriceText(it);const state=getBedOptionAvailability(it,rec,selected);updateBedStockBadge(state);const detail=box.querySelector('#bedOptDetail');if(detail&&selected){const customer=bedOptionCustomerLabel(rec,selected);const baseVariant=(rec.choices&&rec.choices[st.baseKey])?rec.choices[st.baseKey]:(rec.choices&&rec.choices.base?rec.choices.base:null);const priceLines=[];if(baseVariant){const baseLabel=String(baseVariant.label||baseVariant.rawLabel||(st.baseKey==='base'?'Без основания':'Основание')).trim();priceLines.push(`<div>${esc(baseLabel)} — <b>${bedOptionExtraText(rec, baseVariant.price)}</b></div>`);}
if(st.pm&&addonComps&&addonComps.pm){priceLines.push(`<div>Подъёмный механизм — <b>+${rub(Number(addonComps.pm.price || 0))}</b></div>`);}
if(st.box&&addonComps&&addonComps.box){priceLines.push(`<div>Короб / дно для белья — <b>+${rub(Number(addonComps.box.price || 0))}</b></div>`);}
detail.innerHTML=`
      <div><b>Итог:</b> ${esc(it.t || rec.title || 'Кровать')}</div>
      <div class="bedOpt-list">
        <div>Комплектация: ${esc(customer)}</div>
        ${priceLines.length ? `<div style="margin-top:6px;color:var(--muted)">Доплата по опциям:</div><div style="margin-top:4px;display:grid;gap:3px">${priceLines.join('')}</div>` : ''}
      </div>
      <div class="bedOpt-total">
        <span class="bedOpt-stock ${state.available ? 'ok' : 'none'}">${esc(state.loaded ? state.label : 'Остатки не загружены')}</span>
      </div>`;}}
window.__MATTRESS_CHOICE__=window.__MATTRESS_CHOICE__||{};function getMattressOptions(it){if(!it||typeof window.__MATTRESS_OPTIONS__==='undefined')return null;return window.__MATTRESS_OPTIONS__[String(it.id)]||null;}
function hasMattressOptions(it){const r=getMattressOptions(it);return!!(r&&r.variants&&r.variants.length);}
function mattressArtQty(raw){if(!raw)return 0;if(typeof STOCK==='undefined'||!STOCK||!STOCK.map)return 0;let q=0;try{artVariants(raw).forEach(function(a){if(Object.prototype.hasOwnProperty.call(STOCK.map,a))q+=Number(STOCK.map[a])||0;});}catch(_){}
return Math.max(0,q);}
function mattressVariantArts(v){if(!v)return[];if(v.arts&&v.arts.length)return v.arts;return v.art?[{a:v.art,g:''}]:[];}
function mattressVariantQty(v){let q=0;mattressVariantArts(v).forEach(function(x){q+=mattressArtQty(x.a);});return q;}
function mattressActiveArt(v){const list=mattressVariantArts(v);if(!list.length)return null;for(let i=0;i<list.length;i++){if(mattressArtQty(list[i].a)>0)return list[i];}
return list[0];}
function mattressGiftActive(v){const a=mattressActiveArt(v);return(a&&a.g&&mattressArtQty(a.a)>0)?a.g:'';}
function mattressTileGift(it){const rec=getMattressOptions(it);if(!rec||!rec.variants)return false;if(typeof STOCK==='undefined'||!STOCK||!STOCK.loaded)return false;return rec.variants.some(function(v){return!!mattressGiftActive(v);});}
function mattressSizeFilterActive(){if(typeof S==='undefined'||!S)return false;return(S.wMin!==''||S.wMax!==''||S.dMin!==''||S.dMax!=='');}
function mattressVariantMatchesFilter(v){if(S.wMin!==''&&!(Number(v.w)>=+S.wMin))return false;if(S.wMax!==''&&!(Number(v.w)<=+S.wMax))return false;if(S.dMin!==''&&!(Number(v.l)>=+S.dMin))return false;if(S.dMax!==''&&!(Number(v.l)<=+S.dMax))return false;return true;}
function mattressRegularPrice(variant) {
  const regular = Number(variant && variant.regularPrice);
  const current = Number(variant && variant.price);
  return current > 0 && regular > current ? regular : 0;
}

function mattressPricePairHtml(currentHtml, regular) {
  if (!regular) return currentHtml;
  const regularText = rub(regular);
  return '<span class="korona-price-current">' + currentHtml + '</span> '
    + '<s style="display:inline-block;white-space:nowrap;font-size:clamp(.75rem,.65em,1rem);font-weight:500"'
    + ' title="Цена без скидки" aria-label="Цена без скидки: ' + regularText + '">'
    + regularText + '</s>';
}

let mattressTileLoad;
function mattressTileRegularPrice(it) {
  if (!window.__MATTRESS_OPTIONS__ && it.f === 'Корона') {
    if (!mattressTileLoad) {
      mattressTileLoad = loadScriptOnce('catalog-data/mattress-options.js?v=adc44a02')
        .then(() => renderGrid())
        .catch(() => { mattressTileLoad = null; });
    }
    return 0;
  }
  const rec = getMattressOptions(it);
  if (!rec || !rec.variants.length) return 0;
  const context = mattressFilterContext(it);
  let candidates;
  let price;
  if (context && context.price) {
    candidates = context.priceVariants;
    price = context.price;
  } else {
    const size = mattressCardSizeVariant(rec);
    if (!size) return 0;
    candidates = rec.variants.filter(v => v.size === size.size);
    price = mattressMinPrice(it);
  }
  const regular = new Set(candidates.filter(v => Number(v.price) === price).map(mattressRegularPrice));
  return regular.size === 1 ? regular.values().next().value : 0;
}

function mattressFilterContext(it){if(!mattressSizeFilterActive())return null;const rec=getMattressOptions(it);if(!rec||!rec.variants||!rec.variants.length)return null;const matched=rec.variants.filter(mattressVariantMatchesFilter);if(!matched.length)return null;const stockLoaded=(typeof STOCK!=='undefined'&&STOCK&&STOCK.loaded);const inStock=stockLoaded?matched.filter(mattressVariantInStock):[];const pool=(S.os&&inStock.length)?inStock:matched;let price=Infinity;pool.forEach(function(v){const p=Number(v.price)||0;if(p>0&&p<price)price=p;});if(price===Infinity)price=0;const exactW=(S.wMin!==''&&S.wMax!==''&&+S.wMin===+S.wMax);const distinct=new Set(pool.map(function(v){return Number(v.price)||0;}));const approx=!exactW||distinct.size>1;const seen={},sizes=[];matched.slice().sort(function(a,b){return((a.w||0)-(b.w||0))||((a.l||0)-(b.l||0));}).forEach(function(v){if(!seen[v.size]){seen[v.size]=1;sizes.push({size:v.size,inStock:stockLoaded&&matched.some(function(x){return x.size===v.size&&mattressVariantInStock(x);})});}});const bestSize=(sizes.find(function(s){return s.inStock;})||sizes[0]).size;return{priceVariants:pool,matched:matched,inStockCount:inStock.length,price:price,approx:approx,sizes:sizes,bestSize:bestSize,stockLoaded:stockLoaded};}
function mattressTileSizes(it){const sizeF=mattressSizeFilterActive();const osF=!!(typeof S!=='undefined'&&S&&S.os);if(!sizeF&&!osF)return null;const rec=getMattressOptions(it);if(!rec||!rec.variants||!rec.variants.length)return null;const stockLoaded=(typeof STOCK!=='undefined'&&STOCK&&STOCK.loaded);let pool=sizeF?rec.variants.filter(mattressVariantMatchesFilter):rec.variants.slice();if(!pool.length)return null;const seen={},sizes=[];pool.slice().sort(function(a,b){return((a.w||0)-(b.w||0))||((a.l||0)-(b.l||0));}).forEach(function(v){if(seen[v.size])return;seen[v.size]=1;const inSt=stockLoaded&&pool.some(function(x){return x.size===v.size&&mattressVariantInStock(x);});if(osF&&!inSt)return;sizes.push({size:v.size,inStock:inSt});});if(!sizes.length)return null;return{sizes:sizes,stockLoaded:stockLoaded};}
function mattressVariantInStock(v){return mattressVariantQty(v)>0;}
function mattressMaxQty(it){const rec=getMattressOptions(it);if(!rec)return 0;let mx=0;rec.variants.forEach(function(v){const q=mattressVariantQty(v);if(q>mx)mx=q;});return mx;}
function mattressSizeInStock(rec,size){return rec.variants.some(v=>v.size===size&&mattressVariantInStock(v));}
function mattressAnyInStock(it){const rec=getMattressOptions(it);if(!rec)return false;return rec.variants.some(v=>mattressVariantInStock(v));}
function mattressSortedSizes(rec){const seen={},out=[];rec.variants.slice().sort((a,b)=>((a.w||0)-(b.w||0))||((a.l||0)-(b.l||0))).forEach(v=>{if(!seen[v.size]){seen[v.size]=1;out.push(v.size);}});return out;}
function mattressFabricsForSize(rec,size){const seen={},out=[];rec.variants.filter(v=>v.size===size).forEach(v=>{if(!seen[v.ftype]){seen[v.ftype]=1;out.push(v.ftype);}});return out;}
function findMattressVariant(rec,size,ftype){return rec.variants.find(v=>v.size===size&&v.ftype===ftype)||rec.variants.find(v=>v.size===size)||rec.variants[0];}
function mattressDefaultChoice(it,rec){const sizes=mattressSortedSizes(rec);let size=sizes.find(s=>mattressSizeInStock(rec,s))||sizes[0];try{const ctx=(typeof mattressFilterContext==='function')?mattressFilterContext(it):null;if(ctx&&ctx.matched&&ctx.matched.length){const ms=ctx.matched.slice().sort(function(a,b){return((a.w||0)-(b.w||0))||((a.l||0)-(b.l||0));});let pick=null;if(S.os){pick=ms.find(function(v){return mattressVariantInStock(v);})||ms[0];}else{const minW=ms[0].w;const grp=ms.filter(function(v){return v.w===minW;});pick=grp.find(function(v){return mattressVariantInStock(v);})||grp.find(function(v){return v.l===200;})||grp[0];}
if(pick&&sizes.indexOf(pick.size)>=0)size=pick.size;}}catch(_){}
const fabs=mattressFabricsForSize(rec,size);let ftype=fabs.find(f=>mattressVariantInStock(findMattressVariant(rec,size,f)))||fabs[0];return{size:size,ftype:ftype};}
function getMattressChoice(it,rec){const id=String(it.id);if(!window.__MATTRESS_CHOICE__[id])window.__MATTRESS_CHOICE__[id]=mattressDefaultChoice(it,rec);return window.__MATTRESS_CHOICE__[id];}
function mattressCardSizeVariant(rec){const vs=rec.variants||[];let ref=vs.find(function(v){return v.w===80&&v.l===200;});if(ref)return ref;let pool=vs.filter(function(v){return v.l!==190&&v.l!==180;});if(!pool.length)pool=vs.slice();pool.sort(function(a,b){return((a.w||0)-(b.w||0))||((a.l||0)-(b.l||0));});return pool[0]||null;}
function mattressMinPrice(it){const rec=getMattressOptions(it);if(!rec||!rec.variants||!rec.variants.length)return(it&&it.p)||0;const sm=mattressCardSizeVariant(rec);if(!sm)return(it&&it.p)||0;let mn=Infinity;rec.variants.forEach(function(v){if(v.size===sm.size){const p=Number(v.price)||0;if(p>0&&p<mn)mn=p;}});return mn===Infinity?(Number(sm.price)||(it&&it.p)||0):mn;}
function mattressInitialPrice(it){const rec=getMattressOptions(it);if(!rec)return it.p;const ch=getMattressChoice(it,rec);const v=findMattressVariant(rec,ch.size,ch.ftype);return(v&&v.price)||it.p;}
function mattressVariantLink(it,v){var base='https://мебель-фаворит.рф';try{var p=(typeof chpuItemPath==='function'&&it)?chpuItemPath(it):('/?item='+encodeURIComponent(it.id));var sep=(p.indexOf('?')===-1)?'?':'&';return base+p+sep+'msize='+encodeURIComponent(v.size)+'&mfab='+encodeURIComponent(v.ftype);}catch(_){return base+'/?item='+((it&&it.id)||'');}}
function mattressVkMessage(it,v){const fab=(v.fabric||'').toLowerCase();const grade=(String(v.ftype||'').match(/(\d+)/)||[])[1]||'';const sizeMm=((v.l||0)*10)+'*'+((v.w||0)*10);const price=(Number(v.price)||0).toLocaleString('ru-RU');const link=mattressVariantLink(it,v);const tail=(fab+' '+grade).trim();const gift=mattressGiftActive(v);return'Здравствуйте! Интересует товар:\n'
+'\u2022 ('+(it.f||'Корона')+') '+it.t+' '+sizeMm+(tail?(' '+tail):'')+(gift?(' ('+gift+')'):'')+'\n'
+'\u2022 Цена: '+(v.price===null?'по запросу':price+' \u20bd')+'\n'
+'\u2022 Ссылка: '+link+'\n'
+'Подскажите как сделать заказ?';}
function selectMattressSize(id,i){window.__attrFlashOnce=true;const it=findItemById(id);if(!it)return;const rec=getMattressOptions(it);if(!rec)return;const size=mattressSortedSizes(rec)[i];if(!size)return;const ch=getMattressChoice(it,rec);ch.size=size;const fabs=mattressFabricsForSize(rec,size);if(fabs.indexOf(ch.ftype)<0)ch.ftype=fabs[0];renderMattressOptions(it);favSyncVariantUrl(id);}
function selectMattressFabric(id,i){window.__attrFlashOnce=true;const it=findItemById(id);if(!it)return;const rec=getMattressOptions(it);if(!rec)return;const ch=getMattressChoice(it,rec);const f=mattressFabricsForSize(rec,ch.size)[i];if(!f)return;ch.ftype=f;renderMattressOptions(it);favSyncVariantUrl(id);}
function copyMattressVk(id){const ta=document.getElementById('mMattressVkText');if(!ta)return;const done=()=>{const b=document.getElementById('mMattressVkCopy');if(b){const o=b.getAttribute('data-lbl')||b.textContent;b.setAttribute('data-lbl',o);b.textContent='Скопировано \u2713';setTimeout(()=>{b.textContent=o;},1500);}};try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(ta.value).then(done,()=>{ta.removeAttribute('readonly');ta.select();document.execCommand('copy');ta.setAttribute('readonly','readonly');done();});}else{ta.removeAttribute('readonly');ta.select();document.execCommand('copy');ta.setAttribute('readonly','readonly');done();}}catch(_){ta.select();}}
function mattressNormText(s){return String(s||'').toLowerCase().replace(/\u0451/g,'\u0435').replace(/[\s\-\u2013\u2014\u00ab\u00bb"']+/g,'');}
function mattressAttrPairs(it,v,rec){const pairs=[];if(v){pairs.push(['Ширина × Длина',((v.w!=null?v.w:'?'))+' × '+((v.l!=null?v.l:'?'))+' см']);if(v.h)pairs.push(['Высота',v.h+' см']);}
const block=(rec&&rec.block)||'';if(block){pairs.push(['Тип матраса',block==='Беспружинный'?'Беспружинный':'Пружинный']);const _cn=mattressNormText(rec&&rec.constr);if(!(_cn&&mattressNormText(block)&&_cn.includes(mattressNormText(block))))pairs.push(['Блок',block]);}
if(rec){if(rec.firm==='Разная'&&(rec.s1||rec.s2))pairs.push(['Жёсткость','Разная ('+(rec.s1||'?')+' / '+(rec.s2||'?')+')']);else if(rec.firm)pairs.push(['Жёсткость',rec.firm]);}else if(v&&v.firm){pairs.push(['Жёсткость',v.firm]);}
if(rec&&rec.constr)pairs.push(['Конструкция',rec.constr]);if(rec&&rec.maxload)pairs.push(['Макс. нагрузка',rec.maxload+' кг']);else if(rec&&rec.extra&&rec.extra.indexOf('Без ограничения веса')>=0)pairs.push(['Макс. нагрузка','Без ограничения']);let cover='';if(v&&v.fabric){cover=v.fabric;if(v.ftype)cover+=' «'+v.ftype+'»';}
if(cover)pairs.push(['Чехол (ткань)',cover]);if(rec&&rec.comp){let compOut=String(rec.comp);if(rec.constr){const normMap=s=>{const chars=[];const idx=[];const low=String(s).toLowerCase();for(let i=0;i<low.length;i++){const ch=low[i];if(/[\s\-\u2013\u2014\u00ab\u00bb"']/.test(ch))continue;chars.push(ch==='\u0451'?'\u0435':ch);idx.push(i);}
return{n:chars.join(''),idx};};const C=normMap(rec.constr),P=normMap(compOut);if(C.n.length>5){let start=-1;if(P.n.startsWith(C.n))start=0;else{const pref=normMap('наполнитель:'+rec.constr);if(P.n===pref.n||P.n.startsWith(pref.n))start=-2;}
if(start===-2&&P.n.length<=normMap('наполнитель:'+rec.constr).n.length+3){compOut='';}else if(start===0){const cutNorm=C.n.length;const cutOrig=cutNorm<P.idx.length?P.idx[cutNorm]:compOut.length;compOut=compOut.slice(cutOrig).replace(/^[\s;,.]+/,'');if(compOut){compOut=compOut.charAt(0).toUpperCase()+compOut.slice(1);}}}}
if(compOut)pairs.push(['Состав',compOut]);if(rec.features&&rec.features.length){const hay=mattressNormText(compOut+' '+(rec.constr||''));const covered=compOut&&rec.features.every(f=>hay.includes(mattressNormText(f)));if(!covered)pairs.push(['Особенности состава',rec.features.join(', ')]);}}else if(rec&&rec.features&&rec.features.length){pairs.push(['Особенности состава',rec.features.join(', ')]);}
pairs.push(['Производитель',(it&&it.f)||'Корона']);if(it&&it.art)pairs.push(['Артикул',it.art]);return pairs;}
function renderMattressAttrs(it,v,rec,opts){const att=document.getElementById('mAtt');if(!att)return;const pairs=mattressAttrPairs(it,v,rec);const DIM_LABELS=['Ширина × Длина','Высота'];const dims=pairs.filter(function(p){return DIM_LABELS.indexOf(p[0])>=0;});const rest=pairs.filter(function(p){return DIM_LABELS.indexOf(p[0])<0;});const tile=function(p){return'<div class="mA"><div class="mA-l">'+esc(p[0])+'</div><div class="mA-v">'+esc(String(p[1]))+'</div></div>';};const dimsRow=dims.length>=2?'<div class="mA wide mA-dims">'+dims.map(function(p){return'<div class="mA-dim"><div class="mA-l">'+esc(p[0])+'</div><div class="mA-v">'+esc(String(p[1]))+'</div></div>';}).join('')+'</div>':dims.map(tile).join('');att.innerHTML=dimsRow+rest.map(tile).join('');attrsFlashApply(att,it&&it.id,opts&&opts.flash);applyMobileAttrCollapse(att);}
function renderMattressOptions(it,opts){const box=document.getElementById('mMattressOptions');if(!box)return;const rec=getMattressOptions(it);const photoBadge=document.getElementById('mGiftPhoto');if(!rec||!rec.variants||!rec.variants.length){box.style.display='none';box.innerHTML='';if(photoBadge)photoBadge.style.display='none';return;}
if(opts&&(opts.msize||opts.mfab)){const ch0=getMattressChoice(it,rec);if(opts.msize&&mattressSortedSizes(rec).indexOf(opts.msize)>=0){ch0.size=opts.msize;const fabs0=mattressFabricsForSize(rec,ch0.size);if(opts.mfab&&fabs0.indexOf(opts.mfab)>=0)ch0.ftype=opts.mfab;else if(fabs0.indexOf(ch0.ftype)<0)ch0.ftype=fabs0[0];}}
const ch=getMattressChoice(it,rec);const sizes=mattressSortedSizes(rec);const fabs=mattressFabricsForSize(rec,ch.size);const cur=findMattressVariant(rec,ch.size,ch.ftype);const curQty=mattressVariantQty(cur);const stockLoaded=(typeof STOCK!=='undefined'&&STOCK&&STOCK.loaded);const inStock=curQty>0;const sizeChips=sizes.map((s,i)=>{const st=mattressSizeInStock(rec,s);const on=(s===ch.size)?' on':'';return'<button type="button" class="mOptChip'+on+'" onclick="selectMattressSize('+it.id+','+i+')"><span class="mOptDot'+(st?' in':'')+'"></span>'+esc(s)+'</button>';}).join('');const fabChips=fabs.map((f,i)=>{const fv=findMattressVariant(rec,ch.size,f);const st=mattressVariantInStock(fv);const on=(f===ch.ftype)?' on':'';const lbl=(((fv&&fv.fabric)?fv.fabric+' ':'')+f).trim();return'<button type="button" class="mOptChip'+on+'" onclick="selectMattressFabric('+it.id+','+i+')"><span class="mOptDot'+(st?' in':'')+'"></span>'+esc(lbl)+'</button>';}).join('');const statusHtml=!stockLoaded?'<span class="mOptStatus">Остатки не загружены</span>':(inStock?('<span class="mOptStatus in">\u2713 В наличии — '+curQty+' шт.</span>'):'<span class="mOptStatus out">Под заказ</span>');const giftKind=(stockLoaded&&cur)?mattressGiftActive(cur):'';const giftHtml=giftKind?('<span class="mGiftBadge">Подарок</span><span class="mGiftText">'+(giftKind==='+Подушка'?'Подушка':'Защитный чехол')+' в подарок!</span>'):'';if(photoBadge)photoBadge.style.display=giftKind?'':'none';const vk=cur?mattressVkMessage(it,cur):'';box.innerHTML='<div class="mOptBlock">'
+'<div class="mOptLabel">Размер, см</div><div class="mOptSizeGrid">'+sizeChips+'</div>'
+'<div class="mOptLabel">Ткань</div><div class="mOptChips">'+fabChips+'</div>'
+'<div class="mOptSummary">'+statusHtml+giftHtml+'</div>'
+'</div>';box.style.display='';const pri=document.getElementById('mPri');if(pri&&cur)pri.innerHTML=cur.price===null?'Цена по запросу':mattressPricePairHtml(rub(cur.price),mattressRegularPrice(cur));try{const _mb=document.getElementById('mStock');if(_mb){if(!stockLoaded){_mb.style.display='none';}
else{_mb.className=inStock?'m-stock ok':'m-stock none';_mb.textContent=inStock?('\u2713 В наличии — '+curQty+' шт.'):'Под заказ';_mb.style.display='inline-flex';}}}catch(_){}
try{renderMattressAttrs(it,cur,rec);}catch(_){}}
let GIZ_CHOICE={};function applyGizUrlPreselect(it){const p=window.__GIZ_URL_PRE__;if(!p||!it||String(it.id)!==p.id)return;const gz=getGizBeds(it);if(!gz)return;const v=p.gv?gizVariant(gz,p.gv):gizVariant(gz,((gz.cards||{})[String(it.id)]||{}).baseKey);if(v&&String(v.card)===String(it.id)){const ad={};const grpSeen={};String(p.ga||'').split(',').forEach(k=>{const a=k&&(gz.addons||[]).find(x=>x.key===k);if(!a)return;if(a.grp){if(grpSeen[a.grp])return;grpSeen[a.grp]=1;}
ad[k]=true;});GIZ_CHOICE[gz.mu]={key:v.key,addons:ad};}
window.__GIZ_URL_PRE__=null;}
function applyGizFilterPreselect(it){const p=window.__GIZ_FILTER_PRE__;if(!p||!it||String(it.id)!==p.id)return;if(window.__GIZ_URL_PRE__){window.__GIZ_FILTER_PRE__=null;return;}
const gz=getGizBeds(it);if(!gz)return;if(window.__GIZ_PRESELECT__&&window.__GIZ_PRESELECT__.mu===gz.mu){window.__GIZ_FILTER_PRE__=null;return;}
const ctx=(typeof gizFilterContext==='function')?gizFilterContext(it):null;if(ctx){const st=gizStateOf(it,gz);if(p.tile||!(st&&ctx.matched.some(function(v){return v.key===st.key;}))){GIZ_CHOICE[gz.mu]={key:ctx.best.key,addons:(st&&st.addons)||{}};}}
window.__GIZ_FILTER_PRE__=null;}
function applyBedPreselect(it){const p=window.__BED_PRESELECT__;if(!p||!it||String(it.id)!==p.id)return;const rec=(typeof getBedOptions==='function')?getBedOptions(it):null;if(!rec)return;try{delete BED_OPTION_CHOICE[bedStateKey(it.id)];let st=getBedChoiceState(it);if(p.bb&&rec.choices&&rec.choices[p.bb])st=bedApplyBaseChoice(rec,st,p.bb);String(p.ba||'').split(',').forEach(f=>{if(f==='pm'||f==='led'||f==='box')st=bedApplyAddon(rec,st,f,true);});saveBedChoiceState(it.id,st);}catch(_){}
window.__BED_PRESELECT__=null;}
function getGizBeds(it){if(!it||!window.__GIZ_BEDS__)return null;const mu=String(it.mu||'').toLowerCase();const id=String(it.id);const ok=r=>(r&&r.cards&&r.cards[id]&&Array.isArray(r.variants)&&r.variants.length)?r:null;return ok(window.__GIZ_BEDS__['id:'+id])||ok(mu&&window.__GIZ_BEDS__[mu]);}
function gizVariant(rec,key){return(rec.variants||[]).find(v=>v.key===key)||null;}
function gizStateOf(it,rec){const id=String(it.id);let st=GIZ_CHOICE[rec.mu];if(!st){const pre=window.__GIZ_PRESELECT__;if(pre&&pre.mu===rec.mu&&String(pre.targetId)===id&&gizVariant(rec,pre.key)){st={key:pre.key,addons:Object.assign({},pre.addons||{})};}else{st={key:(rec.cards[id]&&rec.cards[id].baseKey)||(rec.variants[0]&&rec.variants[0].key),addons:{}};}
GIZ_CHOICE[rec.mu]=st;}
if(window.__GIZ_PRESELECT__&&window.__GIZ_PRESELECT__.mu===rec.mu)window.__GIZ_PRESELECT__=null;const bk=rec.cards[id]&&rec.cards[id].baseKey;const fallbackKey=(bk&&gizVariant(rec,bk))?bk:((rec.variants.find(v=>String(v.card)===id)||rec.variants[0]).key);if(!gizVariant(rec,st.key))st.key=fallbackKey;const vv=gizVariant(rec,st.key);if(vv&&String(vv.card)!==id)st.key=fallbackKey;return st;}
function gizSizeFilterMatchVariants(it,opts){const gz=(typeof getGizBeds==='function')?getGizBeds(it):null;if(!gz)return null;opts=opts||{};const useRange=opts.excludeRange!=='w';const useFacet=!(opts.excludeAttr&&opts.excludeAttr==='Ширина спального места');const vals=(S.attrs&&S.attrs['Ширина спального места'])||[];return gz.variants.filter(function(v){if(String(v.card)!==String(it.id))return false;if(useRange){if(S.wMin!==''&&!(Number(v.w)>=+S.wMin))return false;if(S.wMax!==''&&!(Number(v.w)<=+S.wMax))return false;}
if(useFacet&&vals.length&&vals.indexOf(String(v.w))<0)return false;
const types=S.attrs['Тип кровати']||[];if(types.length&&opts.excludeAttr!=='Тип кровати'&&gizSizeFilterActive()&&bedPlainType(it)&&!types.some(function(x){return x.toLowerCase()===gizBedTypeWord(Number(v.w)||0);}))return false;
if(S.cat==='Кровати'&&(S.kbLengthMin||S.kbLengthMax||S.kbBodyMin||S.kbBodyMax||S.dMin||S.dMax)){const x=gizPatchedItem(it,v);if(!bedRange(x.w,'bodyWidth',opts)||!bedRange(bedBodyLength(x),'d',opts)||!bedRange(x.a?.['Длина спального места'],'sleepLength',opts))return false;}return true;});}
function gizSizeFilterActive(){if(typeof S==='undefined'||!S||S.cat!=='Кровати')return false;return !!(S.kbBodyMin||S.kbBodyMax||S.kbLengthMin||S.kbLengthMax||S.dMin||S.dMax)||S.wMin!==''||S.wMax!==''||!!((S.attrs['Ширина спального места']||[]).length);}
function gizQuerySizes(){if(typeof S==='undefined'||!S||!S.q)return null;let q=String(S.q);const out=[];const add=function(v){if(Number.isFinite(v)&&v>=80&&v<=180&&out.indexOf(v)<0)out.push(v);};q=q.replace(/(\d{2,3})\s*[x\u00d7\u0445]\s*(\d{2,3})/gi,function(_m,w){add(Number(w));return' ';});q.split(/[^0-9]+/).forEach(function(t){add(Number(t));});return out.length?out:null;}
function gizContextActive(){return gizSizeFilterActive()||!!gizQuerySizes()||!!bedQueryPairs(S.q).length||!!bedQueryTypes(S.q).length;}
function gizFilterContext(it){const filterOn=gizSizeFilterActive();const qSizes=gizQuerySizes(),bed=it.c==='Кровати',pairs=bed?bedQueryPairs(S.q):[],types=bed?bedQueryTypes(S.q):[];if(!filterOn&&!qSizes&&!pairs.length&&!types.length)return null;let matched=gizSizeFilterMatchVariants(it,null);if(!matched||!matched.length)return null;if(qSizes||pairs.length||types.length){const sub=matched.filter(function(v){const l=Number(String(v.size).split(/[^0-9]+/)[1]);return(pairs.length?pairs.some(function(x){return x[0]===Number(v.w)&&x[1]===l;}):!qSizes||qSizes.indexOf(Number(v.w))>=0)&&(!types.length||types.includes(gizBedTypeWord(Number(v.w))));});if(sub.length)matched=sub;else if(!filterOn)return null;}
const ms=matched.slice().sort(function(x,y){return((Number(x.price)||0)-(Number(y.price)||0))||(x.w-y.w);});const best=ms[0];const approx=ms.some(function(v){return(Number(v.price)||0)!==(Number(best.price)||0);});return{matched:matched,best:best,price:Number(best.price)||0,approx:approx};}
function gizPriceOf(rec,st){const v=gizVariant(rec,st.key);if(!v)return 0;let p=Number(v.price)||0;(rec.addons||[]).forEach(a=>{if(st.addons&&st.addons[a.key])p+=Number(a.price)||0;});return p;}
function gizSummaryText(rec,st){const v=gizVariant(rec,st.key);if(!v)return'';let s=v.sum?v.sum:(v.size+', '+(v.pm?'с подъёмным механизмом':'без подъёмного механизма'));if(!v.sum&&v.exec)s+=', '+v.exec;(rec.addons||[]).forEach(a=>{if(st.addons&&st.addons[a.key]){const l=String(a.label);s+=' + '+(v.sum?l.charAt(0).toLowerCase()+l.slice(1):l.toLowerCase());}});return s;}
function gizBedTypeWord(w){return w<120?'односпальная':(w<140?'полуторная':'двуспальная');}
function gizTitleFor(it,v){let t=String((it&&it.t)||'');if(String(it&&it.id)==='8517009605'&&v&&v.size)return t.replace(/160[хx×]200/i,v.size);if(v&&v.title&&String(v.card)===String(it&&it.id))return v.title;if(!v||!v.size)return t;if(!/\d{2,3}\s*[\u00d7\u0445x]\s*\d{2,3}/.test(t))return t;t=t.replace(/\d{2,3}\s*[\u00d7\u0445x]\s*\d{2,3}/,v.size);const word=gizBedTypeWord(Number(v.w)||0);t=t.replace(/односпальная|полуторная|двуспальная/i,function(m){return m.charAt(0)===m.charAt(0).toUpperCase()?word.charAt(0).toUpperCase()+word.slice(1):word;});return t;}
function gizPatchedItem(it,v){if(!it||!v)return it;const clone=Object.assign({},it,{a:Object.assign({},it.a||{})});clone.t=gizTitleFor(it,v);if(v.ta){Object.keys(v.ta).forEach(k=>{if(v.ta[k]===null)delete clone.a[k];else clone.a[k]=v.ta[k];});if(v.nodims){delete clone.w;delete clone.d;delete clone.a['Ширина'];delete clone.a['Глубина'];}
if(v.nocw){delete clone.w;delete clone.a['Ширина'];}
if(v.noh){delete clone.h;delete clone.a['Высота'];}
if(Number(v.cd)>0){clone.d=Number(v.cd);if(clone.a['Глубина']!==undefined)clone.a['Глубина']=String(v.cd);}
if(Number(v.ch)>0){clone.h=Number(v.ch);if(clone.a['Высота']!==undefined)clone.a['Высота']=String(v.ch);}
if(Number(v.cw)>0){clone.w=Number(v.cw);if(clone.a['Ширина']!==undefined)clone.a['Ширина']=String(v.cw);}
return clone;}
clone.a['Ширина спального места']=String(v.w);clone.a['Длина спального места']=String(v.l);clone.a['Наличие подъемного механизма']=v.pm?'Есть':'Нет';{const parts=String(clone.a['Что есть у кровати']||'').split('|').map(x=>x.trim()).filter(x=>x&&x.toLowerCase()!=='короб для белья');if(v.pm)parts.push('Короб для белья');if(parts.length)clone.a['Что есть у кровати']=parts.join(' | ');else delete clone.a['Что есть у кровати'];}
if(v.exec)clone.a['Исполнение']=v.exec;else delete clone.a['Исполнение'];const baseSm=Number(String((it.a&&it.a['Ширина спального места'])||'').replace(',','.'));const baseW=Number(it.w);const delta=baseW-baseSm;if(Number.isFinite(baseSm)&&Number.isFinite(baseW)&&Number.isFinite(delta)&&delta>=0&&baseSm>0){const newW=Number(v.w)+delta;clone.w=newW;if(clone.a['Ширина']!==undefined)clone.a['Ширина']=String(newW);}
return clone;}
function gizPatchedWithAddons(it,rec,st){const v=gizVariant(rec,st.key);if(!v)return it;const c=gizPatchedItem(it,v);(rec.addons||[]).forEach(a=>{if(a.ta&&st.addons&&st.addons[a.key]){if(c===it)return;Object.keys(a.ta).forEach(k=>{c.a[k]=a.ta[k];});}});if(c!==it){const dw=(rec.addons||[]).reduce((t,a)=>t+((st.addons&&st.addons[a.key]&&Number(a.dw))||0),0);if(dw&&Number(c.w)>0){c.w=Number(c.w)+dw;if(c.a['Ширина']!==undefined)c.a['Ширина']=String(c.w);}}
return c;}
function getGizBedMessageInfo(it){const rec=getGizBeds(it);if(!rec)return null;const st=gizStateOf(it,rec);const price=gizPriceOf(rec,st);if(!price)return null;return{price:price,lines:['• Комплектация: '+gizSummaryText(rec,st)]};}
function mModelDDRoom(dd,open){try{const list=dd&&dd.querySelector('.mModelDD-list');if(!list)return;list.classList.remove('up');list.style.maxHeight='';if(!open)return;const btn=dd.querySelector('.mModelDD-btn').getBoundingClientRect();let top=0,bottom=window.innerHeight;for(let e=dd.parentElement;e&&e!==document.body;e=e.parentElement){const cs=getComputedStyle(e);if(/(hidden|auto|scroll|clip)/.test(cs.overflowY+cs.overflow)){const r=e.getBoundingClientRect();top=Math.max(top,r.top);bottom=Math.min(bottom,r.bottom);}}
try{const fx=document.elementsFromPoint(window.innerWidth/2,window.innerHeight-4).find(e=>getComputedStyle(e).position==='fixed'&&!dd.contains(e)&&e.getBoundingClientRect().height<window.innerHeight/3);if(fx)bottom=Math.min(bottom,fx.getBoundingClientRect().top);}catch(_){}
const gap=10,need=list.scrollHeight;const below=bottom-btn.bottom-gap,above=btn.top-top-gap;const up=need>below&&above>below;list.classList.toggle('up',up);list.style.maxHeight=Math.max(140,Math.floor(up?above:below))+'px';const on=list.querySelector('.mModelDD-opt.on');if(on)list.scrollTop=Math.max(0,on.offsetTop-(list.clientHeight-on.offsetHeight)/2);}catch(_){}}
function placeGizTools(box,tools,forIt){const _cur=forIt||window.__CUR_ITEM__;const _multi=document.getElementById('mMulti');const _secC=document.getElementById('mMultiColors');if(_cur&&(_cur.c==='Диваны'||_cur.sheet==='Диваны')&&_multi&&_secC&&_secC.parentElement===_multi){if(tools.nextElementSibling!==_secC)_multi.insertBefore(tools,_secC);if(tools.innerHTML.trim())_multi.style.display='';tools.classList.remove('bedOptTools-inline');tools.classList.add('gizTools');return;}
const mob=window.matchMedia&&window.matchMedia('(max-width:860px)').matches;if(mob){if(box&&box.parentElement&&tools.nextElementSibling!==box){box.parentElement.insertBefore(tools,box);}}else{const multi=document.getElementById('mMulti');if(multi&&multi.parentElement&&tools.previousElementSibling!==multi){multi.insertAdjacentElement('afterend',tools);}}
tools.classList.remove('bedOptTools-inline');tools.classList.add('gizTools');}
function syncGizToolsPlacement(){try{const it=window.__CUR_ITEM__;const ov=document.getElementById('mOv');if(!it||!ov||!ov.classList.contains('open'))return;const _isKb=!!(window.koronaBed&&window.koronaBed.has(it));if(!_isKb&&(typeof getGizBeds!=='function'||!getGizBeds(it)))return;const box=document.getElementById('mBedOptions');const tools=document.getElementById('mBedOptionTools');if(tools)placeGizTools(box,tools);}catch(_){}}
function gizSz(v){return String(v&&v.sz!=null?v.sz:(v?v.w:''));}
function renderGizBedOptions(it){const box=document.getElementById('mBedOptions');if(!box)return false;const rec=getGizBeds(it);if(!rec)return false;const tools=document.getElementById('mBedOptionTools');const st=gizStateOf(it,rec);const cur=gizVariant(rec,st.key);if(!cur){box.style.display='none';box.innerHTML='';if(tools){tools.style.display='none';tools.innerHTML='';}return true;}
if(rec.variants.length<2&&!(rec.addons||[]).length&&!gizLinkRows(rec).length){box.style.display='none';box.innerHTML='';if(tools){tools.style.display='none';tools.innerHTML='';}return true;}
if(tools)placeGizTools(box,tools,it);const sizes=[];const seen=new Set();rec.variants.forEach(v=>{const k=gizSz(v);if((v.sz||v.w)&&!seen.has(k)){seen.add(k);sizes.push({k:k,w:v.w,size:v.size});}});if(!rec.variants.some(v=>v.sz))sizes.sort((x,y)=>x.w-y.w);const hasBothPm=rec.kind!=='sofa'&&rec.variants.some(v=>v.pm)&&rec.variants.some(v=>!v.pm);const curOpt=cur.opt||'';const optsHere=[];rec.variants.forEach(v=>{if(gizSz(v)===gizSz(cur)&&v.pm===cur.pm&&(v.opt||'')&&optsHere.indexOf(v.opt)<0)optsHere.push(v.opt);});const execsHere=rec.variants.filter(v=>gizSz(v)===gizSz(cur)&&v.pm===cur.pm&&(v.opt||'')===curOpt);const html=[];html.push('<div class="gizTools-h">'+esc(rec.head||'Размер и исполнение')+'</div>');if(rec.plates&&sizes.length>1)html.push(gizPlateRow(rec.sizeLabel||'Размер',sizes.map(s=>{const same=rec.variants.filter(v=>gizSz(v)===s.k);const vv=same.find(v=>(v.opt||'')===(cur.opt||'')&&v.exec===cur.exec)||same[0];return{on:s.k===gizSz(cur),gw:'size',gv:s.k,name:s.size,hint:vv&&vv.unf?'в разложенном '+vv.unf+' см':'',price:vv?gizPriceOf(rec,{key:vv.key,addons:st.addons}):0};})));else if(sizes.length>(rec.keepMulti?1:0))html.push('<div class="gizRow"><div class="gizLbl">'+esc(rec.sizeLabel||'Спальное место')+'</div><div class="gizBtns">'+sizes.map(s=>'<button type="button" class="gizBtn'+(s.k===gizSz(cur)?' on':'')+'" data-gw="size" data-gv="'+esc(s.k)+'">'+esc(s.size)+'</button>').join('')+'</div></div>');const rubP=n=>'+'+Number(n).toLocaleString('ru-RU')+' \u20bd';const plusOf=(v,list)=>{const m=Math.min.apply(null,list.map(x=>Number(x.price)||0));const d=(Number(v.price)||0)-m;return d>0?'<span class="gizPlus">'+rubP(d)+'</span>':'';};const adOn=a=>!!(st.addons&&st.addons[a.key]);const grpAddons={};const grpOrder=[];(rec.addons||[]).forEach(a=>{if(!a.grp)return;if(!grpAddons[a.grp]){grpAddons[a.grp]=[];grpOrder.push(a.grp);}grpAddons[a.grp].push(a);});const rowGrp=lr=>(lr.items.find(x=>x.grp)||{}).grp||'';const linkGrps=gizLinkRows(rec).map(rowGrp).filter(Boolean);gizLinkRows(rec).forEach((lr,r)=>{const rubA=n=>Number(n).toLocaleString('ru-RU')+' \u20bd';const curTotal=gizPriceOf(rec,st);const linkGrp=rowGrp(lr);const grpSum=(rec.addons||[]).filter(a=>a.grp===linkGrp&&adOn(a)).reduce((t,a)=>t+(Number(a.price)||0),0);html.push('<div class="gizRow"><div class="gizLbl">'+esc(lr.row||'Модель')+'</div><div class="gizPlates">'
+lr.items.map((li,i)=>{let on=false,price=0;if(li.t==='base'){on=!(rec.addons||[]).some(a=>a.grp===linkGrp&&adOn(a));price=curTotal-grpSum;}
else if(li.t==='addon'){const a=(rec.addons||[]).find(x=>x.key===li.key);on=!!(a&&adOn(a));price=curTotal-grpSum+(a?Number(a.price)||0:0);}
else if(li.t==='self'){on=true;price=curTotal;}
else if(li.t==='link'){price=gizLinkTarget(rec,st,li).price;}
return'<button type="button" class="gizPlate'+(on?' on':'')+'" data-gw="lnk" data-gv="'+(r?r+':':'') +i+'">'+amikThumb(it,li)+'<b>'+esc(li.label)+'</b>'
+(li.hint?'<span>'+esc(li.hint)+'</span>':'')+(price?'<em>'+rubA(price)+'</em>':'')+'</button>';}).join('')+'</div></div>');});grpOrder.filter(g=>grpAddons[g][0].ui==='plate'&&linkGrps.indexOf(g)<0).forEach(g=>{const list=grpAddons[g];const none=!list.some(adOn);const a0=list[0];html.push('<div class="gizRow"><div class="gizLbl">'+esc(a0.row||'Модель')+'</div><div class="gizPlates">'
+'<button type="button" class="gizPlate'+(none?' on':'')+'" data-gw="addon-off" data-gv="'+esc(g)+'"><b>'+esc(a0.off||'Без')+'</b>'+(a0.offHint?'<span>'+esc(a0.offHint)+'</span>':'')+'</button>'
+list.map(a=>'<button type="button" class="gizPlate'+(adOn(a)?' on':'')+'" data-gw="addon" data-gv="'+esc(a.key)+'"><b>'+esc(a.on||a.label)+'</b>'+(a.hint?'<span>'+esc(a.hint)+'</span>':'')+'<em>'+rubP(a.price)+'</em></button>').join('')
+'</div></div>');});if(optsHere.length>1&&rec.plates){html.push(gizPlateRow(rec.optLabel||'Вариант',optsHere.map(o=>{const same=rec.variants.filter(v=>gizSz(v)===gizSz(cur)&&v.pm===cur.pm&&v.opt===o);const vv=same.find(v=>v.exec===cur.exec)||same[0];return{on:o===curOpt,gw:'opt',gv:o,name:o,price:vv?gizPriceOf(rec,{key:vv.key,addons:st.addons}):0};})));}else if(optsHere.length>1){html.push('<div class="gizRow"><div class="gizLbl">'+esc(rec.optLabel||'Вариант')+'</div><div class="gizBtns">'+optsHere.map(o=>{const vo=rec.variants.filter(v=>gizSz(v)===gizSz(cur)&&v.pm===cur.pm&&v.exec===cur.exec);const vv=vo.find(v=>v.opt===o);return'<button type="button" class="gizBtn'+(o===curOpt?' on':'')+'" data-gw="opt" data-gv="'+esc(o)+'">'+esc(o)+(vv?plusOf(vv,vo):'')+'</button>';}).join('')+'</div></div>');}
if(hasBothPm){const pmAvail=rec.variants.some(v=>gizSz(v)===gizSz(cur)&&v.pm);const noAvail=rec.variants.some(v=>gizSz(v)===gizSz(cur)&&!v.pm);html.push('<div class="gizRow"><div class="gizLbl">Подъёмный механизм</div><div class="gizBtns">'
+'<button type="button" class="gizBtn'+(cur.pm?' on':'')+(pmAvail?'':' off')+'" '+(pmAvail?'data-gw="pm" data-gv="1"':'disabled')+'>С подъёмником</button>'
+'<button type="button" class="gizBtn'+(!cur.pm?' on':'')+(noAvail?'':' off')+'" '+(noAvail?'data-gw="pm" data-gv="0"':'disabled')+'>Без подъёмника</button>'
+'</div></div>');}
const execLbl=esc(rec.execLabel||'Исполнение');if(execsHere.length>1&&rec.plates){html.push(gizPlateRow(rec.execLabel||'Исполнение',execsHere.map(v=>({on:v.key===st.key,gw:'key',gv:v.key,name:v.execShort||v.exec,price:gizPriceOf(rec,{key:v.key,addons:st.addons})}))));}else if(execsHere.length>1){html.push('<div class="gizRow"><div class="gizLbl">'+execLbl+'</div><div class="gizBtns">'+execsHere.map(v=>'<button type="button" class="gizBtn'+(v.key===st.key?' on':'')+'" data-gw="key" data-gv="'+esc(v.key)+'">'+esc(v.execShort||v.exec||'стандарт')
+(/\(стандарт\)/i.test(v.exec||'')?'<span class="gizHint">стандарт</span>':'')+plusOf(v,execsHere)+'</button>').join('')+'</div></div>');}else if(cur.exec&&!rec.keepMulti){html.push('<div class="gizRow"><div class="gizLbl">'+execLbl+'</div><div class="gizExecNote">'+esc(cur.execShort||cur.exec)+'</div></div>');}
grpOrder.filter(g=>grpAddons[g][0].ui!=='plate').forEach(g=>{const list=grpAddons[g];const none=!list.some(adOn);const a0=list[0];html.push('<div class="gizRow"><div class="gizLbl">'+esc(a0.row||'Дополнительно')+'</div><div class="gizBtns">'
+'<button type="button" class="gizBtn'+(none?' on':'')+'" data-gw="addon-off" data-gv="'+esc(g)+'">'+esc(a0.off||'Без')+(a0.offHint?'<span class="gizHint">'+esc(a0.offHint)+'</span>':'')+'</button>'
+list.map(a=>'<button type="button" class="gizBtn'+(adOn(a)?' on':'')+'" data-gw="addon" data-gv="'+esc(a.key)+'">'+esc(a.on||a.label)+'<span class="gizPlus">'+rubP(a.price)+'</span></button>').join('')
+'</div></div>');});const checks=(rec.addons||[]).filter(a=>!a.grp&&a.ui==='check');if(checks.length){const onlyChecks=html.length===1;html.push('<div class="gizRow">'+(onlyChecks?'':'<div class="gizLbl">Дополнительно</div>')
+'<div class="gizAdds'+(checks.length<2?' one':'')+'">'+checks.map(a=>'<label class="gizAdd'+(adOn(a)?' on':'')+'"><input type="checkbox" '+(adOn(a)?'checked':'')+' data-ga="'+esc(a.key)+'">'
+'<span class="gizAddL"><span class="gizAddBox"></span></span><span class="gizAddTxt"><b>'+esc(a.on||a.label)+'</b>'
+(a.note?(a.info?'<button type="button" class="gizNote" data-gi="'+esc(a.key)+'" title="'+esc(a.info)+'">'+esc(a.note)+'</button>':'<span>'+esc(a.note)+'</span>'):'')+'</span>'
+'<em>+'+Number(a.price).toLocaleString('ru-RU')+' \u20bd</em></label>').join('')+'</div></div>');}
(rec.addons||[]).filter(a=>!a.grp&&a.ui!=='check').forEach(a=>{const on=!!(st.addons&&st.addons[a.key]);html.push('<label class="bedOpt-check"><input type="checkbox" '+(on?'checked':'')+' data-ga="'+esc(a.key)+'"> <span class="bedOpt-check-body"><span class="bedOpt-check-line">'+esc(a.label)+' <b>+'+Number(a.price).toLocaleString('ru-RU')+' \u20bd</b></span></span></label>');});if(tools){tools.innerHTML=html.join('');tools.style.display='flex';
if(it.c==='Диваны' && it.f==='Гизмаркет')window.bedPreviewOptions.gizSofaPanel(it,rec,tools,st,cur);
if(it.c==='Диваны' && it.f==='Османи')window.bedPreviewOptions.osPanel(it,rec,tools,st,cur);
if(it.c==='Диваны' && it.f==='Амик') window.bedPreviewOptions.amikPanel(it,rec,tools,st,cur);
if(it.c==='Кровати' && ['Гизмаркет','Османи'].includes(it.f)){
  window.bedPreviewOptions.renderVariantOptions(it,rec,tools,st,cur);
}
tools.onclick=function(e){const more=e.target.closest('[data-gmore]');if(more){const row=more.closest('.gizRow');if(row)row.classList.remove('gizFold');more.remove();return;}
const inf=e.target.closest('[data-gi]');if(inf){e.preventDefault();e.stopPropagation();const a=(rec.addons||[]).find(x=>x.key===inf.dataset.gi);if(a&&typeof favOpenInfo==='function')favOpenInfo(a.on||a.label,'<div>'+esc(a.info||'')+'</div>');return;}
const b=e.target.closest('[data-gw]');if(!b||b.disabled)return;gizPick(String(it.id),b.dataset.gw,b.dataset.gv);};tools.onchange=function(e){const c=e.target.closest('[data-ga]');if(c)gizPick(String(it.id),'addon',c.dataset.ga);};}
box.style.display='none';box.innerHTML='';box.onclick=null;box.onchange=null;const pri=document.getElementById('mPri');if(pri)pri.textContent=gizPriceOf(rec,st).toLocaleString('ru-RU')+' \u20bd';try{const tEl=document.getElementById('mTit');if(tEl)tEl.textContent=gizTitleFor(it,cur);if(String(it.id)==='8517009605'&&tEl&&document.getElementById('mOv').classList.contains('open'))document.title=seoItemTitle(gizPatchedItem(it,cur));}catch(_){}
try{renderModalAttrs(gizPatchedWithAddons(it,rec,st));}catch(_){}
return true;}
function gizPlateRow(label,items){const rubF=n=>Number(n).toLocaleString('ru-RU')+' ₽';const many=items.length>5,hideFrom=4,onIdx=items.findIndex(x=>x.on),open=!many||onIdx>=hideFrom;return'<div class="gizRow'+(many&&!open?' gizFold':'')+'"><div class="gizLbl">'+esc(label)+'</div><div class="gizPlates">'
+items.map((x,i)=>'<button type="button" class="gizPlate'+(x.on?' on':'')+(many&&i>=hideFrom?' gizExtra':'')+'" data-gw="'+x.gw+'" data-gv="'+esc(x.gv)+'"><b>'+esc(x.name)+'</b>'
+(x.hint?'<span>'+esc(x.hint)+'</span>':'')+(x.price?'<em>'+rubF(x.price)+'</em>':'')+'</button>').join('')
+(many&&!open?'<button type="button" class="gizMore" data-gmore="1">Ещё '+(items.length-hideFrom)+'</button>':'')
+'</div></div>';}
function gizLinkRows(rec){return rec.linkRows||(rec.linkRow?[rec.linkRow]:[]);}
function gizLinkTarget(rec,st,li){const trec=window.__GIZ_BEDS__&&window.__GIZ_BEDS__['id:'+li.card];if(!trec)return{price:0};const tkey=(li.map||{})[st.key]||((trec.cards[String(li.card)]||{}).baseKey);const tv=gizVariant(trec,tkey);const ad={};(li.addons||[]).forEach(k=>{ad[k]=true;});Object.keys(st.addons||{}).forEach(k=>{const a=(trec.addons||[]).find(x=>x.key===k);if(st.addons[k]&&a&&!(a.grp&&Object.keys(ad).some(o=>((trec.addons||[]).find(x=>x.key===o)||{}).grp===a.grp)))ad[k]=true;});const price=tv?gizPriceOf(trec,{key:tv.key,addons:ad}):0;return{trec:trec,key:tv?tv.key:'',addons:ad,price:price};}
window.gizPick=function(id,what,val){window.__attrFlashOnce=true;const it=findItemById(id);if(!it)return;const rec=getGizBeds(it);if(!rec)return;const st=gizStateOf(it,rec);const cur=gizVariant(rec,st.key)||rec.variants[0];let target=null;if(what==='lnk'){const rc=String(val).split(':'),lr=gizLinkRows(rec)[rc.length>1?Number(rc[0]):0];const li=lr&&lr.items[Number(rc[rc.length-1])];if(!li||li.t==='self')return;if(li.t==='base'||li.t==='addon'){const lg=(lr.items.find(x=>x.grp)||{}).grp||'';st.addons=st.addons||{};(rec.addons||[]).forEach(a=>{if(a.grp===lg)delete st.addons[a.key];});if(li.t==='addon')st.addons[li.key]=true;renderGizBedOptions(it);favSyncVariantUrl(it.id);return;}
const tg=gizLinkTarget(rec,st,li);if(!tg.trec||!tg.key)return;GIZ_CHOICE[tg.trec.mu]={key:tg.key,addons:tg.addons};window.__TAB_REPLACE__=true;navOpen(String(li.card));return;}
if(what==='addon'){st.addons=st.addons||{};const ad=(rec.addons||[]).find(a=>a.key===val);if(ad&&ad.grp){(rec.addons||[]).forEach(a=>{if(a.grp===ad.grp&&a.key!==val)delete st.addons[a.key];});st.addons[val]=true;}else st.addons[val]=!st.addons[val];target=cur;}else if(what==='addon-off'){st.addons=st.addons||{};(rec.addons||[]).forEach(a=>{if(a.grp===String(val))delete st.addons[a.key];});target=cur;}else if(what==='size'){const w=String(val);const co=cur.opt||'';target=rec.variants.find(v=>gizSz(v)===w&&v.pm===cur.pm&&(v.opt||'')===co&&v.exec===cur.exec)||rec.variants.find(v=>gizSz(v)===w&&v.pm===cur.pm&&(v.opt||'')===co)||rec.variants.find(v=>gizSz(v)===w&&v.pm===cur.pm&&v.exec===cur.exec)||rec.variants.find(v=>gizSz(v)===w&&v.pm===cur.pm)||rec.variants.find(v=>gizSz(v)===w);}else if(what==='opt'){const o=String(val);target=rec.variants.find(v=>gizSz(v)===gizSz(cur)&&v.pm===cur.pm&&v.opt===o&&v.exec===cur.exec)||rec.variants.find(v=>gizSz(v)===gizSz(cur)&&v.pm===cur.pm&&v.opt===o)||rec.variants.find(v=>v.opt===o);}else if(what==='pm'){const pm=!!Number(val);target=rec.variants.find(v=>gizSz(v)===gizSz(cur)&&v.pm===pm&&(v.opt||'')===(cur.opt||'')&&v.exec===cur.exec)||rec.variants.find(v=>gizSz(v)===gizSz(cur)&&v.pm===pm&&v.exec===cur.exec)||rec.variants.find(v=>gizSz(v)===gizSz(cur)&&v.pm===pm)||rec.variants.find(v=>v.pm===pm);}else if(what==='key'){target=gizVariant(rec,String(val));}
if(!target)return;st.key=target.key;if(String(target.card)!==String(it.id)){window.__GIZ_PRESELECT__={mu:rec.mu,targetId:String(target.card),key:target.key,addons:Object.assign({},st.addons||{})};navOpen(String(target.card));return;}
renderGizBedOptions(it);favSyncVariantUrl(it.id);};function renderBedOptions(it){if(window.koronaBed&&window.koronaBed.render(it))return;if(typeof getGizBeds==='function'&&getGizBeds(it)){renderGizBedOptions(it);return;}
const box=document.getElementById('mBedOptions');const tools=document.getElementById('mBedOptionTools');if(tools)tools.classList.remove('gizTools');if(!box)return;const rec=getBedOptions(it);if(!rec||!rec.showOptions||isFixedPlankBed(rec,it)){box.style.display='none';box.innerHTML='';if(tools){tools.style.display='none';tools.innerHTML='';}
return;}
renderBedOptionTools(it);box.style.display='none';box.innerHTML='';updateBedOptionSelection(it);}
function getBedOptionMessageInfo(it){const kb=window.koronaBed&&window.koronaBed.message(it);if(kb)return kb;const rec=getBedOptions(it);if(!rec)return null;const variant=getBedSelectedVariant(it)||(rec.choices&&rec.choices.base);if(!variant)return null;const label=bedOptionCustomerLabel(rec,variant);return{price:Number(variant.price||rec.basePrice||it.p||0),lines:['• Размер спального места: '+(rec.sleepLabel||(rec.size?(rec.size+'×200'):'—')),'• Комплектация: '+label].filter(Boolean)};}
function refreshBedMiniOptionViews(){try{if(window.__CUR_ITEM__)renderKitComposition(window.__CUR_ITEM__);}catch(_){}
try{if(BUILDER&&BUILDER.ownerId)renderBuilderGrid();}catch(_){}
try{renderCalcPanel();}catch(_){}}
function renderMiniBedOptionChoice(rec,key,id,it){const v=rec&&rec.choices?rec.choices[key]:null;if(!v)return'';const avail=bedOptionAvailabilityHtml(getBedVariantAvailabilityShort(it,v));return`
    <label class="bedOpt-choice" data-choice="${esc(key)}">
      <input type="radio" name="bedMiniBaseOpt" value="${esc(key)}" onchange="miniBedSetBaseChoice('${esc(id)}','${esc(key)}')">
      <span>
        <div class="bedOpt-name">${esc(v.label || v.rawLabel || key)}</div>
        <div class="bedOpt-price">${bedOptionExtraText(rec, v.price)}</div>
        <div data-bed-mini-base-avail="${esc(key)}">${avail}</div>
        ${v.hint ? `<div class="bedOpt-note">${esc(v.hint)}</div>` : ''}
      </span>
    </label>`;}
function closeMiniBedOptionPopup(){if(typeof attrsFlashReplay==='function')attrsFlashReplay();const host=document.getElementById('bedMiniPopupHost');if(host){host.classList.remove('show');host.innerHTML='';}
window.__BED_MINI_ITEM_ID__='';}
function updateMiniBedOptionPopup(){const id=String(window.__BED_MINI_ITEM_ID__||'');const it=findItemById(id);const host=document.getElementById('bedMiniPopupHost');const rec=getBedOptions(it);if(!host||!it||!rec)return;const st=getBedChoiceState(it);const combo=isComboBedRec(rec);const selected=getBedSelectedVariant(it)||(combo?rec.choices.wood:rec.choices.base);host.querySelectorAll('.bedOpt-choice').forEach(el=>el.classList.toggle('on',el.dataset.choice===st.baseKey));host.querySelectorAll('input[name="bedMiniBaseOpt"]').forEach(inp=>{inp.checked=inp.value===st.baseKey;});host.querySelectorAll('[data-bed-mini-base-avail]').forEach(el=>{const key=el.getAttribute('data-bed-mini-base-avail');const v=rec&&rec.choices?rec.choices[key]:null;el.innerHTML=v?bedOptionAvailabilityHtml(getBedVariantAvailabilityShort(it,v)):'';});host.querySelectorAll('input[data-bed-mini-addon]').forEach(inp=>{const a=inp.dataset.bedMiniAddon;inp.checked=a==='pm'?!!st.pm:(a==='led'?!!st.led:!!st.box);});if(combo){const addonsC=host.querySelector('#bedMiniOptAddons');if(addonsC)addonsC.style.display='flex';const woodNow=st.baseKey!=='metal';const pmInp=host.querySelector('input[data-bed-mini-addon="pm"]');const pmWrap=host.querySelector('[data-bed-mini-addon-wrap="pm"]');if(pmInp){pmInp.disabled=woodNow;if(woodNow)pmInp.checked=false;}
if(pmWrap){pmWrap.classList.toggle('off',woodNow);pmWrap.title=woodNow?'Доступно только с металлическим основанием':'';}
const pmEl=host.querySelector('#bedMiniAddonPmPrice');const ledEl=host.querySelector('#bedMiniAddonLedPrice');if(pmEl)pmEl.textContent=comboBedDeltaText(comboBedAddonDelta(rec,st,'pm'));if(ledEl)ledEl.textContent=comboBedDeltaText(comboBedAddonDelta(rec,st,'led'));const availFor=(addon)=>{const s2={baseKey:st.baseKey,pm:st.pm,led:st.led};if(addon==='pm'){s2.pm=true;s2.baseKey='metal';}else{s2.led=true;}
const v2=rec.choices[comboBedVariantKey(s2)];return v2?bedOptionAvailabilityHtml(getBedVariantAvailabilityShort(it,v2)):'';};const pmAvailEl=host.querySelector('#bedMiniAddonPmAvail');const ledAvailEl=host.querySelector('#bedMiniAddonLedAvail');if(pmAvailEl)pmAvailEl.innerHTML=availFor('pm');if(ledAvailEl)ledAvailEl.innerHTML=availFor('led');const totalC=host.querySelector('#bedMiniPopupTotal');if(totalC&&selected)totalC.innerHTML=`Итог: <b>${rub(selected.price)}</b>`;return;}
const canAdd=canBedBaseHaveAddons(rec,st.baseKey);const addons=host.querySelector('#bedMiniOptAddons');if(addons)addons.style.display=canAdd?'flex':'none';const addonComps=findBedAddonComponents(rec,st.baseKey);const pmPriceEl=host.querySelector('#bedMiniAddonPmPrice');const boxPriceEl=host.querySelector('#bedMiniAddonBoxPrice');if(pmPriceEl)pmPriceEl.textContent=addonComps&&addonComps.pm?('+'+rub(Number(addonComps.pm.price||0))):'';if(boxPriceEl)boxPriceEl.textContent=addonComps&&addonComps.box?('+'+rub(Number(addonComps.box.price||0))):'';const pmAvailEl=host.querySelector('#bedMiniAddonPmAvail');const boxAvailEl=host.querySelector('#bedMiniAddonBoxAvail');if(pmAvailEl)pmAvailEl.innerHTML=addonComps&&addonComps.pm?bedOptionAvailabilityHtml(getBedComponentAvailabilityShort(it,addonComps.pm)):'';if(boxAvailEl)boxAvailEl.innerHTML=addonComps&&addonComps.box?bedOptionAvailabilityHtml(getBedComponentAvailabilityShort(it,addonComps.box)):'';const boxWrap=host.querySelector('[data-bed-mini-addon-wrap="box"]');const boxInp=host.querySelector('input[data-bed-mini-addon="box"]');if(boxInp){boxInp.disabled=!st.pm;if(!st.pm)boxInp.checked=false;}
if(boxWrap){boxWrap.classList.toggle('off',!st.pm);boxWrap.title=st.pm?'':'Сначала выберите подъёмный механизм';}
const total=host.querySelector('#bedMiniPopupTotal');if(total&&selected)total.innerHTML=`Итог: <b>${rub(selected.price)}</b>`;}
function openMiniBedOptionPopup(ev,id){
 const item=findItemById(id);
 if(item&&['Велес','Микон','Миф'].includes(item.f)&&getBedOptions(item)){
 ev?.preventDefault();ev?.stopPropagation();window.bedPreviewOptions.openStandard(item,ev?.target?.closest('button')||ev?.currentTarget||document.body,true);return;}if(ev){ev.preventDefault();ev.stopPropagation();}
const it=findItemById(id);const rec=getBedOptions(it);const host=document.getElementById('bedMiniPopupHost');if(!it||!rec||!host)return;const baseKeys=getBedAllowedBaseKeys(rec);const baseHtml=baseKeys.map(k=>renderMiniBedOptionChoice(rec,k,id,it)).join('');window.__BED_MINI_ITEM_ID__=String(id||'');const comboMini=isComboBedRec(rec);const miniAddonsHtml=comboMini?`
      <div class="bedOpt-addons" id="bedMiniOptAddons" style="display:none">
        <div class="bedOpt-sub">Дополнительные опции</div>
        <div class="bedOpt-checks">
          <label class="bedOpt-check" data-bed-mini-addon-wrap="pm"><input type="checkbox" data-bed-mini-addon="pm" onchange="miniBedSetAddon('${esc(id)}','pm',this.checked)"> <span class="bedOpt-check-body"><span class="bedOpt-check-line">Подъёмный механизм <b id="bedMiniAddonPmPrice"></b></span><span id="bedMiniAddonPmAvail"></span></span></label>
          <label class="bedOpt-check" data-bed-mini-addon-wrap="led"><input type="checkbox" data-bed-mini-addon="led" onchange="miniBedSetAddon('${esc(id)}','led',this.checked)"> <span class="bedOpt-check-body"><span class="bedOpt-check-line">Подсветка <b id="bedMiniAddonLedPrice"></b></span><span id="bedMiniAddonLedAvail"></span></span></label>
        </div>
        <div class="bedOpt-warn">Подъёмный механизм доступен только с металлическим основанием. Подсветку можно добавить к любому варианту.</div>
      </div>`:`
      <div class="bedOpt-addons" id="bedMiniOptAddons" style="display:none">
        <div class="bedOpt-sub">Дополнительные опции</div>
        <div class="bedOpt-checks">
          <label class="bedOpt-check" data-bed-mini-addon-wrap="pm"><input type="checkbox" data-bed-mini-addon="pm" onchange="miniBedSetAddon('${esc(id)}','pm',this.checked)"> <span>Подъёмный механизм <b id="bedMiniAddonPmPrice"></b><span id="bedMiniAddonPmAvail"></span></span></label>
          <label class="bedOpt-check" data-bed-mini-addon-wrap="box"><input type="checkbox" data-bed-mini-addon="box" onchange="miniBedSetAddon('${esc(id)}','box',this.checked)"> <span>Короб / дно для белья <b id="bedMiniAddonBoxPrice"></b><span id="bedMiniAddonBoxAvail"></span></span></label>
        </div>
        <div class="bedOpt-warn">Короб/дно можно добавить только при выбранном подъёмном механизме. Подъёмник можно выбрать и без дна.</div>
      </div>`;host.innerHTML=`
    <div class="bedOpt-pop-backdrop" onclick="closeMiniBedOptionPopup()"></div>
    <div class="bedOpt-pop">
      <div class="bedOpt-pop-h">
        <div>
          <div class="bedOpt-pop-title">Опции кровати</div>
          <div class="bedOpt-pop-hint">Выберите основание и дополнительные функции. Итоговая цена пересчитается.</div>
        </div>
        <button type="button" class="bedOpt-close" onclick="closeMiniBedOptionPopup()" aria-label="Закрыть">×</button>
      </div>
      <div class="bedOpt-sub">Основание</div>
      <div class="bedOpt-grid">${baseHtml}</div>
      ${miniAddonsHtml}
      <div class="bedOpt-pop-actions"><div class="bedOpt-pop-total" id="bedMiniPopupTotal">Итог: —</div><button type="button" class="bedOpt-done" onclick="closeMiniBedOptionPopup()">Готово</button></div>
    </div>`;host.classList.add('show');updateMiniBedOptionPopup();}
function miniBedSetBaseChoice(id,baseKey){const it=findItemById(id);const rec=getBedOptions(it);if(!rec)return;const st=bedApplyBaseChoice(rec,getBedChoiceState(it),baseKey);saveBedChoiceState(id,st);updateMiniBedOptionPopup();refreshBedMiniOptionViews();}
function miniBedSetAddon(id,addon,checked){const it=findItemById(id);const rec=getBedOptions(it);if(!rec||!rec.allowAddons)return;if(!isComboBedRec(rec)&&!canBedBaseHaveAddons(rec,getBedChoiceState(it).baseKey))return;const st=bedApplyAddon(rec,getBedChoiceState(it),addon,checked);saveBedChoiceState(id,st);updateMiniBedOptionPopup();refreshBedMiniOptionViews();}
function shouldShowWardrobeLedOption(it){const rec=(typeof getWardrobeAttic==='function')?getWardrobeAttic(it):null;return!!(rec&&wardrobeRecHasLed(rec));}
function closeMiniWardrobeLedPopup(){if(typeof attrsFlashReplay==='function')attrsFlashReplay();const host=document.getElementById('bedMiniPopupHost');if(host){host.classList.remove('show');host.innerHTML='';}
window.__WA_MINI_ITEM_ID__='';}
function updateMiniWardrobeLedPopup(){const id=String(window.__WA_MINI_ITEM_ID__||'');if(!id)return;const it=findItemById(id);const host=document.getElementById('bedMiniPopupHost');const rec=it?getWardrobeAttic(it):null;if(!host||!host.innerHTML||!it||!rec)return;const inp=host.querySelector('input[data-wa-mini-led]');if(inp)inp.checked=isWardrobeLedOn(it);const priceEl=host.querySelector('#waMiniLedPrice');if(priceEl){const d=getWardrobeLedDelta(it,rec);priceEl.textContent=(d!==null&&d>0)?('+'+rub(d)):'';}
const total=host.querySelector('#waMiniPopupTotal');if(total)total.innerHTML=`Итог: <b>${rub(getModuleCardDisplayPrice(it))}</b>`;}
function openMiniWardrobeLedPopup(ev,id){if(ev){ev.preventDefault();ev.stopPropagation();}
const it=findItemById(id);const rec=it?getWardrobeAttic(it):null;const host=document.getElementById('bedMiniPopupHost');if(!it||!rec||!wardrobeRecHasLed(rec)||!host)return;window.__WA_MINI_ITEM_ID__=String(id||'');window.__BED_MINI_ITEM_ID__='';host.innerHTML=`
    <div class="bedOpt-pop-backdrop" onclick="closeMiniWardrobeLedPopup()"></div>
    <div class="bedOpt-pop">
      <div class="bedOpt-pop-h">
        <div>
          <div class="bedOpt-pop-title">Доп. опции</div>
          <div class="bedOpt-pop-hint">${esc(it.t || wardrobeRecNoun(rec))}</div>
        </div>
        <button type="button" class="bedOpt-close" onclick="closeMiniWardrobeLedPopup()" aria-label="Закрыть">×</button>
      </div>
      <div class="bedOpt-addons" style="display:flex">
        <div class="bedOpt-sub">Дополнительные опции</div>
        <div class="bedOpt-checks">
          <label class="bedOpt-check"><input type="checkbox" data-wa-mini-led onchange="setWardrobeLedChoice('${esc(it.id)}',this.checked)"> <span class="bedOpt-check-body"><span class="bedOpt-check-line">Подсветка <b id="waMiniLedPrice"></b></span></span></label>
        </div>
        <div class="bedOpt-warn">Подсветка входит в готовый код прайса — размеры не меняет.</div>
      </div>
      <div class="bedOpt-pop-actions"><div class="bedOpt-pop-total" id="waMiniPopupTotal">Итог: —</div><button type="button" class="bedOpt-done" onclick="closeMiniWardrobeLedPopup()">Готово</button></div>
    </div>`;host.classList.add('show');updateMiniWardrobeLedPopup();}
function openM(id,opts){const it=findItemById(id);if(!it)return;chpuDropSeoBlock(true);window.__BACK_TO_CART__=false;opts=opts||{};if(document.getElementById('mOv').classList.contains('open'))saveBuilderSession();window.__CUR_ITEM__=it;try{injectProductJsonLd(it);updateCanonicalForItem(it);}catch(_){}
try{if(window.statsTrack)statsTrack('view_item',{id:it.id,t:it.t,c:it.c});}catch(_){}
hideCalcPanel();const backBtn=document.getElementById('mBack');if(backBtn){backBtn.style.display=NAV_STACK.length?'':'none';}
const needsKitchen=itemNeedsKitchenData(it);const _ext=(it.img&&/\.webp$/i.test(it.img))?'webp':'jpg';const base=it.img?it.img.replace(/\/\d+\.(?:jpe?g|png|webp)$/i,'/'):null;mPh=it.img?[it.img]:[];const maxN=it.pn||14;if(base)for(let n=2;n<=maxN;n++)mPh.push(base+String(n).padStart(2,'0')+'.'+_ext);mPhI=0;document.getElementById('mCat').textContent=it.c||'';document.getElementById('mTit').textContent=it.t;const tit=document.getElementById('mTit');let stockEl=document.getElementById('mStock');if(!stockEl){stockEl=document.createElement('div');stockEl.id='mStock';tit.parentNode.insertBefore(stockEl,tit.nextSibling);}
updateModalStockBadge(it,stockEl);document.getElementById('mPri').textContent=getItemInitialPriceText(it);renderModalAttrs(it);syncMobileCardLayout();setupMobileKitFold();if(window.koronaBed&&window.koronaBed.applyUrl&&opts){try{window.koronaBed.applyUrl(it,opts);}catch(_){}}if(opts&&(opts.fromCart||opts.gv||opts.ga)){window.__GIZ_URL_PRE__={id:String(it.id),gv:String(opts.gv||''),ga:String(opts.ga||'')};try{applyGizUrlPreselect(it);}catch(_){}}
if(opts&&(opts.fromCart||opts.bb||opts.ba)){window.__BED_PRESELECT__={id:String(it.id),bb:String(opts.bb||''),ba:String(opts.ba||'')};try{applyBedPreselect(it);}catch(_){}}
if(opts&&(opts.fromCart||opts.wa||opts.wl)){try{const _war=getWardrobeAttic(it);if(_war){WARDROBE_ATTIC_CHOICE[String(it.id)]='base';WARDROBE_LED_CHOICE[String(it.id)]=false;if(opts.wa&&getWardrobeAtticRadioVariants(_war).some(v=>v.key===String(opts.wa)))WARDROBE_ATTIC_CHOICE[String(it.id)]=String(opts.wa);if(opts.wl&&wardrobeRecHasLed(_war))WARDROBE_LED_CHOICE[String(it.id)]=true;}}catch(_){}}
if(opts&&opts.fromCart){SEAT_OPTION_CHOICE[String(it.id)]=false;delete SEAT_OPTION_VARIANT[String(it.id)];}
if(opts&&opts.seat){try{if(shouldShowSeatOption(it)){SEAT_OPTION_CHOICE[String(it.id)]=true;const _svs=getSeatVariants(getSeatOption(it.id));const _svi=Number(opts.seatv)||0;if(_svs&&_svi>0&&_svi<_svs.length)SEAT_OPTION_VARIANT[String(it.id)]=_svi;}}catch(_){}}
if(!(opts&&(opts.fromCart||opts.gv))&&typeof gizContextActive==='function'&&gizContextActive()){window.__GIZ_FILTER_PRE__={id:String(it.id),tile:!!(opts&&opts.fromBedTile)};try{applyGizFilterPreselect(it);}catch(_){}}
renderBedOptions(it);renderWardrobeAttic(it);renderWardrobeCoupeKit(it);renderTumbaSeatOption(it);try{if(typeof mattressFilterContext==='function'&&hasMattressOptions(it)&&(!opts||(!opts.msize&&!opts.mfab))){const _ctx=mattressFilterContext(it);if(_ctx){const _ch=window.__MATTRESS_CHOICE__[String(it.id)];const _ok=_ch&&_ctx.matched.some(function(v){return v.size===_ch.size&&(!S.os||mattressVariantInStock(v));});if(!_ok)window.__MATTRESS_CHOICE__[String(it.id)]=mattressDefaultChoice(it,getMattressOptions(it));}}}catch(_){}
try{renderMattressOptions(it,opts);}catch(_){}
const mAv=document.getElementById('mAv');const avUrl=it.avito||('https://www.avito.ru/rossiya?q='+encodeURIComponent(it.id||''));mAv.href=avUrl;const cfg=window.SHOP_CONFIG||{};const mVk=document.getElementById('mVk');if(cfg.vkClubUrl||cfg.vkChatUrl){mVk.href=makeVkChatUrl(cfg.vkClubUrl);mVk.style.display='';mVk.onclick=function(e){e.preventDefault();const vkUrl=makeVkChatUrl(cfg.vkClubUrl);let vkMsg,eventName,eventPayload;if(typeof isCalcActive==='function'&&isCalcActive()){vkMsg=getCalcVkMessage();eventName='click_vk_calc';eventPayload={items:Object.keys(BUILDER_CART||{}).length};}else{const cur=window.__CUR_ITEM__||it;const curAv=cur.avito||('https://www.avito.ru/rossiya?q='+encodeURIComponent(cur.id||''));vkMsg=getProductVkMessage(cur,curAv);eventName='click_vk_product';eventPayload={id:cur.id,t:cur.t};}
try{if(window.statsTrack)statsTrack(eventName,eventPayload);}catch(_){}
const copied=copyTextSync(vkMsg);showVkPrepareDialog({text:vkMsg,vkUrl:vkUrl,copied:copied});};}else{mVk.style.display='none';}
const userFacingDomain='https://мебель-фаворит.рф/';function buildShareLink(){let link='';try{const hasSlug=window.CHPU_ITEMSLUG&&window.CHPU_ITEMSLUG[it.id];const path=(hasSlug&&typeof chpuItemPath==='function')?chpuItemPath(it):'';if(path&&path.charAt(0)==='/'&&path!=='/')link='https://мебель-фаворит.рф'+path;}catch(_){}
if(!link)link=it.id?(userFacingDomain+'?item='+encodeURIComponent(it.id)):'';if(!link)return'';const vp=variantUrlParams(it);if(vp.length)link+=(link.indexOf('?')>=0?'&':'?')+vp.join('&');return link;}
const mAvi=document.getElementById('mAvi');if(it.id){mAvi.innerHTML='<a href="#" id="mCopyLink">🔗 Скопировать ссылку на товар</a>';const linkEl=document.getElementById('mCopyLink');if(linkEl){linkEl.onclick=function(e){e.preventDefault();const ourLink=buildShareLink();const ok=copyTextSync(ourLink);if(ok){const orig=linkEl.innerHTML;linkEl.innerHTML='✅ Ссылка скопирована';setTimeout(()=>{linkEl.innerHTML=orig;},2000);}else{showToast('Не удалось скопировать. Скопируйте ссылку вручную: '+ourLink,6000);}};}}else{mAvi.innerHTML='';}
renderMulti(it);const restoreKit=()=>mfRestoreKit(it,opts.kitpick);if(needsKitchen){const compBox=document.getElementById('mKitComp');const poolBox=document.getElementById('mKitPool');if(compBox)compBox.style.display='none';if(poolBox)poolBox.style.display='none';ensureKitchenData().then(()=>{if(window.__CUR_ITEM__===it){restoreKit();renderKitComposition(it);renderKitPool(it);try{if(typeof updateModalStockBadge==='function')updateModalStockBadge(it);}catch(_){}}}).catch(err=>{console.warn('[kitchen] не удалось загрузить данные модулей',err);});}else{restoreKit();renderKitComposition(it);renderKitPool(it);}
setPhoto(0);buildThs();document.getElementById('mOv').classList.add('open');document.body.style.overflow='hidden';if(!window.__ROUTING__){favWriteUrl({item:it.id},!window.__TAB_REPLACE__);}
window.__TAB_REPLACE__=false;if(typeof updateSeoProduct==='function')updateSeoProduct(it);const restoreTop=Number(opts&&opts.restoreScrollTop);const sc=getModalScrollEl();if(sc){if(Number.isFinite(restoreTop)){requestAnimationFrame(()=>{sc.scrollTop=restoreTop;setTimeout(()=>{sc.scrollTop=restoreTop;},30);});}else{requestAnimationFrame(()=>{sc.scrollTop=0;setTimeout(()=>{sc.scrollTop=0;},30);});}}}
let __CATALOG_BY_ID__=null;function getCatalogIndex(){if(__CATALOG_BY_ID__)return __CATALOG_BY_ID__;const m=new Map();if(Array.isArray(window.CATALOG)){for(const it of CATALOG){m.set(String(it.id),it);}}
__CATALOG_BY_ID__=m;return m;}
function findItemById(id){if(!id)return null;return getCatalogIndex().get(String(id))||null;}
const SITE_ORIGIN=(function(){try{return location.origin&&!location.origin.startsWith('file:')?location.origin:'https://мебель-фаворит.рф';}
catch(_){return'https://мебель-фаворит.рф';}})();function getItemCanonicalUrl(it){if(!it||!it.id)return SITE_ORIGIN+'/';try{if(typeof chpuItemPath==='function'){var p=chpuItemPath(it);if(p&&p.charAt(0)==='/'&&p!=='/'&&p.indexOf('?')===-1)return SITE_ORIGIN+p;}}catch(_){}
return SITE_ORIGIN+'/?item='+encodeURIComponent(it.id);}
function injectProductJsonLd(it){if(!it)return;try{seoSetProductJsonLd(it);}catch(_){}}
function removeProductJsonLd(){try{seoRemoveProductJsonLd();}catch(_){}
const tag=document.getElementById('dynamicProductJsonLd');if(tag)tag.remove();}
function updateCanonicalForItem(it){if(!it)return;const url=getItemCanonicalUrl(it);let link=document.querySelector('link[rel="canonical"]');if(!link){link=document.createElement('link');link.rel='canonical';document.head.appendChild(link);}
if(!link.dataset.baseHref)link.dataset.baseHref=link.getAttribute('href')||(SITE_ORIGIN+'/');link.setAttribute('href',url);}
function restoreBaseCanonical(){const link=document.querySelector('link[rel="canonical"]');if(link&&link.dataset.baseHref)link.setAttribute('href',link.dataset.baseHref);}
function getCompositeRows(it){if(!it)return[];const map=window.__KITCHEN_COMP__||{};return map[String(it.id)]||[];}
let KIT_COMP_CHOICE={};function kitCompChoiceKey(ownerId,groupKey){return String(ownerId||'')+'|'+String(groupKey||'');}
function getKitRowItem(row){return row?findItemById(row.module_avito_id||row.module_item_id):null;}
function kitTitle(row,item){return(item&&item.t)||(row&&(row.module_title||row.module_code||row.module_art))||'—';}
function kitNum(v){const n=parseFloat(String(v??'').replace(',','.').replace(/[^0-9.]/g,''));return Number.isFinite(n)?n:0;}
function kitVariantSizeValue(row){const item=getKitRowItem(row);const a=(item&&item.a)||{};const title=kitTitle(row,item);const sleep=kitNum(a['Ширина спального места']);if(sleep)return sleep;const w=kitNum(a['Ширина']);if(w)return w;const nums=String(title).match(/(?:^|\D)(\d{2,4})(?=\D|$)/g)||[];const cleaned=nums.map(x=>kitNum(x)).filter(Boolean);return cleaned.length?cleaned[cleaned.length-1]:0;}
function kitVariantSortDesc(a,b){const ma=kitMirrorSortRank(a,[a,b]),mb=kitMirrorSortRank(b,[a,b]);if(ma!==mb)return ma-mb;const ea=kitFillingSortRank(a),eb=kitFillingSortRank(b);if(ea!==eb)return ea-eb;const sa=kitVariantSizeValue(a),sb=kitVariantSizeValue(b);if(sb!==sa)return sb-sa;const pa=kitRowPrice(a),pb=kitRowPrice(b);if(pb!==pa)return pb-pa;return(Number(b&&b.required)||0)-(Number(a&&a.required)||0);}
function kitVariantLabel(row){const item=getKitRowItem(row);const a=(item&&item.a)||{};const sleepW=kitNum(a['Ширина спального места']);const sleepL=kitNum(a['Длина спального места']);if(sleepW&&sleepL)return String(sleepW)+'×'+String(sleepL);if(sleepW)return String(sleepW);const w=kitNum(a['Ширина']);if(w)return String(w);const title=kitTitle(row,item);const m=String(title).match(/(?:^|\D)(\d{2,4})(?=\D|$)/g);if(m&&m.length)return String(kitNum(m[m.length-1]));if(/лев/i.test(title))return'Левый';if(/прав/i.test(title))return'Правый';return'Вариант';}
function kitRowStockQty(row){const item=getKitRowItem(row);if(!item)return 0;return Math.max(0,Number(item._stockQty)||0);}
function isKitRowEnough(row){const need=Math.max(1,Number(row&&row.qty)||1);return kitRowStockQty(row)>=need;}
function chooseKitCompRow(rows,ownerId,groupKey){rows=(rows||[]).filter(Boolean);if(!rows.length)return null;const saved=KIT_COMP_CHOICE[kitCompChoiceKey(ownerId,groupKey)];if(saved){const manual=rows.find(r=>String((r.module_avito_id||r.module_item_id||''))===String(saved));if(manual)return manual;}
// Use the checked master composition before choosing an in-stock alternative.
if(window.mfWeldedKits?.some(pair=>pair.startsWith(String(ownerId)+'|'))){
 const fixed=rows.filter(r=>r.required===true);
 if(fixed.length===1)return fixed[0];
}
const defaultMarked=rows.find(r=>r.defaultPick===true);if(defaultMarked)return defaultMarked;const sortedDesc=rows.slice().sort((a,b)=>{const ma=kitMirrorSortRank(a,rows),mb=kitMirrorSortRank(b,rows);if(ma!==mb)return ma-mb;const ea=kitFillingSortRank(a),eb=kitFillingSortRank(b);if(ea!==eb)return ea-eb;return kitVariantSortDesc(a,b);});const hasMirrorChoice=kitUniqueValues(rows,row=>kitMirrorLabel(row,rows)).length>1;if(hasMirrorChoice)return sortedDesc[0]||rows[0];if(typeof STOCK!=='undefined'&&STOCK&&STOCK.loaded){const inStock=sortedDesc.filter(isKitRowEnough);if(inStock.length)return inStock[0];}
return rows.find(r=>!!r.required)||sortedDesc[0]||rows[0];}
function buildKitCompGroups(comp,ownerId){const buckets=new Map();(comp||[]).forEach((row,idx)=>{if(!row)return;const ord=(row.order!==undefined&&row.order!==null&&row.order!=='')?String(row.order):String(idx+1);const key=ord;if(!buckets.has(key))buckets.set(key,{key,order:Number(row.order)||idx+1,rows:[]});buckets.get(key).rows.push(row);});return Array.from(buckets.values()).sort((a,b)=>a.order-b.order).map(g=>{g.active=chooseKitCompRow(g.rows,ownerId,g.key)||g.rows[0];return g;});}
function getSmartKitCompositionRows(comp,ownerId){return buildKitCompGroups(comp,ownerId).map(g=>g.active).filter(Boolean);}
function kitVariantText(row){const item=getKitRowItem(row);const a=(item&&item.a)||{};return[kitTitle(row,item),a['Состав комплекта'],a['Тип столов'],a['Тип шкафов'],a['Тип модуля'],a['Исполнение'],a['Особенности'],a['Цвет от производителя']].filter(Boolean).join(' ').toLowerCase().replace(/ё/g,'е');}
function kitSideLabel(row){const txt=kitVariantText(row);if(/лев|слева|левосторон/.test(txt))return'Левый';if(/прав|справа|правосторон/.test(txt))return'Правый';return'';}
function kitMirrorLabel(row,rows){const txt=kitVariantText(row);const group=(rows||[]).filter(Boolean);if(/без\s+зеркал/.test(txt)||/без\s+зеркал[аоыуеи]/.test(txt))return'Без зеркала';if(/с\s+зеркал/.test(txt)||/зеркальн/.test(txt))return'С зеркалом';if(group.length){const hasWithout=group.some(r=>/без\s+зеркал/.test(kitVariantText(r))||/без\s+зеркал[аоыуеи]/.test(kitVariantText(r)));const hasMirrorWord=group.some(r=>/зеркал/.test(kitVariantText(r))||/зеркальн/.test(kitVariantText(r)));if(hasWithout&&group.length>1){return'С зеркалом';}
if(hasMirrorWord&&!/зеркал|зеркальн/.test(txt))return'Без зеркала';if(hasMirrorWord)return'С зеркалом';const item=getKitRowItem(row);const a=(item&&item.a)||{};const model=String(a['Название модели']||kitTitle(row,item)||'').toLowerCase().replace(/ё/g,'е');const wardrobeMirrorModels=/квадро|трио/.test(model);const groupModels=group.map(r=>{const gi=getKitRowItem(r);const ga=(gi&&gi.a)||{};return String(ga['Название модели']||kitTitle(r,gi)||'').toLowerCase().replace(/ё/g,'е');});const sameMirrorModel=wardrobeMirrorModels&&groupModels.every(m=>m===model||(model.includes('квадро')&&m.includes('квадро'))||(model.includes('трио')&&m.includes('трио')));if(sameMirrorModel&&group.length===2){const prices=group.map(r=>kitRowPrice(r)).filter(Boolean);if(prices.length===2&&prices[0]!==prices[1]){const maxPrice=Math.max(...prices);return kitRowPrice(row)===maxPrice?'С зеркалом':'Без зеркала';}}}
if(/зеркал/.test(txt))return'С зеркалом';return'';}
function kitRowPrice(row){const item=getKitRowItem(row);const p=(item&&item.p)||(row&&(row.matched_price||row.price))||0;const n=Number(p);return Number.isFinite(n)?n:0;}
function kitMirrorSortRank(row,rows){const label=String(kitMirrorLabel(row,rows||[])||'').toLowerCase().replace(/ё/g,'е');if(label.includes('с зеркал')&&!label.includes('без'))return 1;if(label.includes('без зеркал'))return 2;return 3;}
function kitFillingLabel(row){const txt=kitVariantText(row);if(/с\s+полк/.test(txt)||/полками/.test(txt))return'С полками';if(/платян/.test(txt)||/со\s+штанг/.test(txt)||/штанг/.test(txt))return'Платяной';return'';}
function kitFillingSortRank(row){const label=String(kitFillingLabel(row)||'').toLowerCase().replace(/ё/g,'е');if(label.includes('с полк'))return 1;if(label.includes('платян'))return 2;return 3;}
function kitSleepLabel(row){const item=getKitRowItem(row);const a=(item&&item.a)||{};const sleepW=kitNum(a['Ширина спального места']);const sleepL=kitNum(a['Длина спального места']);if(sleepW&&sleepL)return String(sleepW)+'×'+String(sleepL);if(sleepW)return String(sleepW);return'';}
function kitDimensionLabel(row){const item=getKitRowItem(row);const a=(item&&item.a)||{};const w=kitNum(a['Ширина']);const h=kitNum(a['Высота']);const d=kitNum(a['Глубина']);if(w&&h&&d)return String(w)+'×'+String(h)+'×'+String(d);if(w)return String(w);return kitVariantLabel(row);}
function kitUniqueValues(rows,getter){const seen=new Set();const vals=[];(rows||[]).forEach(row=>{const v=String(getter(row)||'').trim();if(!v)return;const key=v.toLowerCase().replace(/ё/g,'е');if(seen.has(key))return;seen.add(key);vals.push(v);});return vals;}
function getKitVariantSelectMeta(rows){rows=(rows||[]).filter(Boolean);const sleepVals=kitUniqueValues(rows,kitSleepLabel);if(sleepVals.length>1){return{label:'Размер спального места',getLabel:kitSleepLabel,sort:(a,b)=>kitVariantSizeValue(a)-kitVariantSizeValue(b)};}
const sideLabelFor=row=>kitSideLabel(row);const sideVals=kitUniqueValues(rows,sideLabelFor);if(sideVals.length>1){return{label:'Сторона',getLabel:sideLabelFor,sort:(a,b)=>{const order=v=>String(v).toLowerCase().includes('лев')?1:(String(v).toLowerCase().includes('прав')?2:3);return order(sideLabelFor(a))-order(sideLabelFor(b));}};}
const mirrorLabelFor=row=>kitMirrorLabel(row,rows);const mirrorVals=kitUniqueValues(rows,mirrorLabelFor);const anyMirror=rows.some(row=>/зеркал/.test(kitVariantText(row))||/зеркальн/.test(kitVariantText(row)));if((anyMirror||mirrorVals.length>1)&&mirrorVals.length>1){return{label:'Зеркало',getLabel:mirrorLabelFor,sort:(a,b)=>{const order=v=>String(v).toLowerCase().replace(/ё/g,'е').includes('без')?2:1;return order(mirrorLabelFor(a))-order(mirrorLabelFor(b));}};}
const fillingLabelFor=row=>kitFillingLabel(row);const fillingVals=kitUniqueValues(rows,fillingLabelFor);if(fillingVals.length>1){return{label:'Наполнение',getLabel:fillingLabelFor,sort:(a,b)=>{const order=v=>String(v).toLowerCase().replace(/ё/g,'е').includes('полк')?1:2;return order(fillingLabelFor(a))-order(fillingLabelFor(b));}};}
const dimVals=kitUniqueValues(rows,kitDimensionLabel);if(dimVals.length>1){return{label:'Размер',getLabel:kitDimensionLabel,sort:(a,b)=>kitVariantSizeValue(a)-kitVariantSizeValue(b)};}
return{label:'Вариант',getLabel:(row)=>kitTitle(row,getKitRowItem(row)),sort:(a,b)=>String(kitTitle(a,getKitRowItem(a))).localeCompare(String(kitTitle(b,getKitRowItem(b))),'ru')};}
function makeUniqueKitOptionLabels(rows,meta){const counts=new Map();rows.forEach(row=>{const base=String(meta.getLabel(row)||kitVariantLabel(row)||'Вариант').trim();const key=base.toLowerCase().replace(/ё/g,'е');counts.set(key,(counts.get(key)||0)+1);});return rows.map(row=>{let label=String(meta.getLabel(row)||kitVariantLabel(row)||'Вариант').trim();const key=label.toLowerCase().replace(/ё/g,'е');if((counts.get(key)||0)>1){const item=getKitRowItem(row);const color=item&&((item.a&&(item.a['Цвет от производителя']||item.a['Цвет производителя']||item.a['Цвет']||item.a['Основной цвет']))||item.col);const title=kitTitle(row,item);label+=color?(' · '+color):(' · '+title);}
return label;});}
function kitRowId(row){return String(row&&(row.module_avito_id||row.module_item_id||'')||'');}
function getKitGroupRow(ownerId,groupKey,itemId){const comp=getCompositeRows(findItemById(ownerId))||[];const targetOrder=String(groupKey||'');const targetId=String(itemId||'');return comp.find(r=>String((r.order!==undefined&&r.order!==null&&r.order!=='')?r.order:'')===targetOrder&&kitRowId(r)===targetId)||comp.find(r=>kitRowId(r)===targetId)||null;}
function getKitRowDomPayload(row){const modItem=getKitRowItem(row);const title=(modItem&&modItem.t)||(row&&(row.module_title||row.module_code))||'—';const price=modItem?getModuleCardDisplayPrice(modItem,row&&row.matched_price):Number((row&&row.matched_price)||0);const photo=(modItem&&modItem.img)||(row&&row.matched_photo)||'';const qty=Number(row&&row.qty)||1;const meta=[(row&&row.module_factory)||(modItem&&modItem.f),modItem&&modItem.art?modItem.art:((row&&row.module_art)||''),].filter(Boolean).join(' · ');return{id:kitRowId(row),title,price,priceTxt:price?(Number(price).toLocaleString('ru-RU')+' ₽'):'—',photo,qty,meta};}
function syncKitVariantCard(ownerId,groupKey,itemId){const row=getKitGroupRow(ownerId,groupKey,itemId);if(!row)return;const payload=getKitRowDomPayload(row);const cards=Array.from(document.querySelectorAll('.kitCard[data-kit-owner]'));const card=cards.find(el=>String(el.getAttribute('data-kit-owner')||'')===String(ownerId||'')&&String(el.getAttribute('data-kit-group')||'')===String(groupKey||''));if(!card)return;card.setAttribute('data-kit-item',payload.id||'');const titleEl=card.querySelector('.kitCard-title');if(titleEl)titleEl.textContent=payload.title;const metaEl=card.querySelector('.kitCard-meta');if(metaEl){if(payload.meta){metaEl.textContent=payload.meta;metaEl.style.display='';}
else{metaEl.textContent='';metaEl.style.display='none';}}
const priceEl=card.querySelector('.kitCard-price');if(priceEl)priceEl.textContent=payload.priceTxt;const qtyEl=card.querySelector('.kitCard-qty');if(qtyEl)qtyEl.textContent='×'+payload.qty;const img=card.querySelector('.kitCard-ph img');const ph=card.querySelector('.kitCard-ph');if(payload.photo){if(img){try{img.src=imgU(payload.photo,400);}catch(_){img.src=payload.photo;}
img.dataset.orig=payload.photo;img.alt=payload.title||'';}else if(ph){ph.insertAdjacentHTML('afterbegin',`<img ${imgAttrs(payload.photo, 400)} alt="${esc(payload.title||'')}">`);const no=ph.querySelector('.noph');if(no)no.remove();}}
const sel=card.querySelector('select');if(sel)sel.value=String(itemId||payload.id||'');card.onclick=function(e){if(e&&e.target&&e.target.closest&&e.target.closest('.kitVariantSelect,.kitCard-bedopt'))return;if(payload.id)navOpen(payload.id);};}
function renderKitVariantTabs(ownerId,groupKey,rows,activeRow){rows=(rows||[]).filter(Boolean);if(rows.length<=1)return'';const meta=getKitVariantSelectMeta(rows);const sorted=rows.slice().sort(meta.sort||kitVariantSortDesc);const activeId=String(activeRow&&(activeRow.module_avito_id||activeRow.module_item_id||''));const activeItem=getKitRowItem(activeRow);const labels=makeUniqueKitOptionLabels(sorted,meta);const opts=sorted.map((row,idx)=>{const payload=getKitRowDomPayload(row);const id=payload.id;const selected=id===activeId?' selected':'';const stockMark=(typeof STOCK!=='undefined'&&STOCK&&STOCK.loaded)?(isKitRowEnough(row)?' ✓':''):'';return'<option value="'+esc(id)+'"'+selected+' data-title="'+esc(payload.title)+'"'+' data-meta="'+esc(payload.meta)+'"'+' data-price="'+esc(payload.priceTxt)+'"'+' data-photo="'+esc(payload.photo)+'"'+'>'+esc(labels[idx]+stockMark)+'</option>';}).join('');const bedId=String(activeItem&&activeItem.id||'');const bedBtn=(activeItem&&shouldShowBedOptions(activeItem))?`<button type="button" class="kitCard-bedopt" onclick="event.stopPropagation(); openMiniBedOptionPopup(event,'${esc(bedId)}'); return false;">Опции</button>`:'';const seatBtn=(activeItem&&shouldShowSeatOption(activeItem))?`<button type="button" class="kitCard-bedopt" onclick="event.stopPropagation(); openMiniSeatOptionPopup(event,'${esc(bedId)}'); return false;">Опции</button>`:'';return`<div class="kitVariantSelect" onclick="event.stopPropagation()" onmousedown="event.stopPropagation()" onpointerdown="event.stopPropagation()" ontouchstart="event.stopPropagation()">
    <div class="kitVariantSelect-top"><div class="kitVariantSelect-label">${esc(meta.label || 'Вариант')}</div></div>
    <div class="kitVariantSelect-row">
      <select class="kitVariantSelectInput" data-kit-owner="${esc(ownerId)}" data-kit-group="${esc(groupKey)}" onclick="event.stopPropagation()" onmousedown="event.stopPropagation()" onpointerdown="event.stopPropagation()" ontouchstart="event.stopPropagation()">${opts}</select>
      ${bedBtn}${seatBtn}
    </div>
  </div>`;}
function selectKitCompVariant(ownerId,groupKey,itemId,ev){if(ev){ev.preventDefault();ev.stopPropagation();}
const key=kitCompChoiceKey(ownerId,groupKey);KIT_COMP_CHOICE[key]=String(itemId||'');const cur=(window.__CUR_ITEM__&&String(window.__CUR_ITEM__.id)===String(ownerId))?window.__CUR_ITEM__:findItemById(ownerId);if(cur){renderKitComposition(cur);const stockEl=document.getElementById('mStock');const stockState=getDisplayAvailability(cur);if(stockEl&&stockState){if(stockState.loaded){stockEl.className=stockState.className==='instock'?'m-stock ok':'m-stock none';stockEl.textContent=stockState.label;stockEl.style.display='inline-flex';}else{stockEl.style.display='none';}}}else{syncKitVariantCard(ownerId,groupKey,itemId);}}
window.selectKitCompVariant=selectKitCompVariant;function kitRowStockSources(row,modItem){
 const parts=mfParts(modItem);
 if(parts)return parts.map(x=>({key:x.key,qty:mfStock(x.key),units:x.need}));if(modItem)return[{key:'id:'+String(modItem.id),qty:Math.max(0,Number(modItem._stockQty)||0)}];if(row&&Array.isArray(row.component_arts)&&row.component_arts.length){const out=[];for(const artRaw of row.component_arts){const k=normArt(artRaw);if(!k)return null;out.push({key:'art:'+k,qty:Math.max(0,Number(getStockQtyByArt(k))||0)});}
return out;}
const art=row&&(row.module_art||row.supplier_art||row.art||'');const na=art?normArt(art):'';return na?[{key:'art:'+na,qty:Math.max(0,Number(getStockQtyByArt(na))||0)}]:null;}
function kitCompStockSummary(rows,getNeed,getModItem){let totalRequired=0,inStockUnits=0,minKits=null,anyRow=false,missing=false;const needByKey=new Map();const parsed=[];for(const row of rows){if(!row)continue;anyRow=true;const need=Math.max(1,Number(getNeed(row))||1);totalRequired+=need;const modItem=getModItem(row);const src=kitRowStockSources(row,modItem);parsed.push({need,src});if(src){for(const s of src){const rec=needByKey.get(s.key);const units=need*(s.units||1);if(rec)rec.need+=units;else needByKey.set(s.key,{need:units,qty:s.qty});}}else missing=true;}
for(const rec of needByKey.values()){const kits=Math.floor(rec.qty/rec.need);minKits=minKits===null?kits:Math.min(minKits,kits);}
if(missing)minKits=0;const free=new Map();needByKey.forEach((rec,k)=>free.set(k,rec.qty));for(const r of parsed){if(!r.src)continue;let m=r.need;for(const s of r.src)m=Math.min(m,Math.floor((free.get(s.key)||0)/(s.units||1)));if(m>0){inStockUnits+=m;for(const s of r.src)free.set(s.key,(free.get(s.key)||0)-m*(s.units||1));}}
return{totalRequired,inStockUnits,minKits:minKits===null?0:minKits,anyRow};}
function getCompositeAvailability(it){
 const prev=window.mfStockOwner;
 try{window.mfStockOwner=it;return mfCompositeAvailability(it);}
 finally{window.mfStockOwner=prev;}
}
function mfCompositeAvailability(it){const comp=getCompositeRows(it);if(!comp.length)return null;if(!STOCK.loaded){return{loaded:false,available:false,qty:null,className:'nodata',label:'Остатки не загружены',badgeLabel:'',fromComposition:true};}
const smartRows=getSmartKitCompositionRows(comp,it&&it.id);const sum=kitCompStockSummary(smartRows,row=>row.qty,row=>findItemById(row.module_avito_id||row.module_item_id));const totalRequired=sum.totalRequired;const inStockUnits=sum.inStockUnits;const minKits=sum.minKits;const anyRow=sum.anyRow;if(!anyRow||!totalRequired)return null;const available=inStockUnits===totalRequired;const qty=available?Math.max(0,minKits||0):0;return{loaded:true,available,qty,className:available?'instock':'preorder',label:available?('✓ В наличии — '+qty+' компл.'):'Под заказ',badgeLabel:available?'В наличии':'',fromComposition:true};}
function getDisplayAvailability(it){const compState=getCompositeAvailability(it);if(compState)return compState;if(isAlwaysInStockItem(it)){const qty=Math.max(1,Number(it&&it._stockQty)||1);return{loaded:true,available:true,qty,className:'instock',label:'✓ В наличии'+(qty?(' — '+qty+' шт.'):''),badgeLabel:'В наличии',fromComposition:false,forced:true};}
if(!STOCK.loaded){return{loaded:false,available:false,qty:null,className:'nodata',label:'Остатки не загружены',badgeLabel:'',fromComposition:false};}
const qty=Math.max(0,Number(it&&it._stockQty)||0);const available=!!(it&&it._inStock);return{loaded:true,available,qty,className:available?'instock':'preorder',label:available?('✓ В наличии'+(qty?(' — '+qty+' шт.'):'')):'Под заказ',badgeLabel:available?'В наличии':'',fromComposition:false};}
const MULTI_DISCRIM_KEYS=['Тип шкафов','Подвид товара','Тип кроватей','Тип диванов','Тип столов','Тип тумб','Тип комодов','Тип модуля'];function variantStableOrder(it){const n=Number(it&&it.ord);if(Number.isFinite(n)&&n>0)return n;return Number.MAX_SAFE_INTEGER;}
function variantStableCompare(a,b){const oa=variantStableOrder(a),ob=variantStableOrder(b);if(oa!==ob)return oa-ob;const wa=Number(a&&a.w)||0,wb=Number(b&&b.w)||0;if(wa!==wb)return wa-wb;const ha=Number(a&&a.h)||0,hb=Number(b&&b.h)||0;if(ha!==hb)return ha-hb;const da=Number(a&&a.d)||0,db=Number(b&&b.d)||0;if(da!==db)return da-db;const ta=String(a&&a.t||''),tb=String(b&&b.t||'');const td=ta.localeCompare(tb,'ru');if(td)return td;return String(a&&a.id||'').localeCompare(String(b&&b.id||''),'ru');}
function getMultiFamily(it){if(!it)return'';const sheet=String(it.sheet||it.c||'').trim();const cat=String(it.c||it.sheet||'').trim();return sheet||cat||'';}
function isWardrobeForMulti(it){const a=(it&&it.a)||{};const blob=[it&&it.t,it&&it.c,it&&it.sheet,a['Тип шкафов'],a['Тип дверей'],a['Подвид товара'],a['Вид товара']].filter(Boolean).join(' ').toLowerCase().replace(/ё/g,'е');return blob.includes('шкаф');}
function getDiscrim(it){if(!it||!it.a)return getMultiFamily(it);let value='';for(const k of MULTI_DISCRIM_KEYS){if(it.a[k]){value=String(it.a[k]).trim();break;}}
const base=getMultiFamily(it)+'|'+(value||String(it.c||'').trim());if(isWardrobeForMulti(it)){const doorType=String(it.a['Тип дверей']||'').trim();return base+'|двери:'+(doorType||'');}
return base;}
function normMuForMulti(mu){const m=String(mu||'').toLowerCase();if(/^миф-нордк\d+$/.test(m))return'миф-норд-комплекты';const mk=m.match(/^микон-(ларс|мерида|нельсон)(?:\d+|угол\S*)?$/);if(mk)return'микон-'+mk[1];if(/^гизмаркет-fortuna-\d+$/.test(m))return'гизмаркет-fortuna';return m;}
function findMultiVariants(it){if(!it||!it.mu)return[];const mu=normMuForMulti(it.mu);const disc=getDiscrim(it);const variants=CATALOG.filter(x=>x.id!==it.id&&normMuForMulti(x.mu)===mu&&getDiscrim(x)===disc);variants.sort(variantStableCompare);return variants;}
function isTvStandSheet(it){return String((it&&(it.sheet||it.c))||'').trim()==='Тумбы под телевизор';}
const TV_KIND_ORDER=['Напольная','Подвесная','Универсальная','Навесная тумбочка','Консоль','Полка'];function tvKindOf(v){if(!v)return'';const t=String(v.t||'').toLowerCase().replace(/ё/g,'е');const tip=String((v.a&&v.a['Тип расположения'])||'').trim().toLowerCase();if(t.includes('полка'))return'Полка';if(t.includes('консол'))return'Консоль';if(t.includes('навесная')&&!t.includes('тв'))return'Навесная тумбочка';if(tip.startsWith('подвесн'))return'Подвесная';if(tip.startsWith('универс'))return'Универсальная';if(tip.startsWith('навесн'))return'Навесная тумбочка';if(tip)return'Напольная';if(t.includes('подвесн'))return'Подвесная';if(t.includes('универсал'))return'Универсальная';if(t.includes('навесн'))return'Навесная тумбочка';return'Напольная';}
function isWardrobeMultiSheet(it){return String((it&&(it.sheet||it.c))||'').trim()==='Шкафы и буфеты';}
const WARDROBE_KIND_ORDER=['Прямые','Угловые','Торцевые','Навесные','Витрины','Стеллажи','Надстройки','Буфеты','Антресоли'];function wardrobeKindOf(v){const tl=String((v&&v.t)||'').toLowerCase().replace(/ё/g,'е').trim();if(/^антресол/.test(tl))return'Антресоли';const base=tl.replace(/с\s+антресолью/g,'');if(base.includes('буфет'))return'Буфеты';if(base.includes('надстройк'))return'Надстройки';if(base.includes('стеллаж'))return'Стеллажи';if(/навесн|настенн|подвесн/.test(base))return'Навесные';if(base.includes('шкаф-витрина'))return'Витрины';if(base.includes('торцев'))return'Торцевые';if(/^комплект/.test(base)){const d=Number(v&&v.d)||0;if(d>=100)return'Угловые';if(d>0)return'Прямые';}
const form=String(((v&&v.a)||{})['Форма']||'').toLowerCase();if(form.startsWith('углов'))return'Угловые';if(form.startsWith('торцев'))return'Торцевые';if(base.includes('углов'))return'Угловые';return'Прямые';}
function wardrobeTitleHasAttic(v){return/с\s+антресолью/i.test(String((v&&v.t)||''));}
function isShelvingMultiSheet(it){return String((it&&(it.sheet||it.c))||'').trim()==='Стеллажи и этажерки';}
const SHELVING_KIND_ORDER=['Прямые','Угловые','Торцевые'];function shelvingKindOf(v){const t=String((v&&v.t)||'').toLowerCase().replace(/ё/g,'е').trim();if(t.includes('торцев'))return'Торцевые';if(t.includes('углов'))return'Угловые';const form=String(((v&&v.a)||{})['Тип конструкции']||'').toLowerCase();if(form.startsWith('углов'))return'Угловые';if(form.startsWith('торцев'))return'Торцевые';return'Прямые';}
function isShelfMultiSheet(it){return String((it&&(it.sheet||it.c))||'').trim()==='Полки';}
const SHELF_KIND_ORDER=['Полки','Навесные шкафы','Антресоли'];function shelfKindOf(v){const t=String((v&&v.t)||'').toLowerCase().replace(/ё/g,'е').trim();if(/^антресол/.test(t))return'Антресоли';if(t.includes('шкаф'))return'Навесные шкафы';return'Полки';}
function isKitchenModuleSheet(it){return String((it&&(it.sheet||it.c))||'').trim()==='Кухонные модули';}
const KITCHEN_MODULE_KIND_ORDER=['Навесные','Напольные','Пеналы'];function kitchenModuleKindOf(v){const t=String((v&&v.t)||'').toLowerCase().replace(/ё/g,'е');const h=Number(v&&v.h)||0;if(t.includes('пенал')||h>=150)return'Пеналы';if(t.includes('верхн')||(h>0&&h<=70))return'Навесные';return'Напольные';}
function kitchenModuleWidth(v){const w=Number(v&&v.w)||0;const m=String((v&&v.t)||'').match(/[A-Za-zА-Яа-я]+(\d{3,4})/);if(m){const mw=Number(m[1])/10;if(mw>=20&&mw<=120&&Math.abs(mw-w)<=1)return mw;}
return w;}
function kitchenModuleWidthLabel(v){const mw=kitchenModuleWidth(v);if(!mw)return'Размер';return String(Math.round(mw*10)/10).replace('.',',')+' см';}
function kitchenModuleLabel(v,items){const full=String((v&&v.t)||'').trim();const model=String(((v&&v.a)||{})['Название модели']||'').trim();let s=model?full.replace(new RegExp('^'+model.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*','i'),''):full;s=s.replace(/\s*шкаф\s+/i,' ').replace(/\s+(верхний|нижний)(?=\s|$)/i,'').replace(/\s+/g,' ').trim();const a=(v&&v.a)||{};const feat=x=>({glass:String(((x&&x.a)||{})['Материал']||'').toLowerCase().includes('стекло'),twin:String(((x&&x.a)||{})['Количество створок']||'').toLowerCase().startsWith('двух'),corner:String(((x&&x.a)||{})['Форма']||'').toLowerCase().startsWith('углов')});const arr=(Array.isArray(items)&&items.length)?items:[v];const varies=k=>new Set(arr.map(x=>feat(x)[k])).size>1;const f=feat(v);const extra=[];const mark=s.split(/\s/)[0]||'';if(/^газ/i.test(mark))extra.push('под вытяжку');else if(/\d+Г$/i.test(mark))extra.push('горизонтальный');if(f.glass&&!/стекл/i.test(s))extra.push('со стеклом');if(f.twin&&varies('twin')&&!/двух/i.test(s)&&!extra.length)extra.push('двухстворчатый');if(f.corner&&varies('corner')&&!/углов/i.test(s))extra.push('угловой');return(s+(extra.length?(' · '+extra.join(', ')):'')).trim()||full;}
const KITCHEN_KIND_ORDER=['Готовые','Модульные'];const MIRROR_KIND_ORDER=['Для прихожей','Для макияжа'];function isMirrorMultiSheet(it){return String((it&&(it.sheet||it.c))||'').trim()==='Зеркала';}
function mirrorKindOf(v){return String(((v&&v.a)||{})['Тип зеркала']||'').trim()||'Зеркало';}
function kitchenKindOf(v){const t=String((v&&v.t)||'').toLowerCase().replace(/ё/g,'е');const type=String(((v&&v.a)||{})['Тип кухни']||'').toLowerCase();return(type.startsWith('модульн')||t.includes('модульн'))?'Модульные':'Готовые';}
function wardrobeEffectiveHasAttic(it){if(wardrobeTitleHasAttic(it))return true;try{if(typeof hasWardrobeAtticOption==='function'&&hasWardrobeAtticOption(it)){const rec=getWardrobeAttic(it);const v=getWardrobeAtticVariantByKey(rec,getWardrobeAtticEffectiveKey(it));return!!(v&&v.parts&&v.parts.length);}}catch(_){}
return false;}
function syncWardrobeAtticTabsRow(it){const tabs=document.getElementById('mMultiAtticTabs');if(!tabs||!tabs.innerHTML||!it)return;const effA=wardrobeEffectiveHasAttic(it);tabs.querySelectorAll('[data-attic]').forEach(b=>b.classList.toggle('active',(b.getAttribute('data-attic')==='1')===effA));}
function renderMulti(it){const ufaEuro=it.f==='Уфа'&&it.mu==='уфа-евротик';if(ufaEuro)ufaColors.set(it.a['Форма'],it.id);const box=document.getElementById('mMulti');const secW=document.getElementById('mMultiSizes');const hW=secW?secW.querySelector('.mMulti-h'):null;const wSel=document.getElementById('mMultiWidthSel');const extraSel=document.getElementById('mMultiExtraSel');const moreBtn=document.getElementById('mMultiMoreBtn');const secC=document.getElementById('mMultiColors');const listC=document.getElementById('mMultiColorsList');const colorTabs=document.getElementById('mMultiColorTabs');const hC=document.getElementById('mMultiColorsH');if(!box||!secW||!wSel||!extraSel||!secC||!listC||!hC||!colorTabs)return;const _gzm=(typeof getGizBeds==='function')?getGizBeds(it):null;if(_gzm&&!_gzm.keepMulti){box.style.display=String(it.id)==='8219587161'?'':'none';secW.style.display='none';secC.style.display='none';return;}
const variants=findMultiVariants(it);const all=[it,...variants].sort(variantStableCompare);const isKitchen=String((it&&it.sheet)||'')==='Кухни'||String((((it||{}).a||{})['Тип товара']||'').toLowerCase()).includes('кух');function attr(v,key){return v&&v.a&&v.a[key]!=null?String(v.a[key]).trim():'';}
function normTokenLocal(v){return String(v==null?'':v).toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ').trim();}
function colorKey(v){if(!v)return'';return isKitchen?(attr(v,'Цвет от производителя')||v.col||attr(v,'Основной цвет')||attr(v,'Цвет')||''):(v.col||attr(v,'Цвет от производителя')||attr(v,'Основной цвет')||attr(v,'Цвет')||'');}
function dimsFor(v){return[v&&v.w,v&&v.h,v&&v.d].filter(x=>x!=null&&x!=='').join('×');}
function sleepingPlaceLabel(v){const explicit=attr(v,'Размер спального места')||attr(v,'Размер матраса');if(explicit){const cleaned=String(explicit).replace(/[xх*]/gi,'×').replace(/\s+/g,'').trim();if(/\d+×\d+/i.test(cleaned))return cleaned;const widthOnly=cleaned.match(/(\d{2,3})/);const len=attr(v,'Длина спального места')||attr(v,'Длина матраса');if(widthOnly&&len)return`${widthOnly[1]}×${String(len).trim()}`;return cleaned;}
const sw=attr(v,'Ширина спального места');const sl=attr(v,'Длина спального места');if(sw&&sl)return`${String(sw).trim()}×${String(sl).trim()}`;return'';}
function sizeFullLabel(bucket,refItem){const primary=String((bucket&&bucket.label)||'Размер');if(isKitchenModuleSheet(it))return primary;if(isKitchen){const h=refItem&&refItem.h,d=refItem&&refItem.d;const tail=[h?('В '+h):'',d?('Г '+d):''].filter(Boolean).join(' · ');return tail?(primary+' · '+tail):primary;}
const sleep=sleepingPlaceLabel(refItem);if(sleep)return sleep;const full=dimsFor(refItem);const km=primary.match(/^№\d+/);if(km&&full)return km[0]+' · '+full;return full||primary;}
function syncMultiSizeSelectDisplay(select,expanded){if(!select||select.dataset.kind!=='size')return;Array.from(select.options||[]).forEach(opt=>{const shortLabel=opt.getAttribute('data-short')||opt.textContent||'';const fullLabel=opt.getAttribute('data-full')||shortLabel;opt.textContent=expanded?fullLabel:shortLabel;});}
function bindMultiSizeSelect(select){if(!select||select.dataset.kind!=='size'||select.dataset.bound==='1')return;select.dataset.bound='1';syncMultiSizeSelectDisplay(select,false);select.addEventListener('focus',()=>syncMultiSizeSelectDisplay(select,true));select.addEventListener('mousedown',()=>syncMultiSizeSelectDisplay(select,true));select.addEventListener('blur',()=>syncMultiSizeSelectDisplay(select,false));select.addEventListener('change',()=>setTimeout(()=>syncMultiSizeSelectDisplay(select,false),0));select.addEventListener('keydown',(e)=>{if(['ArrowDown','ArrowUp','Enter',' '].includes(e.key))syncMultiSizeSelectDisplay(select,true);if(e.key==='Escape')setTimeout(()=>syncMultiSizeSelectDisplay(select,false),0);});}
function titleNominalSize(v){const title=String((v&&v.t)||'');const mm=title.match(/(\d+(?:[.,]\d+)?)\s*м(?![а-яём])/i);if(mm){const meters=Number(String(mm[1]).replace(',','.'));if(Number.isFinite(meters)&&meters>0&&meters<10)return String(Math.round(meters*100));}
const m=title.match(/(\d{3,4})\s*см/i);if(m)return String(Number(m[1]));const w=Number(v&&v.w);if(Number.isFinite(w)&&w>0)return String(Math.round(w));return'';}
function kitchenSizeLabel(v){const cm=Number(titleNominalSize(v));if(!Number.isFinite(cm)||cm<=0)return(v&&v.w)?String(v.w):'Размер';const meters=cm/100;const txt=(Math.round(meters*10)/10).toFixed(1).replace('.',',');return txt+' м';}
function kitchenGlassState(v){const explicit=(attr(v,'Стекло / исполнение')||attr(v,'Наличие стекла')||attr(v,'Исполнение')).toLowerCase();if(explicit)return/без/.test(explicit)?'no':'yes';const source=[attr(v,'Материал фасада'),attr(v,'Цвет от производителя'),v&&v.t].filter(Boolean).join(' ').toLowerCase();if(/без\s+сте/.test(source))return'no';if(/стекл/.test(source))return'yes';return'';}
function kitchenGlassIn(v,items){const st=kitchenGlassState(v);if(st)return st==='yes';const arr=Array.isArray(items)?items:[];return arr.some(x=>kitchenGlassState(x)==='no');}
function kitchenExecFlags(v,items){const comp=attr(v,'Комплектация').toLowerCase().replace(/ё/g,'е');return{hood:/под\s*вытяжк/.test(comp),penal:/пенал/.test(comp),oven:/под\s*духовк/.test(comp),glass:kitchenGlassIn(v,items),form:attr(v,'Форма кухни')||''};}
function kitchenExecKey(v,items){const f=kitchenExecFlags(v,items);return[f.hood?'h':'',f.penal?'p':'',f.oven?'o':'',f.glass?'g':'',normTokenLocal(f.form)].join('|');}
function kitchenExecLabel(v,bucketItems){const items=(Array.isArray(bucketItems)&&bucketItems.length)?bucketItems:[v];const f=kitchenExecFlags(v,items);const varies=k=>new Set(items.map(x=>String(kitchenExecFlags(x,items)[k]))).size>1;const plus=[];if(varies('form')&&f.form)plus.push([f.form,f.form.toLowerCase()]);if(varies('hood')&&f.hood)plus.push(['Со шкафом под вытяжку','шкаф под вытяжку']);if(varies('glass')&&f.glass)plus.push(['Со стеклом','стекло']);if(varies('penal')&&f.penal)plus.push(['С пеналом','пенал']);if(varies('oven')&&f.oven)plus.push(['Со шкафом под духовку','шкаф под духовку']);if(plus.length){return plus.map((p,i)=>i===0?p[0]:p[1]).join(' + ');}
if(varies('hood'))return'Без шкафа под вытяжку';if(varies('glass'))return'Без стекла';if(varies('penal'))return'Без пенала';if(varies('oven'))return'Без шкафа под духовку';if(varies('form')&&f.form)return f.form;return'Обычная';}
function isWardrobeVariant(v){const blob=[v&&v.t,v&&v.c,v&&v.sheet,attr(v,'Тип шкафов'),attr(v,'Подвид товара'),attr(v,'Вид товара')].filter(Boolean).join(' ').toLowerCase().replace(/ё/g,'е');return blob.includes('шкаф');}
function fullDimensionLabel(v){const parts=[(v&&v.w)||attr(v,'Ширина'),(v&&v.h)||attr(v,'Высота'),(v&&v.d)||attr(v,'Глубина')].filter(x=>x!=null&&x!=='').map(x=>String(x).trim()).filter(Boolean);return parts.length>=2?parts.join('×'):'';}
var _sofaModels=null;function sofaModels(){if(_sofaModels)return _sofaModels;const on=!!it&&(it.c==='Диваны'||it.sheet==='Диваны')&&all.length>1&&all.every(v=>attr(v,'Название модели'));const forms=new Map();if(on)all.forEach(v=>{const n=normTokenLocal(attr(v,'Название модели'));if(!forms.has(n))forms.set(n,new Set());forms.get(n).add(normTokenLocal(attr(v,'Форма')));});_sofaModels={on:on,forms:forms};return _sofaModels;}
var _sofaFam=null;function sofaFam(v){if(_sofaFam===null){const raw=(window.__SOFA_FAM__||{})[String((it&&it.mu)||'').toLowerCase()];_sofaFam=raw?new Map(Object.keys(raw).map(k=>[normTokenLocal(k),raw[k]])):false;}
return _sofaFam?(_sofaFam.get(normTokenLocal(attr(v,'Название модели')))||null):null;}
function sofaMultiForm(v){const f=sofaModels().forms.get(normTokenLocal(attr(v,'Название модели')));return!!(f&&f.size>1);}
function sofaFormRank(v){const f=normTokenLocal(attr(v,'Форма'));return f.startsWith('прям')?0:f.startsWith('углов')?1:f.startsWith('п-обр')?2:3;}
function variantSizeKey(v){if(sofaModels().on){return'm:'+normTokenLocal(attr(v,'Название модели'))+(sofaMultiForm(v)?'|'+normTokenLocal(attr(v,'Форма')):'');}
if(isTvStandSheet(it)){const dv=Number(v&&v.d);return`tv:${Number(v && v.w)||0}x${(isFinite(dv) && dv>0) ? dv : 'na'}`;}
if(isKitchen){const nominal=titleNominalSize(v);if(nominal)return`k:${nominal}`;}
if(isKitchenModuleSheet(it)){const mw=kitchenModuleWidth(v);if(mw)return`km:${mw}`;}
const sleep=sleepingPlaceLabel(v);if(sleep)return`sp:${normTokenLocal(sleep)}`;const fullWardrobe=isWardrobeVariant(v)?fullDimensionLabel(v):'';if(fullWardrobe)return`d:${normTokenLocal(fullWardrobe)}`;const explicitSize=attr(v,'Размер');if(explicitSize)return`s:${normTokenLocal(explicitSize)}`;const w=Number(v&&v.w);if(Number.isFinite(w)&&w>0)return`w:${w}`;const full=dimsFor(v);if(full)return`d:${full}`;return'single';}
function variantSizeLabel(v){if(sofaModels().on){if(sofaFam(it)&&sofaFam(v))return sofaFam(v).f;const f=attr(v,'Форма');return attr(v,'Название модели')+(sofaMultiForm(v)&&f?' · '+f.toLowerCase():'');}
if(isTvStandSheet(it)){const w=Number(v&&v.w)||0;return w?String(w):'Размер';}
if(isKitchenModuleSheet(it))return kitchenModuleWidthLabel(v);if(isKitchen){return kitchenSizeLabel(v);}
const sleep=sleepingPlaceLabel(v);if(sleep)return sleep;const fullWardrobe=isWardrobeVariant(v)?fullDimensionLabel(v):'';if(fullWardrobe){const km=/^комплект/i.test(String((v&&v.t)||''))?String(v.t).match(/№\s*(\d+)/):null;return km?('№'+km[1]):fullWardrobe;}
const explicitSize=attr(v,'Размер');if(explicitSize)return explicitSize;const w=Number(v&&v.w);if(Number.isFinite(w)&&w>0)return String(w);return'Размер';}
function sortSizeKey(key){const m=String(key||'').match(/(\d+(?:\.\d+)?)/);return m?Number(m[1]):Number.POSITIVE_INFINITY;}
const kindBox=document.getElementById('mMultiKind');const kindTabs=document.getElementById('mMultiKindTabs');let pool=all;let hasKindTabs=false;if(kindBox&&kindTabs){kindTabs.innerHTML='';kindBox.style.display='none';}
if(isTvStandSheet(it)&&kindBox&&kindTabs){const kindBuckets=new Map();all.forEach(v=>{const k=tvKindOf(v);if(!kindBuckets.has(k))kindBuckets.set(k,[]);kindBuckets.get(k).push(v);});const curKind=tvKindOf(it);pool=kindBuckets.get(curKind)||[it];if(kindBuckets.size>1){hasKindTabs=true;const kindsSorted=Array.from(kindBuckets.keys()).sort((a,b)=>{const ia=TV_KIND_ORDER.indexOf(a),ib=TV_KIND_ORDER.indexOf(b);return(ia<0?99:ia)-(ib<0?99:ib);});kindTabs.innerHTML=kindsSorted.map(k=>`<button type="button" class="mMulti-tab${k===curKind?' active':''}" data-kind="${esc(k)}">${esc(k)}</button>`).join('');kindTabs.querySelectorAll('[data-kind]').forEach(btn=>{btn.onclick=()=>{const k=btn.getAttribute('data-kind')||'';if(k===curKind)return;const items=kindBuckets.get(k)||[];if(!items.length)return;const myCol=colorKey(it);const sameCol=items.filter(v=>colorKey(v)===myCol);const cands=sameCol.length?sameCol:items;const myW=Number(it.w)||0;let target=cands[0],best=Infinity;cands.forEach(v=>{const d=Math.abs((Number(v.w)||0)-myW);if(d<best){best=d;target=v;}});if(target){window.__TAB_REPLACE__=true;navOpen(target.id);}};});kindBox.style.display='';}}
const atticBox=document.getElementById('mMultiAttic');const atticTabs=document.getElementById('mMultiAtticTabs');let hasAtticTabs=false;if(atticBox&&atticTabs){atticTabs.innerHTML='';atticBox.style.display='none';}
const rotang=it.c==='Подвесные кресла'&&it.mu==='гизмаркет-ротанг'&&all.every(v=>['Одноместное','Двухместное'].includes(attr(v,'Количество мест')));
if(kindBox){const h=kindBox.querySelector('.mMulti-h');if(h){if(rotang){if(!h.hasAttribute('data-old-label'))h.dataset.oldLabel=h.textContent;h.textContent='Количество мест';}else if(h.hasAttribute('data-old-label')){h.textContent=h.dataset.oldLabel;delete h.dataset.oldLabel;}}kindBox.classList.toggle('rotang-seats',rotang);}
const simpleKindSpec=rotang?{of:v=>attr(v,'Количество мест'),order:['Одноместное','Двухместное']}:isShelvingMultiSheet(it)?{of:shelvingKindOf,order:SHELVING_KIND_ORDER}:isShelfMultiSheet(it)?{of:shelfKindOf,order:SHELF_KIND_ORDER}:isKitchen?{of:kitchenKindOf,order:KITCHEN_KIND_ORDER}:isKitchenModuleSheet(it)?{of:kitchenModuleKindOf,order:KITCHEN_MODULE_KIND_ORDER}:isMirrorMultiSheet(it)?{of:mirrorKindOf,order:MIRROR_KIND_ORDER}:(window.__SOFA_TABS__&&window.__SOFA_TABS__[String((it&&it.mu)||'').toLowerCase()])?{of:v=>{const f=normTokenLocal(attr(v,'Форма'));return f.startsWith('прям')?'Прямые':f.startsWith('углов')?'Угловые':f.startsWith('п-обр')?'П-образные':'Другие';},order:['Прямые','Угловые','П-образные','Другие']}:null;if(simpleKindSpec&&kindBox&&kindTabs){const kindBuckets=new Map();all.forEach(v=>{const k=simpleKindSpec.of(v);if(!kindBuckets.has(k))kindBuckets.set(k,[]);kindBuckets.get(k).push(v);});const curKind=simpleKindSpec.of(it);pool=kindBuckets.get(curKind)||[it];if(kindBuckets.size>1){hasKindTabs=true;const kindsSorted=Array.from(kindBuckets.keys()).sort((a,b)=>{const ia=simpleKindSpec.order.indexOf(a),ib=simpleKindSpec.order.indexOf(b);return(ia<0?99:ia)-(ib<0?99:ib);});kindTabs.innerHTML=kindsSorted.map(k=>`<button type="button" class="mMulti-tab${k===curKind?' active':''}" data-kind="${esc(k)}">${esc(k)}</button>`).join('');kindTabs.querySelectorAll('[data-kind]').forEach(btn=>{btn.onclick=()=>{const k=btn.getAttribute('data-kind')||'';if(k===curKind)return;const items=kindBuckets.get(k)||[];if(!items.length)return;if(ufaEuro){const saved=items.find(v=>v.id===ufaColors.get(v.a['Форма']));if(saved){window.__TAB_REPLACE__=true;navOpen(saved.id);return;}}const prodCol=v=>normTokenLocal(attr(v,'Цвет от производителя'));const myProd=prodCol(it),myCol=colorKey(it);let cands=items.filter(v=>myProd&&prodCol(v)===myProd);if(!cands.length)cands=items.filter(v=>colorKey(v)===myCol);if(!cands.length)cands=items;const myW=Number(it.w)||0;let target=cands[0],best=Infinity;cands.forEach(v=>{const d=Math.abs((Number(v.w)||0)-myW);if(d<best){best=d;target=v;}});if(target){window.__TAB_REPLACE__=true;navOpen(target.id);}};});kindBox.style.display='';}}
if(isWardrobeMultiSheet(it)&&kindBox&&kindTabs){const prodColOfW=v=>normTokenLocal(attr(v,'Цвет от производителя'))||normTokenLocal(colorKey(v));const nearestByWidth=(cands)=>{const myW=Number(it.w)||0;let target=cands[0],best=Infinity;cands.forEach(v=>{const d=Math.abs((Number(v.w)||0)-myW);if(d<best){best=d;target=v;}});return target;};const pickWardrobeTarget=(items,keepAttic)=>{if(!items||!items.length)return null;let cands=items;if(keepAttic){const wantAttic=wardrobeTitleHasAttic(it);const atticMatched=cands.filter(v=>wardrobeTitleHasAttic(v)===wantAttic);if(atticMatched.length)cands=atticMatched;}
const prodColOf=v=>normTokenLocal(attr(v,'Цвет от производителя'));const myProd=prodColOf(it);const sameProd=myProd?cands.filter(v=>prodColOf(v)===myProd):[];if(sameProd.length){cands=sameProd;}else{const myCol=colorKey(it);const sameCol=cands.filter(v=>colorKey(v)===myCol);if(sameCol.length)cands=sameCol;}
return nearestByWidth(cands);};const kindBuckets=new Map();all.forEach(v=>{const k=wardrobeKindOf(v);if(!kindBuckets.has(k))kindBuckets.set(k,[]);kindBuckets.get(k).push(v);});const curKind=wardrobeKindOf(it);pool=kindBuckets.get(curKind)||[it];const kindTabKeys=Array.from(kindBuckets.keys()).filter(k=>k!=='Антресоли');if(curKind!=='Антресоли'&&kindTabKeys.length>1){hasKindTabs=true;const kindsSorted=kindTabKeys.sort((a,b)=>{const ia=WARDROBE_KIND_ORDER.indexOf(a),ib=WARDROBE_KIND_ORDER.indexOf(b);return(ia<0?99:ia)-(ib<0?99:ib);});kindTabs.innerHTML=kindsSorted.map(k=>`<button type="button" class="mMulti-tab${k===curKind?' active':''}" data-kind="${esc(k)}"${k==='Терминалы'?' title="Узкие шкафы со стеклом"':''}>${esc(k)}</button>`).join('');kindTabs.querySelectorAll('[data-kind]').forEach(btn=>{btn.onclick=()=>{const k=btn.getAttribute('data-kind')||'';if(k===curKind)return;const target=pickWardrobeTarget(kindBuckets.get(k)||[],true);if(target){window.__TAB_REPLACE__=true;navOpen(target.id);}};});kindBox.style.display='';}
if(atticBox&&atticTabs&&curKind!=='Антресоли'){const baseTitleOf=v=>normTokenLocal(String((v&&v.t)||'').replace(/\s*с\s+антресолью/ig,''));const pairKeyOf=v=>baseTitleOf(v)+'|'+prodColOfW(v)+'|'+String(Number(v&&v.d)||'');const myPairKey=pairKeyOf(it);const pairWith=pool.filter(v=>pairKeyOf(v)===myPairKey&&wardrobeTitleHasAttic(v));const pairWithout=pool.filter(v=>pairKeyOf(v)===myPairKey&&!wardrobeTitleHasAttic(v));if(pairWith.length&&pairWithout.length){hasAtticTabs=true;const curA=wardrobeTitleHasAttic(it);pool=pool.filter(v=>wardrobeTitleHasAttic(v)===curA);atticTabs.innerHTML=`<button type="button" class="mMulti-tab${curA ? '' : ' active'}" data-attic="0">Без антресоли</button>`+`<button type="button" class="mMulti-tab${curA ? ' active' : ''}" data-attic="1">С антресолью</button>`;atticTabs.querySelectorAll('[data-attic]').forEach(btn=>{btn.onclick=()=>{const wantA=btn.getAttribute('data-attic')==='1';const effA=wardrobeEffectiveHasAttic(it);if(wantA===effA)return;if(!wantA&&!curA&&effA){setWardrobeAtticChoice(it.id,'base');syncWardrobeAtticTabsRow(it);return;}
const target=pickWardrobeTarget(wantA?pairWith:pairWithout,false);if(target){window.__TAB_REPLACE__=true;navOpen(target.id);}};});atticBox.style.display='';syncWardrobeAtticTabsRow(it);}}}
if(sofaModels().on&&sofaFam(it)){const myF=sofaFam(it),myS=myF.s||[],myN=normTokenLocal(attr(it,'Название модели'));const rep={};pool.forEach(v=>{const f=sofaFam(v);if(!f||f.f===myF.f)return;const sc=(f.s||[]).filter(x=>myS.indexOf(x)>=0).length,r=rep[f.f];if(!r||sc>r.sc||(sc===r.sc&&f.o<r.o))rep[f.f]={n:normTokenLocal(attr(v,'Название модели')),sc:sc,o:f.o};});pool=pool.filter(v=>{const f=sofaFam(v),n=normTokenLocal(attr(v,'Название модели'));if(!f)return true;return f.f===myF.f?n===myN:!!(rep[f.f]&&rep[f.f].n===n);});}
const sizeBuckets=new Map();pool.forEach(v=>{const key=variantSizeKey(v);if(!sizeBuckets.has(key))sizeBuckets.set(key,{key,label:variantSizeLabel(v),items:[]});sizeBuckets.get(key).items.push(v);});const sizes=Array.from(sizeBuckets.values()).sort((a,b)=>{const av=sortSizeKey(a.key),bv=sortSizeKey(b.key);if(av!==bv)return av-bv;return String(a.label||'').localeCompare(String(b.label||''),'ru');});if(isWardrobeMultiSheet(it)&&sizes.length>1&&sizes.every(b=>/^№\d+/.test(String(b.label||'')))){sizes.sort((a,b)=>Number(String(a.label).match(/^№(\d+)/)[1])-Number(String(b.label).match(/^№(\d+)/)[1]));}
if(isTvStandSheet(it)){const dimsOfKey=k=>String(k).replace(/^tv:/,'').split('x').map(Number);sizes.sort((a,b)=>{const da=dimsOfKey(a.key),db=dimsOfKey(b.key);return(da[0]-db[0])||(da[1]-db[1]);});const wSeen=new Map();sizes.forEach(b=>{const w=dimsOfKey(b.key)[0];wSeen.set(w,(wSeen.get(w)||0)+1);});sizes.forEach(b=>{const[w,d]=dimsOfKey(b.key);if(wSeen.get(w)>1&&d>0)b.label=`${w}, глубина ${d}`;});}
if(sofaModels().on&&sizes.length>1){const minW=b=>Math.min.apply(null,b.items.map(v=>Number(v.w)||9999));sizes.sort((a,b)=>(minW(a)-minW(b))||(sofaFormRank(a.items[0])-sofaFormRank(b.items[0]))||String(a.label||'').localeCompare(String(b.label||''),'ru'));if(sofaFam(it)){const fo=b=>{const f=sofaFam(b.items[0]);return f?f.fo:9;};sizes.sort((a,b)=>fo(a)-fo(b));}}
let curSizeKey=variantSizeKey(it);let curColor=colorKey(it)||'';let curMirror='';let curTvExec='';let curFilling='';let curDrawers='';let sizeKeepTab=null;function getCurrentBucket(){return sizeBuckets.get(curSizeKey)||sizes[0]||{key:'',label:'Размер',items:[it]};}
function chooseTarget(items,preferredColor){if(!items||!items.length)return null;const current=items.find(v=>String(v.id)===String(it.id));if(current)return current;const sameColor=preferredColor?items.find(v=>colorKey(v)===preferredColor):null;return sameColor||items[0];}
function currentFilteredItems(){return getCurrentBucket().items.slice();}
function renderExecSelect(){extraSel.style.display='none';extraSel.innerHTML='<option value="">Исполнение</option>';}
function renderColors(){const bucket=getCurrentBucket();const visibleItems=currentFilteredItems();const options=visibleItems.slice();function optionExtra(v){const comp=attr(v,'Состав комплекта');if(comp)return comp;return String(v&&v.t||'').trim();}
function colorLabel(v){return colorKey(v)||'Без цвета';}
function producerColorLabel(v){if(isKitchenModuleSheet(it))return kitchenModuleLabel(v,options);if(it&&it.c==='Матрасы')return'';return attr(v,'Цвет от производителя')||attr(v,'Цвет производителя')||attr(v,'Цвет')||v&&v.col||attr(v,'Основной цвет')||colorLabel(v)||'Без цвета';}
function variantStockHtml(v){const st=(typeof getCatalogAvailability==='function')?getCatalogAvailability(v):getDisplayAvailability(v);if(!st||!st.loaded)return'';const txt=st.available?'В наличии':'Под заказ';return`<div class="mMulti-color-stock ${st.available ? 'ok' : 'none'}">${esc(txt)}</div>`;}
function colorNorm(v){return normTokenLocal(colorLabel(v));}
function isMirrorWardrobeVariant(v){const blob=[v&&v.t,v&&v.c,v&&v.sheet,attr(v,'Название модели'),attr(v,'Тип шкафов'),attr(v,'Тип дверей'),attr(v,'Исполнение'),attr(v,'Особенности'),v&&v.f,v&&v.mu].filter(Boolean).join(' ').toLowerCase().replace(/ё/g,'е');return blob.includes('шкаф');}
function hasWithoutMirrorMark(v){const txt=[v&&v.t,attr(v,'Зеркало'),attr(v,'Цвет от производителя'),attr(v,'Особенности'),attr(v,'Исполнение'),attr(v,'Тип шкафов')].filter(Boolean).join(' ').toLowerCase().replace(/ё/g,'е');return/без\s+зеркал/.test(txt)||/без\s+зеркал[аоыуеи]/.test(txt);}
function mirrorPairKey(v){const raw=String(attr(v,'Цвет от производителя')||colorLabel(v)||'').toLowerCase().replace(/ё/g,'е').replace(/без\s+зеркал[аоыуеи]*/g,'').replace(/с\s+зеркал[аоыуеи]*/g,'').replace(/зеркальн\S*/g,'').replace(/гладк\S*/g,'').replace(/[\-–—]+/g,' ').replace(/[\/|]+/g,' ').replace(/\s+/g,' ').trim();return normTokenLocal(raw||colorLabel(v));}
function chooseMirrorTarget(items,currentItem){const pair=mirrorPairKey(currentItem);return(items||[]).find(v=>mirrorPairKey(v)===pair)||chooseTarget(items,colorKey(currentItem))||((items||[])[0]||null);}
function mirrorLabel(v,bucketItems){if(!isMirrorWardrobeVariant(v))return'';const base=mirrorPairKey(v);const sameFinish=(bucketItems||options||[]).filter(x=>mirrorPairKey(x)===base);const hasWithout=sameFinish.some(hasWithoutMirrorMark);const hasWith=sameFinish.some(x=>!hasWithoutMirrorMark(x));if(!hasWithout||!hasWith)return'';return hasWithoutMirrorMark(v)?'Без зеркала':'С зеркалом';}
function mirrorOrder(label){const s=String(label||'').toLowerCase().replace(/ё/g,'е');if(s.includes('с зеркал')&&!s.includes('без'))return 1;if(s.includes('без зеркал'))return 2;return 3;}
function fillingLabel(v){const txt=[v&&v.t,attr(v,'Название модели'),attr(v,'Исполнение'),attr(v,'Особенности'),attr(v,'Тип шкафов'),attr(v,'Цвет от производителя')].filter(Boolean).join(' ').toLowerCase().replace(/ё/g,'е');if(/с\s+полк/.test(txt)||/полками/.test(txt))return'С полками';if(/платян/.test(txt)||/со\s+штанг/.test(txt)||/штанг/.test(txt))return'Платяной';return'';}
function fillingOrder(label){const s=String(label||'').toLowerCase().replace(/ё/g,'е');if(s.includes('полк'))return 1;if(s.includes('платян'))return 2;return 3;}
function chooseFillingTarget(items,currentItem){return chooseTarget(items||[],colorKey(currentItem))||((items||[])[0]||null);}
function drawersCount(v){const explicit=attr(v,'Количество ящиков');if(/^\d+$/.test(explicit)){const n=Number(explicit);if(n===0)return'Без ящиков';const word=(n%10===1&&n%100!==11)?'ящик':(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?'ящика':'ящиков';return n+' '+word;}
if(explicit)return explicit;const txt=[v&&v.t,attr(v,'Что есть у товара'),attr(v,'Особенности')].filter(Boolean).join(' ').toLowerCase().replace(/ё/g,'е');if(/к800\s*3\s*\/\s*2/.test(txt)||/5\s*ящ/.test(txt))return'5 ящиков';if(/комод\s+к800/.test(txt)||/4\s*ящ/.test(txt))return'4 ящика';return'';}
function drawersDoors(v){const n=Number(attr(v,'Двери'));return Number.isFinite(n)?n:0;}
const drawersDoorMixedKeys=(()=>{const m=new Map(),out=new Set();options.forEach(v=>{const k=normTokenLocal(drawersCount(v));if(!k)return;if(!m.has(k))m.set(k,new Set());m.get(k).add(drawersDoors(v)>0);});m.forEach((set,k)=>{if(set.size>1)out.add(k);});return out;})();function drawersLabel(v){const base=drawersCount(v);if(!base)return'';if(!drawersDoorMixedKeys.has(normTokenLocal(base)))return base;const d=drawersDoors(v);if(!d)return base;if(d===1)return base+' и дверь';const word=(d>=2&&d<=4)?'двери':'дверей';return base+' и '+d+' '+word;}
function drawersOrder(label){const s=String(label||'').toLowerCase();if(s.startsWith('без'))return-1;const n=s.match(/\d+/);return n?Number(n[0]):99;}
function chooseDrawersTarget(items,currentItem){return chooseTarget(items||[],colorKey(currentItem))||((items||[])[0]||null);}
function renderVariantCards(items,hasAltConfigs){return items.map(v=>{const isCurrent=String(v.id)===String(it.id);const isMatt=it&&it.c==='Матрасы';const name=isMatt?String(v.t||'').trim():producerColorLabel(v);const extra=optionExtra(v);const sub=isMatt?'':(hasAltConfigs?extra:'');const priceTxt=v.p?(Number(v.p).toLocaleString('ru-RU')+' ₽'):'Цена по запросу';const img=v.img?`<img class="mMulti-color-img" ${imgAttrs(v.img, 300)} alt="">`:'<div class="mMulti-color-img"></div>';const isLink=!isCurrent;const wtag=isLink?'a':'div';const wattr=isLink?` href="${esc(chpuItemPath(v))}" onclick="return chpuNavCard(event,'${esc(v.id)}')"`:' style="cursor:default"';const stockHtml=variantStockHtml(v);return`<${wtag} class="mMulti-color${isCurrent?' current':''}"${wattr}>
          ${img}
          <div class="mMulti-color-body">
            ${name ? `<div class="mMulti-color-name">${esc(name)}${(isCurrent&&!isMatt)?' · текущий':''}</div>` : ((isCurrent && !isMatt) ? '<div class="mMulti-color-name">текущий</div>' : '')}
            ${sub ? `<div class="mMulti-color-sub">${esc(sub)}</div>` : ''}
            <div class="mMulti-color-price">${priceTxt}</div>
            ${stockHtml}
          </div>
        </${wtag}>`;}).join('');}
colorTabs.innerHTML='';colorTabs.style.display='none';if(options.length<2){listC.innerHTML='';secC.style.display='none';return;}
const tvExecBuckets=new Map();let tvExecs=[];let tvExecOf=null;const isBedHere=String((it&&(it.sheet||it.c))||'')==='Кровати';const isSofaHere=String((it&&(it.sheet||it.c))||'')==='Диваны';const modelTailExecOf=(titles)=>{let prefix=titles[0];for(const t of titles){let i=0;while(i<prefix.length&&i<t.length&&prefix[i]===t[i])i++;prefix=prefix.slice(0,i);}
const boundaryOk=titles.every(t=>t.length===prefix.length||/[\s(]/.test(t[prefix.length]));if(!boundaryOk)prefix=prefix.slice(0,prefix.lastIndexOf(' ')+1);const modelBase=prefix.trim().split(' ').pop()||'';const fn=v=>{let tail=String(v.t||'').trim().slice(prefix.length).trim();tail=tail.replace(/\d+\s*[xх×]\s*\d+/gi,'').trim();tail=tail.replace(/\([^)]*\)/g,'').replace(/модульн[а-яё]*/gi,'').replace(/\s+/g,' ').trim();if(!tail)return modelBase||'Обычная';if(tail.length<=3)return(modelBase+' '+tail).trim();return tail.charAt(0).toUpperCase()+tail.slice(1);};fn.baseLabel=modelBase||'Обычная';return fn;};if(isTvStandSheet(it)&&options.length>1){const titles=Array.from(new Set(options.map(v=>String(v.t||'').trim())));if(titles.length>1){let prefix=titles[0];for(const t of titles){let i=0;while(i<prefix.length&&i<t.length&&prefix[i]===t[i])i++;prefix=prefix.slice(0,i);}
const boundaryOk=titles.every(t=>t.length===prefix.length||/[\s(]/.test(t[prefix.length]));if(!boundaryOk)prefix=prefix.slice(0,prefix.lastIndexOf(' ')+1);const rawTail=v=>String(v.t||'').trim().slice(prefix.length).trim().replace(/^\(/,'').replace(/\)$/,'').trim();const hasMetal=titles.some(t=>/металл/i.test(t.slice(prefix.length)));tvExecOf=v=>{const tail=rawTail(v);if(!tail)return hasMetal?'Ножки пластик':'Обычная';if(/^металл$/i.test(tail))return'Ножки металл';return tail;};}}else if(isBedHere&&options.length>1){const low=s=>String(s||'').toLowerCase().replace(/ё/g,'е');const battr=(v,k)=>String((v&&v.a&&v.a[k])||'').trim();const bedAttrExec=v=>{const t=low(v&&v.t);if(t.includes('чердак'))return'Кровать-чердак';if(t.includes('двухъярусн'))return'Двухъярусная';if(low(battr(v,'Наличие подъемного механизма'))==='есть'||t.includes('подъемн'))return'С подъёмником';if(low(battr(v,'Что есть у кровати')).includes('ящик')||Number(battr(v,'Кол-во ящиков'))>0||Number(battr(v,'Количество ящиков'))>0||t.includes('ящик'))return'С ящиками';if(low(battr(v,'Каркас')).includes('обивк')||t.includes('мягк'))return'Мягкое изголовье';return'';};const attrLabels=options.map(bedAttrExec);if(new Set(attrLabels.map(a=>a||'Обычная')).size>1){tvExecOf=v=>bedAttrExec(v)||'Обычная';}else{const titles=Array.from(new Set(options.map(v=>String(v.t||'').trim())));if(titles.length>1)tvExecOf=modelTailExecOf(titles);}}else if(isKitchen&&options.length>1){if(new Set(options.map(v=>kitchenExecKey(v,options))).size>1){tvExecOf=v=>kitchenExecLabel(v,options);}}else if(!isSofaHere&&options.length>1){const metalOf=v=>/\(\s*металл\s*\)/i.test(String((v&&v.t)||''));if(options.some(metalOf)&&options.some(v=>!metalOf(v))){tvExecOf=v=>metalOf(v)?'Ножки металл':'Ножки пластик';}}
if(tvExecOf){options.forEach(v=>{const label=tvExecOf(v);const key=normTokenLocal(label);if(!tvExecBuckets.has(key))tvExecBuckets.set(key,{key,label,items:[]});tvExecBuckets.get(key).items.push(v);});tvExecs=Array.from(tvExecBuckets.values());if(isBedHere){const BED_EXEC_ORDER=['обычная','с подъемником','с ящиками','мягкое изголовье','кровать-чердак','двухъярусная'];tvExecs.sort((a,b)=>{const ia=BED_EXEC_ORDER.indexOf(normTokenLocal(a.label));const ib=BED_EXEC_ORDER.indexOf(normTokenLocal(b.label));if((ia<0?99:ia)!==(ib<0?99:ib))return(ia<0?99:ia)-(ib<0?99:ib);return String(a.label).localeCompare(String(b.label),'ru');});}else if(tvExecs.some(b=>b.label==='Ножки пластик')){tvExecs.sort((a,b)=>(a.label==='Ножки пластик'?0:1)-(b.label==='Ножки пластик'?0:1));}}
let hasTvExecTabs=tvExecs.length>1;const mirrorBuckets=new Map();options.forEach(v=>{const label=mirrorLabel(v,options);if(!label)return;const key=normTokenLocal(label);if(!mirrorBuckets.has(key))mirrorBuckets.set(key,{key,label,items:[]});mirrorBuckets.get(key).items.push(v);});const mirrors=Array.from(mirrorBuckets.values()).sort((a,b)=>mirrorOrder(a.label)-mirrorOrder(b.label));const hasMirrorTabs=!isBedHere&&mirrors.length>1&&options.every(v=>!!mirrorLabel(v,options));const fillingBuckets=new Map();options.forEach(v=>{const label=fillingLabel(v);if(!label)return;const key=normTokenLocal(label);if(!fillingBuckets.has(key))fillingBuckets.set(key,{key,label,items:[]});fillingBuckets.get(key).items.push(v);});const fillings=Array.from(fillingBuckets.values()).sort((a,b)=>fillingOrder(a.label)-fillingOrder(b.label));const hasFillingTabs=!isBedHere&&!hasMirrorTabs&&fillings.length>1&&options.every(v=>!!fillingLabel(v));const drawerBuckets=new Map();options.forEach(v=>{const label=drawersLabel(v);if(!label)return;const key=normTokenLocal(label);if(!drawerBuckets.has(key))drawerBuckets.set(key,{key,label,items:[]});drawerBuckets.get(key).items.push(v);});const drawers=Array.from(drawerBuckets.values()).sort((a,b)=>drawersOrder(a.label)-drawersOrder(b.label));const hasDrawerTabs=!isBedHere&&!hasMirrorTabs&&!hasFillingTabs&&drawers.length>1&&options.every(v=>!!drawersLabel(v));const colorBuckets=new Map();options.forEach(v=>{const key=colorNorm(v);if(!colorBuckets.has(key))colorBuckets.set(key,{key,label:colorLabel(v),items:[]});colorBuckets.get(key).items.push(v);});const colors=Array.from(colorBuckets.values()).sort((a,b)=>String(a.label||'').localeCompare(String(b.label||''),'ru'));const hasRepeatedColorVariants=colors.some(c=>c.items&&c.items.length>1);if(!hasTvExecTabs&&!hasMirrorTabs&&!hasFillingTabs&&!hasDrawerTabs&&!isTvStandSheet(it)&&!isBedHere&&!isKitchen&&!isSofaHere&&options.length>1&&hasRepeatedColorVariants){const genTitles=Array.from(new Set(options.map(v=>String(v.t||'').trim())));if(genTitles.length>1){let genExecOf=modelTailExecOf(genTitles);if(isWardrobeMultiSheet(it)){const inner=genExecOf;const baseNorm=normTokenLocal(inner.baseLabel||'');const modelWord=String(attr(it,'Название модели')||inner.baseLabel||'').trim();const modelRe=modelWord?new RegExp('\\s*'+modelWord.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*','ig'):null;genExecOf=v=>{let l=inner(v);if(normTokenLocal(l)===baseNorm)return'Обычный';if(modelRe){const stripped=l.replace(modelRe,' ').replace(/\s+/g,' ').trim();if(stripped&&normTokenLocal(stripped)!==normTokenLocal(l)){l=stripped.charAt(0).toUpperCase()+stripped.slice(1);}}
return l||'Обычный';};genExecOf.baseLabel='Обычный';}
const genBuckets=new Map();options.forEach(v=>{const label=genExecOf(v);const key=normTokenLocal(label);if(!genBuckets.has(key))genBuckets.set(key,{key,label,items:[]});genBuckets.get(key).items.push(v);});const anyBucketMulti=Array.from(genBuckets.values()).some(b=>b.items.length>1);if(genBuckets.size>=2&&genBuckets.size<=6&&anyBucketMulti){tvExecOf=genExecOf;tvExecBuckets.clear();genBuckets.forEach((v,k)=>tvExecBuckets.set(k,v));const baseLbl=normTokenLocal(genExecOf.baseLabel||'');tvExecs=Array.from(tvExecBuckets.values()).sort((a,b)=>{const ab=normTokenLocal(a.label)===baseLbl?0:1;const bb=normTokenLocal(b.label)===baseLbl?0:1;if(ab!==bb)return ab-bb;return String(a.label).localeCompare(String(b.label),'ru');});hasTvExecTabs=true;}}}
const hasColorTabs=isSofaHere&&!hasTvExecTabs&&!hasMirrorTabs&&!hasFillingTabs&&!hasDrawerTabs&&options.length>2&&colors.length>1&&hasRepeatedColorVariants;sizeKeepTab=null;if(hasTvExecTabs&&typeof tvExecOf==='function'){sizeKeepTab={labelOf:tvExecOf,cur:()=>curTvExec};}else if(hasMirrorTabs){sizeKeepTab={labelOf:v=>mirrorLabel(v,options),cur:()=>curMirror};}else if(hasFillingTabs){sizeKeepTab={labelOf:v=>fillingLabel(v),cur:()=>curFilling};}else if(hasDrawerTabs){sizeKeepTab={labelOf:v=>drawersLabel(v),cur:()=>curDrawers};}
if(hasTvExecTabs){const currentExec=tvExecOf?tvExecOf(it):'';if(!curTvExec||!tvExecBuckets.has(normTokenLocal(curTvExec)))curTvExec=currentExec||tvExecs[0].label;const activeNorm=normTokenLocal(curTvExec||tvExecs[0].label);colorTabs.innerHTML=tvExecs.map(e=>{const active=e.key===activeNorm;return`<button type="button" class="mMulti-tab${active?' active':''}" data-tvexec="${esc(e.label)}">${esc(e.label)}</button>`;}).join('');colorTabs.querySelectorAll('[data-tvexec]').forEach(btn=>{btn.onclick=()=>{const nextExec=btn.getAttribute('data-tvexec')||'';curTvExec=nextExec;const nextBucket=tvExecBuckets.get(normTokenLocal(nextExec));const currentStillFits=nextBucket&&nextBucket.items.some(v=>String(v.id)===String(it.id));if(nextBucket&&!currentStillFits){const target=chooseTarget(nextBucket.items,colorKey(it))||nextBucket.items[0];if(target&&String(target.id)!==String(it.id)){window.__TAB_REPLACE__=true;navOpen(target.id);return;}}
renderColors();};});colorTabs.style.display='';}else if(hasMirrorTabs){const currentMirror=mirrorLabel(it,options);if(!curMirror||!mirrorBuckets.has(normTokenLocal(curMirror)))curMirror=currentMirror||mirrors[0].label;const activeNorm=normTokenLocal(curMirror||mirrors[0].label);colorTabs.innerHTML=mirrors.map(m=>{const active=m.key===activeNorm;return`<button type="button" class="mMulti-tab${active?' active':''}" data-mirror="${esc(m.label)}">${esc(m.label)}</button>`;}).join('');colorTabs.querySelectorAll('[data-mirror]').forEach(btn=>{btn.onclick=()=>{const nextMirror=btn.getAttribute('data-mirror')||'';curMirror=nextMirror;const nextBucket=mirrorBuckets.get(normTokenLocal(nextMirror));const currentStillFits=nextBucket&&nextBucket.items.some(v=>String(v.id)===String(it.id));if(nextBucket&&!currentStillFits){const target=chooseMirrorTarget(nextBucket.items,it)||nextBucket.items[0];if(target&&String(target.id)!==String(it.id)){navOpen(target.id);return;}}
renderColors();};});colorTabs.style.display='';}else if(hasFillingTabs){const currentFilling=fillingLabel(it);if(!curFilling||!fillingBuckets.has(normTokenLocal(curFilling)))curFilling=currentFilling||fillings[0].label;const activeNorm=normTokenLocal(curFilling||fillings[0].label);colorTabs.innerHTML=fillings.map(f=>{const active=f.key===activeNorm;return`<button type="button" class="mMulti-tab${active?' active':''}" data-filling="${esc(f.label)}">${esc(f.label)}</button>`;}).join('');colorTabs.querySelectorAll('[data-filling]').forEach(btn=>{btn.onclick=()=>{const nextFilling=btn.getAttribute('data-filling')||'';curFilling=nextFilling;const nextBucket=fillingBuckets.get(normTokenLocal(nextFilling));const currentStillFits=nextBucket&&nextBucket.items.some(v=>String(v.id)===String(it.id));if(nextBucket&&!currentStillFits){const target=chooseFillingTarget(nextBucket.items,it)||nextBucket.items[0];if(target&&String(target.id)!==String(it.id)){navOpen(target.id);return;}}
renderColors();};});colorTabs.style.display='';}else if(hasDrawerTabs){const currentDrawers=drawersLabel(it);if(!curDrawers||!drawerBuckets.has(normTokenLocal(curDrawers)))curDrawers=currentDrawers||drawers[0].label;const activeNorm=normTokenLocal(curDrawers||drawers[0].label);colorTabs.innerHTML=drawers.map(d=>{const active=d.key===activeNorm;return`<button type="button" class="mMulti-tab${active?' active':''}" data-drawers="${esc(d.label)}">${esc(d.label)}</button>`;}).join('');colorTabs.querySelectorAll('[data-drawers]').forEach(btn=>{btn.onclick=()=>{const nextDrawers=btn.getAttribute('data-drawers')||'';curDrawers=nextDrawers;const nextBucket=drawerBuckets.get(normTokenLocal(nextDrawers));const currentStillFits=nextBucket&&nextBucket.items.some(v=>String(v.id)===String(it.id));if(nextBucket&&!currentStillFits){const target=chooseDrawersTarget(nextBucket.items,it)||nextBucket.items[0];if(target&&String(target.id)!==String(it.id)){navOpen(target.id);return;}}
renderColors();};});colorTabs.style.display='';}else if(hasColorTabs){const currentNorm=normTokenLocal(curColor||colorLabel(it));if(!colorBuckets.has(currentNorm))curColor=colors[0].label;const activeNorm=normTokenLocal(curColor||colors[0].label);colorTabs.innerHTML=colors.map(c=>{const active=c.key===activeNorm;return`<button type="button" class="mMulti-tab${active?' active':''}" data-color="${esc(c.label)}">${esc(c.label)}</button>`;}).join('');colorTabs.querySelectorAll('[data-color]').forEach(btn=>{btn.onclick=()=>{const nextColor=btn.getAttribute('data-color')||'';curColor=nextColor;const nextBucket=colorBuckets.get(normTokenLocal(nextColor));const currentStillFits=nextBucket&&nextBucket.items.some(v=>String(v.id)===String(it.id));if(nextBucket&&!currentStillFits){const target=chooseTarget(nextBucket.items,nextColor)||nextBucket.items[0];if(target&&String(target.id)!==String(it.id)){navOpen(target.id);return;}}
renderColors();};});colorTabs.style.display='';}
let filteredOptions=options;if(hasTvExecTabs){const activeBucket=tvExecBuckets.get(normTokenLocal(curTvExec||tvExecs[0].label))||tvExecs[0];filteredOptions=activeBucket.items.slice().sort((a,b)=>String(colorLabel(a)||'').localeCompare(String(colorLabel(b)||''),'ru'));}else if(hasMirrorTabs){const activeBucket=mirrorBuckets.get(normTokenLocal(curMirror||mirrors[0].label))||mirrors[0];filteredOptions=activeBucket.items.slice().sort((a,b)=>String(colorLabel(a)||'').localeCompare(String(colorLabel(b)||''),'ru'));}else if(hasFillingTabs){const activeBucket=fillingBuckets.get(normTokenLocal(curFilling||fillings[0].label))||fillings[0];filteredOptions=activeBucket.items.slice().sort((a,b)=>String(colorLabel(a)||'').localeCompare(String(colorLabel(b)||''),'ru'));}else if(hasDrawerTabs){const activeBucket=drawerBuckets.get(normTokenLocal(curDrawers||drawers[0].label))||drawers[0];filteredOptions=activeBucket.items.slice().sort((a,b)=>String(colorLabel(a)||'').localeCompare(String(colorLabel(b)||''),'ru'));}else if(hasColorTabs){const activeBucket=colorBuckets.get(normTokenLocal(curColor||colors[0].label))||colors[0];filteredOptions=activeBucket.items.slice();}else if(filteredOptions.length>1){const colorRank=new Map();all.forEach(v=>{const k=normTokenLocal(colorKey(v));if(!colorRank.has(k))colorRank.set(k,colorRank.size);});filteredOptions=filteredOptions.slice().sort((a,b)=>(colorRank.get(normTokenLocal(colorKey(a)))??999)-(colorRank.get(normTokenLocal(colorKey(b)))??999)||variantStableCompare(a,b));}
const uniqueConfigCount=new Set(filteredOptions.map(v=>normTokenLocal(optionExtra(v)||String(v&&v.id||'')))).size;const hasAltConfigs=uniqueConfigCount>1;const sizeText=bucket&&bucket.label?` для размера ${bucket.label}`:'';if(hasTvExecTabs)hC.textContent=`Выберите исполнение и цвет${sizeText}`;else if(hasMirrorTabs)hC.textContent=`Выберите исполнение${sizeText}`;else if(hasFillingTabs)hC.textContent=`Выберите наполнение${sizeText}`;else if(hasDrawerTabs)hC.textContent=`Выберите количество ящиков${sizeText}`;else if(hasColorTabs&&hasAltConfigs)hC.textContent=`Выберите цвет и вариант${sizeText}`;else if(hasColorTabs)hC.textContent=`Выберите цвет${sizeText}`;else if(hasAltConfigs)hC.textContent=`Другие варианты комплекта${sizeText}`;else hC.textContent=`Варианты${sizeText}`;if(sofaModels().on&&!hasTvExecTabs&&!hasMirrorTabs&&!hasFillingTabs&&!hasDrawerTabs)
hC.textContent='Цвета'+(bucket&&bucket.label&&sizes.length>1?' '+bucket.label:'');listC.innerHTML=renderVariantCards(filteredOptions,hasAltConfigs);listC.style.display=filteredOptions.length?'':'none';secC.style.display='';}
wSel.onchange=()=>{const nextKey=String(wSel.value||'');if(!nextKey||!sizeBuckets.has(nextKey))return;curSizeKey=nextKey;renderExecSelect();let items=currentFilteredItems();if(isKitchen){const prevItems=(sizeBuckets.get(variantSizeKey(it))||{items:[it]}).items;const myExec=kitchenExecKey(it,prevItems);const sameExec=items.filter(v=>kitchenExecKey(v,items)===myExec);if(sameExec.length){items=sameExec;}else{const myHood=kitchenExecFlags(it,prevItems).hood;const sameHood=items.filter(v=>kitchenExecFlags(v,items).hood===myHood);if(sameHood.length)items=sameHood;}}else if(sizeKeepTab&&typeof sizeKeepTab.labelOf==='function'){try{const want=normTokenLocal(String(sizeKeepTab.cur()||sizeKeepTab.labelOf(it)||''));if(want){const sameTab=items.filter(v=>{try{return normTokenLocal(String(sizeKeepTab.labelOf(v)||''))===want;}
catch(_){return false;}});if(sameTab.length)items=sameTab;}}catch(_){}}
const target=chooseTarget(items,colorKey(it));if(target&&String(target.id)!==String(it.id))navOpen(target.id);else renderColors();};if(moreBtn){moreBtn.style.display='none';moreBtn.onclick=null;}
let modelDD=document.getElementById('mModelDD');if(modelDD&&!(sofaModels().on&&sizes.length>=2)){modelDD.remove();modelDD=null;wSel.style.display='';wSel.parentNode.style.display='';}
if(sofaModels().on&&sizes.length>=2){if(!modelDD){modelDD=document.createElement('div');modelDD.id='mModelDD';modelDD.className='mModelDD';wSel.parentNode.insertBefore(modelDD,wSel);}
wSel.style.display='none';wSel.parentNode.style.display='block';const rub=n=>Number(n).toLocaleString('ru-RU')+' \u20bd';const rowOf=b=>{const ref=b.items.find(v=>String(v.id)===String(it.id))||b.items[0];const ps=b.items.map(v=>Number(v.p)||0).filter(Boolean);const pmin=ps.length?Math.min.apply(null,ps):0;const dims=(ref.w&&ref.d)?(ref.w+' \u00d7 '+ref.d+' см'):'';const sw=attr(ref,'Ширина спального места'),sl=attr(ref,'Длина спального места');const form=(sofaMultiForm(ref)||sofaFam(ref))?'':attr(ref,'Форма');return{key:b.key,name:String(b.label||''),short:[form?form.toLowerCase():'',dims].filter(Boolean).join(' \u00b7 '),full:[form?form.toLowerCase():'',dims,(sw&&sl)?('сп. место '+sw+' \u00d7 '+sl):''].filter(Boolean).join(' \u00b7 '),price:pmin?((new Set(ps)).size>1?'от ':'')+rub(pmin):''};};const rows=sizes.map(rowOf);const cur=rows.find(r=>r.key===curSizeKey)||rows[0];modelDD.classList.remove('open');modelDD.innerHTML='<button type="button" class="fs mModelDD-btn" aria-expanded="false"><span class="mModelDD-cur"><b>'+esc(cur.name)+'</b>'
+(cur.short?'<span>'+esc(cur.short)+'</span>':'')+'</span><span class="mModelDD-ch">\u25be</span></button>'
+'<div class="mModelDD-list" role="listbox">'+rows.map(r=>'<div class="mModelDD-opt'+(r.key===cur.key?' on':'')+'" role="option" data-key="'+esc(r.key)+'"><span><b>'+esc(r.name)+'</b>'
+(r.full?'<span>'+esc(r.full)+'</span>':'')+'</span>'+(r.price?'<em>'+esc(r.price)+'</em>':'')+'</div>').join('')
+'</div>';modelDD.onclick=function(e){if(e.target.closest('.mModelDD-btn')){const open=!modelDD.classList.contains('open');modelDD.classList.toggle('open',open);modelDD.querySelector('.mModelDD-btn').setAttribute('aria-expanded',open?'true':'false');mModelDDRoom(modelDD,open);return;}
const o=e.target.closest('.mModelDD-opt');if(!o)return;modelDD.classList.remove('open');mModelDDRoom(modelDD,false);const k=o.getAttribute('data-key')||'';if(k===curSizeKey)return;wSel.innerHTML='<option value="'+esc(k)+'" selected></option>';wSel.value=k;wSel.onchange();};if(!window.__mModelDDOutside){window.__mModelDDOutside=true;document.addEventListener('click',function(e){const dd=document.getElementById('mModelDD');if(dd&&dd.classList.contains('open')&&!e.target.closest('#mModelDD')){dd.classList.remove('open');mModelDDRoom(dd,false);}});}
secW.style.display='';}else if(sizes.length>=2){wSel.dataset.kind='size';wSel.innerHTML=sizes.map(bucket=>{const primary=String(bucket.label||'Размер');const refItem=(bucket.items&&bucket.items[0])||it;const full=sizeFullLabel(bucket,refItem);return`<option value="${esc(bucket.key)}" data-short="${esc(primary)}" data-full="${esc(full)}" ${bucket.key===curSizeKey?'selected':''}>${esc(primary)}</option>`;}).join('');bindMultiSizeSelect(wSel);syncMultiSizeSelectDisplay(wSel,false);secW.style.display='';}else{wSel.dataset.kind='size';if(sizes.length){const primary=String(sizes[0].label||'Размер');const refItem=(sizes[0].items&&sizes[0].items[0])||it;const full=sizeFullLabel(sizes[0],refItem);wSel.innerHTML=`<option value="${esc(sizes[0].key)}" data-short="${esc(primary)}" data-full="${esc(full)}" selected>${esc(primary)}</option>`;bindMultiSizeSelect(wSel);syncMultiSizeSelectDisplay(wSel,false);}else{wSel.innerHTML='<option value="">Сп.Место</option>';}
const keepForWardrobeOpts=(typeof hasWardrobeAtticOption==='function')&&hasWardrobeAtticOption(it);secW.style.display=keepForWardrobeOpts?'':'none';}
if(hW){const hasSleepingPlaces=sizes.some(bucket=>String(bucket&&bucket.key||'').startsWith('sp:'));hW.textContent=sofaModels().on?'Модель':(isKitchen?'Размер / исполнение':(hasSleepingPlaces?'Сп.Место':'Размер / исполнение'));}
renderExecSelect();renderColors();const hasSizes=sizes.length>=2;const hasExec=extraSel.style.display!=='none';const hasColors=secC.style.display!=='none';const _toolsIn=(function(){const t=document.getElementById('mBedOptionTools');return!!(t&&box.contains(t)&&t.style.display!=='none'&&t.innerHTML.trim());})();box.style.display=(hasKindTabs||hasAtticTabs||hasSizes||hasExec||hasColors||_toolsIn)?'':'none';try{if(typeof mountBedOptionToolsHost==='function')mountBedOptionToolsHost();}catch(_){}
try{if(typeof mountWardrobeOptionToolsHost==='function')mountWardrobeOptionToolsHost();}catch(_){}}
function getDefaultKitchenCountertopItem(){return(window.CATALOG||[]).find(x=>normBuilderToken([x&&x.t,x&&x.c,x&&x.sheet].filter(Boolean).join(' ')).includes('столеш'))||null;}
function kitchenNeedsCountertop(it){if(!it)return false;const sh=String(it.sheet||it.c||'').trim();if(sh!=='Кухни')return false;const attrs=it.a||{};const val=String(attrs['Столешница в комплекте']||attrs['Наличие столешницы']||'').toLowerCase();if(val&&(val.includes('нет')||val.includes('без')))return false;return true;}
function makeKitchenCountertopRow(it){const top=getDefaultKitchenCountertopItem();if(!top)return null;return{kitchen_key:String(it&&it.id||''),kitchen_title:String(it&&it.t||'Кухня'),module_item_id:String(top.id||''),module_avito_id:String(top.id||''),module_art:'',module_code:'',module_title:top.t||'Столешница',module_factory:top.f||'Эра',qty:1,order:999,required:true,group:'Столешницы',comment:'Столешница добавлена автоматически в комплект кухни',match_type:'id',matched_price:Number(top.p||0)||null,matched_photo:top.img||''};}
function getKitchenCompRowsForItem(it){const rows=((window.__KITCHEN_COMP__||{})[String(it&&it.id)]||[]).slice();if(kitchenNeedsCountertop(it)){const hasTop=rows.some(r=>normBuilderToken([r.group,r.module_title,r.module_code].filter(Boolean).join(' ')).includes('столеш'));if(!hasTop){const row=makeKitchenCountertopRow(it);if(row)rows.push(row);}}
return rows;}
function getKitCompRowStockQty(row,modItem){const parts=mfParts(modItem);if(parts&&STOCK.loaded)return mfQty(parts);if(!STOCK||!STOCK.loaded)return 0;if(modItem)return Math.max(0,Number(modItem._stockQty)||0);if(row&&Array.isArray(row.component_arts)&&row.component_arts.length){let minQty=Infinity;for(const art of row.component_arts){const key=normArt(art);if(!key)return 0;minQty=Math.min(minQty,getStockQtyByArt(key));}
return Number.isFinite(minQty)?Math.max(0,minQty):0;}
const art=row&&(row.module_art||row.supplier_art||row.art||'');return art?getStockQtyByArt(art):0;}
function renderKitComposition(it){const box=document.getElementById('mKitComp'),list=document.getElementById('mKitCompList'),stats=document.getElementById('mKitStats');if(!box||!list)return;const comp=getKitchenCompRowsForItem(it);if(!comp||!comp.length){box.style.display='none';return;}
const ownerId=String(it.id);const groups=buildKitCompGroups(comp,ownerId);const activeRows=groups.map(g=>g.active).filter(Boolean);let totalModules=0,kitSum=0,kitSumKnown=0,inStockCount=0,hasStock=STOCK.loaded;activeRows.forEach(row=>{const q=Number(row.qty)||1;totalModules+=q;const m=findItemById(row.module_avito_id||row.module_item_id);const price=m?getModuleCardDisplayPrice(m,(row.matched_price||row.price)):Number(row.matched_price||row.price||0);if(price){kitSum+=Number(price)*q;kitSumKnown+=q;}
if(m&&shouldShowSeatOption(m)){const extra=getSeatOptionExtraPrice(m.id);if(extra>0)kitSum+=extra*q;}});if(hasStock){inStockCount=kitCompStockSummary(activeRows,row=>row.qty,row=>findItemById(row.module_avito_id||row.module_item_id)).inStockUnits;}
if(window.__CUR_ITEM__?.id===it.id&&mfKitOwner(it)){
 const cfg=mfActiveKit(it,activeRows);
 if(cfg){window.mfCustomKit=it.id;document.getElementById('mPri').textContent=rub(cfg.total);updateModalStockBadge(it);favSyncVariantUrl(it.id);}
	 else if(window.mfCustomKit===it.id){window.mfCustomKit=null;document.getElementById('mPri').textContent=getItemInitialPriceText(it);favSyncVariantUrl(it.id);}
 }
 const statsHtml=[`<div class="kitStat">Модулей: <b>${totalModules}</b></div>`,`<div class="kitStat accent">Сумма комплекта: <b>${kitSum.toLocaleString('ru-RU')} ₽</b></div>`,hasStock?`<div class="kitStat ${inStockCount===totalModules?'ok':''}">В наличии: <b>${inStockCount}/${totalModules}</b></div>`:`<div class="kitStat">Остатки не загружены</div>`].join('');if(stats)stats.innerHTML=statsHtml;list.innerHTML=groups.map(group=>{const row=group.active;const modItem=findItemById(row.module_avito_id||row.module_item_id);const title=(modItem&&modItem.t)||row.module_title||row.module_code||'—';const price=modItem?getModuleCardDisplayPrice(modItem,row.matched_price):Number(row.matched_price||0);const photo=(modItem&&modItem.img)||row.matched_photo||'';const qty=Number(row.qty)||1;const clickable=!!(modItem&&modItem.id);const click=clickable?`onclick="if(event.target.closest('.kitVariantSelect,.kitCard-bedopt')) return; navOpen('${esc(modItem.id)}')"`:'';const priceTxt=price?(Number(price).toLocaleString('ru-RU')+' ₽'):'—';const stockBadge=hasStock?(()=>{const stockQty=getKitCompRowStockQty(row,modItem);if(stockQty>=qty)return'<span class="kitCard-stock ok">В наличии</span>';if(stockQty>0)return'<span class="kitCard-stock part">В наличии '+stockQty+' из '+qty+'</span>';return'<span class="kitCard-stock">Под заказ</span>';})():'<span class="kitCard-stock">Нет данных</span>';const bedOptSummary=(modItem&&shouldShowBedOptions(modItem))?getBedOptionShortBadge(modItem):'';const seatOptSummary=(modItem&&shouldShowSeatOption(modItem))?getSeatOptionShortBadge(modItem):'';const meta=[row.module_factory||(modItem&&modItem.f),modItem&&modItem.art?modItem.art:(row.module_art||''),].filter(Boolean).join(' · ');const compDetails=getModuleMessageDetails({id:modItem&&modItem.id,title:title,color:row.module_color||row.color||row.matched_color||'',variantLabel:modItem?getWardrobeVariantLabelForItem(modItem):''},modItem);const variantTabs=renderKitVariantTabs(ownerId,group.key,group.rows,row);const bedOptButton=(!variantTabs&&modItem&&shouldShowBedOptions(modItem))?`<button type="button" class="kitCard-bedopt" onclick="event.stopPropagation(); openMiniBedOptionPopup(event,'${esc(modItem.id)}'); return false;">Опции</button>`:'';const seatOptButton=(!variantTabs&&modItem&&shouldShowSeatOption(modItem))?`<button type="button" class="kitCard-bedopt" onclick="event.stopPropagation(); openMiniSeatOptionPopup(event,'${esc(modItem.id)}'); return false;">Опции</button>`:'';const waLedButton=(modItem&&typeof shouldShowWardrobeLedOption==='function'&&shouldShowWardrobeLedOption(modItem))?`<button type="button" class="kitCard-bedopt" onclick="event.stopPropagation(); openMiniWardrobeLedPopup(event,'${esc(modItem.id)}'); return false;">Опции</button>`:'';const waLedSummary=(waLedButton&&isWardrobeLedOn(modItem))?'<span class="kitCard-seatbadge on">+ Подсветка</span>':'';const seatExtra=(modItem&&shouldShowSeatOption(modItem))?getSeatOptionExtraPrice(modItem.id):0;const priceWithSeat=(Number(price)||0)+seatExtra;const priceTxtFinal=priceWithSeat?(priceWithSeat.toLocaleString('ru-RU')+' ₽'):priceTxt;return`<div class="kitCard${clickable?'':' disabled'}" data-kit-owner="${esc(ownerId)}" data-kit-group="${esc(group.key)}" data-kit-item="${esc(String(row.module_avito_id || row.module_item_id || ''))}" ${click}>
      <div class="kitCard-ph">
        ${photo?`<img ${imgAttrs(photo,400)}alt="">`:'<div class="noph">📦</div>'}
        ${row.group?`<span class="kitCard-grp">${esc(row.group)}</span>`:''}
        <span class="kitCard-qty">×${qty}</span>
        ${bedOptSummary}
        ${seatOptSummary}
        ${waLedSummary}
      </div>
      <div class="kitCard-body">
        <div class="kitCard-title">${esc(title)}</div>
        ${renderModuleCardDetailsHtml(compDetails)}
        ${meta?`<div class="kitCard-meta">${esc(meta)}</div>`:''}
        ${variantTabs}
        ${(bedOptButton || seatOptButton || waLedButton)?`<div class="kitCard-tools">${bedOptButton}${seatOptButton}${waLedButton}</div>`:''}
      </div>
      <div class="kitCard-foot">
        ${stockBadge}
        <div class="kitCard-price">${priceTxtFinal}</div>
      </div>
    </div>`;}).join('');if(!list._kitVariantHandlerBound){const handler=function(ev){const sel=ev.target&&ev.target.closest?ev.target.closest('select.kitVariantSelectInput'):null;if(!sel)return;const owner=sel.getAttribute('data-kit-owner')||'';const group=sel.getAttribute('data-kit-group')||'';selectKitCompVariant(owner,group,sel.value,ev);};list.addEventListener('change',handler);list.addEventListener('input',handler);list._kitVariantHandlerBound=true;}
box.style.display='';}
let BUILDER_CART={};let BUILDER_STORE={};let BUILDER={ownerId:null,pool:[],typeFilter:'__all__',w:'',h:'',d:'',color:'',inStock:false};function cloneBuilderCart(cart){const out={};Object.entries(cart||{}).forEach(([key,entry])=>{if(!entry||!entry.m)return;out[key]={qty:Number(entry.qty)||0,m:entry.m};});return out;}
function hideCalcPanel(){const panel=document.getElementById('mCalcPanel');if(panel){panel.style.display='none';panel.classList.remove('expanded');}
document.body.classList.remove('m-calcon');}
function toggleCalcExpand(){const panel=document.getElementById('mCalcPanel');if(!panel)return;if(window.matchMedia&&window.matchMedia('(min-width:781px)').matches){panel.classList.toggle('dt-collapsed');}else{panel.classList.toggle('expanded');}}
function isCalcActive(){const panel=document.getElementById('mCalcPanel');if(!panel||panel.style.display==='none')return false;const items=(typeof BUILDER_CART==='object'&&BUILDER_CART)?Object.values(BUILDER_CART):[];return items.length>0;}
function saveBuilderSession(){const ownerId=String(BUILDER.ownerId||'');if(!ownerId)return;BUILDER_STORE[ownerId]={cart:cloneBuilderCart(BUILDER_CART),state:{typeFilter:BUILDER.typeFilter||'__all__',w:BUILDER.w||'',h:BUILDER.h||'',d:BUILDER.d||'',color:BUILDER.color||'',inStock:!!BUILDER.inStock}};}
function restoreBuilderSession(ownerId){const key=String(ownerId||'');const saved=BUILDER_STORE[key];if(saved){BUILDER_CART=cloneBuilderCart(saved.cart||{});BUILDER.typeFilter=saved.state&&saved.state.typeFilter?saved.state.typeFilter:'__all__';BUILDER.w=saved.state&&saved.state.w?saved.state.w:'';BUILDER.h=saved.state&&saved.state.h?saved.state.h:'';BUILDER.d=saved.state&&saved.state.d?saved.state.d:'';BUILDER.color=saved.state&&saved.state.color?saved.state.color:'';BUILDER.inStock=!!(saved.state&&saved.state.inStock);return;}
BUILDER_CART={};BUILDER.typeFilter='__all__';BUILDER.w='';BUILDER.h='';BUILDER.d='';BUILDER.color='';BUILDER.inStock=false;}
function resetBuilderSession(){BUILDER_STORE={};BUILDER_CART={};BUILDER.ownerId=null;BUILDER.pool=[];BUILDER.typeFilter='__all__';BUILDER.w='';BUILDER.h='';BUILDER.d='';BUILDER.color='';BUILDER.inStock=false;}
function moduleKey(m){return String(m.id||('_'+(m._raw&&(m._raw.title||''))+'_'+(m._raw&&(m._raw.type||''))));}
function moduleWidthGroup(m){const owner=findItemById_Soft(BUILDER.ownerId||'');const ownerSheet=String((owner&&(owner.sheet||owner.c||''))||'').trim();const ownerTitle=String((owner&&owner.t)||'').toLowerCase();const t=String(m.type||'').toLowerCase();const title=String(m.title||'').toLowerCase();if(ownerSheet==='Гарнитуры и комплекты'){const isLivingWidthRow=(t.includes('шкаф')||t.includes('тумбы тв')||t.includes('стеллаж')||t.includes('этажерк')||/(^|\s)шкаф(ы)?(\s|$)/.test(title)||/тумба\s*тв|тв\s*тумба|под\s*телев/.test(title)||/стеллаж/.test(title)||/этажерк/.test(title));return isLivingWidthRow?'living-width':'other';}
if(ownerSheet==='Спальные гарнитуры'){const isBedroomWidthRow=(t.includes('шкаф')||t.includes('стеллаж')||t.includes('этажерк')||/(^|\s)шкаф(ы)?(\s|$)/.test(title)||/стеллаж/.test(title)||/этажерк/.test(title));return isBedroomWidthRow?'bedroom-width':'other';}
if(ownerSheet==='Прихожие и обувницы'||ownerTitle.includes('прихож')){const isHanger=/вешалк/.test(title)||(t.includes('вешал')&&!title.includes('прихож'));const isHallwayUnit=title.includes('прихож')&&!isHanger;const isHallwayWidthRow=(t.includes('шкаф')||t.includes('тумбы')||t.includes('обувниц')||t.includes('стеллаж')||t.includes('этажерк')||/(^|\s)шкаф(ы)?(\s|$)|шкаф-?пенал/.test(title)||/тумб|обувниц/.test(title)||/стеллаж/.test(title)||/этажерк/.test(title)||isHallwayUnit);return isHallwayWidthRow?'hallway-width':'other';}
if(t.includes('навесн')||t.includes('верхн'))return'top';if(t.includes('напольн')||t.includes('нижн')||t.includes('под мойк')||t.includes('пенал'))return'bottom';return'other';}
function cartGet(m){const v=BUILDER_CART[moduleKey(m)];return v?(v.qty||0):0;}
function cartSet(m,qty){const oldQty=cartGet(m);const k=moduleKey(m);if(qty<=0)delete BUILDER_CART[k];else BUILDER_CART[k]={qty:qty,m:m};if(qty>oldQty){try{if(window.statsTrack)statsTrack('add_module',{ownerId:BUILDER.ownerId||'',module_id:m&&m.id?m.id:'',module_title:m&&m.title?m.title:'',module_type:m&&m.type?m.type:'',module_color:m&&m.color?m.color:'',qty:qty,added:qty-oldQty});}catch(_){}}
saveBuilderSession();renderCalcPanel();const cardEl=document.querySelector(`[data-mk="${esc(k)}"]`);if(cardEl){const q=qty>0?qty:0;const qv=cardEl.querySelector('.qty-val');if(qv)qv.textContent=q;cardEl.classList.toggle('qty-active',q>0);const ch=cardEl.querySelector('.kitCard-chosen');if(q>0){if(!ch){const span=document.createElement('span');span.className='kitCard-chosen';span.textContent='Выбрано';const ph=cardEl.querySelector('.kitCard-ph');if(ph)ph.appendChild(span);}}else{if(ch)ch.remove();}}}
function cartInc(m){cartSet(m,cartGet(m)+1);}
function cartDec(m){const cur=cartGet(m);if(cur>0)cartSet(m,cur-1);}
function cartClear(){BUILDER_CART={};saveBuilderSession();renderCalcPanel();renderBuilderGrid();}
function calcSummary(){const items=Object.values(BUILDER_CART);if(!items.length)return{count:0,width:0,sum:0,groups:{top:0,bottom:0,other:0,living:0,bedroom:0,hallway:0}};let totalCount=0,totalSum=0;let widthTop=0,widthBottom=0,widthLiving=0,widthBedroom=0,widthHallway=0;items.forEach(({qty,m})=>{totalCount+=qty;const linkedItem=m&&m.id?findItemById(m.id):null;const currentPrice=linkedItem?getModuleCardDisplayPrice(linkedItem,m.price):Number(m.price||0);const seatX=(linkedItem&&typeof getSeatOptionExtraPrice==='function')?getSeatOptionExtraPrice(linkedItem.id):0;if(currentPrice||seatX)totalSum+=(Number(currentPrice)+seatX)*qty;const g=moduleWidthGroup(m);const w=Number(m.width)||0;if(g==='top')widthTop+=w*qty;if(g==='bottom')widthBottom+=w*qty;if(g==='living-width')widthLiving+=w*qty;if(g==='bedroom-width')widthBedroom+=w*qty;if(g==='hallway-width')widthHallway+=w*qty;});const owner=findItemById_Soft(BUILDER.ownerId||'');const ownerSheet=String((owner&&(owner.sheet||owner.c||''))||'').trim();const width=ownerSheet==='Гарнитуры и комплекты'?widthLiving:(ownerSheet==='Спальные гарнитуры'?widthBedroom:(ownerSheet==='Прихожие и обувницы'?widthHallway:Math.max(widthTop,widthBottom)));return{count:totalCount,width,sum:totalSum,groups:{top:widthTop,bottom:widthBottom,other:0,living:widthLiving,bedroom:widthBedroom,hallway:widthHallway}};}
function renderCalcPanel(){const panel=document.getElementById('mCalcPanel');const priceEl=document.getElementById('mCalcPrice');const metaEl=document.getElementById('mCalcMeta');const listEl=document.getElementById('mCalcList');if(!panel||!priceEl||!metaEl||!listEl)return;const items=Object.values(BUILDER_CART);if(!items.length){panel.style.display='none';document.body.classList.remove('m-calcon');return;}
const s=calcSummary();priceEl.textContent=`${s.sum.toLocaleString('ru-RU')} ₽`;metaEl.textContent=`Выбрано: ${s.count} · Ширина: ${formatCmNumber(s.width)} см`;const cMeta=document.getElementById('mCalcCollapsedMeta');const cPrice=document.getElementById('mCalcCollapsedPrice');if(cMeta){const n=s.count;const word=(n%10===1&&n%100!==11)?'товар':(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?'товара':'товаров';cMeta.textContent=`${n} ${word}`;}
if(cPrice)cPrice.textContent=`${s.sum.toLocaleString('ru-RU')} ₽`;const order={top:0,bottom:1,'living-width':1,'bedroom-width':1,'hallway-width':1,other:2};items.sort((a,b)=>{const ga=order[moduleWidthGroup(a.m)],gb=order[moduleWidthGroup(b.m)];if(ga!==gb)return ga-gb;return String(a.m.title||'').localeCompare(String(b.m.title||''),'ru');});listEl.innerHTML=items.map(({qty,m})=>{const linkedItem=m&&m.id?findItemById(m.id):null;const unitBase=linkedItem?getModuleCardDisplayPrice(linkedItem,m.price):Number(m.price||0);const unitSeatX=(linkedItem&&typeof getSeatOptionExtraPrice==='function')?getSeatOptionExtraPrice(linkedItem.id):0;const unitPrice=Number(unitBase)+unitSeatX;const priceTotal=unitPrice?(unitPrice*qty).toLocaleString('ru-RU')+' ₽':'—';const mk=moduleKey(m);const detail=getModuleMessageDetails(m,linkedItem);const detailNote=detail?`<div class="mCalcItem-note">${esc(detail)}</div>`:'';const bedNote=(linkedItem&&shouldShowBedOptions(linkedItem))?`<div class="mCalcItem-note">${esc(getBedOptionShortText(linkedItem))}</div>`:'';return`<div class="mCalcItem">
      <div class="mCalcItem-main">
        <div class="mCalcItem-title">${esc(m.title||'—')}</div>
        ${detailNote}
        ${bedNote}
      </div>
      <div class="mCalcItem-side">
        <div class="mCalcItem-controls">
          <button type="button" class="mCalcQtyBtn" aria-label="Уменьшить" data-calc-step="-1" data-mk="${esc(mk)}">−</button>
          <div class="mCalcItem-qty">×${qty}</div>
          <button type="button" class="mCalcQtyBtn" aria-label="Увеличить" data-calc-step="1" data-mk="${esc(mk)}">+</button>
        </div>
        <div class="mCalcItem-price">${priceTotal}</div>
      </div>
    </div>`;}).join('');listEl.querySelectorAll('[data-calc-step]').forEach(btn=>{btn.onclick=(ev)=>{ev.preventDefault();ev.stopPropagation();const mk=String(btn.getAttribute('data-mk')||'');const step=Number(btn.getAttribute('data-calc-step')||'0');const entry=BUILDER_CART[mk];if(!entry||!step)return;if(step>0)cartInc(entry.m);else cartDec(entry.m);};});panel.style.display='';document.body.classList.add('m-calcon');}
function findItemById_Soft(id){return id?findItemById(id):null;}
function normBuilderToken(v){return String(v||'').toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]+/gi,' ').replace(/\s+/g,' ').trim();}
function getBuilderMultiTail(v){const raw=String(v||'').trim();if(!raw)return'';const parts=raw.split('-').map(x=>normBuilderToken(x)).filter(Boolean);const tail=parts.length?parts[parts.length-1]:'';const ml=tail.match(/^(милан)(спальня|шкаф|зеркало|кровать|тумба|комод)$/);return ml?ml[1]:tail;}
function getBuilderModelName(it){if(!it)return'';const attrs=it.a||{};return normBuilderToken(attrs['Название модели']||attrs['название модели']||'');}
function getExpectedBuilderSeries(it){if(!it)return'';const raw=getBuilderMultiTail(it.mu)||getBuilderModelName(it)||normBuilderToken((it.a&&it.a['Цвет от производителя'])||'');return raw.replace(/\s+/g,'');}
function getPoolRowSeriesKey(row){const directSeries=normBuilderToken(row&&row.series).replace(/\s+/g,'');if(directSeries)return directSeries;const linked=findItemById_Soft(row&&(row.avito_id||row.item_id));return(getBuilderMultiTail(linked&&linked.mu)||getBuilderModelName(linked)||'').replace(/\s+/g,'');}
function getPoolRowFactory(row){const linked=findItemById_Soft(row&&(row.avito_id||row.item_id));return normBuilderToken((linked&&linked.f)||(row&&row.factory)||'');}
function getPoolRowSearchBlob(row){const linked=findItemById_Soft(row&&(row.avito_id||row.item_id));return normBuilderToken([row&&row.title,row&&row.type,row&&row.category,row&&row.sheet,row&&row.color,row&&row.factory,row&&row.series,row&&row.comp_title,row&&row.module_type,row&&row.supplier_art,linked&&linked.t,linked&&linked.c,linked&&linked.sheet,linked&&linked.f,linked&&linked.mu,linked&&linked.a&&linked.a['Название модели'],linked&&linked.a&&linked.a['Цвет от производителя']].filter(Boolean).join(' '));}
function getBuilderSeriesForOwner(it){const rec=(typeof getWardrobeCoupe==='function')?getWardrobeCoupe(it):null;const sh=String((it&&(it.sheet||it.c))||'').trim();if(rec&&rec.display==='kit'&&sh==='Шкафы и буфеты')return getBuilderModelName(it)||getExpectedBuilderSeries(it);return getExpectedBuilderSeries(it);}
function filterBuilderPoolForItem(it,pool){const expected=getBuilderSeriesForOwner(it);if(!expected||!Array.isArray(pool)||!pool.length)return Array.isArray(pool)?pool.slice():[];const expectedFactory=normBuilderToken(it&&it.f);return pool.filter(row=>{const rowSeries=getPoolRowSeriesKey(row);const hay=getPoolRowSearchBlob(row);const ownerSheet=String((it&&(it.sheet||it.c||''))||'').trim();if(ownerSheet==='Кухни'&&(hay.includes('столеш')||String(row&&row.type||'').toLowerCase().includes('столеш')))return true;const rowFactory=getPoolRowFactory(row);if(expectedFactory&&rowFactory&&rowFactory!==expectedFactory)return false;if(rowSeries){if(rowSeries!==expected)return false;return true;}
if(String(row&&row.comp_owner_id||'')===String(it&&it.id||''))return true;return hay.includes(expected);});}
function getBuilderTypeOrderForItem(it){const sh=String((it&&(it.sheet||it.c||''))||'').trim();if(sh==='Кухни')return['Шкафы навесные','Шкафы напольные','Тумбы под мойку','Пеналы','Шкафы для плиты','Столешницы','Комплектующие'];if(sh==='Гарнитуры и комплекты')return['Шкафы','Антресоли','Комоды','Полки','Тумбы ТВ','Стеллажи и этажерки','Надстройки'];if(sh==='Спальные гарнитуры')return['Шкафы','Антресоли','Комоды','Тумбы','Кровати','Полки','Компьютерные столы','Гримерные столы','Стеллажи и этажерки','Зеркала','Надстройки'];if(sh==='Прихожие и обувницы'||sh==='Прихожие')return['Шкафы','Антресоли','Комоды','Тумбы и обувницы','Прихожие и вешалки','Стеллажи и этажерки','Зеркала'];const rec=(typeof getWardrobeCoupe==='function')?getWardrobeCoupe(it):null;if(rec&&rec.display==='kit')return['Шкафы','Антресоли','Стеллажи и этажерки'];return[];}
function getBuilderAllowedTypesForItem(it){const sh=String((it&&(it.sheet||it.c||''))||'').trim();const order=getBuilderTypeOrderForItem(it);if(sh==='Гарнитуры и комплекты'||sh==='Спальные гарнитуры'||sh==='Прихожие и обувницы'||sh==='Прихожие')return order;const rec=(typeof getWardrobeCoupe==='function')?getWardrobeCoupe(it):null;if(rec&&rec.display==='kit')return order;return[];}
function isModularSystemOwner(it){const sh=String((it&&(it.sheet||it.c||''))||'').trim();if(sh==='Гарнитуры и комплекты'||sh==='Спальные гарнитуры'||sh==='Прихожие и обувницы'||sh==='Прихожие')return true;const rec=(typeof getWardrobeCoupe==='function')?getWardrobeCoupe(it):null;return!!(rec&&rec.display==='kit');}
function normalizeSystemBuilderType(rawType,linked,mod,ownerSheet){const blob=normBuilderToken([rawType,mod&&mod.title,mod&&mod.sheet,mod&&mod.category,linked&&linked.t,linked&&linked.sheet,linked&&linked.c,linked&&linked.a&&linked.a['Тип модуля'],linked&&linked.a&&linked.a['Тип товара'],linked&&linked.a&&linked.a['Подвид товара']].filter(Boolean).join(' '));const titleBlob=normBuilderToken([rawType,mod&&mod.title,linked&&linked.t].filter(Boolean).join(' '));const sheetBlob=normBuilderToken([mod&&mod.sheet,mod&&mod.category,linked&&linked.sheet,linked&&linked.c].filter(Boolean).join(' '));if(ownerSheet==='Гарнитуры и комплекты'){if(titleBlob.includes('прикроват')||sheetBlob.includes('прикроватные тумбы'))return'';if(blob.includes('прихож')||blob.includes('вешал')||sheetBlob.includes('прихожие и обувницы')||sheetBlob.includes('гардеробные системы и вешалки'))return'';const peKinCenterModuleIds=new Set(['7931333056','7931197750']);const sidney1CenterIds=new Set(['8090993271','8090947506','8091649514']);const peKinCandidateId=String((linked&&linked.id)||(mod&&(mod.avito_id||mod.item_id))||'').trim();if(blob.includes('тв-зона')||blob.includes('тв зона')||(peKinCenterModuleIds.has(peKinCandidateId)&&titleBlob.includes('гостиная пекин')&&sheetBlob.includes('гарнитуры и комплекты'))||(sidney1CenterIds.has(peKinCandidateId)&&titleBlob.includes('центральная секция')&&sheetBlob.includes('гарнитуры и комплекты')))return'Тумбы ТВ';if(blob.includes('тумба под телевизор')||blob.includes('тумбы под телевизор')||blob.includes('тумба тв')||blob.includes('тумбы тв')||blob.includes('тв тумб')||blob.includes('под тв'))return'Тумбы ТВ';if(blob.includes('стеллаж')||blob.includes('этажерк'))return'Стеллажи и этажерки';if(blob.includes('полк'))return'Полки';if(blob.includes('антресол'))return'Антресоли';if(blob.includes('надстрой'))return'Надстройки';if(blob.includes('комод'))return'Комоды';if(blob.includes('шкаф')||blob.includes('пенал')||blob.includes('витрин'))return'Шкафы';return'';}
if(ownerSheet==='Спальные гарнитуры'){if(blob.includes('прихож')||blob.includes('вешал')||sheetBlob.includes('прихожие и обувницы')||sheetBlob.includes('гардеробные системы и вешалки'))return'';if(blob.includes('антресол'))return'Антресоли';if(blob.includes('надстрой'))return blob.includes('надстройка на стол')?'Надстройки':'';if(blob.includes('консол')||blob.includes('гример')||blob.includes('туалетн')||blob.includes('макияж')||blob.includes('трюмо'))return'Гримерные столы';if(titleBlob.includes('прикроват')||sheetBlob.includes('прикроватные тумбы'))return'Тумбы';if(blob.includes('кровать')||blob.includes('кроват'))return'Кровати';if(blob.includes('стол письмен')||blob.includes('письменный стол')||blob.includes('компьютерн')||blob.includes('столы')||/(^|\s)стол(\s|$)/.test(blob))return'Компьютерные столы';if(titleBlob.includes('шкаф-полка')||titleBlob.includes('шкаф полка')||titleBlob.includes('полка настенная'))return'Полки';if(titleBlob.includes('шкаф')||sheetBlob.includes('шкафы и буфеты'))return'Шкафы';if(blob.includes('зеркал'))return'Зеркала';if(blob.includes('стеллаж')||blob.includes('этажерк'))return'Стеллажи и этажерки';if(blob.includes('полк'))return'Полки';if(blob.includes('комод'))return'Комоды';if(blob.includes('шкаф')||blob.includes('пенал'))return'Шкафы';if(titleBlob.includes('тумб')&&!/телевиз|тумб\S* тв|тв тумб|под тв/.test(blob))return'Тумбы';return'';}
if(ownerSheet==='Прихожие и обувницы'||ownerSheet==='Прихожие'){if(titleBlob.includes('тумба тв')||titleBlob.includes('тумбы тв')||titleBlob.includes('под телевизор')||titleBlob.includes('под тв'))return'';if(titleBlob.includes('прикроват'))return'';if(blob.includes('стол письмен')||blob.includes('письменный стол')||blob.includes('компьютерн')||blob.includes('гример')||blob.includes('туалетн')||blob.includes('макияж')||blob.includes('трюмо')||/(^|\s)стол(\s|$)/.test(blob))return'';if(blob.includes('кровать')||blob.includes('кроват')||sheetBlob.includes('кровати')||sheetBlob.includes('прикроватные тумбы'))return'';if(titleBlob.includes('прихож')||titleBlob.includes('вешал')||sheetBlob.includes('гардеробные системы и вешалки')||sheetBlob.includes('прихожие и обувницы')){if(!titleBlob.includes('прихож')&&(titleBlob.includes('обувниц')||titleBlob.includes('тумб')))return'Тумбы и обувницы';return'Прихожие и вешалки';}
if(titleBlob.includes('пенал')&&titleBlob.includes('надстрой'))return'';if(titleBlob.includes('антресол')||blob.includes('антресол'))return'Антресоли';if(titleBlob.includes('шкаф')||sheetBlob.includes('шкафы и буфеты')||(titleBlob.includes('пенал')&&!titleBlob.includes('стеллаж')&&!titleBlob.includes('этажерк')))return'Шкафы';if(titleBlob.includes('зеркал')||sheetBlob==='зеркала')return'Зеркала';if(titleBlob.includes('стеллаж')||titleBlob.includes('этажерк')||sheetBlob.includes('стеллажи и этажерки'))return'Стеллажи и этажерки';if(titleBlob.includes('комод'))return'Комоды';if(titleBlob.includes('обувниц')||titleBlob.includes('тумб'))return'Тумбы и обувницы';if(titleBlob.includes('антресол')||blob.includes('антресол'))return'Антресоли';if(titleBlob.includes('шкаф')||titleBlob.includes('пенал')||sheetBlob.includes('шкафы и буфеты'))return'Шкафы';return'';}
return rawType||inferBuilderTypeFromItem(linked)||'';}
function isBuilderModuleAllowed(ownerItem,moduleItem){if(!isModularSystemOwner(ownerItem))return true;if(moduleItem&&moduleItem._raw&&String(moduleItem._raw.comp_owner_id||'')===String((ownerItem&&ownerItem.id)||'')){const rec=(typeof getWardrobeCoupe==='function')?getWardrobeCoupe(ownerItem):null;if(rec&&rec.display==='kit')return true;}
const allowed=getBuilderAllowedTypesForItem(ownerItem);return!!(moduleItem&&moduleItem.type&&allowed.includes(moduleItem.type));}
function normalizeKitchenBuilderType(rawType,linked,mod){const rawGroup=normBuilderToken(rawType||'');const blob=normBuilderToken([rawType,mod&&mod.title,mod&&mod.module_title,mod&&mod.module_code,linked&&linked.t,linked&&linked.sheet,linked&&linked.c,linked&&linked.a&&linked.a['Тип модуля'],linked&&linked.a&&linked.a['Тип товара'],linked&&linked.a&&linked.a['Подвид товара']].filter(Boolean).join(' '));if(rawGroup.includes('столеш')||blob.includes('столеш'))return'Столешницы';if(rawGroup.includes('под мойку')||blob.includes('под мой')||blob.includes('мойк')||/(^|\s)м\s*\d/.test(blob)||/(^|\s)m\s*\d/.test(blob))return'Тумбы под мойку';if(rawGroup==='верх'||rawGroup.includes('верхн'))return'Шкафы навесные';if(rawGroup==='низ'||rawGroup.includes('нижн'))return'Шкафы напольные';if(blob.includes('пенал'))return'Пеналы';if(blob.includes('плит')||blob.includes('духов'))return'Шкафы для плиты';if(blob.includes('навес')||blob.includes('верх')||blob==='верх'||/(^|\s)в\d/.test(blob))return'Шкафы навесные';if(blob.includes('напол')||blob.includes('нижн')||blob==='низ'||/(^|\s)н\d/.test(blob)||/(^|\s)стол($|\s)/.test(blob)||blob.includes('рабоч'))return'Шкафы напольные';if(blob.includes('стенов')||blob.includes('панел')||blob.includes('фурнит')||blob.includes('комплект')||blob.includes('цокол')||blob.includes('карниз')||blob.includes('планк')||blob.includes('сушк'))return'Комплектующие';return'Комплектующие';}
function getBuilderSimpleColor(linked,raw){const attrs=(linked&&linked.a)||{};const rawAttrs=(raw&&raw.a)||{};return String((linked&&linked.col)||(raw&&raw.color)||attrs['Основной цвет']||attrs['Цвет']||rawAttrs['Основной цвет']||rawAttrs['Цвет']||rawAttrs['Цвет от производителя']||'').trim();}
function shouldModuleDimsBeMm(rawW,rawH,rawD,linked,raw,ownerItem){if(dimsLookLikeMm(rawW,rawH,rawD))return true;const ownerSheet=String((ownerItem&&(ownerItem.sheet||ownerItem.c||''))||'').trim();const rawIsKitchenComp=!!(raw&&(raw._from_comp||raw.comp_owner_id||String(raw.item_id||'').indexOf('comp:')===0));if(ownerSheet==='Кухни'&&rawIsKitchenComp&&!linked)return true;return false;}
function moduleDimToCm(value,useMm){if(value===undefined||value===null||String(value).trim()==='')return null;const n=Number(value);if(!Number.isFinite(n))return value;const out=useMm?(n/10):n;return Math.round(out*10)/10;}
function formatModuleDims(m){if(!m)return'';const parts=[m.width,m.height,m.depth].filter(v=>v!==undefined&&v!==null&&String(v).trim()!=='').map(v=>formatCmNumber(v));return parts.length?(parts.join('×')+' см'):'';}
function normModuleMsgToken(v){return String(v||'').toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]+/gi,' ').replace(/\s+/g,' ').trim();}
function cleanModuleMsgValue(v){let s=String(v||'').trim();if(!s)return'';s=s.replace(/\s+/g,' ');s=s.replace(/\s+(90|120|140|160|180|200)$/i,'').trim();return s;}
function getModuleComparableModel(it){if(!it)return'';const a=it.a||{};const explicit=a['Название модели']||a['Модель']||'';if(explicit)return normModuleMsgToken(explicit);const title=String(it.t||'').replace(/ё/g,'е');if(/Комод\s+К800/i.test(title))return normModuleMsgToken('К800');return'';}
function getComparableModuleVariantItems(linkedItem){if(!linkedItem)return[];const a=linkedItem.a||{};const model=getModuleComparableModel(linkedItem);if(!model)return[];const w=String(linkedItem.w??'').trim();const h=String(linkedItem.h??'').trim();const d=String(linkedItem.d??'').trim();const factory=normModuleMsgToken(linkedItem.f||'');const sheet=normModuleMsgToken(linkedItem.sheet||linkedItem.c||'');return(Array.isArray(CATALOG)?CATALOG:[]).filter(x=>{if(!x||!x.a)return false;const xa=x.a||{};if(factory&&normModuleMsgToken(x.f||'')!==factory)return false;if(sheet&&normModuleMsgToken(x.sheet||x.c||'')!==sheet)return false;if(getModuleComparableModel(x)!==model)return false;if(String(x.w??'').trim()!==w)return false;if(String(x.h??'').trim()!==h)return false;if(String(x.d??'').trim()!==d)return false;return true;});}
function shouldShowModuleVariantField(linkedItem,field){if(!linkedItem||!field)return false;const current=cleanModuleMsgValue((linkedItem.a||{})[field]);if(!current)return false;const items=getComparableModuleVariantItems(linkedItem);if(items.length<2)return false;const values=new Set();items.forEach(x=>{const val=cleanModuleMsgValue((x.a||{})[field]);if(val)values.add(normModuleMsgToken(val));});return values.size>1;}
function addDedupModuleDetail(parts,seen,label,value){const val=cleanModuleMsgValue(value);if(!val)return;const valKey=normModuleMsgToken(val);if(val.split('·').some(part=>seen.has(normModuleMsgToken(part))))return;const key=normModuleMsgToken((label?label+' ':'')+val);if(seen.has(key)||seen.has(valKey))return;seen.add(key);seen.add(valKey);parts.push(label?(label+': '+val):val);}
function getModuleMessageDetails(m,linkedItem){const a=(linkedItem&&linkedItem.a)||{};const parts=[];const seen=new Set();const add=(label,value)=>addDedupModuleDetail(parts,seen,label,value);const addPlain=(value)=>addDedupModuleDetail(parts,seen,'',value);const color=a['Цвет от производителя']||a['Цвет производителя']||a['Основной цвет']||a['Цвет']||(linkedItem&&linkedItem.col)||(m&&m.color)||'';add('цвет',color);if(linkedItem){['Зеркало','Наполнение','Исполнение','Количество ящиков','Что есть у товара'].forEach(field=>{if(shouldShowModuleVariantField(linkedItem,field))addPlain(a[field]);});}else{const variantLabel=String((m&&m.variantLabel)||'').trim();if(variantLabel){variantLabel.split('·').map(x=>x.trim()).filter(Boolean).forEach(addPlain);}}
if(linkedItem&&typeof shouldShowSeatOption==='function'&&shouldShowSeatOption(linkedItem)&&isSeatOptionOn(linkedItem.id)){const sopt=getSeatOption(linkedItem.id);if(sopt&&getSeatVariants(sopt)){const vcol=getSeatVariantColor(sopt,linkedItem.id);if(vcol)addPlain((sopt.optBadge||'Куб')+': '+vcol);}else if(sopt){addPlain(sopt.optBadge||sopt.seatTitle);}}
if(linkedItem&&typeof hasWardrobeAtticOption==='function'&&hasWardrobeAtticOption(linkedItem)){const effKey=getWardrobeAtticEffectiveKey(linkedItem);if(effKey!=='base'){const v=getWardrobeAtticVariantByKey(getWardrobeAttic(linkedItem),effKey);if(v&&v.parts&&v.parts.length)addPlain(v.parts.length>1?'с антресолями':'с антресолью');if(v&&v.led)addPlain('с подсветкой');}}
return parts.join('; ');}
function renderModuleCardDetailsHtml(details){const raw=String(details||'').trim();if(!raw)return'';const parts=raw.split(';').map(x=>x.trim()).filter(Boolean);if(!parts.length)return'';const colorIdx=parts.findIndex(x=>/^цвет\s*:/i.test(x));const color=colorIdx>=0?parts[colorIdx]:'';const others=parts.filter((_,i)=>i!==colorIdx);const rows=[];if(color){const v=color.replace(/^цвет\s*:\s*/i,'').trim();rows.push(`<div class="kitCard-detail-line color"><b>цвет:</b> ${esc(v)}</div>`);}
if(others.length){rows.push(`<div class="kitCard-detail-line extra">${esc(others.join(' · '))}</div>`);}
return rows.length?`<div class="kitCard-details">${rows.join('')}</div>`:'';}
function getProductVkMessageDetailLines(it){if(!it)return[];const a=it.a||{};const parts=[];const seen=new Set();const add=(label,value)=>addDedupModuleDetail(parts,seen,label,value);const addPlain=(value)=>addDedupModuleDetail(parts,seen,'',value);const color=a['Цвет от производителя']||a['Цвет производителя']||a['Основной цвет']||a['Цвет']||it.col||'';add('Цвет',color);if(shouldShowModuleVariantField(it,'Зеркало')){add('Исполнение',a['Зеркало']);}
if(shouldShowModuleVariantField(it,'Наполнение')){add('Наполнение',a['Наполнение']);}
if(shouldShowModuleVariantField(it,'Количество ящиков')){add('Ящики',a['Количество ящиков']);}
if(shouldShowModuleVariantField(it,'Что есть у товара')){add('Особенности',a['Что есть у товара']);}
if(shouldShowModuleVariantField(it,'Исполнение')){add('Исполнение',a['Исполнение']);}
return parts.map(x=>'• '+x);}
function formatModuleMessageLine(qty,m){const linkedItem=m&&m.id?findItemById(m.id):null;const title=(m&&m.title)||'—';const details=getModuleMessageDetails(m,linkedItem);let unitPrice=linkedItem?getModuleCardDisplayPrice(linkedItem,m.price):Number((m&&m.price)||0);let seatSuffix='';if(linkedItem&&typeof shouldShowSeatOption==='function'&&shouldShowSeatOption(linkedItem)&&isSeatOptionOn(linkedItem.id)){const opt=getSeatOption(linkedItem.id);if(opt){seatSuffix=(opt.optInline||' (С мягким сиденьем)');unitPrice=(Number(unitPrice)||0)+(Number(opt.seatPrice)||0);}}
const priceTotal=(Number(unitPrice)||0)*qty;const detailTxt=details?` (${details})`:'';if(priceTotal){return`• ${title}${detailTxt}${seatSuffix} ×${qty} — ${priceTotal.toLocaleString('ru-RU')} ₽`;}
return`• ${title}${detailTxt}${seatSuffix} ×${qty}`;}
function formatMaybeMmWidthCm(value){if(value===undefined||value===null||String(value).trim()==='')return'';const n=Number(value);if(!Number.isFinite(n))return String(value)+' см';const cm=n>=450?(n/10):n;return formatCmNumber(cm)+' см';}
function getWardrobeVariantLabelForItem(it){if(!it||!it.a)return'';const model=String(it.a['Название модели']||'').trim();const factory=String(it.f||'').trim();if(factory!=='Эра'||!['Адель','Дуэт','Трио','Квадро'].includes(model))return'';const parts=[];const mirror=String(it.a['Зеркало']||'').trim();const filling=String(it.a['Наполнение']||'').trim();if(mirror&&['Дуэт','Трио','Квадро'].includes(model))parts.push(mirror);if(filling&&['Адель','Дуэт'].includes(model))parts.push(filling);return parts.join(' · ');}
function normalizeModule(m,ownerItem){const linked=findItemById_Soft(m.avito_id||m.item_id);const ownerSheet=String((ownerItem&&(ownerItem.sheet||ownerItem.c||''))||'').trim();const type=ownerSheet==='Кухни'?normalizeKitchenBuilderType(m.type||'',linked,m):(normalizeSystemBuilderType(m.type||'',linked,m,ownerSheet)||(isModularSystemOwner(ownerItem)?'':(m.type||inferBuilderTypeFromItem(linked)||'')));const rawW=m.width||(linked&&linked.w)||null;const rawH=m.height||(linked&&linked.h)||null;const rawD=m.depth||(linked&&linked.d)||null;const useMm=shouldModuleDimsBeMm(rawW,rawH,rawD,linked,m,ownerItem);const rawStockQty=getRawModuleStockQty(m);const linkedStockQty=linked?Math.max(0,Number(linked._stockQty)||0):0;const stockQty=linked?linkedStockQty:rawStockQty;return{id:(linked&&linked.id)||m.avito_id||m.item_id||'',title:(linked&&linked.t)||m.title||'',price:(linked&&linked.p)||m.price||null,photo:(linked&&linked.img)||m.photo||'',type:type,width:moduleDimToCm(rawW,useMm),height:moduleDimToCm(rawH,useMm),depth:moduleDimToCm(rawD,useMm),factory:m.factory||(linked&&linked.f)||'',color:getBuilderSimpleColor(linked,m),variantLabel:getWardrobeVariantLabelForItem(linked),inStock:!!((linked&&linked._inStock)||rawStockQty>0),stockQty:stockQty,linked:!!linked,_raw:m};}
function inferBuilderTypeFromItem(linked){if(!linked)return'';const sh=String(linked.sheet||linked.c||'').trim();const sub=String((linked.a&&(linked.a['Подвид товара']||linked.a['Вид товара']))||'').trim();const blob=normBuilderToken([linked.t,sh,sub].filter(Boolean).join(' '));if(sh==='Прихожие и обувницы'||blob.includes('прихож'))return'Прихожие и вешалки';if(sh==='Шкафы и буфеты'||blob.includes('шкаф'))return'Шкафы';if(sh==='Комоды и тумбы'||blob.includes('комод'))return'Комоды';if(sh==='Тумбы под телевизор'||blob.includes('тумба под тв'))return'Тумбы ТВ';if(sh==='Стеллажи и этажерки')return'Стеллажи и этажерки';if(sh==='Полки')return'Полки';if(sh==='Зеркала')return'Зеркала';if(sh==='Столы'||blob.includes('стол'))return'Компьютерные столы';if(sh==='Кровати'||blob.includes('кровать'))return'Кровати';if(sh==='Прикроватные тумбы')return'Прикроватные тумбы';return sh||sub||'';}
function isAgavaKitchenItem(it){return String((it&&(it.sheet||it.c||''))||'').trim()==='Кухни'&&getExpectedBuilderSeries(it)==='агава';}
function getKitchenDisplayColor(it){const a=(it&&it.a)||{};if(isAgavaKitchenItem(it)){return String(a['Цвет от производителя']||a['Цвет производителя']||a['Цвет']||a['Основной цвет']||(it&&it.col)||'').trim();}
return String((it&&it.col)||a['Основной цвет']||a['Цвет']||a['Цвет от производителя']||'').trim();}
function normalizeAgavaBuilderColor(value){const s=String(value||'').trim();const map={'Акация белая-аква':'Аква','Акация белая/Аква':'Аква','Акация белая-моренга':'Моренга','Акация белая/Моренга':'Моренга','моренга':'Моренга','Акация белая-сапфир':'Сапфир','Акация белая/Сапфир':'Сапфир','сапфир':'Сапфир','Акация белая-мята':'Мята','Акация белая/Мята':'Мята','светлая':'Лиственница светлая','темная':'Лиственница темная'};return map[s]||s;}
function getAgavaKitchenItems(){return(window.CATALOG||[]).filter(x=>isAgavaKitchenItem(x));}
function makeCompPseudoId(ownerId,row,idx){const title=String((row&&(row.module_title||row.module_code||row.module_art))||'Модуль');return'comp:'+String(ownerId||'')+':'+String((row&&row.order)||idx||0)+':'+title;}
function normAgavaModuleCode(v){return String(v||'').toUpperCase().replace(/Ё/g,'Е').replace(/\s+/g,'').replace(/-([0-9])Я/g,'-$1Я').trim();}
function agavaCodeMatches(needle,candidate){const n=normAgavaModuleCode(needle);const c=normAgavaModuleCode(candidate);if(!n||!c)return false;if(n===c)return true;const cParts=c.split('/').map(normAgavaModuleCode).filter(Boolean);const nParts=n.split('/').map(normAgavaModuleCode).filter(Boolean);return cParts.includes(n)||nParts.includes(c)||nParts.some(x=>cParts.includes(x));}
function extractAgavaModuleCodeFromCompRow(row){const raw=String((row&&(row.module_title||row.module_code||row.title))||'').toUpperCase().replace(/Ё/g,'Е');const m=raw.match(/(ВВУС|ВВС|ВВУ|ВУС|ВС|ВУ|ВВ|В|НПМ|НПЛ|НУ|Н|М|ПВ|П)\s*-?\s*(\d{3,4})(?:\s*-?\s*(\d)\s*Я)?\s*(Д)?/);if(!m)return'';let code=m[1]+m[2];if(m[3])code+='-'+m[3]+'Я';if(m[4])code+='Д';return normAgavaModuleCode(code);}
function getStockQtyByArt(art){const key=normArt(art);if(!key||!STOCK.loaded||!STOCK.map)return 0;return Object.prototype.hasOwnProperty.call(STOCK.map,key)?Math.max(0,Number(STOCK.map[key])||0):0;}
function getRawModuleStockQty(raw){if(!STOCK.loaded||!raw)return 0;const arts=Array.isArray(raw.component_arts)?raw.component_arts:[];if(arts.length){let minQty=Infinity;for(const art of arts){const key=normArt(art);if(!key)return 0;minQty=Math.min(minQty,getStockQtyByArt(key));}
return Number.isFinite(minQty)?Math.max(0,minQty):0;}
const singleArt=raw.supplier_art||raw.art||raw.module_art||'';return singleArt?getStockQtyByArt(singleArt):0;}
function augmentBuilderPoolWithComposition(it,pool){const src=Array.isArray(pool)?pool.slice():[];const comp=getKitchenCompRowsForItem(it);const seen=new Set(src.map(row=>String((row&&(row.avito_id||row.item_id))||'').trim()).filter(Boolean));const ownerColor=getKitchenDisplayColor(it);comp.forEach((row,idx)=>{const rowId=String((row&&(row.module_avito_id||row.module_item_id||row.avito_id||row.item_id))||'').trim();if(rowId&&seen.has(rowId))return;const linked=findItemById_Soft(rowId);const title=(linked&&linked.t)||row.module_title||row.module_code||row.module_art||'Модуль';const pseudoId=rowId||makeCompPseudoId(it&&it.id,row,idx);src.unshift({item_id:pseudoId,avito_id:rowId||'',title:title,price:(linked&&linked.p)||row.matched_price||row.price||null,photo:(linked&&linked.img)||row.matched_photo||row.photo||'',supplier_art:row.module_art||row.module_code||'',type:row.group||inferBuilderTypeFromItem(linked)||'',width:(linked&&linked.w)||row.width||null,height:(linked&&linked.h)||row.height||null,depth:(linked&&linked.d)||row.depth||null,factory:(linked&&linked.f)||row.module_factory||'',color:getBuilderSimpleColor(linked,{color:ownerColor,a:{'Цвет':ownerColor}}),sheet:(linked&&linked.sheet)||'',category:(linked&&linked.c)||'',comp_owner_id:String(it&&it.id||''),comp_order:row.order||idx,comp_title:String(row.module_title||row.module_code||title||'').toLowerCase().trim(),component_arts:Array.isArray(row.component_arts)?row.component_arts:[],component_prices:Array.isArray(row.component_prices)?row.component_prices:[]});if(rowId)seen.add(rowId);else seen.add(pseudoId);});return src;}
function augmentKitchenPoolWithFamilyModules(it,pool){const sh=String((it&&(it.sheet||it.c||''))||'').trim();if(sh!=='Кухни')return Array.isArray(pool)?pool.slice():[];const src=Array.isArray(pool)?pool.slice():[];const expected=getExpectedBuilderSeries(it);if(!expected)return src;const seen=new Set(src.map(row=>String((row&&(row.avito_id||row.item_id))||'').trim()).filter(Boolean));(window.CATALOG||[]).forEach(rowItem=>{if(!rowItem)return;const rowSheet=String((rowItem.sheet||rowItem.c||'')||'').trim();if(rowSheet!=='Кухонные модули')return;const rowSeries=getBuilderMultiTail(rowItem.mu)||getBuilderModelName(rowItem)||'';if(rowSeries!==expected)return;const rowId=String((rowItem.id||rowItem.avito_id||rowItem.avito||'')||'').trim();if(!rowId||seen.has(rowId))return;src.push({item_id:rowId,avito_id:rowId,title:rowItem.t||'Модуль',price:rowItem.p||null,photo:rowItem.img||'',supplier_art:rowItem.supplier_art||'',type:inferBuilderTypeFromItem(rowItem)||'',width:rowItem.w||null,height:rowItem.h||null,depth:rowItem.d||null,factory:rowItem.f||'',color:getBuilderSimpleColor(rowItem,null),sheet:rowItem.sheet||'',category:rowItem.c||''});seen.add(rowId);});return src;}
function makeBuilderRowFromKitchenComp(row,fallbackType){const rowId=String(row.module_avito_id||row.module_item_id||'').trim();const rowItem=rowId?findItemById_Soft(rowId):null;const title=(rowItem&&rowItem.t)||row.module_title||row.module_code||row.module_art||fallbackType||'Модуль';const price=Number((rowItem&&rowItem.p)||row.matched_price||row.price||0)||null;return{item_id:rowId||('comp:'+String(row.kitchen_key||'')+':'+String(row.order||'')+':'+title),avito_id:rowId,title:title,price:price,photo:(rowItem&&rowItem.img)||row.matched_photo||'',supplier_art:row.module_art||row.module_code||'',type:row.group||row.module_type||fallbackType||'',width:(rowItem&&rowItem.w)||row.width||null,height:(rowItem&&rowItem.h)||row.height||null,depth:(rowItem&&rowItem.d)||row.depth||null,factory:(rowItem&&rowItem.f)||row.module_factory||'',color:row.color||getBuilderSimpleColor(rowItem,null),sheet:(rowItem&&rowItem.sheet)||'Кухонные модули',category:(rowItem&&rowItem.c)||'Кухонные модули',comp_owner_id:String(row.kitchen_key||''),comp_order:row.order||0,comp_title:String(row.module_title||row.module_code||title||'').toLowerCase().trim(),component_arts:Array.isArray(row.component_arts)?row.component_arts:[],component_prices:Array.isArray(row.component_prices)?row.component_prices:[],_from_comp:true};}
function augmentAgavaPoolWithAllColorModules(it,pool){if(!isAgavaKitchenItem(it))return Array.isArray(pool)?pool.slice():[];const src=(Array.isArray(pool)?pool.slice():[]).filter(row=>{if(row&&row.comp_owner_id)return false;const blob=normBuilderToken([row&&row.type,row&&row.title,row&&row.module_title].filter(Boolean).join(' '));return!blob.includes('столеш');});const seen=new Set(src.map(row=>String((row&&(row.item_id||row.avito_id))||'').trim()).filter(Boolean));const data=window.__AGAVA_MODULES__&&window.__AGAVA_MODULES__.colors?window.__AGAVA_MODULES__.colors:{};Object.keys(data).forEach(color=>{const rows=Array.isArray(data[color])?data[color]:[];rows.forEach((row,idx)=>{const built=Object.assign({},row);built.color=normalizeAgavaBuilderColor(color);built.agava_owner_id=String(it&&it.id||'');built.comp_order=Number(row.sort||idx||0);built.comp_title=String(row.title||row.agava_module_code||'').toLowerCase().trim();const key=String(built.item_id||built.avito_id||'').trim();if(key&&seen.has(key))return;src.push(built);if(key)seen.add(key);});});return src;}
function augmentKitchenPoolWithCountertops(it,pool){const sh=String((it&&(it.sheet||it.c||''))||'').trim();if(sh!=='Кухни')return Array.isArray(pool)?pool.slice():[];const src=Array.isArray(pool)?pool.slice():[];const seen=new Set(src.map(row=>String((row&&(row.avito_id||row.item_id))||'').trim()).filter(Boolean));const ownerId=String(it&&it.id||'');const rawRows=((window.__KITCHEN_COMP__||{})[ownerId]||[]);const explicitTopRows=rawRows.filter(row=>{const blob=normBuilderToken([row.group,row.module_title,row.module_code,row.module_type].filter(Boolean).join(' '));return blob.includes('столеш');});if(explicitTopRows.length){explicitTopRows.forEach(row=>{const built=makeBuilderRowFromKitchenComp(row,'Столешницы');const key=String(built.avito_id||built.item_id||'').trim();if(key&&seen.has(key))return;src.push(built);if(key)seen.add(key);});}
if(!kitchenNeedsCountertop(it))return src;(window.CATALOG||[]).forEach(rowItem=>{if(!rowItem)return;const blob=normBuilderToken([rowItem.t,rowItem.c,rowItem.sheet].filter(Boolean).join(' '));if(!blob.includes('столеш'))return;const rowId=String(rowItem.id||'').trim();if(!rowId||seen.has(rowId))return;src.push({item_id:rowId,avito_id:rowId,title:rowItem.t||'Столешница',price:rowItem.p||null,photo:rowItem.img||'',supplier_art:rowItem.art||'',type:'Столешницы',width:rowItem.w||null,height:rowItem.h||null,depth:rowItem.d||null,factory:rowItem.f||'',color:getBuilderSimpleColor(rowItem,null),sheet:rowItem.sheet||'',category:rowItem.c||''});seen.add(rowId);});return src;}
function augmentSystemPoolWithFamilyModules(it,pool){if(!isModularSystemOwner(it))return Array.isArray(pool)?pool.slice():[];const src=Array.isArray(pool)?pool.slice():[];const expected=getBuilderSeriesForOwner(it);if(!expected)return src;const ownerSheet=String((it&&(it.sheet||it.c||''))||'').trim();const ownerFactory=normBuilderToken(it&&it.f);const kitOwnerRec2=(typeof getWardrobeCoupe==='function')?getWardrobeCoupe(it):null;const seen=new Set(src.map(row=>String((row&&(row.avito_id||row.item_id))||'').trim()).filter(Boolean));(window.CATALOG||[]).forEach(rowItem=>{if(!rowItem)return;const rowId=String((rowItem.id||rowItem.avito_id||rowItem.avito||'')||'').trim();if(!rowId||rowId===String(it.id||'')||seen.has(rowId))return;const rowSeries=getBuilderMultiTail(rowItem.mu)||getBuilderModelName(rowItem)||'';if(rowSeries!==expected)return;if(window.__WARDROBE_COUPE__&&window.__WARDROBE_COUPE__[rowId])return;const rowFactory=normBuilderToken(rowItem.f||'');if(ownerFactory&&rowFactory&&rowFactory!==ownerFactory)return;const rowSheet=String((rowItem.sheet||rowItem.c||'')||'').trim();const titleNorm=normBuilderToken(rowItem.t||'');const isEraPekinCenter=ownerSheet==='Гарнитуры и комплекты'&&expected==='пекин'&&rowSheet==='Гарнитуры и комплекты'&&['7931333056','7931197750'].includes(rowId);const isMikonSidney1Center=ownerSheet==='Гарнитуры и комплекты'&&rowSheet==='Гарнитуры и комплекты'&&['8090993271','8090947506','8091649514'].includes(rowId);if((rowSheet==='Гарнитуры и комплекты'&&!isEraPekinCenter&&!isMikonSidney1Center)||rowSheet==='Спальные гарнитуры')return;if(ownerSheet==='Гарнитуры и комплекты'&&(rowSheet==='Прихожие и обувницы'||rowSheet==='Прихожие'||titleNorm.includes('прихож')||titleNorm.includes('вешал')))return;if((ownerSheet==='Прихожие и обувницы'||ownerSheet==='Прихожие')&&titleNorm.includes('модульная прихожая'))return;const raw={item_id:rowId,avito_id:rowId,title:rowItem.t||'Модуль',price:rowItem.p||null,photo:rowItem.img||'',supplier_art:rowItem.supplier_art||rowItem.art||'',type:inferBuilderTypeFromItem(rowItem)||'',width:rowItem.w||null,height:rowItem.h||null,depth:rowItem.d||null,factory:rowItem.f||'',color:getBuilderSimpleColor(rowItem,null),sheet:rowSheet,category:rowItem.c||''};const normSheet=(kitOwnerRec2&&kitOwnerRec2.display==='kit'&&ownerSheet==='Шкафы и буфеты')?'Гарнитуры и комплекты':ownerSheet;const normalizedType=normalizeSystemBuilderType(raw.type||'',rowItem,raw,normSheet);if(!normalizedType||!getBuilderAllowedTypesForItem(it).includes(normalizedType))return;raw.type=normalizedType;src.push(raw);seen.add(rowId);});return src;}
function renderKitPool(it){const box=document.getElementById('mKitPool');if(!box)return;const rawPool=(window.__KITCHEN_POOL__||{})[String(it.id)]||[];const gateSheet=String((it&&(it.sheet||it.c))||'').trim();const gateComp=(window.__KITCHEN_COMP__||{})[String(it.id)]||[];const gateKit=(typeof getWardrobeCoupe==='function')?getWardrobeCoupe(it):null;const isSystemOwnerCard=gateSheet==='Кухни'||gateSheet==='Гарнитуры и комплекты'||gateSheet==='Спальные гарнитуры'||(rawPool&&rawPool.length>0)||(gateComp&&gateComp.length>0)||!!(gateKit&&gateKit.display==='kit');if(!isSystemOwnerCard){box.style.display='none';BUILDER.ownerId=null;BUILDER.pool=[];BUILDER_CART={};hideCalcPanel();return;}
const pool=filterBuilderPoolForItem(it,augmentSystemPoolWithFamilyModules(it,augmentKitchenPoolWithCountertops(it,augmentAgavaPoolWithAllColorModules(it,augmentKitchenPoolWithFamilyModules(it,augmentBuilderPoolWithComposition(it,filterBuilderPoolForItem(it,rawPool)))))));if(!pool||!pool.length){box.style.display='none';BUILDER.ownerId=null;BUILDER.pool=[];BUILDER_CART={};hideCalcPanel();return;}
BUILDER.ownerId=String(it.id);BUILDER.pool=pool.map(m=>normalizeModule(m,it)).filter(m=>isBuilderModuleAllowed(it,m));const wardrobeKitRec=(typeof getWardrobeCoupe==='function')?getWardrobeCoupe(it):null;const ownerSheetKit=String((it&&(it.sheet||it.c))||'').trim();if(wardrobeKitRec&&wardrobeKitRec.display==='kit'&&ownerSheetKit!=='Шкафы и буфеты'){const allowedT=new Set(getBuilderAllowedTypesForItem(it));BUILDER.pool.forEach(m=>{if(!(m&&m._raw&&String(m._raw.comp_owner_id||'')===String(it.id||'')))return;if(allowedT.has(String(m.type||'')))return;const linked=m.id?findItemById(m.id):null;const nt=normalizeSystemBuilderType(String(m.type||''),linked,m._raw||m,ownerSheetKit);m.type=(nt&&allowedT.has(nt))?nt:(allowedT.size?allowedT.values().next().value:m.type);});}
if(wardrobeKitRec&&wardrobeKitRec.display==='kit'&&ownerSheetKit==='Шкафы и буфеты'){const WARDROBE_POOL_TYPES=new Set(['Шкафы','Антресоли','Стеллажи и этажерки','Пеналы','Терминалы']);BUILDER.pool=BUILDER.pool.filter(m=>{if(WARDROBE_POOL_TYPES.has(String(m.type||'')))return true;const ownComp=!!(m&&m._raw&&String(m._raw.comp_owner_id||'')===String(it.id||''));if(ownComp){const linked=m.id?findItemById(m.id):null;const nt=normalizeSystemBuilderType(String(m.type||''),linked,m._raw||m,'Гарнитуры и комплекты');m.type=(nt&&WARDROBE_POOL_TYPES.has(nt))?nt:'Шкафы';return true;}
return false;});}
if(!BUILDER.pool.length){box.style.display='none';BUILDER.ownerId=null;BUILDER.pool=[];BUILDER_CART={};hideCalcPanel();return;}
try{if(window.statsTrack)statsTrack('open_builder',{id:it.id,t:it.t,c:it.c,modules:BUILDER.pool.length});}catch(_){}
restoreBuilderSession(BUILDER.ownerId);if(BUILDER.typeFilter!=='__all__'&&!BUILDER.pool.some(m=>m.type===BUILDER.typeFilter))BUILDER.typeFilter='__all__';const typeCounts={};BUILDER.pool.forEach(m=>{const t=m.type||'';typeCounts[t]=(typeCounts[t]||0)+1;});const preferredOrder=getBuilderTypeOrderForItem(it);const orderMap=new Map(preferredOrder.map((name,idx)=>[name,idx]));const typesOrdered=Object.keys(typeCounts).sort((a,b)=>{const oa=orderMap.has(a)?orderMap.get(a):999;const ob=orderMap.has(b)?orderMap.get(b):999;if(oa!==ob)return oa-ob;if((typeCounts[b]||0)!==(typeCounts[a]||0))return(typeCounts[b]||0)-(typeCounts[a]||0);return String(a).localeCompare(String(b),'ru');});const tabsBox=document.getElementById('mBuilderTypeTabs');const allTab=`<div class="builderTab ${BUILDER.typeFilter==='__all__'?'on':''}" data-t="__all__">Все <span style="opacity:.7">${BUILDER.pool.length}</span></div>`;tabsBox.innerHTML=allTab+typesOrdered.map(t=>`<div class="builderTab ${BUILDER.typeFilter===t?'on':''}" data-t="${esc(t)}">${esc(t)} <span style="opacity:.7">${typeCounts[t]}</span></div>`).join('');tabsBox.querySelectorAll('.builderTab').forEach(tab=>{tab.addEventListener('click',()=>{const nextType=tab.dataset.t;const changedType=BUILDER.typeFilter!==nextType;BUILDER.typeFilter=nextType;if(changedType){BUILDER.w='';BUILDER.h='';BUILDER.d='';}
tabsBox.querySelectorAll('.builderTab').forEach(x=>x.classList.toggle('on',x===tab));rebuildBuilderFilterSelects();saveBuilderSession();renderBuilderGrid();});});rebuildBuilderFilterSelects();const wSel=document.getElementById('mBuilderWidth');const hSel=document.getElementById('mBuilderHeight');const dSel=document.getElementById('mBuilderDepth');const cSel=document.getElementById('mBuilderColor');const stockBox=document.getElementById('mBuilderInStock');if(wSel)wSel.value=BUILDER.w||'';if(hSel)hSel.value=BUILDER.h||'';if(dSel)dSel.value=BUILDER.d||'';if(cSel)cSel.value=BUILDER.color||'';if(stockBox)stockBox.checked=!!BUILDER.inStock;function applyBuilderSizePriority(axis,value){const val=value||'';if(axis==='w'){BUILDER.w=val;if(val){BUILDER.h='';BUILDER.d='';}}else if(axis==='h'){BUILDER.h=val;if(val){BUILDER.w='';BUILDER.d='';}}else if(axis==='d'){BUILDER.d=val;if(val){BUILDER.w='';BUILDER.h='';}}
rebuildBuilderFilterSelects();saveBuilderSession();renderBuilderGrid();}
wSel.onchange=()=>applyBuilderSizePriority('w',wSel.value);hSel.onchange=()=>applyBuilderSizePriority('h',hSel.value);dSel.onchange=()=>applyBuilderSizePriority('d',dSel.value);if(cSel)cSel.onchange=()=>{BUILDER.color=cSel.value;saveBuilderSession();renderBuilderGrid();};stockBox.onchange=()=>{BUILDER.inStock=stockBox.checked;saveBuilderSession();renderBuilderGrid();};const fillBtn=document.getElementById('mFillKit');const clearBtn=document.getElementById('mClearBuilder');if(clearBtn)clearBtn.style.display='none';if(fillBtn)fillBtn.onclick=()=>{const ownerForComp=findItemById_Soft(BUILDER.ownerId||'');const comp=getKitchenCompRowsForItem(ownerForComp);if(!comp.length){showToast('Состав комплекта не найден');return;}
const selectedRows=getSmartKitCompositionRows(comp,BUILDER.ownerId);BUILDER_CART={};const poolById=new Map();const poolByTitle=new Map();BUILDER.pool.forEach(m=>{if(m.id)poolById.set(String(m.id),m);const t=(m.title||'').toLowerCase().trim();if(t&&!poolByTitle.has(t))poolByTitle.set(t,m);});let matched=0;let addedQty=0;selectedRows.forEach(row=>{const qty=Number(row.qty)||1;const byId=row.module_avito_id||row.module_item_id;let m=byId?poolById.get(String(byId)):null;if(!m){const rowTitle=String(row.module_title||row.module_code||'').toLowerCase().trim();const rowOrder=row.order||0;m=BUILDER.pool.find(x=>String(x&&x._raw&&x._raw.comp_owner_id||'')===String(BUILDER.ownerId||'')&&String(x&&x._raw&&x._raw.comp_title||'')===rowTitle&&Number(x&&x._raw&&x._raw.comp_order||0)===Number(rowOrder));if(!m&&rowTitle)m=poolByTitle.get(rowTitle);}
if(!m&&isAgavaKitchenItem(ownerForComp)){const rowCode=extractAgavaModuleCodeFromCompRow(row);const rowColor=normalizeAgavaBuilderColor(row&&row.color);const ownerColor=normalizeAgavaBuilderColor(getKitchenDisplayColor(ownerForComp));if(rowCode){const preferredColors=[];[rowColor,ownerColor].forEach(c=>{if(c&&!preferredColors.includes(c))preferredColors.push(c);});for(const c of preferredColors){if(m)break;m=BUILDER.pool.find(x=>x&&x._raw&&x._raw._from_agava_module&&agavaCodeMatches(rowCode,x._raw.agava_module_code)&&String(x.color||'')===String(c));}
if(!m)m=BUILDER.pool.find(x=>x&&x._raw&&x._raw._from_agava_module&&agavaCodeMatches(rowCode,x._raw.agava_module_code)&&String(x.color||'')==='Лиственница светлая');if(!m)m=BUILDER.pool.find(x=>x&&x._raw&&x._raw._from_agava_module&&agavaCodeMatches(rowCode,x._raw.agava_module_code));}}
if(m){const k=moduleKey(m);const prev=BUILDER_CART[k]?BUILDER_CART[k].qty:0;BUILDER_CART[k]={qty:prev+qty,m:m};matched++;addedQty+=qty;}});BUILDER.typeFilter='__all__';document.querySelectorAll('#mBuilderTypeTabs .builderTab').forEach(x=>x.classList.toggle('on',x.dataset.t==='__all__'));saveBuilderSession();renderBuilderGrid();renderCalcPanel();if(matched){try{if(window.statsTrack)statsTrack('add_module',{source:'fill_kit',ownerId:BUILDER.ownerId||'',qty:addedQty,matched:matched});}catch(_){}}
showToast(matched?('В калькулятор добавлено модулей: '+addedQty):'Не удалось сопоставить состав с пулом');};if(clearBtn)clearBtn.onclick=()=>{BUILDER.typeFilter='__all__';BUILDER.w='';BUILDER.h='';BUILDER.d='';BUILDER.color='';BUILDER.inStock=false;BUILDER.highlight=null;BUILDER_CART={};document.querySelectorAll('#mBuilderTypeTabs .builderTab').forEach(x=>x.classList.toggle('on',x.dataset.t==='__all__'));wSel.value='';hSel.value='';dSel.value='';if(cSel)cSel.value='';stockBox.checked=false;rebuildBuilderFilterSelects();saveBuilderSession();renderBuilderGrid();renderCalcPanel();};const calcClearBtn=document.getElementById('mCalcClear');if(calcClearBtn)calcClearBtn.onclick=()=>{if(!Object.keys(BUILDER_CART).length){showToast('Калькулятор уже пуст');return;}
cartClear();showToast('Все позиции очищены');};const copyBtn=document.getElementById('mCalcCopy');if(copyBtn)copyBtn.onclick=()=>{const items=Object.values(BUILDER_CART);if(!items.length){showToast('Корзина пуста');return;}
const s=calcSummary();const lines=[];lines.push('Подбор из модулей:');items.forEach(({qty,m})=>{const linkedItem=m&&m.id?findItemById(m.id):null;lines.push(formatModuleMessageLine(qty,m));if(linkedItem&&shouldShowBedOptions(linkedItem)){const optText=getBedOptionShortText(linkedItem);if(optText)lines.push('   '+optText);}});lines.push('');lines.push(`Итого: ${s.count} модулей · Ширина: ${formatCmNumber(s.width)} см · Сумма: ${s.sum.toLocaleString('ru-RU')} ₽`);const txt=lines.join('\n');try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(()=>showToast('Список скопирован. Вставьте в чат ВК или Авито.'),()=>showToast('Не удалось скопировать'));}else{const ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(_){}document.body.removeChild(ta);showToast('Список скопирован. Вставьте в чат ВК или Авито.');}}catch(_){showToast('Не удалось скопировать');}};renderBuilderGrid();box.style.display='';}
function rebuildBuilderFilterSelects(){const pool=BUILDER.pool.filter(m=>BUILDER.typeFilter==='__all__'||m.type===BUILDER.typeFilter);const uniqSorted=arr=>[...new Set(arr.filter(v=>v!==null&&v!==undefined&&String(v).trim()!==''))].sort((a,b)=>Number(a)-Number(b));const ws=uniqSorted(pool.map(m=>m.width));const hs=uniqSorted(pool.map(m=>m.height));const ds=uniqSorted(pool.map(m=>m.depth));const colors=[...new Set(pool.map(m=>String(m.color||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ru'));if(BUILDER.w&&!ws.some(v=>String(v)===String(BUILDER.w)))BUILDER.w='';if(BUILDER.h&&!hs.some(v=>String(v)===String(BUILDER.h)))BUILDER.h='';if(BUILDER.d&&!ds.some(v=>String(v)===String(BUILDER.d)))BUILDER.d='';if(BUILDER.color&&!colors.some(v=>String(v)===String(BUILDER.color)))BUILDER.color='';function labelFor(axis,val){return String(val);}
function fillSel(sel,axis,values,current){if(!sel)return;const lbl={width:'Ширина',height:'Высота',depth:'Глубина'}[axis];const opts=['<option value="">'+lbl+'</option>'].concat(values.map(v=>'<option value="'+esc(String(v))+'" '+(String(current)===String(v)?'selected':'')+'>'+esc(labelFor(axis,v))+'</option>'));sel.innerHTML=opts.join('');}
fillSel(document.getElementById('mBuilderWidth'),'width',ws,BUILDER.w);fillSel(document.getElementById('mBuilderHeight'),'height',hs,BUILDER.h);fillSel(document.getElementById('mBuilderDepth'),'depth',ds,BUILDER.d);const cSel=document.getElementById('mBuilderColor');if(cSel){if(colors.length>1){cSel.style.display='';cSel.innerHTML='<option value="">Цвет</option>'+colors.map(c=>'<option value="'+esc(c)+'" '+(String(BUILDER.color)===String(c)?'selected':'')+'>'+esc(c)+'</option>').join('');}else{BUILDER.color='';cSel.value='';cSel.style.display='none';cSel.innerHTML='<option value="">Цвет</option>';}}}
function renderBuilderGrid(){const list=document.getElementById('mKitPoolList');const stats=document.getElementById('mBuilderStats');if(!list)return;let arr=BUILDER.pool.slice();if(BUILDER.typeFilter!=='__all__')arr=arr.filter(m=>m.type===BUILDER.typeFilter);if(BUILDER.w)arr=arr.filter(m=>String(m.width)===String(BUILDER.w));if(BUILDER.h)arr=arr.filter(m=>String(m.height)===String(BUILDER.h));if(BUILDER.d)arr=arr.filter(m=>String(m.depth)===String(BUILDER.d));if(BUILDER.color)arr=arr.filter(m=>String(m.color||'').trim()===String(BUILDER.color));if(BUILDER.inStock)arr=arr.filter(mfPoolInStock);if(stats){const hasStock=STOCK.loaded;const inSt=arr.filter(mfPoolInStock).length;stats.innerHTML=[`<div class="kitStat">Показано: <b>${arr.length}</b></div>`,hasStock?`<div class="kitStat ${inSt>0?'ok':''}">В наличии: <b>${inSt}</b></div>`:`<div class="kitStat">Остатки не загружены</div>`].join('');}
if(!arr.length){list.innerHTML='<div style="padding:16px;color:var(--muted);font-size:12px">По текущим фильтрам модулей не найдено.</div>';renderCalcPanel();return;}
list.innerHTML=arr.slice(0,120).map((m,idx)=>{const linkedItem=m.linked?findItemById(m.id):null;const _gpBase=linkedItem?getModuleCardDisplayPrice(linkedItem,m.price):Number(m.price||0);const _gpSeatX=(linkedItem&&typeof getSeatOptionExtraPrice==='function')?getSeatOptionExtraPrice(linkedItem.id):0;const priceTxt=(_gpBase+_gpSeatX)?((_gpBase+_gpSeatX).toLocaleString('ru-RU')+' ₽'):(m.price?(Number(m.price).toLocaleString('ru-RU')+' ₽'):'—');const dims=formatModuleDims(m);const variantLabel=String(m.variantLabel||'').trim();const cardDetails=getModuleMessageDetails(m,linkedItem);const mk=moduleKey(m);const curQty=cartGet(m);const stockQty=mfPoolQty(m);const stockBadge=STOCK.loaded?(mfPoolInStock(m)?'<span class="kitCard-stock ok">В наличии'+(stockQty?' · '+stockQty+' шт.':'')+'</span>':'<span class="kitCard-stock">Под заказ</span>'):'<span class="kitCard-stock">Нет данных</span>';const hi=(BUILDER.highlight&&BUILDER.highlight(m))?' highlight':'';const activeCls=curQty>0?' qty-active':'';const chosenBadge=curQty>0?'<span class="kitCard-chosen">Выбрано</span>':'';const clickAttr=m.linked?`data-open="${esc(m.id)}"`:'';const bedOptBtn=(linkedItem&&shouldShowBedOptions(linkedItem))?`<button type="button" class="kitCard-bedopt" data-bedopt="${esc(linkedItem.id)}">Опции</button>`:'';const bedOptSummary=(linkedItem&&shouldShowBedOptions(linkedItem))?getBedOptionShortBadge(linkedItem):'';const seatOptBtn=(linkedItem&&shouldShowSeatOption(linkedItem))?`<button type="button" class="kitCard-bedopt" data-seatopt="${esc(linkedItem.id)}">Опции</button>`:'';const seatOptSummary=(linkedItem&&shouldShowSeatOption(linkedItem))?getSeatOptionShortBadge(linkedItem):'';const waLedBtn=(linkedItem&&typeof shouldShowWardrobeLedOption==='function'&&shouldShowWardrobeLedOption(linkedItem))?`<button type="button" class="kitCard-bedopt" data-waledopt="${esc(linkedItem.id)}">Опции</button>`:'';const waLedSummary=(waLedBtn&&isWardrobeLedOn(linkedItem))?'<span class="kitCard-seatbadge on">+ Подсветка</span>':'';return`<div class="kitCard${m.linked?'':' disabled'}${activeCls}" data-mk="${esc(mk)}" data-idx="${idx}" ${clickAttr}${hi?' style="box-shadow:0 0 0 2px rgba(45,125,255,.5) inset;border-color:var(--accent)"':''}>
      <div class="kitCard-ph">
        ${m.photo?`<img ${imgAttrs(m.photo,400)}alt="${esc(m.type||'')}">`:'<div class="noph">📦</div>'}
        ${m.type?`<span class="kitCard-grp">${esc(m.type)}</span>`:''}
        ${chosenBadge}
        ${bedOptSummary}
        ${seatOptSummary}
        ${waLedSummary}
      </div>
      <div class="kitCard-body">
        <div class="kitCard-title">${esc(m.title||'—')}</div>
        ${renderModuleCardDetailsHtml(cardDetails)}
        <div class="kitCard-meta">${dims?esc(dims):''}${m.factory?(dims?' · ':'')+esc(m.factory):''}</div>
        ${(bedOptBtn||seatOptBtn||waLedBtn) ? `<div class="kitCard-bedrow">${bedOptBtn}${seatOptBtn}${waLedBtn}</div>` : ''}
      </div>
      <div class="kitCard-foot">
        ${stockBadge}
        <div class="kitCard-price">${priceTxt}</div>
      </div>
      <div class="kitCard-qtyctrl" data-ctrl="1">
        <button type="button" class="qty-btn" data-act="dec">−</button>
        <div class="qty-val">${curQty}</div>
        <button type="button" class="qty-btn" data-act="inc">+</button>
      </div>
    </div>`;}).join('')+(arr.length>120?`<div style="color:var(--muted);font-size:11px;padding:10px;align-self:center">…ещё ${arr.length-120} модулей (уточните фильтры)</div>`:'');renderCalcPanel();saveBuilderSession();list.onclick=function(ev){const bedBtn=ev.target.closest('[data-bedopt]');if(bedBtn){openMiniBedOptionPopup(ev,bedBtn.dataset.bedopt);return;}
const seatBtn=ev.target.closest('[data-seatopt]');if(seatBtn){openMiniSeatOptionPopup(ev,seatBtn.dataset.seatopt);return;}
const waBtn=ev.target.closest('[data-waledopt]');if(waBtn){openMiniWardrobeLedPopup(ev,waBtn.dataset.waledopt);return;}
const card=ev.target.closest('.kitCard');if(!card)return;const idx=Number(card.dataset.idx);if(Number.isNaN(idx))return;const m=arr[idx];if(!m)return;const btn=ev.target.closest('.qty-btn');if(btn){ev.stopPropagation();const act=btn.dataset.act;if(act==='inc')cartInc(m);if(act==='dec')cartDec(m);return;}
if(card.dataset.open){navOpen(card.dataset.open);}};}
function setPhoto(i){if(!mPh.length){const imgEl=document.getElementById('mImg');if(imgEl){imgEl.removeAttribute('src');imgEl.removeAttribute('data-orig');imgEl.alt='';}
const cnt=document.getElementById('mCnt');if(cnt)cnt.textContent='';return;}
if(!mPh[i])return;mPhI=i;const imgEl=document.getElementById('mImg');imgEl.src=imgU(mPh[i],1200);imgEl.dataset.orig=mPh[i];try{var _ct=window.__CUR_ITEM__&&window.__CUR_ITEM__.t;imgEl.alt=_ct?(_ct+' — фото '+(i+1)):'Фото товара';}catch(_){}
document.querySelectorAll('.mth').forEach((el,j)=>el.classList.toggle('on',j===i));const cnt=document.getElementById('mCnt');if(cnt)cnt.textContent=(i+1)+' / '+mPh.length;}
function buildThs(){document.getElementById('mThs').innerHTML=mPh.map((s,i)=>`<div class="mth ${i===0?'on':''}" onclick="event.stopPropagation();setPhoto(${i})"><img ${imgAttrs(s, 150)} alt="" onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src=this.dataset.orig||this.src;}else{this.parentElement.style.display='none';}"></div>`).join('')}
function photoNext(){if(!mPh.length)return;setPhoto((mPhI+1)%mPh.length);}
function photoPrev(){if(!mPh.length)return;setPhoto((mPhI-1+mPh.length)%mPh.length);}
function verifyPhotos(){}
function closeChoosers(){document.querySelectorAll('dialog.kf-dialog[open]').forEach(function(d){d.close();});}
function closeM(){closeChoosers();document.getElementById('mOv').classList.remove('open');document.body.style.overflow='';NAV_STACK=[];if(window.__BACK_TO_CART__){window.__BACK_TO_CART__=false;try{setTimeout(function(){favCartOpen();},0);}catch(_){}}
try{removeProductJsonLd();restoreBaseCanonical();}catch(_){}
try{if(!window.__ROUTING__){var pp=new URLSearchParams(window.location.search);var _isItemUrl=false;try{_isItemUrl=!!(chpuParseLocation().item);}catch(_){}
if(_isItemUrl||pp.has('item')){favWriteUrl(null,false);}}}catch(_){}
KIT_COMP_CHOICE={};GIZ_CHOICE={};window.__GIZ_PRESELECT__=null;window.__GIZ_URL_PRE__=null;window.__GIZ_FILTER_PRE__=null;window.__BED_PRESELECT__=null;__attrFlashPending=null;WARDROBE_ATTIC_CHOICE={};WARDROBE_LED_CHOICE={};BED_OPTION_CHOICE={};SEAT_OPTION_CHOICE={};SEAT_OPTION_VARIANT={};resetBuilderSession();const b=document.getElementById('mBack');if(b)b.style.display='none';hideCalcPanel();if(typeof updateSeoForState==='function')updateSeoForState();window.__CUR_ITEM__=null;}
function mOutClick(e){if(e.target===document.getElementById('mOv'))closeM()}
function updateModalStockBadge(it,stockEl){stockEl=stockEl||document.getElementById('mStock');if(!stockEl||!it)return;const stockState=shouldShowSeatOption(it)?getSeatOptionAvailability(it,getSeatOption(it.id),isSeatOptionOn(it.id)):getDisplayAvailability(it);if(stockState.loaded){stockEl.className=stockState.className==='instock'?'m-stock ok':'m-stock none';stockEl.textContent=stockState.label;stockEl.style.display='inline-flex';}else{stockEl.style.display='none';}}
let NAV_STACK=[];function navOpen(id){const cur=document.getElementById('mOv').classList.contains('open');if(cur){const curId=(window.__CUR_ITEM__&&window.__CUR_ITEM__.id)||null;const sc=getModalScrollEl();const scrollTop=sc?Number(sc.scrollTop||0):0;if(curId&&curId!==id)NAV_STACK.push({id:curId,scrollTop});}
openM(id);}
function navBack(){if(!NAV_STACK.length)return;const entry=NAV_STACK.pop();const id=entry&&typeof entry==='object'?entry.id:entry;const restoreScrollTop=entry&&typeof entry==='object'?Number(entry.scrollTop||0):0;openM(id,{skipStackPush:true,restoreScrollTop});}
function pvOpen(i){if(!mPh.length)return;const ov=document.getElementById('pvOv'),img=document.getElementById('pvImg'),cnt=document.getElementById('pvCnt');img.src=mPh[i]||mPh[0];if(typeof pvSetZoom==='function')pvSetZoom(false);cnt.textContent=(i+1)+' / '+mPh.length;window.__PVI__=i;ov.classList.add('open');document.body.style.overflow='hidden';window.__PV_OPEN__=true;}
function pvClose(){document.getElementById('pvOv').classList.remove('open');if(typeof pvSetZoom==='function')pvSetZoom(false);if(!document.getElementById('mOv').classList.contains('open')){document.body.style.overflow='';}
window.__PV_OPEN__=false;}
function pvOutClick(e){if(e.target.id==='pvOv')pvClose();}
function pvNext(){if(!mPh.length)return;window.__PVI__=((window.__PVI__||0)+1)%mPh.length;const img=document.getElementById('pvImg');pvSetZoom(false);img.src=mPh[window.__PVI__];document.getElementById('pvCnt').textContent=(window.__PVI__+1)+' / '+mPh.length;setPhoto(window.__PVI__);}
function pvPrev(){if(!mPh.length)return;window.__PVI__=(window.__PVI__-1+mPh.length)%mPh.length;const img=document.getElementById('pvImg');pvSetZoom(false);img.src=mPh[window.__PVI__];document.getElementById('pvCnt').textContent=(window.__PVI__+1)+' / '+mPh.length;setPhoto(window.__PVI__);}
var pvZoom={on:false,scale:2,x:0,y:0};function pvApplyTransform(){var img=document.getElementById('pvImg');if(!img)return;if(pvZoom.on){img.style.transform='translate('+pvZoom.x+'px,'+pvZoom.y+'px) scale('+pvZoom.scale+')';}else{img.style.transform='';}}
function pvClampPan(){var img=document.getElementById('pvImg');if(!img)return;var r=img.getBoundingClientRect();var stage=img.parentElement.getBoundingClientRect();var maxX=Math.max(0,(r.width-stage.width)/2);var maxY=Math.max(0,(r.height-stage.height)/2);if(pvZoom.x>maxX)pvZoom.x=maxX;if(pvZoom.x<-maxX)pvZoom.x=-maxX;if(pvZoom.y>maxY)pvZoom.y=maxY;if(pvZoom.y<-maxY)pvZoom.y=-maxY;}
function pvSetZoom(on){var img=document.getElementById('pvImg');if(!img)return;pvZoom.on=on;pvZoom.x=0;pvZoom.y=0;img.classList.toggle('zoomed',on);pvApplyTransform();}
function pvToggleZoom(){pvSetZoom(!pvZoom.on);}
function countActiveFilters(){let n=0;if(S.cat)n++;if(S.fac)n++;if(S.q)n++;if(S.pMin||S.pMax)n++;if(S.wMin||S.wMax)n++;if(S.kbBodyMin||S.kbBodyMax)n++;if(S.kbLengthMin||S.kbLengthMax)n++;if(S.hMin||S.hMax)n++;if(S.dMin||S.dMax)n++;if(S.tvLenMin||S.tvLenMax)n++;if(S.os)n++;if(S.op)n++;if(S.od)n++;if(S.oa)n++;if(S.attrs){for(const k in S.attrs){const arr=S.attrs[k];if(Array.isArray(arr)&&arr.length)n++;}}
return n;}
function updateFilterBadges(){const n=countActiveFilters();const badge=document.getElementById('mssFilterCount');if(badge){if(n>0){badge.style.display='flex';badge.textContent=String(n);}
else{badge.style.display='none';}}}
function openSB(){document.body.classList.add('fo');const sb=document.getElementById('sidebar');if(sb)sb.scrollTop=0;updateApplyBtnText();}
function closeSB(){document.body.classList.remove('fo');}
function toggleSB(){if(document.body.classList.contains('fo')){closeSB();}else{openSB();}}
function applyAndCloseSB(){closeSB();setTimeout(()=>{const a=document.getElementById('catAnchor');if(a){const top=a.getBoundingClientRect().top+window.pageYOffset-70;window.scrollTo({top,behavior:'smooth'});}},50);}
function updateApplyBtnText(){const txt=document.getElementById('sbApplyBtnText');if(!txt)return;const n=(typeof filtered!=='undefined'&&Array.isArray(filtered))?filtered.length:0;if(n===0)txt.textContent='Ничего не найдено';else if(n===1)txt.textContent='Показать 1 товар';else if(n<5)txt.textContent=`Показать ${n} товара`;else txt.textContent=`Показать ${n} товаров`;}
function setupSidebarSwipeClose(){const sb=document.getElementById('sidebar');if(!sb)return;let startY=null;let lastY=null;sb.addEventListener('touchstart',(e)=>{if(!document.body.classList.contains('fo'))return;if(sb.scrollTop>8)return;startY=e.touches[0].clientY;lastY=startY;},{passive:true});sb.addEventListener('touchmove',(e)=>{if(startY===null)return;lastY=e.touches[0].clientY;},{passive:true});sb.addEventListener('touchend',()=>{if(startY!==null&&lastY!==null){const dy=lastY-startY;if(dy>80){closeSB();}}
startY=null;lastY=null;},{passive:true});}
function goCat(){if(window.__restoreRAF__){cancelAnimationFrame(window.__restoreRAF__);window.__restoreRAF__=0;}
window.__goCatPending__=true;try{if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();}catch(_){}
setTimeout(function(){var target=document.getElementById('rTitle')||document.querySelector('.rbar')||document.getElementById('catAnchor')||document.getElementById('pgrid');if(!target){window.__goCatPending__=false;return;}
var isMobile=window.matchMedia&&window.matchMedia('(max-width:860px)').matches;var offset=isMobile?78:100;var y=target.getBoundingClientRect().top+window.pageYOffset-offset;window.scrollTo({top:Math.max(0,y),behavior:'smooth'});setTimeout(function(){window.__goCatPending__=false;},400);},120);}
function _isDesktop(){return!(window.matchMedia&&window.matchMedia('(max-width:991px)').matches);}
function favTok(s){return String(s||'').toLowerCase().replace(/\u0451/g,'\u0435').replace(/([0-9])[x\u0445]([0-9])/g,'$1 $2').split(/[^a-z\u0430-\u044f0-9]+/).filter(Boolean);}
var FAV_NOSTEM={"купе":1,"трюмо":1,"бюро":1,"пенал":1,"люкс":1,"парк":1};function favStem(w){if(!w||w.length<4||/[0-9a-z]/.test(w))return w;if(FAV_NOSTEM[w])return w;var s=w;s=s.replace(/(ейш|ейше)$/,'');s=s.replace(/(ыми|ими|ого|его|ому|ему|ая|яя|ою|ею|ые|ие|ый|ий|ой|ое|ее|ым|им|ую|юю|ых|их|ом|ем|го)$/,'');s=s.replace(/(ами|ями|ах|ях|ов|ев|ам|ям|ей|ом|ем|ью|ье|а|я|о|е|ы|и|у|ю|ь)$/,'');return s.length<3?w:s;}
var FAV_ENRU={q:"й",w:"ц",e:"у",r:"к",t:"е",y:"н",u:"г",i:"ш",o:"щ",p:"з","[":"х","]":"ъ",a:"ф",s:"ы",d:"в",f:"а",g:"п",h:"р",j:"о",k:"л",l:"д",";":"ж","'":"э",z:"я",x:"ч",c:"с",v:"м",b:"и",n:"т",m:"ь",",":"б",".":"ю","`":"ё"};function favEnru(s){s=String(s==null?'':s).toLowerCase();var o='',i,ch;for(i=0;i<s.length;i++){ch=s.charAt(i);o+=(FAV_ENRU[ch]!=null?FAV_ENRU[ch]:ch);}return o;}
var FAV_SYN={};[["софа","диван"],["канапе","диван"],["кушетка","диван"],["шифоньер","шкаф"],["тумбочка","тумба"],["табурет","стул"],["горка","витрина"],["стенка","гостиная"]].forEach(function(p){FAV_SYN[favStem(p[0])]=favStem(p[1]);});function favTokenHit0(word,tok){if(word.indexOf(tok)===0)return true;var t=tok.length;if(t>=4&&Math.max(word.length,t)>=5&&typeof favLev==='function'){var d=(t>=8?2:1);if(Math.abs(word.length-t)<=d&&favLev(word,tok,d)<=d)return true;}
return false;}
function favTokenHit(word,tok){if(favTokenHit0(word,tok))return true;if(/^[0-9]+$/.test(tok))return false;var ws=favStem(word),ts=favStem(tok);if(ws===ts)return true;if(ts.length>=4&&ws.indexOf(ts)===0)return true;var syn=FAV_SYN[ts];if(syn&&(ws===syn||word.indexOf(syn)===0))return true;if(/[a-z]/.test(tok)){var e=favEnru(tok);if(e!==tok&&favTokenHit0(word,e))return true;}
return false;}
function favQueryMatch(words,qtoks){for(var i=0;i<qtoks.length;i++){var hit=false;for(var j=0;j<words.length;j++){if(favTokenHit(words[j],qtoks[i])){hit=true;break;}}
if(!hit)return false;}
return true;}
function favQTok(q){return favTok(q).filter(function(t){return t.length>1||/[0-9]/.test(t);});}
function gizSearchExtra(it){if(kbData(it))return[...new Set(kbRows(it).flatMap(r=>[r.w,r.sleepLength,r.type]))].join(' ');if(!it||it.c!=='Кровати'||typeof getGizBeds!=='function')return'';var rec=null;try{rec=getGizBeds(it);}catch(_){return'';}
if(!rec)return'';var seen={},out=[];rec.variants.forEach(function(v){if(String(v.card)!==String(it.id))return;var w=String(v.w);if(seen[w])return;seen[w]=1;out.push(w);if(typeof gizBedTypeWord==='function')out.push(gizBedTypeWord(Number(v.w)||0));});return out.join(' ');}
function favItemStrongTokens(it){if(!it.__ts)it.__ts=favTok([it.t,it.c,it.col,it.f,gizSearchExtra(it)].join(' '));return it.__ts;}
function favQueryMode(q){var c=window.__Q_MODE__;if(c&&c.q===q)return c.strong;var qt=favQTok(q);var strong=false;if(qt.length){var CAT=(window.CATALOG||[]);for(var i=0;i<CAT.length;i++){if(favQueryMatch(favItemStrongTokens(CAT[i]),qt)){strong=true;break;}}}
window.__Q_MODE__={q:q,strong:strong};return strong;}
function favResetGizSearchCache(){try{(window.CATALOG||[]).forEach(function(it){if(it&&it.c==='Кровати'&&typeof getGizBeds==='function'&&getGizBeds(it)){delete it.__ts;delete it.__tk;delete it.__tw;delete it.__ck;}});window.__Q_MODE__=null;}catch(_){}}
function favItemTokens(it){if(!it.__tk)it.__tk=favTok([it.t,it.c,it.f,it.col,gizSearchExtra(it)].concat(Object.values(it.a||{})).join(' '));return it.__tk;}
function favScoreItem(it,qtoks,ql){var sc=0;var cw=it.__ck||(it.__ck=favTok(it.c||''));var tw=it.__tw||(it.__tw=favTok(it.t||''));for(var i=0;i<qtoks.length;i++){var tok=qtoks[i],best=0,j;for(j=0;j<cw.length;j++){if(cw[j].indexOf(tok)===0){best=Math.max(best,60);break;}
if(favTokenHit(cw[j],tok))best=Math.max(best,45);}
for(j=0;j<tw.length;j++){var w=tw[j];if(w===tok)best=Math.max(best,j===0?55:40);else if(w.indexOf(tok)===0)best=Math.max(best,j===0?45:30);else if(favStem(w)===favStem(tok))best=Math.max(best,j===0?44:30);else if(best<18&&favTokenHit(w,tok))best=18;}
sc+=(best||2);}
var tl=String(it.t||'').toLowerCase().replace(/\u0451/g,'\u0435');if(ql&&tl.indexOf(ql)===0)sc+=25;try{if(getCatalogAvailability(it).available)sc+=3;}catch(_){}
if(it.c==='Диваны'&&it.a&&it.a['Подкатегория дивана']==='Кухонные уголки и модули'&&/диван/.test(ql)&&!/кух|уголок|уголк/.test(ql))sc-=40;return sc;}
function favNegRefine(it,q){var qa=favTok(q),qt=favQTok(q);if(!qt.length)return true;var words=favItemTokens(it);for(var i=0;i<qt.length;i++){var t=qt[i];if(t==='без'||t.length<3)continue;var qNeg=false;for(var k=1;k<qa.length;k++){if(qa[k]===t&&qa[k-1]==='без'){qNeg=true;break;}}
var pos=0,neg=0;for(var j=0;j<words.length;j++){if(!favTokenHit(words[j],t))continue;if(j>0&&words[j-1]==='без')neg++;else pos++;}
if(pos+neg===0)continue;if(qNeg){if(!neg)return false;}
else if(!pos)return false;}
return true;}
function favItemMatchesQ(it,q){var qDigits=String(q||'').replace(/\s+/g,'');if(/^\d{5,}$/.test(qDigits)&&!(/^\s*\d{2,3}\s+\d{2,3}\s*$/.test(q)&&bedQueryPairs(q).length)){if(String(it.id).indexOf(qDigits)===0)return true;if(it.art&&String(it.art).replace(/\D/g,'').indexOf(qDigits)!==-1)return true;return false;}
var qt=favQTok(q);if(!qt.length)return true;var hit=favQueryMode(q)?favQueryMatch(favItemStrongTokens(it),qt):favQueryMatch(favItemTokens(it),qt);return hit&&!(kbData(it)&&kbQueryRows(it)?.length===0)&&favNegRefine(it,q);}
function favHistGet(){try{var a=JSON.parse(localStorage.getItem('mf_search_hist')||'[]');return Array.isArray(a)?a:[];}catch(_){return[];}}
function favHistAdd(q){q=String(q||'').trim();if(q.length<2)return;try{var a=favHistGet().filter(function(x){return x.toLowerCase()!==q.toLowerCase();});a.unshift(q);localStorage.setItem('mf_search_hist',JSON.stringify(a.slice(0,6)));}catch(_){}}
function favHistClear(){try{localStorage.removeItem('mf_search_hist');}catch(_){}}
var FAV_POPULAR_Q=['Диван','Шкаф-купе','Кровать','Кухня','Прихожая','Комод','Стол'];function favHl(title,qtoks){var h=esc(title);qtoks.forEach(function(t){if(t.length<2)return;var re=new RegExp('('+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','i');if(re.test(h))h=h.replace(re,'<b>$1</b>');});return h;}
function favCatCounts(){var CAT=(window.CATALOG||[]);var m={};CAT.forEach(function(i){if(i.c)m[i.c]=(m[i.c]||0)+1;});return m;}
function buildSearchSug(q,boxId){var box=document.getElementById(boxId||'searchSug');if(!box)return;q=(q||'').trim();var CAT=(window.CATALOG||[]);var h='';if(q.length<2){var hist=favHistGet();if(hist.length){h+='<div class="ssug-h" style="display:flex;justify-content:space-between;align-items:center">История <span class="ssug-clr" data-clr="1">Очистить</span></div>';hist.forEach(function(x){h+='<div class="ssug-i ssug-q" data-q="'+esc(x)+'"><span class="ssug-ic">\ud83d\udd52</span><span>'+esc(x)+'</span></div>';});}
h+='<div class="ssug-h">Часто ищут</div><div class="ssug-chips">';FAV_POPULAR_Q.forEach(function(x){h+='<span class="ssug-chip" data-q="'+esc(x)+'">'+esc(x)+'</span>';});h+='</div>';var cc=favCatCounts();var cats0=Object.keys(cc).sort(function(a,b){return cc[b]-cc[a];}).slice(0,6);if(cats0.length){h+='<div class="ssug-h">Категории</div>';cats0.forEach(function(c){h+='<a class="ssug-i ssug-cat" href="'+esc(chpuCatPath(c))+'" data-cat="'+esc(c)+'"><span class="ssug-ic">\ud83d\udcc2</span><span>'+esc(c)+'</span><span class="ssug-n">'+cc[c]+'</span></a>';});}
box.innerHTML=h;box.style.display='';return;}
var qtoks=favQTok(q);var ql=q.toLowerCase().replace(/\u0451/g,'\u0435');var qMirror=/зеркал/.test(ql);var total=0;var catCnt={};var top=[];for(var k=0;k<CAT.length;k++){var it=CAT[k];if(!it.t)continue;if(!favItemMatchesQ(it,q))continue;total++;if(it.c)catCnt[it.c]=(catCnt[it.c]||0)+1;var sc=favScoreItem(it,qtoks,ql);if(top.length<5||sc>top[top.length-1].sc){top.push({it:it,sc:sc});top.sort(function(a,b){return b.sc-a.sc;});if(top.length>5)top.pop();}}
var prods=top.map(function(x){return x.it;});var cats=Object.keys(catCnt).sort(function(a,b){var ma=favQueryMatch(favTok(a),qtoks)?0:1,mb=favQueryMatch(favTok(b),qtoks)?0:1;return(ma-mb)||(catCnt[b]-catCnt[a]);}).slice(0,4);if(!total&&!cats.length){var cc2=favCatCounts();var top4=Object.keys(cc2).sort(function(a,b){return cc2[b]-cc2[a];}).slice(0,4);h='<div class="ssug-empty">Ничего не найдено по «'+esc(q)+'».<br>Проверьте опечатки — или загляните в категории:</div><div class="ssug-chips">';top4.forEach(function(c){h+='<span class="ssug-chip" data-cat="'+esc(c)+'">'+esc(c)+'</span>';});h+='</div>';box.innerHTML=h;box.style.display='';return;}
if(cats.length){h+='<div class="ssug-h">Категории</div>';cats.forEach(function(c){h+='<a class="ssug-i ssug-cat" href="'+esc(chpuCatPath(c))+'" data-cat="'+esc(c)+'"><span class="ssug-ic">\ud83d\udcc2</span><span>'+favHl(c,qtoks)+'</span><span class="ssug-n">'+catCnt[c]+'</span></a>';});}
if(prods.length){h+='<div class="ssug-h">Товары</div>';prods.forEach(function(it){var av=false;try{av=getCatalogAvailability(it).available;}catch(_){}
var mt='';if(qMirror){var ws=favItemTokens(it),mp=0,mn=0;for(var z=0;z<ws.length;z++){if(ws[z].indexOf('зеркал')===0){if(z>0&&ws[z-1]==='без')mn++;else mp++;}}mt=mp?'С зеркалом':(mn?'Без зеркала':'');}
var kc=kbContext(it),gc=kc?null:gizFilterContext(it),nm=kc?kbCardTitle(it,kc):gc?gizTitleFor(it,gc.best):it.t;
var sub=[it.c,it.col,mt].filter(Boolean).join(' \u00b7 ');h+='<a class="ssug-i ssug-prod" href="'+esc(kbLink(it,kc||gc))+'" data-id="'+esc(String(it.id))+'">'
+(it.img?('<img class="ssug-img" src="'+esc(thumbU(it.img))+'" data-orig="'+esc(it.img)+'" alt="" loading="lazy">'):'<span class="ssug-img"></span>')
+'<span class="ssug-mid"><span class="ssug-pt2">'+favHl(nm,qtoks)+(av?'<i class="ssug-dot"></i>':'')+'</span>'
+(sub?('<span class="ssug-sub">'+esc(sub)+'</span>'):'')+'</span>'
+'<span class="ssug-pp">'+(kc||gc?getItemInitialPriceText(it):(Number(it.p)||0).toLocaleString('ru-RU')+' \u20bd')+'</span></a>';});}
h+='<div class="ssug-i ssug-all" data-all="1"><span class="ssug-ic">\ud83d\udd0e</span><span>Все результаты («'+esc(q)+'») — '+total+'</span></div>';box.innerHTML=h;box.style.display='';}
function hideSearchSug(){['searchSug','searchSugM'].forEach(function(id){var b=document.getElementById(id);if(b)b.style.display='none';});try{favSearchXSync();}catch(_){}}
function goToCatFromSug(cat){hideSearchSug();try{window.__FAV_BEFORE_NAV__=favSnap();}catch(_){}
S.q='';['hQ','sQ','mssQ'].forEach(function(id){var el=document.getElementById(id);if(el)el.value='';});favSearchXSync();setCat(cat);goCat();}
function openProdFromSug(id){hideSearchSug();if(typeof openM==='function')openM(id,{fromBedTile:true});}
window.__ROUTING__=false;function favCurrentCtx(){var ctx={};if(S.q){ctx.q=S.q;}
else{if(S.cat)ctx.cat=S.cat;if(S.attrs&&S.attrs['Серия']&&S.attrs['Серия'].length===1)ctx.series=S.attrs['Серия'][0];}
return ctx;}
function chpuCatSlug(cat){return(window.CHPU_CAT2SLUG&&window.CHPU_CAT2SLUG[cat])||'';}
function chpuSlugToCat(slug){return(window.CHPU_SLUG2CAT&&window.CHPU_SLUG2CAT[slug])||'';}
function chpuItemPath(it){if(!it)return'/';var cs=chpuCatSlug(it.c);if(!cs)return'/';var nm=(window.CHPU_ITEMSLUG&&window.CHPU_ITEMSLUG[it.id])||'tovar';return'/'+cs+'/'+nm+'-'+it.id+'/';}
function chpuCatPath(cat){var cs=chpuCatSlug(cat);return cs?('/'+cs+'/'):'/';}
function chpuApplyFilter(fkey){var f=window.CHPU_FILTERS&&window.CHPU_FILTERS[fkey];if(!f)return false;try{if(S.cat!==f.c&&typeof setCat==='function')setCat(f.c);S.attrs={};S.attrs[f.k]=[f.v];if(typeof buildFacets==='function')buildFacets();page=1;if(typeof apply==='function')apply();}catch(_){return false;}
return true;}
function chpuFilterPathForState(){try{if(!S.cat||S.q)return'';var keys=Object.keys(S.attrs||{});if(keys.length!==1)return'';var k=keys[0],vs=S.attrs[k];if(!Array.isArray(vs)||vs.length!==1)return'';var F=window.CHPU_FILTERS||{};for(var p in F){var f=F[p];if(f.c===S.cat&&f.k===k&&String(f.v)===String(vs[0]))return'/'+p+'/';}}catch(_){}
return'';}
function pcardNav(e,id){if(e&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return true;if(e)e.preventDefault();try{openM(id,{fromBedTile:true});}catch(_){}
return false;}
function chpuTileNav(e,cat){if(e&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return true;if(e)e.preventDefault();try{setCat(cat);goCat();}catch(_){}
return false;}
function chpuNavCard(e,id){if(e&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return true;if(e)e.preventDefault();try{navOpen(id);}catch(_){}
return false;}
function chpuPromoteH1(id){try{var el=document.getElementById(id);if(!el||el.tagName==='H1'||document.querySelector('h1:not(#chpuSeoBlock h1):not(#chpuSeoListBlock h1)'))return;var h=document.createElement('h1');for(var i=0;i<el.attributes.length;i++)h.setAttribute(el.attributes[i].name,el.attributes[i].value);while(el.firstChild)h.appendChild(el.firstChild);el.parentNode.replaceChild(h,el);}catch(_){}}
function chpuDropSeoBlock(full){try{var hadStatic=!!(document.getElementById('chpuSeoListBlock')||document.getElementById('chpuSeoBlock'));if(hadStatic)chpuPromoteH1(full?'mTit':'rTitle');var lst=document.getElementById('chpuSeoListBlock');if(lst)lst.remove();if(full){var b=document.getElementById('chpuSeoBlock');if(b)b.remove();document.querySelectorAll('script[type="application/ld+json"]:not([id])').forEach(function(s){if(/"@type"\s*:\s*"Product"/.test(s.textContent||''))s.remove();});}}catch(_){}}
function chpuItemPathById(id){try{var it=(window.CATALOG||[]).find(function(x){return String(x.id)===String(id);});return it?chpuItemPath(it):'/';}catch(_){return'/';}}
function chpuParsePath(pathname){var segs=String(pathname||'/').split('/').filter(Boolean);if(!segs.length)return{};var last=segs[segs.length-1];var m=last.match(/-(\d{5,})$/);if(m)return{item:m[1],cat:chpuSlugToCat(segs[0])};if(segs.length>=2&&window.CHPU_FILTERS){var fkey=segs[0]+'/'+segs[1];if(window.CHPU_FILTERS[fkey])return{cat:chpuSlugToCat(segs[0]),filter:fkey};}
return{cat:chpuSlugToCat(segs[0])};}
function chpuParseLocation(){var out={q:'',series:'',cart:'',item:'',cat:'',filter:'',msize:'',mfab:'',admin:'',legacy:false};var sp;try{sp=new URLSearchParams(location.search);}catch(_){sp=new URLSearchParams();}
out.q=(sp.get('q')||'').trim();out.series=sp.get('series')||'';out.cart=sp.get('cart')||'';out.msize=sp.get('msize')||'';out.mfab=sp.get('mfab')||'';out.admin=sp.get('admin')||'';out.gv=sp.get('gv')||'';out.ga=sp.get('ga')||'';out.bb=sp.get('bb')||'';out.ba=sp.get('ba')||'';out.wa=sp.get('wa')||'';out.wl=sp.get('wl')||'';out.seat=sp.get('seat')||'';out.kitpick=sp.get('kitpick')||'';out.seatv=sp.get('seatv')||'';out.kh=sp.get('kh')||'';out.ks=sp.get('ks')||'';out.kc=sp.get('kc')||'';out.kb=sp.get('kb')||'';out.kp=sp.get('kp')||'';out.kn=sp.get('kn')||'';out.ke=sp.get('ke')||'';out.kd=sp.get('kd')||'';var p=chpuParsePath(location.pathname);if(p.item){out.item=p.item;out.cat=p.cat||'';}
else if(p.cat){out.cat=p.cat;out.filter=p.filter||'';}
var legItem=sp.get('item'),legCat=sp.get('cat');if(legItem){out.item=legItem;out.legacy=true;}
if(legCat){out.cat=legCat;out.legacy=true;}
return out;}
// Persist only option identifiers. Resolve prices and availability from current catalog data.
function mfKitToken(it){
 if(!mfKitOwner(it))return '';
 const picks=[];
 for(const g of buildKitCompGroups(getKitchenCompRowsForItem(it),it.id)){
   const m=getKitRowItem(g.active);
   if(!m)continue;
   const bed=shouldShowBedOptions(m)?getBedChoiceState(m):null;
   const seat=shouldShowSeatOption(m),ward=getWardrobeAttic(m);
   if(g.rows.length<2&&!bed&&!seat&&!ward)continue;
   const flags=bed?Number(bed.pm)+2*Number(bed.box)+4*Number(!!bed.led):0;
   const fields=[g.key,m.id,bed?.baseKey||'',flags||'',seat?(isSeatOptionOn(m.id)?getSeatVariantIndex(m.id)+1:0):'',ward?getWardrobeAtticChoice(m):'',ward&&WARDROBE_LED_CHOICE[String(m.id)]?1:''];
   picks.push(fields.join(':').replace(/:+$/,''));
 }
 return picks.join(',');
}
function mfRestoreKit(it,token){
 if(!mfKitOwner(it)||typeof token!=='string'||!token||token.length>4096)return;
 const groups=new Map(buildKitCompGroups(getKitchenCompRowsForItem(it),it.id).map(g=>[String(g.key),g.rows]));
 for(const pick of token.split(',')){
   const [key,id,base,bits,seat,ward,led]=pick.split(':');
   const group=groups.get(key);
   const m=group?.map(getKitRowItem).find(x=>x&&String(x.id)===id);
   if(!m)continue;
   if(group.length>1)KIT_COMP_CHOICE[kitCompChoiceKey(it.id,key)]=id;
   if(base&&shouldShowBedOptions(m)&&getBedAllowedBaseKeys(getBedOptions(m)).includes(base)){
     const flags=Number(bits)||0;
     saveBedChoiceState(id,{baseKey:base,pm:!!(flags&1),box:!!(flags&2),led:!!(flags&4)});
     saveBedChoiceState(id,getBedChoiceState(m));
   }
   if(seat!==undefined&&seat!==''&&shouldShowSeatOption(m)){
     const i=Number(seat),variants=getSeatVariants(getSeatOption(id));
     if(Number.isInteger(i)&&i>=0&&i<=(variants?.length||1)){
       SEAT_OPTION_CHOICE[id]=i>0;SEAT_OPTION_VARIANT[id]=Math.max(0,i-1);
     }
   }
   if(ward){
     const rec=getWardrobeAttic(m);
     if(rec&&(ward==='base'||getWardrobeAtticRadioVariants(rec).some(v=>v.key===ward))){
       WARDROBE_ATTIC_CHOICE[id]=ward;
       WARDROBE_LED_CHOICE[id]=led==='1'&&wardrobeRecHasLed(rec);
     }
   }
 }
}

function variantUrlParams(it){const p=[];if(!it)return p;const token=mfKitToken(it);if(token)p.push('kitpick='+encodeURIComponent(token));try{if(window.koronaBed&&window.koronaBed.has(it))return window.koronaBed.urlParams(it);}catch(_){}try{if(typeof hasMattressOptions==='function'&&hasMattressOptions(it)){const r=getMattressOptions(it),c=getMattressChoice(it,r);if(c&&c.size)p.push('msize='+encodeURIComponent(c.size));if(c&&c.ftype)p.push('mfab='+encodeURIComponent(c.ftype));return p;}
const gz=(typeof getGizBeds==='function')?getGizBeds(it):null;if(gz){const gst=gizStateOf(it,gz);const baseKey=gz.cards[String(it.id)]&&gz.cards[String(it.id)].baseKey;if(gst&&gst.key&&(gst.key!==baseKey||(it.c==='Кровати'&&gizContextActive())))p.push('gv='+encodeURIComponent(gst.key));const ad=Object.keys((gst&&gst.addons)||{}).filter(k=>gst.addons[k]);if(ad.length)p.push('ga='+encodeURIComponent(ad.join(',')));return p;}
if(typeof shouldShowBedOptions==='function'&&shouldShowBedOptions(it)){const bst=getBedChoiceState(it)||{};if(bst.baseKey&&bst.baseKey!=='base')p.push('bb='+encodeURIComponent(bst.baseKey));const flags=['pm','led','box'].filter(f=>bst[f]);if(flags.length)p.push('ba='+flags.join(','));}
if(typeof hasWardrobeAtticOption==='function'&&hasWardrobeAtticOption(it)){const wk=getWardrobeAtticChoice(it);if(wk&&wk!=='base')p.push('wa='+encodeURIComponent(wk));}
if(typeof WARDROBE_LED_CHOICE!=='undefined'&&WARDROBE_LED_CHOICE[String(it.id)])p.push('wl=1');if(typeof shouldShowSeatOption==='function'&&shouldShowSeatOption(it)&&isSeatOptionOn(it.id)){p.push('seat=1');try{const _sv=getSeatVariantIndex(it.id);if(_sv>0)p.push('seatv='+_sv);}catch(_){}}}catch(_){}
return p;}
function cartVariantQuery(it){try{const p=(typeof variantUrlParams==='function')?variantUrlParams(it):[];return p.length?p.join('&'):'';}catch(_){return'';}}
function cartVariantOpts(vp){const o={};try{new URLSearchParams(String(vp||'')).forEach(function(v,k){o[k==='st'?'stv':k]=v;});}catch(_){}
return o;}
function favSyncVariantUrl(id){try{if(window.__ROUTING__)return;const ov=document.getElementById('mOv');const cur=window.__CUR_ITEM__;if(!ov||!ov.classList.contains('open')||!cur)return;if(String(cur.id)!==String(id))return;favWriteUrl({item:cur.id},false);}catch(_){}}
function favWriteUrl(overlay,push){try{var ctx=favCurrentCtx();var path='/';var qs;try{qs=new URLSearchParams(location.search);}catch(_){qs=new URLSearchParams();}
['cat','item','q','series','cart','msize','mfab','gv','ga','bb','ba','wa','wl','seat','seatv','kitpick','kh','ks','kc','kb','kp','kn','ke','kd'].forEach(function(k){qs.delete(k);});var curItem=(overlay&&overlay.item)?(window.CATALOG||[]).find(function(x){return String(x.id)===String(overlay.item);}):null;if(curItem){path=chpuItemPath(curItem);}
else if(ctx.cat){path=chpuFilterPathForState()||chpuCatPath(ctx.cat);}
if(ctx.q)qs.set('q',ctx.q);if(ctx.series)qs.set('series',ctx.series);if(overlay){if(overlay.cart&&!curItem)qs.set('cart','1');if(overlay.msize)qs.set('msize',String(overlay.msize));if(overlay.mfab)qs.set('mfab',String(overlay.mfab));}
if(curItem&&typeof variantUrlParams==='function'){variantUrlParams(curItem).forEach(function(kv){const i=kv.indexOf('=');if(i>0)qs.set(kv.slice(0,i),decodeURIComponent(kv.slice(i+1)));});}
var url=path+(qs.toString()?('?'+qs.toString()):'');if(push&&!favWriteUrl.__noStamp&&!/-\d{6,}\/?$/.test(location.pathname)){try{window.history.replaceState(Object.assign({},window.history.state||{},{f:favSnap()}),'',location.href);}catch(_){}}
if(push)window.history.pushState(null,'',url);else window.history.replaceState(null,'',url);}catch(_){}}
function favApplyUrl(){if(window.__ROUTING__)return;window.__ROUTING__=true;var __startHref=location.href;function __finish(){window.__ROUTING__=false;if(location.href!==__startHref){setTimeout(favApplyUrl,0);}}
try{var L=chpuParseLocation();var item=L.item,cart=L.cart,series=L.series;var cat=L.cat,q=L.q;var __snap=(window.history.state&&window.history.state.f)||null;if(__snap&&(__snap.q||'')!==(q||''))__snap=null;if(__snap){favRestoreSnap(__snap);}else if(q){['hQ','mssQ','sQ'].forEach(function(id){var el=document.getElementById(id);if(el)el.value=q;});if(typeof smartQ==='function')smartQ(q);}else if(series&&typeof selectMattressSeries==='function'){if(!(S.attrs&&S.attrs['Серия']&&S.attrs['Серия'][0]===series))selectMattressSeries(series);}else if(cat){if(S.q){if(typeof smartQ==='function')smartQ('');}
if(L.filter){chpuApplyFilter(L.filter);}else if(S.cat!==cat){var sel=document.getElementById('catSel');if(sel){var opt=Array.from(sel.options).find(function(o){return o.value===cat;});if(opt&&typeof setCat==='function')setCat(cat);}}else if(S.attrs&&Object.keys(S.attrs).length){S.attrs={};if(typeof buildFacets==='function')buildFacets();page=1;if(typeof apply==='function')apply();}}else{if(S.q&&typeof smartQ==='function')smartQ('');if(S.cat&&typeof setCat==='function')setCat('');}
var mOv=document.getElementById('mOv');var cardOpen=mOv&&mOv.classList.contains('open');var dlg=document.getElementById('favInfoDlg');if(item){var it=(window.CATALOG||[]).find(function(x){return String(x.id)===String(item);});if(it){if(dlg&&typeof favCloseInfo==='function')favCloseInfo();setTimeout(function(){try{openM(it.id,{msize:L.msize,mfab:L.mfab,gv:L.gv,ga:L.ga,bb:L.bb,ba:L.ba,wa:L.wa,wl:L.wl,seat:L.seat,seatv:L.seatv,kitpick:L.kitpick,kh:L.kh,ks:L.ks,kc:L.kc,kb:L.kb,kp:L.kp,kn:L.kn,ke:L.ke,kd:L.kd});}catch(_){}__finish();},40);}else{__finish();}}else if(cart){if(cardOpen&&typeof closeM==='function')closeM();setTimeout(function(){try{if(typeof favCartOpen==='function')favCartOpen();}catch(_){}__finish();},40);}else{if(cardOpen&&typeof closeM==='function')closeM();if(dlg&&typeof favCloseInfo==='function')favCloseInfo();__finish();}}catch(_){__finish();}}
window.addEventListener('popstate',function(){closeChoosers();favApplyUrl();});var FAV_RANGE_KEYS=['pMin','pMax','wMin','wMax','kbBodyMin','kbBodyMax','kbLengthMin','kbLengthMax','hMin','hMax','dMin','dMax','tvLenMin','tvLenMax'];function favSnap(){var r={};FAV_RANGE_KEYS.forEach(function(k){r[k]=S[k]||'';});return{q:S.q||'',cat:S.cat||'',fac:S.fac||'',sort:S.sort||'',r:r,attrs:JSON.parse(JSON.stringify(S.attrs||{}))};}
function favHasFilters(){return!!(S.fac||FAV_RANGE_KEYS.some(function(k){return S[k]!==''&&S[k]!=null;})||Object.keys(S.attrs||{}).length);}
function favClearFilters(keepCat){FAV_RANGE_KEYS.forEach(function(k){S[k]='';var el=document.getElementById(k);if(el)el.value='';});S.fac='';var fs=document.getElementById('facSel');if(fs)fs.value='';S.attrs={};S.facetSearch={};if(!keepCat){S.cat='';var cs=document.getElementById('catSel');if(cs)cs.value='';try{updateFactoryOptions('');}catch(_){}}}
function favSetQInputs(q){['hQ','mssQ','sQ'].forEach(function(id){var el=document.getElementById(id);if(el)el.value=q;});try{favSearchXSync();}catch(_){}}
function favRestoreSnap(f){S.q='';if(typeof setCat==='function')setCat(f.cat||'');FAV_RANGE_KEYS.forEach(function(k){S[k]=(f.r&&f.r[k])||'';var el=document.getElementById(k);if(el)el.value=S[k];});S.fac=f.fac||'';var fs=document.getElementById('facSel');if(fs)fs.value=S.fac;S.sort=f.sort||'';var ss=document.getElementById('sortSel');if(ss)ss.value=S.sort;S.attrs=JSON.parse(JSON.stringify(f.attrs||{}));S.facetSearch={};S.q=f.q||'';favSetQInputs(S.q);try{buildFacets();}catch(_){}
page=1;if(typeof apply==='function')apply();}
function favNavPush(before){try{if(window.__ROUTING__)return;var after=favSnap();if(before&&JSON.stringify(before)===JSON.stringify(after))return;if(before)history.replaceState(Object.assign({},history.state||{},{f:before}),'',location.href);favWriteUrl.__noStamp=true;try{favWriteUrl(null,true);}finally{favWriteUrl.__noStamp=false;}
history.replaceState({f:after},'',location.href);}catch(_){}}
function favFreshSearch(v){v=String(v||'').trim();if(v.length<2)return;var before=window.__FAV_PRESEARCH__||favSnap();if(S.cat||favHasFilters()){favClearFilters(false);try{buildFacets();}catch(_){}}
favSetQInputs(v);if(typeof smartQ==='function')smartQ(v);if(window.__FAV_SEARCH_PUSHED__)history.replaceState({f:favSnap()},'',location.href);else{favNavPush(before);window.__FAV_SEARCH_PUSHED__=true;}}
function favDropFiltersKeepQ(){var before=favSnap();favClearFilters(false);try{buildFacets();}catch(_){}
S.op=false;S.od=false;S.os=false;S.oa=false;['togPh','togDm','togSt','togAv'].forEach(function(id){var el=document.getElementById(id);if(el)el.classList.remove('on');});page=1;if(typeof apply==='function')apply();favNavPush(before);}
function favSyncQUrl(q){try{var u=new URL(window.location.href);if(q)u.searchParams.set('q',q);else u.searchParams.delete('q');var st=window.history.state;if(st&&st.f)st=Object.assign({},st,{f:favSnap()});window.history.replaceState(st,'',u.pathname+(u.search||'')+(u.hash||''));}catch(_){}}
function favSearchXSync(){[['hQ','hQx'],['mssQ','mssQx'],['sQ','sQx']].forEach(function(p){var i=document.getElementById(p[0]),x=document.getElementById(p[1]);if(i&&x)x.style.display=(i.value||(p[0]!=='sQ'&&document.activeElement===i))?'':'none';});}
function favSearchClear(inpId){var i=document.getElementById(inpId);if(!i)return;i.value='';if(window.smartQ)window.smartQ('');favSyncQUrl('');favSearchXSync();var sugBox={hQ:'searchSug',mssQ:'searchSugM'}[inpId];if(sugBox&&typeof window.favCloseSearch==='function')window.favCloseSearch();else i.focus();}
function applyShopConfig(){const cfg=window.SHOP_CONFIG||{};const vkChatUrl=cfg.vkClubUrl||cfg.vkChatUrl?makeVkChatUrl(cfg.vkClubUrl):'';const showLink=(id,url)=>{const el=document.getElementById(id);if(!el)return;if(url){el.href=url;el.style.display='';}
else el.style.display='none';};const showPhone=(id)=>{const el=document.getElementById(id);if(!el)return;if(cfg.phone){el.href='#';el.style.display='';el.addEventListener('click',e=>{e.preventDefault();favPhoneAction();});}
else el.style.display='none';};const bindGenericVk=(id)=>{const el=document.getElementById(id);if(!el||!vkChatUrl)return;el.onclick=function(e){e.preventDefault();try{if(window.statsTrack)statsTrack('click_vk_generic');}catch(_){}
const msg=getGenericVkMessage();const copied=copyTextSync(msg);showVkPrepareDialog({text:msg,vkUrl:vkChatUrl,copied:copied});};};const bindClick=(id,eventName)=>{const el=document.getElementById(id);if(!el)return;el.dataset.metrikaBound='1';el.addEventListener('click',()=>{try{if(window.statsTrack)statsTrack(eventName,{id,href:el.href||''});}catch(_){}});};showLink('hdrVk',vkChatUrl);bindGenericVk('hdrVk');showLink('hdrAv',cfg.avitoShopUrl);bindClick('hdrAv','avito_click');showPhone('hdrPhone');bindMaxButton(document.getElementById('hdrMax'));showLink('heroVk',vkChatUrl);bindGenericVk('heroVk');showLink('heroAvito',cfg.avitoShopUrl);bindClick('heroAvito','avito_click');showPhone('heroPhone');bindMaxButton(document.getElementById('heroMax'));showLink('ctaVk',vkChatUrl);bindGenericVk('ctaVk');showLink('ctaAvito',cfg.avitoShopUrl);bindClick('ctaAvito','avito_click');showPhone('ctaPhone');const cb=document.getElementById('cbBlock');const hasAny=!!(cfg.vkClubUrl||cfg.phone||cfg.avitoShopUrl);if(cb)cb.style.display=hasAny?'':'none';showLink('cbVk',vkChatUrl);bindGenericVk('cbVk');showLink('cbAvito',cfg.avitoShopUrl);bindClick('cbAvito','avito_click');showPhone('cbPhone');showPhone('locPhone');const mob=document.getElementById('mobContact');if(mob)mob.style.display=hasAny?'':'none';showLink('mobVk',vkChatUrl);bindGenericVk('mobVk');showLink('mobAvito',cfg.avitoShopUrl);bindClick('mobAvito','avito_click');showPhone('mobPhone');showLink('ftVk',vkChatUrl);bindGenericVk('ftVk');showLink('ftAv',cfg.avitoShopUrl);bindClick('ftAv','avito_click');showPhone('ftPhone');bindMaxButton(document.getElementById('ftMax'));}
function initStats(){if(!Array.isArray(window.CATALOG))return;const total=CATALOG.length;const cats=new Set(CATALOG.map(i=>i.c).filter(Boolean)).size;const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};set('hBadgeCount',total);set('hsTotal',total+'+');set('hsCats',cats);set('ftCnt',total);const meta=window.CATALOG_META||{};set('ftUpd',meta.generated_at||'—');}
const STOCK={loaded:false,date:'',map:{},matched:0};const ALWAYS_IN_STOCK_IDS=new Set(['7963849000','7931639186']);function isAlwaysInStockItem(it){if(!it)return false;const id=String(it.id||it.avito_id||'').trim();return ALWAYS_IN_STOCK_IDS.has(id);}
function applyAlwaysInStockOverrides(it){if(!isAlwaysInStockItem(it))return false;const qty=Math.max(1,Number(it._stockQty)||1);it._stockQty=qty;it._inStock=true;it._stockClass='instock';return true;}
if(Array.isArray(window.CATALOG)){for(const it of window.CATALOG)applyAlwaysInStockOverrides(it);}
function parseLooseNumber(v){if(v===null||v===undefined||v==='')return 0;if(typeof v==='number')return Number.isFinite(v)?v:0;const s=String(v).replace(/\s+/g,'').replace(',','.');const m=s.match(/-?\d+(?:\.\d+)?/);if(!m)return 0;const n=Number(m[0]);return Number.isFinite(n)?n:0;}
function extractStockDate(rows){const re=/(\d{2}\.\d{2}\.\d{4})/;for(let r=0;r<Math.min(rows.length,8);r++){const row=rows[r]||[];for(const c of row){const m=String(c||'').match(re);if(m)return m[1];}}return'';}
function normArt(v){return String(v||'').replace(/[\s\u00A0]+/g,'').trim();}
function artVariants(v){const full=normArt(v);return full?[full]:[];}
function parseStockRows(rows){const map={};let n=0;for(let i=0;i<rows.length;i++){const row=rows[i]||[];const rowNum=row[1];const rawArt=row[2];if(!rowNum||!String(rowNum).match(/^\d+$/))continue;const qty=parseLooseNumber(row[7]);const vars=artVariants(rawArt);if(!vars.length)continue;vars.forEach(a=>{map[a]=qty;});n++;}return{map,rows:n};}
function applyMattressStock(){const ready=(typeof window.__MATTRESS_OPTIONS__!=='undefined')&&Array.isArray(window.CATALOG)&&STOCK&&STOCK.loaded;if(!ready){applyMattressStock._n=(applyMattressStock._n||0)+1;if(applyMattressStock._n<=120){clearTimeout(applyMattressStock._t);applyMattressStock._t=setTimeout(function(){applyMattressStock(true);},500);}
return;}
clearTimeout(applyMattressStock._t);const wasRetry=(arguments.length>0&&arguments[0]===true);try{for(const it of CATALOG){if(window.__MATTRESS_OPTIONS__[String(it.id)]){const any=mattressAnyInStock(it);it._inStock=any;it._stockQty=any?mattressMaxQty(it):0;}}}catch(_){}
if(wasRetry){try{if(typeof renderGrid==='function')renderGrid();}catch(_){}}
try{const txt=document.getElementById('stockNoteText');if(txt){const inCount=CATALOG.filter(i=>i._inStock).length;txt.textContent=(STOCK.date?('обновлено '+STOCK.date+', '):'')+'в наличии '+inCount+' шт.';}}catch(_){}}
function applyStock(){let matched=0;if(!Array.isArray(window.CATALOG))return;for(const it of CATALOG){const arts=artVariants(it.art);let qty=0;for(const a of arts){if(Object.prototype.hasOwnProperty.call(STOCK.map,a)){qty+=+STOCK.map[a]||0;matched++;}}
it._stockQty=qty;it._inStock=qty>0;applyAlwaysInStockOverrides(it);}
applyMattressStock();STOCK.matched=matched;const note=document.getElementById('stockNote'),txt=document.getElementById('stockNoteText');if(note&&txt){if(STOCK.loaded){const inCount=CATALOG.filter(i=>i._inStock).length;txt.textContent=(STOCK.date?('обновлено '+STOCK.date+', '):'')+'в наличии '+inCount+' шт.';note.style.display='';}else{note.style.display='none';}}
if(typeof apply==='function')apply();try{const cur=window.__CUR_ITEM__;const modalOpen=document.getElementById('mOv')&&document.getElementById('mOv').classList.contains('open');if(cur&&modalOpen){if(typeof updateBedOptionSelection==='function')updateBedOptionSelection(cur);if(typeof updateWardrobeAtticSelection==='function')updateWardrobeAtticSelection(cur);if(typeof renderWardrobeCoupeKit==='function')renderWardrobeCoupeKit(cur);if(typeof renderTumbaSeatOption==='function')renderTumbaSeatOption(cur);try{if(typeof updateModalStockBadge==='function')updateModalStockBadge(cur);}catch(_){}
try{if(typeof renderKitComposition==='function')renderKitComposition(cur);}catch(_){}
try{const poolBox=document.getElementById('mKitPool');if(poolBox&&poolBox.style.display!=='none'&&typeof renderKitPool==='function'){if(typeof saveBuilderSession==='function')saveBuilderSession();renderKitPool(cur);}}catch(_){}}}catch(_){}}
const STOCK_AUTO_PATHS=['stock-data/stock.xlsx','stock.xlsx'];function applyStockJson(j,source){if(!j||typeof j.map!=='object'||!j.map)return false;const map={};let n=0;for(const k in j.map){const na=normArt(k);if(!na)continue;const q=Number(j.map[k]);map[na]=Number.isFinite(q)?q:0;n++;}
if(!n)return false;STOCK.loaded=true;STOCK.date=String(j.date||'');STOCK.map=map;applyStock();const el=document.getElementById('ftStock');if(el)el.textContent='остатки обновляются автоматически';return true;}
function applyStockSnapshot(){try{const c=localStorage.getItem('mf_stock_v1');if(!c)return false;return applyStockJson(JSON.parse(c),'снапшот прошлого визита');}catch(_){return false;}}
async function tryLoadStockJson(){try{const res=await fetch('stock-data/stock.json?t='+Math.floor(Date.now()/18e5));if(!res.ok)return false;const j=await res.json();if(!applyStockJson(j))return false;try{localStorage.setItem('mf_stock_v1',JSON.stringify(j));}catch(_){}
return true;}catch(_){return false;}}
async function tryLoadStock(){if(await tryLoadStockJson())return true;let lastErr=null;for(const path of STOCK_AUTO_PATHS){try{const res=await fetch(path+'?t='+Math.floor(Date.now()/18e5));if(!res.ok)continue;const buf=await res.arrayBuffer();await ensureXLSX();parseAndApplyStockBuffer(buf);const el=document.getElementById('ftStock');if(el)el.textContent='остатки обновляются автоматически';return true;}catch(e){lastErr=e;}}
if(lastErr)console.warn('[stock] auto load failed',lastErr);return false;}
function parseAndApplyStockBuffer(buf){const wb=XLSX.read(buf,{type:'array'});const ws=wb.Sheets[wb.SheetNames[0]];const rows=XLSX.utils.sheet_to_json(ws,{header:1,defval:'',raw:false});const d=extractStockDate(rows);const p=parseStockRows(rows);STOCK.loaded=true;STOCK.date=d;STOCK.map=p.map;applyStock();const el=document.getElementById('ftStock');if(el)el.textContent=d?('остатки от '+d):'остатки загружены';}
const dApply=deb(()=>{page=1;apply()},260);document.addEventListener('DOMContentLoaded',()=>{const __swLocal=location.hostname==='localhost';const __swWanted=location.port!=='8845'&&(!__swLocal||(function(){try{return new URLSearchParams(location.search).has('sw')||localStorage.getItem('mfSwDev')==='1';}catch(_){return false;}})());if('serviceWorker'in navigator&&__swLocal&&!__swWanted){try{navigator.serviceWorker.getRegistrations().then(rs=>rs.forEach(r=>r.unregister()));if(window.caches&&caches.delete)caches.delete('mf-data-v1').catch(()=>{});}catch(_){}}
if('serviceWorker'in navigator&&(location.protocol==='https:'||__swLocal)&&__swWanted){window.addEventListener('load',()=>{navigator.serviceWorker.register('/sw.js').then(reg=>{window.__SW_REG__=reg;window.favApplyUpdate=function(){if(window.__SW_APPLYING__)return;var waiting=reg.waiting;if(waiting){window.__SW_APPLYING__=true;waiting.postMessage({type:'SKIP_WAITING'});}};function onWaiting(){if(!reg.waiting||!navigator.serviceWorker.controller)return;window.__SW_UPDATE_READY__=true;armSoftUpdateOnAction();}
reg.addEventListener('updatefound',()=>{const nw=reg.installing;if(nw){nw.addEventListener('statechange',()=>{if(nw.state==='installed'&&navigator.serviceWorker.controller){onWaiting();}});}});if(reg.waiting&&navigator.serviceWorker.controller){onWaiting();}
var refreshed=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(refreshed)return;refreshed=true;if(document.visibilityState==='visible'){window.location.reload();}
else{document.addEventListener('visibilitychange',function onVis(){if(document.visibilityState==='visible'){document.removeEventListener('visibilitychange',onVis);window.location.reload();}});}});setInterval(()=>{try{reg.update();}catch(_){}},30*60*1000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){try{reg.update();}catch(_){}}});}).catch(err=>console.warn('[sw] register failed',err));});}
function armSoftUpdateOnAction(){if(window.__SW_ARMED__)return;window.__SW_ARMED__=true;var fire=function(){if(!window.__SW_UPDATE_READY__)return;setTimeout(function(){if(window.favApplyUpdate)window.favApplyUpdate();},250);};window.addEventListener('popstate',fire,{once:false});['openM','closeM','setCat','favCartOpen'].forEach(function(fn){if(typeof window[fn]==='function'){var orig=window[fn];window[fn]=function(){var r=orig.apply(this,arguments);fire();return r;};}});}
document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href^="/chto-novogo"],a[href^="/politika"]'):null;if(!a)return;try{sessionStorage.setItem('mf_ret',JSON.stringify({u:location.pathname+location.search,y:Math.round(window.scrollY),t:Date.now()}));}catch(_){}},true);(function(){try{var r=JSON.parse(sessionStorage.getItem('mf_ret')||'null');if(!r||r.u!==location.pathname+location.search||Date.now()-r.t>1800000)return;sessionStorage.removeItem('mf_ret');if(!(r.y>0))return;var stop=false,t0=Date.now(),ok=0;var halt=function(){stop=true;};['wheel','touchstart','keydown'].forEach(function(ev){window.addEventListener(ev,halt,{once:true,passive:true});});(function tick(){if(stop||Date.now()-t0>6000)return;if(document.documentElement.scrollHeight>=r.y+window.innerHeight*0.5){if(Math.abs(window.scrollY-r.y)>40){window.scrollTo({top:r.y,behavior:'instant'});ok=0;}}
setTimeout(tick,250);})();}catch(_){}})();(function favNewsBanner(){try{var N=window.__NEWS__||{};if(!N.date||!N.text||location.pathname.indexOf('/chto-novogo')===0)return;var seen=localStorage.getItem('mf_news_seen')||'';var returning=localStorage.getItem('mf_visited')==='1'||Object.keys(localStorage).some(function(k){return/^(mf_|fav|SITE_CART|mfStock)/.test(k)&&k!=='mf_news_seen';});localStorage.setItem('mf_visited','1');if(!returning||seen>=N.date){if(!returning)localStorage.setItem('mf_news_seen',N.date);return;}
setTimeout(function(){if(document.getElementById('favNews')||document.getElementById('favCookie'))return;var b=document.createElement('div');b.id='favNews';var esc2=function(x){return String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;');};b.innerHTML='<span style="flex:1;min-width:0">🆕 '+esc2(N.text)+'</span>'
+'<a href="/chto-novogo/" id="favNewsGo">'+esc2(N.btn||'Посмотреть')+'</a>'
+'<button type="button" id="favNewsX" aria-label="Закрыть">×</button>';var mc=document.getElementById('mobContact');var lift=(mc&&getComputedStyle(mc).display!=='none'&&getComputedStyle(mc).position==='fixed')?(mc.getBoundingClientRect().height+16):18;b.style.cssText='position:fixed;left:50%;bottom:'+lift+'px;transform:translateX(-50%) translateY(140%);z-index:5000;display:flex;align-items:center;gap:10px;'
+'padding:10px 12px;border-radius:13px;background:rgba(13,18,32,.96);backdrop-filter:blur(10px);border:1px solid rgba(255,213,77,.4);'
+'box-shadow:0 8px 30px rgba(0,0,0,.5);color:#fff;font-family:var(--fb);font-size:13px;line-height:1.35;width:max-content;max-width:calc(100vw - 24px);transition:transform .35s ease';var go=b.querySelector('#favNewsGo');go.style.cssText='flex-shrink:0;padding:8px 14px;border-radius:9px;background:linear-gradient(180deg,#ffd34d,#ffc107);color:#1a1200;font-weight:800;font-size:13px;text-decoration:none;white-space:nowrap';var x=b.querySelector('#favNewsX');x.style.cssText='flex-shrink:0;background:none;border:none;color:rgba(255,255,255,.6);font-size:20px;line-height:1;padding:0 2px;cursor:pointer';var mark=function(){try{localStorage.setItem('mf_news_seen',N.date);}catch(_){}};go.onclick=mark;x.onclick=function(){mark();b.style.transform='translateX(-50%) translateY(140%)';setTimeout(function(){b.remove();},400);};document.body.appendChild(b);mark();requestAnimationFrame(function(){b.style.transform='translateX(-50%) translateY(0)';});},2500);}catch(_){}})();function showUpdateBanner(){if(document.getElementById('favUpd'))return;var b=document.createElement('div');b.id='favUpd';b.innerHTML='<span>Доступна новая версия сайта</span>'
+'<button type="button" id="favUpdBtn">Обновить</button>';b.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%) translateY(120%);'
+'z-index:5000;display:flex;align-items:center;gap:12px;padding:11px 14px;border-radius:13px;'
+'background:rgba(13,18,32,.96);backdrop-filter:blur(10px);border:1px solid rgba(255,213,77,.4);'
+'box-shadow:0 8px 30px rgba(0,0,0,.5);color:#fff;font-family:var(--fb);font-size:13.5px;'
+'max-width:calc(100vw - 28px);transition:transform .35s ease';var btn=b.querySelector('#favUpdBtn');btn.style.cssText='padding:8px 16px;border:none;border-radius:9px;background:linear-gradient(180deg,#ffd34d,#ffc107);'
+'color:#1a1200;font-family:var(--fb);font-weight:800;font-size:13px;cursor:pointer;white-space:nowrap';btn.onclick=function(){if(window.favApplyUpdate)window.favApplyUpdate();};document.body.appendChild(b);requestAnimationFrame(function(){b.style.transform='translateX(-50%) translateY(0)';});}
document.addEventListener('error',(e)=>{const t=e.target;if(!t||t.tagName!=='IMG')return;if(t.dataset.fb==='1')return;const orig=t.dataset.orig;if(!orig||t.src===orig)return;t.dataset.fb='1';t.src=orig;},true);applyShopConfig();function startCatalogUI(){initStats();initHero();buildPopularTiles();buildQuickFactories();initScrollTools();initSelects();buildFacets();apply();try{if(typeof STOCK!=='undefined'&&STOCK&&STOCK.loaded)applyStock();}catch(_){}
try{if(typeof enrichMattressFacets==='function')enrichMattressFacets();}catch(_){}
try{if(!(typeof chpuParseLocation==='function'&&chpuParseLocation().item))chpuDropSeoBlock(false);}
catch(_){chpuDropSeoBlock(false);}}
if(Array.isArray(window.CATALOG)&&window.CATALOG.length){startCatalogUI();}
else{document.addEventListener('catalog-ready',startCatalogUI,{once:true});}
if(isAdminMode()){setTimeout(renderAdminPanel,200);}
(function applyUrlParams(){let params;try{params=new URLSearchParams(window.location.search);}
catch(_){return;}
const L=(typeof chpuParseLocation==='function')?chpuParseLocation():{};const catParam=L.cat||params.get('cat');const itemParam=L.item||params.get('item');const qParam=(L.q||params.get('q')||'').trim();const seriesParam=L.series||params.get('series');const cartParam=L.cart||params.get('cart');window.__CHPU_LEGACY__=!!(L&&L.legacy);if(!catParam&&!itemParam&&!qParam&&!seriesParam&&!cartParam)return;let attempts=0;const maxAttempts=160;const tryApply=()=>{attempts++;const ready=Array.isArray(window.CATALOG)&&window.CATALOG.length>0;if(!ready){if(attempts<maxAttempts){setTimeout(tryApply,50);}else{document.addEventListener('catalog-ready',()=>tryApply(),{once:true});}
return;}
try{if(catParam){const catSel=document.getElementById('catSel');const opt=Array.from(catSel.options).find(o=>o.value===catParam);if(opt){window.__ROUTING__=true;try{if(L.filter){chpuApplyFilter(L.filter);}else{setCat(catParam);}}finally{window.__ROUTING__=false;}
setTimeout(()=>{const a=document.getElementById('catAnchor');if(a)a.scrollIntoView({behavior:'smooth'});},100);}}
if(qParam){['hQ','mssQ','sQ'].forEach(id=>{const el=document.getElementById(id);if(el)el.value=qParam;});if(typeof smartQ==='function')smartQ(qParam);else{S.q=qParam;page=1;if(typeof dApply==='function')dApply();else apply();}
if(typeof favSearchXSync==='function')favSearchXSync();setTimeout(()=>{const a=document.getElementById('catAnchor');if(a)a.scrollIntoView({behavior:'smooth'});},150);}
if(seriesParam&&typeof selectMattressSeries==='function'){window.__ROUTING__=true;try{selectMattressSeries(seriesParam);}catch(_){}
window.__ROUTING__=false;}
if(itemParam){const it=window.CATALOG.find(x=>String(x.id)===String(itemParam));if(it){window.__ROUTING__=true;setTimeout(()=>{try{openM(it.id,{msize:params.get('msize'),mfab:params.get('mfab'),gv:params.get('gv'),ga:params.get('ga'),bb:params.get('bb'),ba:params.get('ba'),wa:params.get('wa'),wl:params.get('wl'),seat:params.get('seat'),seatv:params.get('seatv'),kitpick:params.get('kitpick'),kh:params.get('kh'),ks:params.get('ks'),kc:params.get('kc'),kb:params.get('kb'),kp:params.get('kp'),kn:params.get('kn'),ke:params.get('ke'),kd:params.get('kd')});}catch(_){}window.__ROUTING__=false;},200);}else{console.warn('[router] товар не найден:',itemParam);}}
if(cartParam&&typeof favCartOpen==='function'){window.__ROUTING__=true;setTimeout(()=>{try{favCartOpen();}catch(_){}window.__ROUTING__=false;},250);}
if(window.__CHPU_LEGACY__){setTimeout(function(){try{if(window.__ROUTING__)return;if(itemParam){const _ov=document.getElementById('mOv');const _cur=window.__CUR_ITEM__;if(!_ov||!_ov.classList.contains('open')||!_cur||String(_cur.id)!==String(itemParam))return;}
favWriteUrl(itemParam?{item:itemParam}:null,false);}catch(_){}},350);}}catch(err){console.warn('[router] ошибка применения URL-параметров:',err);}};tryApply();})();let userPickedCat=S.cat||'';const _origSetCat=setCat;setCat=function(cat){var user=!window.__ROUTING__,before=user?(window.__FAV_BEFORE_NAV__||favSnap()):null;window.__FAV_BEFORE_NAV__=null;if(user&&S.q){var has=!cat||CATALOG.some(function(it){return favCatHas(cat,it)&&favItemMatchesQ(it,S.q);});if(!has){S.q='';favSetQInputs('');favClearFilters(true);}}else if(user&&(cat||'')!==(S.cat||'')){favClearFilters(true);}
userPickedCat=cat||'';var r=_origSetCat(cat);if(user)favNavPush(before);return r;};function _smartScrollToCatalog(){if(window.matchMedia&&!window.matchMedia('(max-width:991px)').matches)return;const a=document.getElementById('catAnchor');if(!a)return;const r=a.getBoundingClientRect();if(r.top>window.innerHeight*0.3||r.top<-50){a.scrollIntoView({behavior:'smooth',block:'start'});}}
function smartQ(v){if(v&&v.trim().length<2)v='';const isEmpty=!v;S.q=v;const hQ=document.getElementById('hQ');const sQ=document.getElementById('sQ');const mss=document.getElementById('mssQ');if(hQ&&hQ!==document.activeElement)hQ.value=v;if(sQ&&sQ!==document.activeElement)sQ.value=v;if(mss&&mss!==document.activeElement)mss.value=v;if(isEmpty){if(S.cat!==userPickedCat){S.cat=userPickedCat;const sel=document.getElementById('catSel');if(sel)sel.value=userPickedCat;try{buildFacets();}catch(_){}}
page=1;dApply();return;}
const hasInCurrent=CATALOG.some(it=>matchesCurrentFilters(it));if(!hasInCurrent&&(S.cat||favHasFilters())&&CATALOG.some(it=>favItemMatchesQ(it,v))){const __before=window.__FAV_PRESEARCH__||favSnap();favClearFilters(false);userPickedCat='';try{buildFacets();}catch(_){}
if(!window.__ROUTING__&&!window.__FAV_SEARCH_PUSHED__){S.q=v;favNavPush(__before);window.__FAV_SEARCH_PUSHED__=true;}}else if(!hasInCurrent&&S.cat){const savedCat=S.cat;S.cat='';const matches=CATALOG.filter(it=>matchesCurrentFilters(it));const cats=new Set(matches.map(it=>it.c));if(cats.size===1){S.cat=[...cats][0];const sel=document.getElementById('catSel');if(sel)sel.value=S.cat;try{buildFacets();}catch(_){}}else if(cats.size>=2){const sel=document.getElementById('catSel');if(sel)sel.value='';try{buildFacets();}catch(_){}}else{S.cat=savedCat;const sel=document.getElementById('catSel');if(sel)sel.value=savedCat;}}
page=1;dApply();}
window.smartQ=smartQ;document.getElementById('hQ').addEventListener('input',e=>smartQ(e.target.value.trim()));(function(){var sugTimer=0;function dSug(v,boxId){clearTimeout(sugTimer);sugTimer=setTimeout(function(){buildSearchSug(v,boxId);},160);}
var hdrEl=document.querySelector('header');var mssBar=document.querySelector('.mob-sticky-search');function hdrExpand(on){if(!hdrEl)return;clearTimeout(window.__HDR_X_T__);if(on){if(window.matchMedia&&window.matchMedia('(max-width:860px)').matches)hdrEl.classList.add('hsx');}
else window.__HDR_X_T__=setTimeout(function(){hdrEl.classList.remove('hsx');},200);}
function mssExpand(on){if(!mssBar)return;clearTimeout(window.__MSS_X_T__);if(on)mssBar.classList.add('msx');else window.__MSS_X_T__=setTimeout(function(){mssBar.classList.remove('msx');},200);}
function bindSearch(inpId,boxId){var inp=document.getElementById(inpId);var box=document.getElementById(boxId);var isHdr=(inpId==='hQ');if(inp){inp.addEventListener('input',function(e){favSearchXSync();dSug(e.target.value,boxId);});inp.addEventListener('focus',function(e){window.__FAV_PRESEARCH__=favSnap();window.__FAV_SEARCH_PUSHED__=false;clearTimeout(window.__SUG_HIDE_T__);if(isHdr)hdrExpand(true);if(inpId==='mssQ')mssExpand(true);favSearchXSync();buildSearchSug(e.target.value,boxId);});inp.addEventListener('blur',function(){window.__SUG_HIDE_T__=setTimeout(hideSearchSug,200);if(isHdr)hdrExpand(false);if(inpId==='mssQ')mssExpand(false);});inp.addEventListener('keydown',function(e){if(e.key==='Enter'){var ev=inp.value.trim();favHistAdd(ev);favFreshSearch(ev);favSyncQUrl(ev.length>=2?ev:'');hideSearchSug();inp.blur();goCat();}
else if(e.key==='Escape'){hideSearchSug();}});}
if(box){box.addEventListener('click',function(e){var aLink=e.target.closest('a[href]');if(aLink){if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();}
var cat=e.target.closest('[data-cat]'),prod=e.target.closest('.ssug-prod'),all=e.target.closest('.ssug-all'),qel=e.target.closest('[data-q]'),clr=e.target.closest('[data-clr]');if(clr){clearTimeout(window.__SUG_HIDE_T__);favHistClear();buildSearchSug('',boxId);if(inp){inp.focus();}}
else if(qel){var v=qel.getAttribute('data-q');if(inp){inp.value=v;}favFreshSearch(v);favSearchXSync();favHistAdd(v);favSyncQUrl(v.length>=2?v:'');hideSearchSug();if(inp)inp.blur();goCat();}
else if(cat)goToCatFromSug(cat.getAttribute('data-cat'));else if(prod){favHistAdd(inp?inp.value:'');openProdFromSug(prod.getAttribute('data-id'));}
else if(all){var av=inp?inp.value.trim():'';favHistAdd(av);favFreshSearch(av);favSyncQUrl(av);hideSearchSug();goCat();}});}}
bindSearch('hQ','searchSug');bindSearch('mssQ','searchSugM');var x1=document.getElementById('hQx');if(x1)x1.addEventListener('click',function(e){e.stopPropagation();favSearchClear('hQ');});var x2=document.getElementById('mssQx');if(x2)x2.addEventListener('click',function(e){e.stopPropagation();favSearchClear('mssQ');});(function(){var inSug=function(t){return!!(t&&t.closest&&t.closest('.ssug, #hQ, #mssQ, .sclr'));};function sugOpen(){return['searchSug','searchSugM'].some(function(id){var b=document.getElementById(id);return!!(b&&b.style.display!=='none'&&b.innerHTML);});}
function closeSearch(){clearTimeout(window.__SUG_HIDE_T__);hideSearchSug();['hQ','mssQ'].forEach(function(id){var el=document.getElementById(id);if(el&&document.activeElement===el)el.blur();});favSearchXSync();}
window.favCloseSearch=closeSearch;var gest=null;document.addEventListener('touchstart',function(e){var t=e.touches&&e.touches[0];gest=(t&&sugOpen())?{inside:inSug(e.target),y:t.clientY}:null;},{passive:true,capture:true});document.addEventListener('touchmove',function(e){if(!gest||gest.inside)return;var t=e.touches&&e.touches[0];if(t&&Math.abs(t.clientY-gest.y)>10){gest=null;closeSearch();}},{passive:true,capture:true});document.addEventListener('pointerdown',function(e){if(sugOpen()&&!inSug(e.target))closeSearch();},true);document.addEventListener('wheel',function(e){if(sugOpen()&&!inSug(e.target))closeSearch();},{passive:true,capture:true});})();var x3=document.getElementById('sQx');if(x3)x3.addEventListener('click',function(){favSearchClear('sQ');});var sq=document.getElementById('sQ');if(sq){sq.addEventListener('input',favSearchXSync);sq.addEventListener('keydown',function(e){if(e.key==='Enter'){var v=sq.value.trim();favHistAdd(v);favSyncQUrl(v.length>=2?v:'');sq.blur();goCat();}});}})();document.getElementById('sQ').addEventListener('input',e=>smartQ(e.target.value.trim()));document.getElementById('catSel').addEventListener('change',e=>{setCat(e.target.value);if(window.matchMedia&&!window.matchMedia('(max-width:991px)').matches)goCat();});document.getElementById('facSel').addEventListener('change',e=>{S.fac=e.target.value;page=1;apply()});document.getElementById('sortSel').addEventListener('change',e=>{S.sort=e.target.value;page=1;apply()});['pMin','pMax','wMin','wMax','kbBodyMin','kbBodyMax','kbLengthMin','kbLengthMax','hMin','hMax','dMin','dMax'].forEach(id=>{document.getElementById(id).addEventListener('input',e=>{S[id]=e.target.value;page=1;dApply()});});document.addEventListener('keydown',e=>{const pvOpen=document.getElementById('pvOv').classList.contains('open');if(pvOpen){if(e.key==='Escape')pvClose();else if(e.key==='ArrowRight')pvNext();else if(e.key==='ArrowLeft')pvPrev();return;}
const mOpen=document.getElementById('mOv').classList.contains('open');if(!mOpen||document.querySelector('dialog[open]'))return;if(e.key==='Escape')closeM();else if(e.key==='ArrowRight')photoNext();else if(e.key==='ArrowLeft')photoPrev();});const mMain=document.getElementById('mMain');if(mMain){mMain.addEventListener('click',function(ev){const t=ev.target;const isMobile=window.matchMedia('(max-width:780px)').matches;if(t.closest('.mGal-zoom')){pvOpen(mPhI);return;}
if(t.closest('.mGal-ar.left span')){photoPrev();return;}
if(t.closest('.mGal-ar.right span')){photoNext();return;}
if(isMobile){pvOpen(mPhI);return;}
if(mPh.length<=1){pvOpen(0);return;}
const rect=mMain.getBoundingClientRect();const x=ev.clientX-rect.left;const w=rect.width;if(x<w*0.33)photoPrev();else if(x>w*0.67)photoNext();else pvOpen(mPhI);});let mx=null,my=null;mMain.addEventListener('touchstart',e=>{if(e.touches.length!==1){mx=my=null;return;}
mx=e.changedTouches[0].clientX;my=e.changedTouches[0].clientY;},{passive:true});mMain.addEventListener('touchend',e=>{if(mx===null||my===null)return;const dx=e.changedTouches[0].clientX-mx;const dy=e.changedTouches[0].clientY-my;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.4){ev_swipeJustHappened=true;setTimeout(()=>{ev_swipeJustHappened=false;},350);if(dx<0)photoNext();else photoPrev();}
mx=my=null;},{passive:true});let ev_swipeJustHappened=false;mMain.addEventListener('click',e=>{if(ev_swipeJustHappened){e.stopPropagation();e.preventDefault();}},true);}
const pvStage=document.getElementById('pvStage');if(pvStage){pvStage.addEventListener('click',function(ev){const t=ev.target;const isMobile=window.matchMedia('(max-width:780px)').matches;if(t.closest('.pv-ar.left span')){pvPrev();return;}
if(t.closest('.pv-ar.right span')){pvNext();return;}
if(isMobile)return;if(mPh.length<=1){pvClose();return;}
const rect=pvStage.getBoundingClientRect();const x=ev.clientX-rect.left;const w=rect.width;if(x<w*0.33)pvPrev();else if(x>w*0.67)pvNext();else pvClose();});let sx=null,sy=null,sTime=0;let lastTapTime=0;let panStartX=0,panStartY=0,panOrigX=0,panOrigY=0,panning=false;pvStage.addEventListener('touchstart',e=>{if(e.touches.length!==1){sx=sy=null;panning=false;return;}
var t=e.changedTouches[0];sx=t.clientX;sy=t.clientY;sTime=Date.now();if(pvZoom.on){panning=true;panStartX=t.clientX;panStartY=t.clientY;panOrigX=pvZoom.x;panOrigY=pvZoom.y;var img=document.getElementById('pvImg');if(img)img.classList.add('panning');}},{passive:true});pvStage.addEventListener('touchmove',e=>{if(panning&&pvZoom.on&&e.touches.length===1){var t=e.changedTouches[0];pvZoom.x=panOrigX+(t.clientX-panStartX);pvZoom.y=panOrigY+(t.clientY-panStartY);pvClampPan();pvApplyTransform();}},{passive:true});pvStage.addEventListener('touchend',e=>{var img=document.getElementById('pvImg');if(img)img.classList.remove('panning');if(sx===null||sy===null){panning=false;return;}
const dx=e.changedTouches[0].clientX-sx;const dy=e.changedTouches[0].clientY-sy;const dt=Date.now()-sTime;const adx=Math.abs(dx);const ady=Math.abs(dy);if(dt<300&&adx<10&&ady<10){const now=Date.now();if(now-lastTapTime<300){pvToggleZoom();lastTapTime=0;}else{lastTapTime=now;}
sx=sy=null;panning=false;return;}
if(panning){panning=false;sx=sy=null;return;}
if(!pvZoom.on&&dy>80&&ady>adx*1.4){pvClose();sx=sy=null;return;}
if(!pvZoom.on&&adx>40&&adx>ady*1.4){if(dx<0)pvNext();else pvPrev();}
sx=sy=null;},{passive:true});}
try{applyStockSnapshot();}catch(_){}
tryLoadStock();setupSidebarSwipeClose();(function setupScrollBehavior(){const body=document.body;let lastY=window.pageYOffset;let ticking=false;let searchIdleTimer=null;const stickyEl=document.getElementById('mobStickySearch');const SCROLL_THRESHOLD=12;const SEARCH_IDLE_MS=10000;const SCROLLED_DOWN_THRESHOLD=100;const onScroll=()=>{const y=window.pageYOffset;const delta=y-lastY;const isMobile=window.matchMedia('(max-width:860px)').matches;if(isMobile){if(stickyEl)stickyEl.classList.add('shown');if(Math.abs(delta)>SCROLL_THRESHOLD){if(delta>0&&y>SCROLLED_DOWN_THRESHOLD){body.classList.add('bar-hidden');}else if(delta<0){body.classList.remove('bar-hidden');}
lastY=y;}
if(y<=SCROLLED_DOWN_THRESHOLD){body.classList.remove('bar-hidden');}
body.classList.remove('search-hidden');}else{body.classList.remove('search-hidden');body.classList.remove('bar-hidden');if(stickyEl)stickyEl.classList.remove('shown');}
ticking=false;};window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(onScroll);ticking=true;}},{passive:true});setTimeout(onScroll,200);})();const mssQ=document.getElementById('mssQ');if(mssQ){mssQ.addEventListener('input',e=>{const v=e.target.value.trim();if(typeof smartQ==='function'){smartQ(v);}else{S.q=v;const hQ=document.getElementById('hQ');const sQ=document.getElementById('sQ');if(hQ)hQ.value=v;if(sQ)sQ.value=v;page=1;if(typeof dApply==='function')dApply();else apply();}});}
const catSel=document.getElementById('catSel');if(catSel){catSel.addEventListener('change',()=>{if(window.matchMedia('(max-width:860px)').matches&&document.body.classList.contains('fo')){setTimeout(applyAndCloseSB,250);}});}});(function(){try{var pri=document.getElementById('mPri'),st=document.getElementById('mStickyPrice');if(pri&&st){var sync=function(){st.textContent=(pri.querySelector('.korona-price-current')||pri).textContent;};new MutationObserver(sync).observe(pri,{childList:true,characterData:true,subtree:true});sync();}
var mainBtn=document.getElementById('mAddCart'),bar=document.getElementById('mSticky');if(mainBtn&&bar&&'IntersectionObserver'in window){new IntersectionObserver(function(entries){bar.classList.toggle('on',!entries[0].isIntersecting);try{document.body.classList.toggle('m-stickyon',bar.classList.contains('on'));}catch(_){}},{threshold:0}).observe(mainBtn);}else if(bar){bar.classList.add('on');}}catch(_){}})();function setupMobileKitFold(){try{var mob=window.matchMedia&&window.matchMedia('(max-width:860px)').matches;['mKitComp','mKitPool'].forEach(function(id){var box=document.getElementById(id);if(box){box.classList.remove('m-folded');var h=box.querySelector('.kitHead');if(h)h.onclick=null;}});var pool=document.getElementById('mKitPool');var grid=pool&&pool.querySelector('.builderFilterGrid');if(!grid)return;var head=pool.querySelector('.builderStickyHead');var acts=pool.querySelector('.builderActions');if(head&&acts){if(mob){if(acts.parentNode!==head)head.appendChild(acts);}
else{var topEl=pool.querySelector('.builderTop');if(topEl&&acts.parentNode!==topEl)topEl.appendChild(acts);}}
var btn=pool.querySelector('.builderFiltersToggle');if(mob){if(!btn){btn=document.createElement('button');btn.type='button';btn.className='builderFiltersToggle';grid.parentNode.insertBefore(btn,grid);grid.classList.add('m-hide');}
var upd=function(){btn.textContent=grid.classList.contains('m-hide')?'Фильтры ▸':'Фильтры ▾';};btn.onclick=function(){grid.classList.toggle('m-hide');upd();};upd();}else{if(btn)btn.remove();grid.classList.remove('m-hide');}}catch(_){}}
(function(){try{var box=document.querySelector('.mBox'),btn=document.getElementById('mToTop');if(!box||!btn)return;box.addEventListener('scroll',function(){btn.classList.toggle('on',box.scrollTop>600);var bar=document.getElementById('mSticky');document.body.classList.toggle('m-stickyon',!!(bar&&bar.classList.contains('on')&&document.getElementById('mOv').classList.contains('open')));},{passive:true});btn.onclick=function(){try{box.scrollTo({top:0,behavior:'smooth'});}catch(_){}setTimeout(function(){if(box.scrollTop>50)box.scrollTop=0;},350);};}catch(_){}})();
/* Конфигуратор кроватей Короны (100% живые цены и опции ufa.matras-korona.ru 12.12.2026) */
(function(){
  const KB_STATE = {};
  const KB_NOTICE = {};
  const KB_PRE = { value: null };

  function kbEscape(v){
    return (typeof esc === 'function')
      ? esc(String(v == null ? '' : v))
      : String(v == null ? '' : v).replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
  }
  function kbRub(n){ return Number(n || 0).toLocaleString('ru-RU') + ' \u20bd'; }
  function kbPlus(n){ return '+' + kbRub(n); }
  function kbRec(it){
    if (!it || !window.__KORONA_BEDS__) return null;
    const rec = window.__KORONA_BEDS__[String(it.id)];
    return (rec && rec.byH && rec.base) ? rec : null;
  }
  function kbHas(it){ return !!kbRec(it); }

  function kbSizeText(s){
    return String(s || '').replace(/x/i, '\u00d7');
  }
  function kbSizeDims(s){
    const m = String(s || '').match(/^(\d{2,3})x(\d{2,3})$/i);
    return m ? { w: Number(m[1]), l: Number(m[2]) } : { w: 0, l: 0 };
  }
  function kbBedTypeWord(w){
    return w < 120 ? '\u043e\u0434\u043d\u043e\u0441\u043f\u0430\u043b\u044c\u043d\u0430\u044f' : (w < 140 ? '\u043f\u043e\u043b\u0443\u0442\u043e\u0440\u043d\u0430\u044f' : '\u0434\u0432\u0443\u0441\u043f\u0430\u043b\u044c\u043d\u0430\u044f');
  }
  function kbTitleFor(it, st){
    const raw = String((it && it.t) || '');
    if (!st || !st.s) return raw;
    const szTxt = kbSizeText(st.s);
    let t = raw;
    if (/\d{2,3}\s*[\u00d7x\u0445]\s*\d{2,3}/.test(t)) {
      t = t.replace(/\d{2,3}\s*[\u00d7x\u0445]\s*\d{2,3}/, szTxt);
    }
    const d = kbSizeDims(st.s);
    if (d.w > 0) {
      const word = kbBedTypeWord(d.w);
      t = t.replace(/\u043e\u0434\u043d\u043e\u0441\u043f\u0430\u043b\u044c\u043d\u0430\u044f|\u043f\u043e\u043b\u0443\u0442\u043e\u0440\u043d\u0430\u044f|\u0434\u0432\u0443\u0441\u043f\u0430\u043b\u044c\u043d\u0430\u044f/i, function(m){
        return m.charAt(0) === m.charAt(0).toUpperCase()
          ? word.charAt(0).toUpperCase() + word.slice(1)
          : word;
      });
    }
    return t;
  }

  function kbDefaultState(rec){
    const b = rec.base;
    const hd = rec.byH[b.h] || Object.values(rec.byH)[0];
    const ch = {};
    (hd.choices || []).forEach(g => {
      if (g.items && g.items.length) ch[g.k] = g.def || g.items[0].k;
    });
    return {
      h: b.h,
      s: b.s,
      c: b.c,
      base: '',
      pm: false,
      nastil: '',
      ch: ch,
      addons: {}
    };
  }

  function kbEnsureState(it, rec){
    const id = String(it.id);
    if (!KB_STATE[id]) {
      KB_STATE[id] = kbDefaultState(rec);
    }
    if (KB_PRE.value && String(KB_PRE.value.id) === id) {
      const p = KB_PRE.value;
      KB_PRE.value = null;
      // корзина и ссылка описывают выбор целиком: прошлый выбор не подмешиваем
      const st = KB_STATE[id] = kbDefaultState(rec);
      if (p.kh && rec.byH[p.kh]) st.h = p.kh;
      if (p.ks) st.s = p.ks;
      if (p.kc) st.c = p.kc;
      if (p.kb != null) st.base = p.kb;
      if (p.kp != null) st.pm = (p.kp === '1');
      if (p.kn != null) st.nastil = p.kn;
      if (p.ke) {
        String(p.ke).split(',').forEach(pair => {
          const idx = pair.indexOf(':');
          if (idx > 0) st.ch[pair.slice(0, idx)] = pair.slice(idx + 1);
        });
      }
      if (p.kd) {
        st.addons = {};
        String(p.kd).split(',').filter(Boolean).forEach(k => { st.addons[k] = true; });
      }
    }
    return kbNormalize(id, rec, KB_STATE[id]);
  }

  function kbNormalize(id, rec, st, prevNotice){
    const notices = prevNotice ? [prevNotice] : [];
    if (!rec.byH[st.h]) st.h = rec.base.h;
    const hd = rec.byH[st.h];
    const sizes = hd.sizes || Object.keys(hd.prices || {});
    if (!sizes.includes(st.s)) {
      st.s = sizes.includes(rec.base.s) ? rec.base.s : sizes[0];
    }
    const sizePrices = (hd.prices && hd.prices[st.s]) || {};
    const availCats = Object.keys(sizePrices).sort((a, b) => Number(a) - Number(b));
    if (!sizePrices[st.c]) {
      const fallbackCat = sizePrices[rec.base.c] ? rec.base.c : availCats[0];
      if (st.c !== fallbackCat) {
        notices.push('\u0414\u043b\u044f \u0440\u0430\u0437\u043c\u0435\u0440\u0430 ' + kbSizeText(st.s) + ' \u043a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u044f \u0442\u043a\u0430\u043d\u0438 ' + st.c + ' \u043d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u043d\u0430 \u2014 \u0432\u044b\u0431\u0440\u0430\u043d\u0430 \u043a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u044f ' + fallbackCat + '.');
        st.c = fallbackCat;
      }
    }
    const bases = (hd.bases && hd.bases[st.s]) || [];
    if (st.base && !bases.some(b => b.k === st.base)) {
      if (st.base === 'razbornoe') {
        notices.push('\u0420\u0430\u0437\u0431\u043e\u0440\u043d\u043e\u0435 \u043e\u0441\u043d\u043e\u0432\u0430\u043d\u0438\u0435 \u043d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u043d\u043e \u0434\u043b\u044f \u0440\u0430\u0437\u043c\u0435\u0440\u0430 ' + kbSizeText(st.s) + ' \u2014 \u043e\u0441\u043d\u043e\u0432\u0430\u043d\u0438\u0435 \u0441\u0431\u0440\u043e\u0448\u0435\u043d\u043e.');
      }
      st.base = '';
    }
    if (!hd.pm || !bases.some(b => b.k === st.base && b.kind === 'ortho')) st.pm = false;
    if (!st.pm) st.nastil = '';
    const nastils = (hd.nastils && hd.nastils[st.s]) || [];
    if (st.nastil && !nastils.some(n => n.k === st.nastil)) {
      st.nastil = '';
    }
    const validCh = {};
    (hd.choices || []).forEach(g => {
      if (!g.items || !g.items.length) return;
      const curK = st.ch && st.ch[g.k];
      validCh[g.k] = g.items.some(x => x.k === curK) ? curK : (g.def || g.items[0].k);
    });
    st.ch = validCh;
    const validAddons = {};
    (hd.addons || []).forEach(a => {
      if (!st.addons || !st.addons[a.k]) return;
      const p = kbAddonPrice(a, st.c);
      if (p != null) validAddons[a.k] = true;
    });
    if (!validAddons.usb) delete validAddons.lamp;
    st.addons = validAddons;
    if (notices.length) KB_NOTICE[id] = notices.join(' ');
    return st;
  }

  function kbAddonPrice(a, cat){
    if (!a) return null;
    if (a.byCat) {
      return Object.prototype.hasOwnProperty.call(a.byCat, String(cat)) ? Number(a.byCat[String(cat)]) : null;
    }
    return Number(a.p || 0);
  }

  function kbRegular(hd, size, cat) {
    return mattressRegularPrice({price:hd.prices[size]?.[cat], regularPrice:hd.regularPrices?.[size]?.[cat]});
  }
  function kbTileRegular(it) {const ctx=kbContext(it);if(ctx){const {ks,kh,kc}=ctx.best;return kbRegular(kbRec(it).byH[kh],ks,kc);}
    const rec = kbRec(it);
    if (!rec) return 0;
    const {h,s,c} = rec.base;
    const hd = rec.byH[h];
    return hd.prices[s][c] === Number(it.p) ? kbRegular(hd,s,c) : 0;
  }
  function kbCalc(rec, st){
    const hd = rec.byH[st.h];
    const corpus = Number((hd.prices && hd.prices[st.s] && hd.prices[st.s][st.c]) || 0);
    const bases = (hd.bases && hd.bases[st.s]) || [];
    const baseObj = bases.find(b => b.k === st.base) || null;
    const pmPrice = (st.pm && hd.pm) ? Number(hd.pm) : 0;
    const nastils = (hd.nastils && hd.nastils[st.s]) || [];
    const nastilObj = nastils.find(n => n.k === st.nastil) || null;
    const chosen = [];
    let chSum = 0;
    (hd.choices || []).forEach(g => {
      const k = st.ch && st.ch[g.k];
      const item = (g.items || []).find(x => x.k === k) || (g.items && g.items[0]);
      if (item) {
        chosen.push({ g, item });
        chSum += Number(item.p || 0);
      }
    });
    const addonsOn = [];
    let addSum = 0;
    (hd.addons || []).forEach(a => {
      if (st.addons && st.addons[a.k]) {
        const ap = kbAddonPrice(a, st.c);
        if (ap != null) {
          addonsOn.push({ a, p: ap });
          addSum += ap;
        }
      }
    });
    const total = corpus + (baseObj ? Number(baseObj.p) : 0) + pmPrice + (nastilObj ? Number(nastilObj.p) : 0) + chSum + addSum;
    const regular = kbRegular(hd,st.s,st.c);
    return { hd, regularTotal:regular ? regular + total - corpus : 0, corpus, baseObj, pmPrice, nastilObj, chosen, addonsOn, total };
  }

  function kbIsDefault(rec, st){
    const d = kbDefaultState(rec);
    if (st.h !== d.h || st.s !== d.s || st.c !== d.c) return false;
    if (st.base || st.pm || st.nastil) return false;
    if (Object.keys(st.addons || {}).some(k => st.addons[k])) return false;
    const keys = Object.keys(d.ch || {});
    for (let i = 0; i < keys.length; i++) {
      if ((st.ch || {})[keys[i]] !== d.ch[keys[i]]) return false;
    }
    return true;
  }

  function kbSummaryParts(rec, st, info){
    const parts = [];
    if (rec.heights && rec.heights.length > 1) {
      const hObj = rec.heights.find(x => x.k === st.h);
      if (hObj && hObj.label) parts.push('\u0441\u043f\u0438\u043d\u043a\u0430 ' + hObj.label);
    }
    parts.push(kbSizeText(st.s));
    parts.push(st.c + ' \u043a\u0430\u0442. \u0442\u043a\u0430\u043d\u0438');
    if (info.baseObj) parts.push(info.baseObj.n);
    else if ((info.hd.bases && info.hd.bases[st.s] || []).length) parts.push('\u0431\u0435\u0437 \u043e\u0441\u043d\u043e\u0432\u0430\u043d\u0438\u044f');
    if (info.pmPrice > 0) parts.push('\u043f\u043e\u0434\u044a\u0451\u043c\u043d\u044b\u0439 \u043c\u0435\u0445\u0430\u043d\u0438\u0437\u043c');
    if (info.nastilObj) parts.push('\u043d\u0430\u0441\u0442\u0438\u043b: ' + info.nastilObj.n);
    info.chosen.forEach(({ g, item }) => {
      if (item.k === 'std' && Number(item.p || 0) === 0) return;
      parts.push((g.short || g.label) + ': ' + item.n);
    });
    info.addonsOn.forEach(({ a }) => { parts.push(a.n); });
    return parts;
  }

  function kbPatchedItem(it, rec, st, info){
    const clone = Object.assign({}, it, { a: Object.assign({}, it.a || {}) });
    clone.t = kbTitleFor(it, st);
    const sd = kbSizeDims(st.s);
    if (sd.w) clone.a['\u0428\u0438\u0440\u0438\u043d\u0430 \u0441\u043f\u0430\u043b\u044c\u043d\u043e\u0433\u043e \u043c\u0435\u0441\u0442\u0430'] = String(sd.w);
    if (sd.l) clone.a['\u0414\u043b\u0438\u043d\u0430 \u0441\u043f\u0430\u043b\u044c\u043d\u043e\u0433\u043e \u043c\u0435\u0441\u0442\u0430'] = String(sd.l);
    if (sd.w && clone.a['Тип кровати']) clone.a['Тип кровати'] = kbBedTypeWord(sd.w).replace(/^./, x => x.toUpperCase());
    const dims = info.hd.dims?.[st.s];
    for (const label of ['Ширина','Длина','Высота','Глубина','Длина, см']) delete clone.a[label];
    for (const [i,key,label] of [[0,'w','Ширина'],[1,'d','Длина'],[2,'h','Высота']]) {
      const mm = dims?.[i];
      if (!(mm > 0)) { delete clone[key]; continue; }
      clone[key] = Math.round(mm / 10);
      clone.a[label] = String(clone[key]);
    }
    if (info.hd.heightChoicesMm) clone.kbHeights = info.hd.heightChoicesMm.map(v=>Math.round(v/10)).join(' / ') + ' см';
    clone.kbDimNote = !dims ? 'Габариты кровати для этого спального места уточним у фабрики.' : info.hd.dimNotes?.[st.s];

    clone.a['\u041d\u0430\u043b\u0438\u0447\u0438\u0435 \u043f\u043e\u0434\u044a\u0435\u043c\u043d\u043e\u0433\u043e \u043c\u0435\u0445\u0430\u043d\u0438\u0437\u043c\u0430'] = info.pmPrice > 0 ? '\u0415\u0441\u0442\u044c (\u043e\u043f\u0446\u0438\u044f)' : '\u041d\u0435\u0442';
    const hasBases = ((info.hd.bases && info.hd.bases[st.s]) || []).length > 0;
    if (info.baseObj) {
      clone.a['\u041e\u0441\u043d\u043e\u0432\u0430\u043d\u0438\u0435'] = info.baseObj.n + ' (\u043e\u043f\u0446\u0438\u044f)';
    } else if (hasBases) {
      clone.a['\u041e\u0441\u043d\u043e\u0432\u0430\u043d\u0438\u0435'] = '\u0411\u0435\u0437 \u043e\u0441\u043d\u043e\u0432\u0430\u043d\u0438\u044f (\u0434\u043e\u043f. \u043e\u043f\u0446\u0438\u044f)';
    }
    if (info.nastilObj) {
      clone.a['\u041d\u0430\u0441\u0442\u0438\u043b \u0434\u043b\u044f \u0431\u0435\u043b\u044c\u0435\u0432\u043e\u0433\u043e \u043e\u0442\u0434\u0435\u043b\u0430'] = info.nastilObj.n;
    }
    clone.a['\u041a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u044f \u0442\u043a\u0430\u043d\u0438'] = '\u041a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u044f ' + st.c;
    if (rec.heights && rec.heights.length > 1) {
      const hObj = rec.heights.find(x => x.k === st.h);
      if (hObj && hObj.label) clone.a['\u0412\u044b\u0441\u043e\u0442\u0430 \u0438\u0437\u0433\u043e\u043b\u043e\u0432\u044c\u044f'] = hObj.label;
    }
    info.chosen.forEach(({g, item}) => { clone.a[g.label] = item.n; });
    if (info.addonsOn.length) clone.a['Дополнительные опции'] = info.addonsOn.map(x => x.a.n).join(', ');
    return clone;
  }

  function kbFormatFabrics(list){
    if (!Array.isArray(list) || !list.length) return '';
    const cleaned = list.map(s => String(s)
      .replace(/\s*-\s*\u042d\u043a\u0441\u043a\u043b\u044e\u0437\u0438\u0432\u043d\u043e\s*\u0434\u043b\u044f\s*\u0424\u0422\u0422/gi, '')
      .replace(/\s*-\s*\u0410\u043a\u0446\u0438\u044f!?/gi, '')
      .replace(/^i\u0411\u0443\u043a\u043b\u0435/i, '\u0411\u0443\u043a\u043b\u0435')
      .trim()
    ).filter(Boolean);
    if (cleaned.length <= 3) return cleaned.join(', ');
    return cleaned.slice(0, 3).join(', ') + ' \u0438 \u0435\u0449\u0451 ' + (cleaned.length - 3);
  }

  function optionButton(key, value, title, active, detail = '', visual = '', group = '') {
    return `<button type="button" class="kf-item" data-kbw="${key}" data-kbv="${kbEscape(value)}"
      data-kbg="${kbEscape(group)}" aria-pressed="${active}">${visual}
      <span>${kbEscape(title)}</span>${detail}</button>`;
  }

  const componentPhotos = {
  "krovat_bella:0": {
    "lg_1": "72nahpay2egpnat3u1m4a6eum6p6w7td.jpg",
    "lg_2": "1gc74r5oskstvhqlbfh953moy81club6.png",
    "lg_3": "k94mgyf0zyun8hyiutl3knanydbef6re.png",
    "lg_4": "i6gnuhe5v3bbda4ydogctj1iosdx9hna.png",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg"
  },
  "krovat_camelia:0": {
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_carolina:0": {
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg",
    "wenge": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "oak": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "white": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg"
  },
  "krovat_emily:0": {
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_jenifer:0": {
    "lg_1": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_2": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "lg_3": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_jessica_2:0": {
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_jessica:0": {
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_linda:0": {
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_marta_wood:0": {
    "tsarga_1": "gtkh5ghhtj5kpmr1r6fnnyvytmb3lg7j.jpg",
    "tsarga_2": "scv3zhoq18ux1tvc87m8t68ftw6qhvmv.jpg",
    "tsarga_3": "nev12xmkq21k0irf83f1leljvbrxzx3k.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_lhdf": "vt45zkkc3mvewuy3ylbgehw3ngkducqi.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_marta:0": {
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_mia:0": {
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_lhdf": "vt45zkkc3mvewuy3ylbgehw3ngkducqi.jpg",
    "big_lhdf": "8pzy6rjlfpzbw8r0q1pewi7xiueuo1ec.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_milena:0": {
    "lg_1": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_2": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "lg_3": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "usb": "3etoii9ou823qlvn2kap912okcbm2l61.jpg",
    "lamp": "ilnmu6xdnqhluqwqs0qih5h87kxbfdyu.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_monro:0": {
    "lg_1": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_2": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_nicole:0": {
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_sandra:0": {
    "tsarga_1": "gtkh5ghhtj5kpmr1r6fnnyvytmb3lg7j.jpg",
    "tsarga_2": "scv3zhoq18ux1tvc87m8t68ftw6qhvmv.jpg",
    "tsarga_3": "nev12xmkq21k0irf83f1leljvbrxzx3k.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_lhdf": "vt45zkkc3mvewuy3ylbgehw3ngkducqi.jpg",
    "big_lhdf": "8pzy6rjlfpzbw8r0q1pewi7xiueuo1ec.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_scarlett:0": {
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_silvia:0": {
    "lg_1": "4h85f01umlwft7croi9d076hdaw3smjo.jpg",
    "lg_2": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_3": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "lg_4": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_silvia_2:0": {
    "lg_1": "4h85f01umlwft7croi9d076hdaw3smjo.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_lhdf": "vt45zkkc3mvewuy3ylbgehw3ngkducqi.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_sindy:0": {
    "lg_1": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_2": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "lg_3": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "cover": "jfs47da3guv1td1fmu8f2dud570whqia.png",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_sindy_2:0": {
    "lg_1": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_2": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "lg_3": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_skandy:0": {
    "lg_1": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_2": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "lg_3": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_vanessa_3:0": {
    "molding_1": "lhzq4p0bpbxofmz3g897vvtvhjb8kuvv.jpg",
    "molding_2": "kki849rvd4wqizb9ul42b24ase9bpjos.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_vanessa_2:0": {
    "molding_1": "lhzq4p0bpbxofmz3g897vvtvhjb8kuvv.jpg",
    "molding_2": "kki849rvd4wqizb9ul42b24ase9bpjos.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_vanessa:0": {
    "molding_1": "lhzq4p0bpbxofmz3g897vvtvhjb8kuvv.jpg",
    "molding_2": "kki849rvd4wqizb9ul42b24ase9bpjos.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_viola:0": {
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_lhdf": "vt45zkkc3mvewuy3ylbgehw3ngkducqi.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_vivien:0": {
    "lg_1": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_2": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "lg_3": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "buckle_1": "rbmrdp835s68d6hw030rcbh2e2e7fbyu.jpg",
    "buckle_2": "jqhyld5l11lhi11d37p2kufiiga4hygq.jpg",
    "ortego_23": "axpep31sr7xu8ut1574y421y9ks2fkon.jpg",
    "ortego_82": "3v5oktrct51tv5n4drj2kggcnhjfcuol.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_adriana:0": {
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_vella_beys:0": {
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_lhdf": "vt45zkkc3mvewuy3ylbgehw3ngkducqi.jpg",
    "big_lhdf": "8pzy6rjlfpzbw8r0q1pewi7xiueuo1ec.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_vella_beys_soft:0": {
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_lhdf": "vt45zkkc3mvewuy3ylbgehw3ngkducqi.jpg",
    "big_lhdf": "8pzy6rjlfpzbw8r0q1pewi7xiueuo1ec.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_vella_eyr:0": {
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg",
    "small_lhdf": "vt45zkkc3mvewuy3ylbgehw3ngkducqi.jpg"
  },
  "krovat_vella_eyr_soft:0": {
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg",
    "small_lhdf": "vt45zkkc3mvewuy3ylbgehw3ngkducqi.jpg"
  },
  "krovat_quadra:0": {
    "lg_1": "97oslduce9psyfwviy4lz4x8o8bdw8uf.jpg",
    "lg_2": "2wjke35wiir0bje2djqxpimrr4jan444.jpg",
    "lg_3": "cub3je4j1glf9fgjvpjv4j5fer8dc1o2.jpg",
    "bortik": "8u55a7yh8heapba8nklnkt7lca31kjfa.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_quadra_2:0": {
    "lg_1": "97oslduce9psyfwviy4lz4x8o8bdw8uf.jpg",
    "lg_2": "2wjke35wiir0bje2djqxpimrr4jan444.jpg",
    "lg_3": "cub3je4j1glf9fgjvpjv4j5fer8dc1o2.jpg",
    "bortik": "8u55a7yh8heapba8nklnkt7lca31kjfa.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_milena_2:0": {
    "lg_1": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_2": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "lg_3": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "usb": "3etoii9ou823qlvn2kap912okcbm2l61.jpg",
    "lamp": "ilnmu6xdnqhluqwqs0qih5h87kxbfdyu.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_miranda:0": {
    "lg_1": "72nahpay2egpnat3u1m4a6eum6p6w7td.jpg",
    "lg_2": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_3": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "lg_4": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_miranda_2:0": {
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_lhdf": "vt45zkkc3mvewuy3ylbgehw3ngkducqi.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_michele:0": {
    "lg_1": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_2": "4h85f01umlwft7croi9d076hdaw3smjo.jpg",
    "lg_3": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "lg_4": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_mono_2:0": {
    "lg_1": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_2": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "lg_3": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_madison:0": {
    "lg_1": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_2": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "lg_3": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_olivia_100_sm_:100": {
    "lg_1": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_2": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "lg_3": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_olivia_100_sm_:120": {
    "lg_1": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_2": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "lg_3": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_olivia_2_100_sm_:100": {
    "lg_1": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_2": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "lg_3": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_olivia_2_100_sm_:120": {
    "lg_1": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_2": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "lg_3": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "oliviya_siml_1:0": {
    "op_1": "cub3je4j1glf9fgjvpjv4j5fer8dc1o2.jpg",
    "op_2": "97oslduce9psyfwviy4lz4x8o8bdw8uf.jpg",
    "op_3": "2wjke35wiir0bje2djqxpimrr4jan444.jpg",
    "lg_1": "97oslduce9psyfwviy4lz4x8o8bdw8uf.jpg",
    "lg_2": "2wjke35wiir0bje2djqxpimrr4jan444.jpg",
    "lg_3": "cub3je4j1glf9fgjvpjv4j5fer8dc1o2.jpg",
    "bortik": "8u55a7yh8heapba8nklnkt7lca31kjfa.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "detskaya_krovat_oliviya_simpl_2:0": {
    "lg_1": "cub3je4j1glf9fgjvpjv4j5fer8dc1o2.jpg",
    "lg_2": "97oslduce9psyfwviy4lz4x8o8bdw8uf.jpg",
    "lg_3": "2wjke35wiir0bje2djqxpimrr4jan444.jpg",
    "op_1": "cub3je4j1glf9fgjvpjv4j5fer8dc1o2.jpg",
    "op_2": "97oslduce9psyfwviy4lz4x8o8bdw8uf.jpg",
    "op_3": "2wjke35wiir0bje2djqxpimrr4jan444.jpg",
    "bortik": "8u55a7yh8heapba8nklnkt7lca31kjfa.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "detskaya_krovat_oliviya_simpl_3:0": {
    "lg_1": "cub3je4j1glf9fgjvpjv4j5fer8dc1o2.jpg",
    "lg_2": "97oslduce9psyfwviy4lz4x8o8bdw8uf.jpg",
    "lg_3": "2wjke35wiir0bje2djqxpimrr4jan444.jpg",
    "op_1": "cub3je4j1glf9fgjvpjv4j5fer8dc1o2.jpg",
    "op_2": "97oslduce9psyfwviy4lz4x8o8bdw8uf.jpg",
    "op_3": "2wjke35wiir0bje2djqxpimrr4jan444.jpg",
    "bortik": "8u55a7yh8heapba8nklnkt7lca31kjfa.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_olivia_twin_80_sm_:80": {
    "bortik": "8u55a7yh8heapba8nklnkt7lca31kjfa.jpg"
  },
  "krovat_olivia_twin_80_sm_:100": {
    "bortik": "8u55a7yh8heapba8nklnkt7lca31kjfa.jpg"
  },
  "krovat_olivia_twin_2_80_sm_:80": {
    "bortik": "8u55a7yh8heapba8nklnkt7lca31kjfa.jpg"
  },
  "krovat_olivia_twin_2_80_sm_:100": {
    "bortik": "8u55a7yh8heapba8nklnkt7lca31kjfa.jpg"
  },
  "krovat_sabrina:0": {
    "bortik": "8u55a7yh8heapba8nklnkt7lca31kjfa.jpg"
  },
  "krovat_selena:0": {
    "lg_1": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_2": "72nahpay2egpnat3u1m4a6eum6p6w7td.jpg",
    "lg_3": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "lg_4": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_simba:0": {
    "bortik": "8u55a7yh8heapba8nklnkt7lca31kjfa.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_skandy_2:0": {
    "lg_1": "usvhrjclmr1ml4yj2de13wawi82jf8df.jpg",
    "lg_2": "ttxm0rqh2unox8adw3rmoezitf0xsb4x.jpg",
    "lg_3": "p2xb381zlm4a3nd4e66pccep45wyz3qk.jpg",
    "pocket": "6syaiv5hc2okjawgksjfulzu0lfhvgba.jpg",
    "sbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "razbornoe": "avyh41s31tlbkbjkkegojxdtktk83840.jpg",
    "usilennoe": "35cqmand8geyz9m5n9v1if0nhzz1n84g.jpg",
    "ldsp": "t8daetst3mkxzmk4n0tsnc64i05x8r3f.jpg",
    "small_mdf": "k5geqi5s80a7n5odsq39kr9tspdousuc.jpg",
    "small_ldsp": "i086srju8dsssmg3775xi1tggw91gpvr.jpg",
    "big_mdf": "31agiubt93rakfj8b9dzpe3jocys2cwu.jpg",
    "big_ldsp": "3ckh1wrfo43fluv9e6gpgjcoozv6ku9i.jpg",
    "pm": "e45v800q43dtk9dh8gku366hdvoxabzi.jpg"
  },
  "krovat_ella:0": {
    "side_1": "vuha83i31v3adigmbzngo0rai0wcqgb1.jpg",
    "side_2": "v2ffdvo6j5yek9jtkqy31e2exm8a266i.jpg",
    "bortik": "8u55a7yh8heapba8nklnkt7lca31kjfa.jpg"
  },
  "krovat_ella_2:0": {
    "bortik": "8u55a7yh8heapba8nklnkt7lca31kjfa.jpg"
  }
};

  function adjustment(price) {
    return '<small>' + (price ? '+ ' + kbRub(price) : 'Без доплаты') + '</small>';
  }

  function section(title, content, layout = '') {
    if (!content) return '';
    return `<section><h4>${kbEscape(title)}</h4><div class="kf-grid ${layout}">${content}</div></section>`;
  }

  function fabricNames(rec, cat) {
    return (rec.fabrics[cat] || []).map(name => kbFormatFabrics([name])).filter(Boolean);
  }

  function fabricPanel(rec, st, info) {
    const prices = info.hd.prices[st.s];
    return section('Категория обивки', Object.keys(prices).map(cat => {
      const names = fabricNames(rec, cat);
      const promo = kbRegular(info.hd,st.s,cat);
      const detail = `<small>${mattressPricePairHtml(kbRub(prices[cat]),promo)}</small><em>${kbEscape(names.join(', '))}</em>`;
      return optionButton('c', cat, 'Категория ' + cat + (promo ? ' · Акция' : ''), cat === st.c, detail);
    }).join(''), 'kf-fabrics') + '<p>В каждой категории указана цена кровати без дополнительных опций.</p>';
  }

  function optionPanel(rec, st, info) {
    const photos = componentPhotos[rec.slug + ':' + st.h];
    function picture(key) {
      const file = photos?.[key];
      if (!file) return '';
      return `<img class="kf-photo" src="/assets/korona-options/${kbEscape(file)}" alt="" width="140" height="110">`;
    }
    const hd = info.hd;
    const bases = hd.bases[st.s] || [];
    const decks = hd.nastils[st.s] || [];
    let html = '';
    if (bases.length) {
      const none = optionButton('base', '', 'Без основания', !st.base, adjustment(0), '');
      html += section('Основание', none + bases.map(b =>
        optionButton('base', b.k, b.kind === 'ldsp' ? 'Сплошное ЛДСП' : b.n,
          st.base === b.k, adjustment(b.p), picture(b.k))).join(''), 'kf-bases');
      if (hd.pm && info.baseObj?.kind === 'ortho') {
        html += section('Подъёмный механизм', optionButton('pm', '1', 'Добавить подъёмный механизм',
          st.pm, adjustment(hd.pm), picture('pm')), 'kf-extra');
      }
      if (st.pm && decks.length) {
        html += section('Настил бельевого отдела', decks.map(n =>
          optionButton('nastil', n.k, n.n, st.nastil === n.k, adjustment(n.p), picture(n.k))).join(''), 'kf-decks');
      }
    }
    for (const g of hd.choices) {
      html += section(g.label, g.items.map(x =>
        optionButton('ch', x.k, x.n, st.ch[g.k] === x.k, adjustment(x.p), picture(x.k), g.k)).join(''));
    }
    html += section('Дополнительно', hd.addons.map(a => {
      const price = kbAddonPrice(a, st.c);
      if (price == null || (a.k === 'lamp' && !st.addons.usb)) return '';
      return optionButton('addon', a.k, a.n, !!st.addons[a.k], adjustment(price), picture(a.k));
    }).join(''), 'kf-extra');
    return html;
  }

  function showChooser(title, heading, opener, content, choose, apply, owner=null) {
    const dialog = document.createElement('dialog');
    dialog.className = 'kf-dialog'+(opener.classList.contains('am-launch')?' am-dialog':'');
    dialog.setAttribute('aria-labelledby', 'kf-title');
    const photo = owner?.img || document.getElementById('mImg')?.src;
    dialog.innerHTML = `<div class="kf-head">${photo ? '<img alt="" src="' + kbEscape(photo) + '">' : ''}
      <div><h3 id="kf-title">${heading}</h3>
      <p>${kbEscape(title)}</p></div>
      <button type="button" aria-label="Закрыть без сохранения" class="kf-x">×</button></div>
      <div class="kf-body"></div><footer><div><span>Итого за ${owner?.c==='Тумбы под телевизор'?'тумбу':opener.dataset.total||(opener.classList.contains('am-launch')?'диван':'кровать')}</span>
      <output aria-live="polite"></output></div><button type="button" class="kf-apply">Применить</button></footer>`;
    document.body.append(dialog);
    const body = dialog.querySelector('.kf-body');
    function refresh() {
      const result = content();
      body.innerHTML = result.html;
      dialog.querySelector('output').innerHTML = mattressPricePairHtml(kbRub(result.total),result.regular);
    }
    body.onclick = event => {
      const btn = event.target.closest('[data-kbw]');
      if (!btn) return;
      const {kbw: key, kbv: value, kbg: group} = btn.dataset;
      const scroll = body.scrollTop;
      choose(key, value, group);
      refresh();
      body.scrollTop = scroll;
      const next = [...body.querySelectorAll('button')].find(b =>
        b.dataset.kbw === key && b.dataset.kbv === value && b.dataset.kbg === group);
      next?.focus({preventScroll:true});
    };
    dialog.querySelector('.kf-x').onclick = () => dialog.close();
    dialog.onkeydown = event => { if (event.key === 'Escape') event.stopPropagation(); };
    dialog.onclick = event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    };
    dialog.onclose = () => {
      dialog.remove();
      if (opener.isConnected) opener.focus({preventScroll:true});
    };
    dialog.querySelector('.kf-apply').onclick = () => {
      dialog.close();
      apply();
    };
    refresh();
    dialog.showModal();
  }

  function configure(it, rec, current, mode, opener) {
    const fabric = mode === 'fabric';
    const draft = structuredClone(current);
    function content() {
      const info = kbCalc(rec, draft);
      return {html:fabric ? fabricPanel(rec,draft,info) : optionPanel(rec,draft,info), total:info.total, regular:info.regularTotal};
    }
    showChooser(kbTitleFor(it,current), fabric ? 'Ткань обивки' : 'Опции кровати', opener, content, (key,value,group) => {
      if (key === 'pm') draft.pm = !draft.pm;
      else if (key === 'ch') draft.ch[group] = value;
      else if (key === 'addon') draft.addons[value] = !draft.addons[value];
      else if (key === 'nastil' && draft.nastil === value) draft.nastil = '';
      else draft[key] = value;
      kbNormalize(it.id, rec, draft);
    }, () => {
      KB_STATE[String(it.id)] = draft;
      delete KB_NOTICE[String(it.id)];
      window.__attrFlashOnce = true;
      render(it);
      favSyncVariantUrl(it.id);
      document.querySelector('.kf-config [data-mode="' + mode + '"]')?.focus({preventScroll:true});
    });
  }

  // Illustrations only. Each factory's own record supplies prices and availability.
  const exampleNote = '<p class="kf-example">Изображения для примера. Внешний вид деталей может отличаться.</p>';
  function bedIllustration(key,it) {
    if (key === 'base') return '';
    if (it.f === 'Миф' && ['wood','metal','pm','led'].includes(key)) {
      const file = key === 'wood' || key === 'metal' ? 'bases' : 'extras';
      return `<span class="kf-photo kf-part kf-mif" aria-hidden="true"><span class="mif-${key}"><img src="/assets/bed-parts/mif-${file}.webp" alt=""></span></span>`;
    }
    if (it.f === 'Микон') {
      const tile = {plankDsp2:'dsp', plankLdsp:'ldsp', ortho:'legs', orthoPmBox:'lift'}[key];
      if (tile) return `<span class="kf-photo kf-part kf-mikon" aria-hidden="true"><span class="mi-${tile}"><img src="/assets/bed-parts/mikon-options-1.webp" width="1536" height="1024" alt=""></span></span>`;
    }
    if (it.f !== 'Гизмаркет') {
      const veles = it.f === 'Велес';
      if (veles && key === 'plank') {
        const panel = componentPhotos['krovat_camelia:0'].ldsp;
        return `<img class="kf-photo kf-part" src="/assets/korona-options/${kbEscape(panel)}" alt="" width="140" height="90">`;
      }
      const file = {
        plank:'deck.jpg', plankLdsp:'deck.jpg', plankDsp2:'dsp.jpg',
        orthoSplit:veles?'veles-split.png':'blackSplit.png', orthoWeld:veles?'veles-weld.png':'blackFrame.jpg', ortho:'weld.jpg',
        metal:'split.jpg', wood:'wood.jpg', orthoPmBox:'lift.webp',
        led:'led.webp', spring:'spring.jpg'
      }[key];
      const shared = componentPhotos['krovat_camelia:0'];
      const src = file ? '/assets/bed-parts/'+file :
        key === 'box' ? '/assets/korona-options/'+shared.big_ldsp :
        key === 'pm' ? '/assets/korona-options/'+shared.pm : it.img;
      if (src) return `<img class="kf-photo kf-part" src="${kbEscape(src)}" alt="" width="140" height="90">`;
    }
    return `<span aria-hidden="true" class="kf-sketch sk-${kbEscape(key)}"><i></i></span>`;
  }

  function openStandard(it, opener, mini=false) {
    const rec = getBedOptions(it);
    const draft = {...getBedChoiceState(it)};
    const combo = isComboBedRec(rec);
    function variant(state) {
      const key = bedVariantKeyFromState(rec, state);
      if (combo || (state.pm && state.box && rec.choices[key])) return rec.choices[key];
      return buildCustomBedVariant(rec, state);
    }
    function content() {
      const bases = getBedAllowedBaseKeys(rec).map(key => {
        const v = rec.choices[key];
        const available = bedOptionAvailabilityHtml(getBedVariantAvailabilityShort(it, v));
        const label = it.f === 'Велес' && key === 'plank' ? 'Сплошной настил ЛДСП' : v.label;
        return optionButton('base', key, label, draft.baseKey === key,
          adjustment(bedOptionExtraPrice(rec, v.price)) + available, bedIllustration(key,it));
      });
      const extras = [];
      const components = findBedAddonComponents(rec, draft.baseKey);
      function add(key, title) {
        const next = bedApplyAddon(rec, {...draft}, key, true);
        const off = bedApplyAddon(rec, {...draft}, key, false);
        const price = combo ? variant(next).price - variant(off).price : components[key].price;
        const stock = combo ? getBedVariantAvailabilityShort(it, variant(next)) :
          getBedComponentAvailabilityShort(it, components[key]);
        extras.push(optionButton('extra', key, title, !!draft[key],
          adjustment(price) + bedOptionAvailabilityHtml(stock), bedIllustration(key,it)));
      }
      if (combo) {
        if (draft.baseKey === 'metal') add('pm', 'Подъёмный механизм');
        add('led', 'Подсветка');
      } else if (canBedBaseHaveAddons(rec, draft.baseKey)) {
        add('pm','Подъёмный механизм');
        if (draft.pm && components.box) add('box','Короб для белья');
      }
      const grid = combo ? 'kf-pair' : 'kf-bases kf-count-' + bases.length;
      return {
        html: section('Основание', bases.join(''), grid) + section('Дополнительно', extras.join(''), 'kf-accessories') + exampleNote,
        total: variant(draft).price
      };
    }
    showChooser(it.t, 'Опции кровати', opener, content, (key, value) => {
      if (key === 'base') bedApplyBaseChoice(rec, draft, value);
      else bedApplyAddon(rec, draft, value, !draft[value]);
    }, () => {
      saveBedChoiceState(it.id, draft);if(mini){refreshBedMiniOptionViews();return;}
      updateBedOptionSelection(it);
      renderModalAttrs(it, {flash:true});
      favSyncVariantUrl(it.id);
    },it);
  }

  function gizPartImage(it, v, rail=false) {
    const child = /тедди/i.test(it.t);
    const u = /тедди[ -]п/i.test(it.t);
    const second = child ? u : /парящ/i.test(v.exec);
    const right = child ? rail : v.pm;
    const file = child ? 'teddy' : 'sara-half';
    const pos = (second ? ' bottom' : '') + (right ? ' right' : '');
    const finish = child && !rail && /спинк/i.test(v.exec) ?
      `<i class="gz-trim${u?' gz-u':''}${/больш|все три/i.test(v.exec)?' gz-full':''}"></i>` : '';
    return `<span class="kf-photo kf-part gz-photo" aria-hidden="true"><span class="gz-crop${pos}"><img src="/assets/bed-parts/giz-${file}.webp" alt=""></span>${finish}</span>`;
  }

  function renderVariantOptions(it, rec, tools, st, cur) {
    const variants = rec.variants.filter(v => gizSz(v) === gizSz(cur));
    const addons = rec.addons || [];
    if (variants.length < 2 && !addons.length) return;
    const sizes = tools.querySelector('[data-gw="size"]')?.closest('.gizRow');
    tools.replaceChildren();
    if (sizes) tools.append(sizes);
    const opener = document.createElement('button');
    opener.type = 'button';
    opener.className = 'kf-launch';
    opener.setAttribute('aria-haspopup','dialog');
    opener.innerHTML = '<span>Опции кровати<small>' + kbEscape(gizSummaryText(rec, st)) + '</small></span><b>Изменить ›</b>';
    tools.append(opener);
    opener.onclick = () => {
      const draft = structuredClone(st);
      const osmani = it.f === 'Османи';
      const filling = osmani && String(it.id)==='8316131205';
      function osmImage(v) {
        const kid = /микки/i.test(it.t);
        const tile = filling ? (/пружин/i.test(v.exec) ? 'spring' : 'foam') :
          kid ? (v.pm ? 'side' : 'kid') : (v.pm ? 'lift' : 'flat');
        const file = filling ? 'oanew' : tile==='side' ? 'omnew' : 'render';
        return `<span class="kf-photo kf-part osm-photo" aria-hidden="true"><span class="osm-${tile}"><img src="/assets/bed-parts/osm-${file}.webp" alt=""></span></span>`;
      }
      function content() {
        const selected = gizVariant(rec, draft.key);
        const prices = variants.map(v => gizPriceOf(rec, {key:v.key, addons:draft.addons}));
        const hasLift = new Set(variants.map(v => v.pm)).size > 1;
        const types = new Set(variants.map(v => v.exec)).size > 1;
        const items = variants.map((v, i) => {
          const label = [];
          if (filling) label.push(/пружин/i.test(v.exec) ? 'Независимый пружинный блок' : 'Стандарт · ППУ');
          else if (types) label.push(v.execShort || v.exec || 'Стандарт');
          if (hasLift) label.push(v.pm ? 'С подъёмником' : 'Без подъёмника');
          const picture = hasLift ? (v.pm ? 'pm' : 'flat') :
            /пружин/i.test(v.exec) ? 'spring' : /спинк/i.test(v.exec) ? 'back' : 'flat';
          return optionButton('variant', v.key, label.join(' · '), selected.key === v.key,
            '<small>' + kbRub(prices[i]) + '</small>', it.f==='Гизмаркет' ? gizPartImage(it,v) : osmani ? osmImage(v) : bedIllustration(picture,it));
        });
        const extra = addons.map(a => optionButton('extra', a.key, a.label,
          !!draft.addons[a.key], adjustment(a.price), it.f==='Гизмаркет' ? gizPartImage(it,selected,true) : bedIllustration('rail',it)));
        return {
          html: (items.length > 1 ? section(filling ? 'Наполнение спального места' : 'Исполнение', items.join(''), 'kf-pair') : '') +
            section('Дополнительно',extra.join(''),'kf-accessories') + (it.f==='Гизмаркет' && hasLift ? '<p class="kf-example">Ортопедическое основание в обоих вариантах. С подъёмником — бельевой короб на половину длины кровати.</p>' : '') + (filling ? '<p class="kf-example">ППУ — пенополиуретан. Подъёмный механизм входит в оба варианта. Разрезы показаны схематично.</p>' : exampleNote),
          total:gizPriceOf(rec,draft)
        };
      }
      showChooser(gizTitleFor(it,cur), 'Опции кровати', opener, content, (key, value) => {
        if (key === 'variant') draft.key = value;
        else draft.addons[value] = !draft.addons[value];
      }, () => {
        st.addons = draft.addons;
        gizPick(String(it.id),'key',draft.key);
        tools.querySelector('.kf-launch')?.focus({preventScroll:true});
      });
    };
  }
  const osLoopPreview=new URLSearchParams(location.search).get('motion')==='loop';
function osPanel(it,rec,tools,st,cur){
 const corner={'8489128050':'l','8512058779':'k','8545799206':'f'}[it.id];if(corner)return osCorner(it,rec,tools,st,cur,corner);
 if(["8358418600", "8409522978", "8295984110", "8467787895", "8450944289", "8405323720", "8350795761", "8349933216", "8450680968", "8543551036", "8450367657", "8452849749", "8524883487", "8512211393", "8337154408", "8525739843", "8545674207", "8437929318", "8338485154"].includes(String(it.id)) && rec.variants.length===1 && rec.addons.length===1 && rec.addons[0].grp==='fill')return osDetails(it,rec,tools,st,cur);
 if(['8450777273','8358091197','8316239751'].includes(String(it.id)))return osDetails(it,rec,tools,st,cur);
 if(["8366436834", "8377955690", "8340008830", "8451179893", "8391446022", "8450256105", "8413748672", "8545251780", "8543301547", "8437888817", "8412839728"].includes(String(it.id)))return osSections(it,rec,tools,st,cur);
 const vs=['Еврокнижка','Тик-так'].map(name=>rec.variants.find(v=>v.opt===name));
 if(rec.variants.length!==2||vs.some(v=>!v)||rec.addons.some(x=>x.grp!=='fill')||rec.addons.length>1)return;
 const fill=rec.addons[0],op=document.createElement('button');
 op.className='kf-launch am-launch';op.type='button';op.setAttribute('aria-haspopup','dialog');
 op.innerHTML='<span>Опции дивана<small>'+cur.opt+(fill?' · '+(st.addons?.[fill.key]?'Независимые пружины':'ППУ'):'')+'</small></span><b aria-hidden="true">›</b>';
 tools.replaceChildren(op);
 op.onclick=()=>{
 const draft=structuredClone(st);draft.addons ||= {};
 const cost=n=>n?'+ '+kbRub(n):'Без доплаты';
 const picture=(i,v)=>`<svg viewBox="-8 -14 350 222" role="img" aria-label="${v.opt}, вид сбоку">
<defs><linearGradient id="seat${i}" x2="0" y2="1"><stop stop-color="#378981"/><stop offset="1" stop-color="#145754"/></linearGradient></defs>
<path d="M0 184H333" stroke="#adbac8" stroke-width="2"/><path d="M22 170v14m135-14v14" stroke="#25364b" stroke-width="12"/>
<rect x="10" y="139" width="166" height="36" rx="6" fill="#334862"/>
<g class="os-back" transform="translate(42 139) rotate(-90)"><rect y="-36" width="136" height="36" rx="9" fill="#506d91"/><path d="M9 -29H126" stroke="#7696b6" stroke-width="2"/></g>
<g class="os-seat" transform="translate(113 ${i?-35:0})">${i?'<path d="M10 166v18m116-18v18" stroke="#283342" stroke-width="11"/>':'<rect x="4" y="165" width="128" height="19" rx="4" fill="#195956"/>'}
<rect y="134" width="136" height="36" rx="5" fill="#195956"/><rect y="103" width="136" height="36" rx="9" fill="url(#seat${i})"/><path d="M9 110H127" stroke="#74bab3" stroke-width="2"/></g>
<g class="os-arrow" stroke="#bd6207" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="${i?'M95 49Q164 -14 233 49M214 44L233 49L230 30':'M95 76H233M218 63L233 76L218 89'}"/></g></svg>`;

 function content(){
 const mech=vs.map((v,i)=>`<button type="button" class="am-card" data-kbw="mech" data-kbv="${i}" aria-pressed="${v.key===draft.key}">${picture(i,v)}<span class="am-text"><strong>${v.opt}</strong><em>${cost(v.price-vs[0].price)}</em><small>${i?'Поднимается и шагает вперёд':'Выдвигается вперёд'}</small></span></button>`).join('');
 const soft=fill?[0,1].map(i=>`<button type="button" class="am-card" data-kbw="soft" data-kbv="${i}" aria-pressed="${!!draft.addons[fill.key]===!!i}"><span class="os-pic os-pic${i}"></span><span class="am-text"><strong>${i?'Независимые пружины':'Пенополиуретан'}</strong><em>${cost(i*fill.price)}</em></span></button>`).join(''):'';
 return {total:gizPriceOf(rec,draft),html:`<div class="os-body"><h4>Механизм раскладывания</h4><div class="am-grid">${mech}</div><p class="os-hint">Затем опустите спинку на свободное место.</p>${soft?'<h4>Наполнение сиденья</h4><div class="am-grid">'+soft+'</div>':''}<p>Схемы и разрезы условные. Конструкция зависит от модели.</p></div>`};
 }
 showChooser(gizTitleFor(it,cur),'Опции дивана',op,content,(kind,i)=>{
 if(kind==='mech')draft.key=vs[+i].key;
 else if(+i)draft.addons[fill.key]=true;else delete draft.addons[fill.key];

 },()=>{st.addons=draft.addons;gizPick(String(it.id),'key',draft.key);tools.querySelector('.am-launch')?.focus({preventScroll:true})});
 const d=document.querySelector('.am-dialog[open]');d.classList.add('os-dialog');
 if(osLoopPreview){
 d.classList.add('os-loop');
 const sync=()=>d.classList.toggle('os-paused',document.hidden);
 sync();document.addEventListener('visibilitychange',sync);
 d.addEventListener('close',()=>document.removeEventListener('visibilitychange',sync),{once:true});
 }
 };
}

function osSections(it,rec,tools,st,cur){
 const id=String(it.id),alt=['8451179893','8391446022'].includes(id),duo=['8543301547','8437888817'].includes(id),chair=duo||id==='8412839728';
 const plain=alt?'8451179893':duo?'8543301547':id,corner=alt?'8391446022':duo?'8437888817':'';
 const get=k=>window.__GIZ_BEDS__['id:'+k],base=get(plain);
 const lounge=base.addons.filter(a=>a.grp==='lounge'),fill=base.variants.filter(v=>v.size===cur.size);
 let section=id===corner?'corner':lounge.find(a=>st.addons?.[a.key])?.key||'',extra=!!st.addons?.ad5dfa7,exec=cur.exec;
 const current=(s=section,x=exec,plus=extra)=>{
  const key=s==='corner'?corner:plain,r=get(key),v=r.variants.find(t=>t.size===cur.size&&t.exec===x);
  const addons={};if(s&&s!=='corner')addons[s]=true;if(plus)addons.ad5dfa7=true;
  const state={key:v.key,addons};return {id:key,r,state,price:gizPriceOf(r,state)};
 };
 const btn=document.createElement('button');btn.type='button';btn.className='kf-launch am-launch';btn.setAttribute('aria-haspopup','dialog');
 const sub=alt&&section?(section==='corner'?'Лонг · 90 × 200 см':'Стандарт · 90 × 140 см'):[chair?(duo?'Оттоманка':'Секция-кресло'):'Шезлонг',duo?'Секция-кресло':fill.length>1?'Наполнение':''].filter(Boolean).join(' · ');
 btn.innerHTML='<span>Опции дивана<small>'+sub+'</small></span><b aria-hidden="true">›</b>';
 const sizes=tools.querySelector('[data-gw=size]')?.closest('.gizRow');tools.replaceChildren(...(sizes?[sizes]:[]),btn);
 if(alt&&id===plain){
  const image=findItemById(corner).img;
  if(section&&mPh[0]===it.img){mPh.unshift(image);buildThs();setPhoto(0)}
  else if(!section&&mPh[0]===image){mPh.shift();buildThs();setPhoto(0)}
 }
 function plan(kind,h=100){
  const ott=duo&&section==='corner',added=kind==='chair',long=kind==='long';
  const n=2+Number(added),unit=chair?(ott?61:79):82,depth=chair?(ott?81:98):96;
  const gap=3,w=n*unit+(n-1)*gap,tip=long||ott;
  const x=(276-w-(tip?unit+gap:0))/2,y=chair?(ott?32:47):12;
  function block(left,width,len,highlight,role){
   const [outline,face,back]=highlight?['#096356','#36a08b','#147664']:['#617d95','#a9bed1','#839db7'];
   return `<g transform="translate(${left} ${y})" data-piece="${role}">
    <rect y="4" width="${width}" height="${len}" rx="10" fill="#243449" opacity=".12"/>
    <rect width="${width}" height="${len}" rx="9" fill="${face}" stroke="${outline}" stroke-width="1.6"/>
    <rect x="3" y="3" width="${width-6}" height="22" rx="6" fill="${back}"/>
    <path d="M7 29 H${width-7} M7 ${len-6} H${width-7}" stroke="white" opacity=".42" stroke-width="1.6" stroke-linecap="round"/>
    </g>`;
  }
  let art=chair?Array.from({length:n},(_,i)=>block(x+i*(unit+gap),unit,depth,added&&i===1,added&&i===1?'extra':'base')).join(''):block(x,w,depth,false,'base');
  if(tip)art+=block(x+w+gap,unit,ott?132:h,long,ott?'ottoman':'lounge');
  if(added)art+=`<path transform="translate(${x+unit+gap} ${y+depth+17})" d="M2 0H${unit-2} M9 -6L2 0L9 6 M${unit-9} -6l7 6 -7 6" fill="none" stroke="#12786b" stroke-width="3.5" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 276 200" aria-hidden="true">${art}</svg>`;
 }
 const photo=k=>'<img alt="" src="'+kbEscape(findItemById(k).img)+'">';
 function option(type,val,on,art,title,add,note=''){
 return `<button type="button" class="am-card" data-kbw="${type}" data-kbv="${kbEscape(val)}" aria-pressed="${on}">${art}<span class="am-text"><strong>${title}</strong>${note?'<small>'+note+'</small>':''}<em>${add?'+ '+kbRub(add):'Без доплаты'}</em></span></button>`;
 }
 const group=(title,choices)=>'<h4>'+title+'</h4><div class="am-grid os-grid">'+choices.join('')+'</div>';
 function content(){
 let html='';
 if(!chair||duo){
 const choices=[option('section','',!section,duo?photo(plain):plan('plain'),duo?'Прямой':'Без шезлонга',0)];
 for(const a of lounge){const std=a.key==='a598a73',long=a.key==='a79445b';
 choices.push(option('section',a.key,section===a.key,plan('long',std?123:long?176:146),std?'Стандарт':long?'Лонг':'С шезлонгом',a.price,std?'90 × 140 см':long?'90 × 200 см':id==='8545251780'?'С коробом для белья':''))}
 if(corner)choices.push(option('section','corner',section==='corner',duo?photo(corner):plan('long',176),duo?'С оттоманкой':'Лонг',current('corner',fill[0].exec).price-current('',fill[0].exec).price,alt?'90 × 200 см':''));
 html+=group(duo?'Форма дивана':'Шезлонг',choices);
 }
 if(chair)html+=group('Дополнительное место',[option('extra','0',!extra,plan('plain'),'Без секции',0),option('extra','1',extra,plan('chair'),'Секция-кресло',current(section,exec,true).price-current(section,exec,false).price,'+90 см к ширине')]);
 if(fill.length>1)html+=group('Наполнение дивана',fill.map((v,i)=>option('fill',v.exec,v.exec===exec,'<span class="os-pic os-pic'+i+'"></span>',i?'Независимые пружины':'Пенополиуретан',current(section,v.exec).price-current(section,fill[0].exec).price)));
 return {html:'<div class="os-body os-sections">'+html+'<p>Зелёным показана дополнительная секция. Схемы условные.</p></div>',total:current().price};
 }
 function header(){
  if(!alt&&!duo)return;
  const dlg=document.querySelector('.am-dialog[open]');if(!dlg)return;
  const pic=dlg.querySelector('.kf-head img'),src=findItemById(section?corner:plain).img;
  if(pic&&pic.getAttribute('src')!==src)pic.src=src;
  dlg.querySelector('.kf-head p').textContent=(alt?'Альтаир':'Дуэт')+' · '+cur.size+(section?(alt?(section==='corner'?' · Лонг':' · Стандарт'):' · с оттоманкой'):' · прямой');
 }
 btn.onclick=()=>{
 section=id===corner?'corner':lounge.find(a=>st.addons?.[a.key])?.key||'';extra=!!st.addons?.ad5dfa7;exec=cur.exec;
 showChooser(alt?'Альтаир · '+cur.size:duo?'Дуэт · '+cur.size:gizTitleFor(it,cur),'Опции дивана',btn,content,(type,value)=>{if(type==='section')section=value;else if(type==='extra')extra=value==='1';else exec=value;header()},()=>{
 const t=current();if(t.id!==id){GIZ_CHOICE[t.r.mu]=t.state;window.__TAB_REPLACE__=true;navOpen(t.id);return}
 st.addons=t.state.addons;gizPick(id,'key',t.state.key);
 });
 document.querySelector('.am-dialog[open]').classList.add('os-dialog');header();
 };
}

function osDetails(it,rec,tools,st,cur){
 const f=String(it.id)==='8450777273',arm=rec.addons.find(a=>a.grp==='arm'),side=rec.addons.find(a=>a.grp==='side'),fill=rec.addons.find(a=>a.grp==='fill');
 const op=document.createElement('button');
 op.className='kf-launch am-launch';op.type='button';op.setAttribute('aria-haspopup','dialog');
 const sub=[arm||side,fill].filter(Boolean).map(a=>st.addons?.[a.key]?(a===fill&&!arm?'Независимый пружинный блок':a.on):a===fill?'ППУ':a===arm&&!f?'Без накладки':a.off).join(' · ');
 op.innerHTML='<span>Опции дивана<small>'+kbEscape(sub)+'</small></span><b aria-hidden="true">›</b>';
 const sizes=tools.querySelector('[data-gw="size"]')?.closest('.gizRow');
 tools.replaceChildren(...(sizes?[sizes]:[]),op);
 op.onclick=()=>{
 const draft=structuredClone(st);draft.addons ||= {};
 function choices(a){
 return [0,1].map(i=>{
 const attrs='type="button" data-kbw="detail" data-kbv="'+a.key+'" data-kbg="'+i+'" aria-pressed="'+(!!draft.addons[a.key]===!!i)+'"';
 const title=a===fill&&i&&!arm?'Независимый пружинный блок':a===arm&&!f?(i?'С накладкой МДФ':'Без накладки'):(i?a.on:a.off);
 const label='<strong>'+kbEscape(title)+'</strong><em>'+(i?'+ '+kbRub(a.price):'Без доплаты')+'</em>';
 if(a===arm){
 const src=f?(i?'finka-chrome':'finka-plain'):(i?'kvint-mdf':'kvint-plain');
 return '<button class="am-card od-choice-arm" '+attrs+'><span class="od-photo '+(i?(f?'od-f':'od-k'):f?'od-f0':'od-k0')+'"><img alt="" src="/assets/bed-parts/osm-'+src+'.webp"></span><span class="am-text">'+label+'</span></button>';
 }
 return a===fill?'<button class="am-card" '+attrs+'><span class="os-pic os-pic'+i+'"></span><span class="am-text">'+label+'</span></button>':'<button class="od-choice" '+attrs+'>'+label+'</button>';
 }).join('');
 }
 function content(){
 let html='<div class="os-body">';
 if(arm||side)html+='<h4>'+(arm?'Подлокотники':'Дополнительный бортик')+'</h4><div class="'+(arm?'am-grid':'od-list')+'">'+choices(arm||side)+'</div>';
 if(arm&&!f)html+='<p class="os-hint">Вариант без накладки показан на иллюстрации.</p>';
 if(f)html+='<p class="os-hint">Хромированные подлокотники показаны на прямой «Финке Сити».</p>';
 if(fill)html+='<h4>Наполнение сиденья</h4><div class="am-grid">'+choices(fill)+'</div>';
 return {html:html+'</div>',total:gizPriceOf(rec,draft)};
 }
 showChooser(gizTitleFor(it,cur),'Опции дивана',op,content,(kind,key,on)=>{
 if(on==='1')draft.addons[key]=true;else delete draft.addons[key];
 },()=>{st.addons=draft.addons;gizPick(String(it.id),'key',draft.key);tools.querySelector('.am-launch')?.focus({preventScroll:true})});
 document.querySelector('.am-dialog[open]').classList.add('os-dialog');
 };
}

function osCornerArt(model,open){
 const l=model==='l', k=model==='k';
 const [top,front,end,base,edge,line]=l?['#ff6460','#d13239','#a31d2b','#f2eada','#d1c6b5','#a83337']:k?['#fff2d6','#dbc5a3','#b7a283','#e2cdae','#baa387','#796249']:['#78b1c8','#417b99','#315c78','#386e89','#234c65','#214e65'];
 const pt=(x,y,z)=>[20+x+.77*y,133-.29*x+.42*y-z];
 let out='';
 function poly(points,c,stroke='rgba(28,36,47,.16)',w=1){
 out+='<polygon points="'+points.map(t=>pt(...t).join(',')).join(' ')+'" fill="'+c+'" stroke="'+stroke+'" stroke-linejoin="round" stroke-width="'+w+'"/>';
 }
 function block(x,y,z,w,d,h,a,b,c){
 const X=x+w,Y=y+d,Z=z+h;
 poly([[x,y,z],[x,Y,z],[x,Y,Z],[x,y,Z]],c);
 poly([[x,Y,z],[X,Y,z],[X,Y,Z],[x,Y,Z]],b);
 poly([[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]],a);
 }
 function panel(right,start,width,z,height,c,r=3,stroke=line,sw=.8){
 let [x,y]=right?pt(187,start,z):pt(start,13,z);
 out+='<rect transform="matrix('+(right?'.77 .42':'1 -.29')+' 0 1 '+x+' '+y+')" y="0" width="'+width+'" height="'+height+'" rx="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
 }
 poly([[0,0,0],[200,0,0],[200,140,0],[135,140,0],[135,67,0],[0,67,0]],'#c6d1da','none');
 block(0,0,3,200,65,32,top,base,edge);
 block(135,65,3,65,75,32,top,base,edge);
 block(0,0,35,200,12,52,l?'#faf8ed':top,l?base:front,edge);
 block(188,12,35,12,128,52,l?'#faf8ed':top,l?base:front,edge);
 for(const side of [false,true]){
 const n=l?(side?2:3):k?(side?4:6):(side?5:8),span=(side?126:186)/n;
 for(let i=0;i<n;i++){
 let x=(side?13:1)+span*i;
 if(l){panel(side,x+span/2-2,4,91,9,'#a2acb9',1,'#667281');panel(side,x+3,span-6,80,30,front,5);panel(side,x+4,span-8,79,26,'#ed4544',4,'none')}
 else if(k){if(i)panel(side,x,1.6,87,20,line,1);if(i)panel(side,x-1,4,67,3,line,1)}
 else for(let j=0;j<2;j++)panel(side,x+.5,span-1,86-21*j,20,j?'#467e99':'#528ea8',3,'#376985');
 }
 }
 block(0,13,35,187,52,10,top,front,end);
 block(135,65,35,52,75,10,top,front,end);
 if(k)for(const y of [65,140])for(const z of [11,28]){
 let x=y===65?0:135;
 poly([[x,y-8,z],[x,y,z],[x,y,z+2],[x,y-8,z+2]],line);
 poly([[x,y,z],[x+10,y,z],[x+10,y,z+2],[x,y,z+2]],line);
 }
 if(open){
 const low=open===2,z=low?14:35;
 const steel='#384858';
 function rod(a,b,width,color){
 out+='<path d="M'+pt(...a)+' L'+pt(...b)+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round"/>';
 }
 poly([[1,65,0],[134,65,0],[134,141,0],[1,141,0]],'#becbd6','none');
 poly([[2,65,4],[133,65,4],[133,65,34],[2,65,34]],'#303944');
 block(5,66,4,126,69,4,'#596674',steel,steel);
 for(const x of [7,127]){
 for(const y of [81,127]){
 const [cx,cy]=pt(x,y,5);
 out+='<circle cx="'+cx+'" cy="'+cy+'" r="5" fill="#222f3d"/><circle cx="'+cx+'" cy="'+cy+'" r="2" fill="#b9c9d2"/>';
 }
 rod([x,68,8],[x,136,8],5,steel);
 for(const y of [79,111]){
 const a=[x,y,9],b=[x,y+(low?25:8),z];
 rod(a,b,5,steel);rod(a,b,2,'#9babb7');
 for(const t of [a,b])rod(t,t,4,'#202e3d');
 }
 rod([x,69,z-1],[x,134,z-1],4,steel);
 }
 block(4,133,4,127,7,low?21:28,base,base,edge);
 rod([6,140,6],[129,140,6],1.6,edge);
 block(0,low?69:65,z,135,low?66:75,10,top,front,end);
 rod([2,low?135:140,z+9],[133,low?135:140,z+9],1.6,'#ffffff8c');
 const [hx,hy]=pt(62,140,low?24:35);
 out+='<path d="M'+hx+' '+hy+' q4 15 13 -4" fill="none" stroke="#283342" stroke-width="3"/>';
 if(low){
 out+='<path d="M145 145v-30m-10 10 10-10 10 10" stroke="white" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M145 145v-30m-10 10 10-10 10 10" stroke="#096866" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
 }
 }
 return '<svg class="oc-art" viewBox="0 -16 348 232" aria-hidden="true"><rect x="0" y="-16" width="348" height="232" fill="#eff3f7"/><g'+(l||k?'':' transform="translate(348 0) scale(-1 1)"')+'>'+out+'</g></svg>';
}
function osCorner(it,rec,tools,st,cur,model){
 const add=rec.addons.find(a=>a.grp==='sleep'),vs=rec.variants;
 const op=document.createElement('button');op.type='button';op.className='kf-launch am-launch';op.dataset.total='уголок';op.setAttribute('aria-haspopup','dialog');
 const labels=['Без спального места','Со спальным местом'];
 let on=add?!!st.addons?.[add.key]:cur.opt===labels[1];
 op.innerHTML='<span>Спальное место<small>'+(on?'Есть':'Нет')+'</small></span><b aria-hidden="true">›</b>';
 tools.replaceChildren(op);
 op.onclick=()=>{
 on=add?!!st.addons?.[add.key]:gizVariant(rec,st.key)?.opt===labels[1];
 const draft=structuredClone(st);draft.addons ||= {};
 const cost=add?add.price:vs.find(v=>v.opt===labels[1]).price-vs.find(v=>v.opt===labels[0]).price;
 function content(){return {total:gizPriceOf(rec,draft),html:'<div class="os-body"><div class="am-grid">'+labels.map((label,i)=>'<button type="button" class="am-card od-choice-arm" data-kbw="sleep" data-kbv="'+i+'" aria-pressed="'+(on===!!i)+'">'+osCornerArt(model,i)+'<span class="am-text"><strong>'+label+'</strong><em>'+(i?'+ '+kbRub(cost):'Без доплаты')+'</em></span></button>').join('')+'</div><details class="oc-how"><summary>Как раскладывается «Дельфин»</summary><div class="am-grid"><div>'+osCornerArt(model,2)+'1. Выдвиньте секцию</div><div>'+osCornerArt(model,1)+'2. Потяните за петлю и поднимите секцию до уровня сиденья</div></div></details></div>'}}
 showChooser(gizTitleFor(it,cur),'Спальное место',op,content,(_,i)=>{
 on=i==='1';if(add){if(on)draft.addons[add.key]=true;else delete draft.addons[add.key]}else draft.key=vs.find(v=>v.opt===labels[+i]).key;
 },()=>{st.addons=draft.addons;gizPick(String(it.id),'key',draft.key);tools.querySelector('.am-launch')?.focus({preventScroll:true})});
 document.querySelector('.am-dialog[open]').classList.add('os-dialog','oc-dialog');
 };
}


function amikPanel(it,rec,tools,st,cur){
 const crops={
  8122904238:[5,49,40,107],8123646839:[5,62,47,135],
  8123282013:[7,46,42,110],8123378709:[7,56,43,122],
  8123884068:[5,48,43,110],8123584128:[7,55,43,122],
  8123107455:[2,31,59,236],8123585187:[5,50,34,106],
  8123391376:[2,29,57,212],8123832243:[2,31,51,230],
  8123458855:[2,30,53,257],8123486448:[3,19,51,262],
  8123512796:[6,42,37,133],8123347902:[3,27,54,285],
  8123385682:[1,32,63,364],8123701719:[3,26,58,217]
 };
 const opts=rec.addons||[],row=rec.linkRows?.[0],items=row?.items||[];
 if((!opts.length&&!row)||opts.some(a=>a.ui!=='check'||a.grp||!/спинка|разобранном/i.test(a.label)))return;
 const arms=items.map(li=>{
  const id=String(li.card||it.id),obj=findItemById(id);
  const {trec,key}=li.t==='self'?{trec:rec,key:st.key}:gizLinkTarget(rec,st,li);
  if(!trec||!key||!obj?.img||!crops[id])return null;
  const [frame,x,y,z]=crops[id],url=obj.img.replace(/01\.webp/,String(frame).padStart(2,'0')+'.webp');
  const label=li.label.replace('Обычный подлокотник','Обычный').replace('Подлокотник со столиком','Со столиком').replace('Мягкие, без декора','Без декора').replace('Обычные',/Лофт/i.test(it.t)?'Широкие':'Обычные');
  return {id,trec,key,label,url,x,y,z,hint:li.hint};
 });
 if(arms.some(x=>!x))return;
 const self=items.findIndex(i=>i.t==='self');
 const back=a=>/спинка/.test(a.label);
 const labels=opts.map(a=>st.addons?.[a.key]?(back(a)?'Спинка в ткани дивана':'По частям'):'').filter(Boolean);
 const opener=document.createElement('button');
 opener.className='kf-launch am-launch';opener.type='button';opener.setAttribute('aria-haspopup','dialog');
 const summary=[arms[self]?.label ? (row.row==='Подлокотники'?'Подлокотники':'Подлокотник') : '',...(labels.length?labels:opts.map(a=>back(a)?'Обивка спинки':'Вариант доставки'))].filter(Boolean).join(' · ');
 opener.innerHTML='<span>Опции дивана<small>'+kbEscape(summary)+'</small></span><b aria-hidden="true">›</b>';
 tools.querySelector('.gizAdds')?.closest('.gizRow')?.remove();
 tools.querySelector('[data-gw="lnk"]')?.closest('.gizRow')?.remove();
 tools.querySelector('.gizTools-h')?.remove();
 tools.append(opener);
 opener.onclick=()=>{
  const draft=structuredClone(st);draft.addons ||= {};
  let selected=self;
  function content(){
    const current=arms[selected]||{trec:rec,key:st.key};
    const cards=arms.map((m,i)=>{
     const v=gizVariant(m.trec,m.key);
     const picture=m.id==='8123701719'
      ? '<span class="am-detail"><img alt="Выкатной столик" src="'+kbEscape(m.url)+'" style="width:294%;transform:translate(-23%,-61%)"></span><span class="am-detail"><img alt="Выдвижные ящики" src="'+kbEscape(m.url)+'" style="width:441%;transform:translate(-82%,-61%)"></span>'
      :'<img alt="" src="'+kbEscape(m.url)+'" style="width:'+m.z+'%;transform:translate(-'+m.x+'%,-'+m.y+'%)">';
     return '<button type="button" class="am-card" data-kbw="arm" data-kbv="'+i+'" aria-pressed="'+(i===selected)+'"><span class="am-frame">'+picture+'</span><span class="am-text"><strong>'+kbEscape(m.label)+'</strong><em>'+kbRub(v.price)+'</em><small>'+(m.hint?kbEscape(m.hint)+'<br>':'')+'Ширина дивана '+v.cw+' см</small></span></button>';
    }).join('');
    const intro=cards?'<section class="am-group"><h4>'+row.row+'</h4><div class="am-grid">'+cards+'</div><p>Указана цена дивана с выбранными подлокотниками без дополнительных услуг.</p></section>':'';
    const html=intro+(current.trec.addons||[]).map(a=>{

     const isBack=back(a),on=!!draft.addons[a.key];
     function button(enabled){
      const label=isBack?(enabled?'В ткани дивана':'Техническая ткань'):(enabled?'По частям':'Стандартно');
      return '<button type="button" class="am-card" data-kbw="choice" data-kbv="'+kbEscape(a.key)+'" data-kbg="'+Number(enabled)+'" aria-pressed="'+(enabled===on)+'"><span class="am-photo am-'+((isBack?0:2)+Number(enabled))+'"></span><span class="am-text"><strong>'+label+'</strong><em>'+(enabled?'+ '+kbRub(a.price):'Без доплаты')+'</em></span></button>';
     }
     return '<section class="am-group"><h4>'+(isBack?'Задняя сторона спинки':'Как привезти диван')+'</h4><div class="am-grid">'+button(false)+button(true)+'</div><p>'+(isBack?'Если спинка будет на виду, выберите ту же ткань, что и на сиденье.':'Из-за высокой спинки диван может не пройти в дверь или лифт. Для узких проёмов рекомендуем доставку по частям. Перед заказом измерьте проёмы и повороты.')+'</p></section>';
    }).join('')+(opts.length?'<p class="am-note">Спинка и доставка показаны на примере. Цвет и состав секций зависят от модели.</p>':'');
    return {html,total:gizPriceOf(current.trec,{key:current.key,addons:draft.addons})};
  }
  showChooser(gizTitleFor(it,cur),'Опции дивана',opener,content,(kind,key,on)=>{if(kind==='arm'){selected=Number(key);return;}
    if(on==='1')draft.addons[key]=true;else delete draft.addons[key];
  },()=>{if(selected!==self){
    const m=arms[selected];GIZ_CHOICE[m.trec.mu]={key:m.key,addons:draft.addons};
    window.__TAB_REPLACE__=true;navOpen(m.id);return;
   }st.addons=draft.addons;gizPick(String(it.id),'key',draft.key);tools.querySelector('.am-launch')?.focus({preventScroll:true});});
 };
}


function gizSofaPanel(it,rec,tools,st,cur){
 const ids=['8445126939','8422975872'],start=ids.indexOf(String(it.id));
 if(start<0)return;
 const records=ids.map(id=>window.__GIZ_BEDS__['id:'+id]);
 if(records.some(r=>!r||r.variants.length!==2))return;
 const find=(s,h)=>records[s].variants.find(v=>v.exec===(h?'хромированные подлокотники':'без подлокотников'));
 if(![0,1].every(s=>find(s,0)&&find(s,1)))return;
 for(const r of records)for(const v of r.variants){
  if(!v.sum.includes(v.exec))v.sum+=', '+v.exec;
 }
 const btn=document.createElement('button');btn.type='button';btn.className='kf-launch am-launch gd-open';btn.setAttribute('aria-haspopup','dialog');
 const shape=['Прямой','С оттоманкой'];
 btn.innerHTML='<span>Опции дивана<small>'+shape[start]+' · '+(cur.exec.startsWith('хром')?'Хромированные подлокотники':'Без подлокотников')+'</small></span><b aria-hidden="true">›</b>';
 tools.replaceChildren(btn);
 btn.onclick=()=>{
 let s=start,h=Number(cur.exec.startsWith('хром'));
 function arm(i){
 return '<img class="gd-arm" alt="" src="/'+(i?'chrome':'arm-illustration')+'.webp">';
 }
 function card(type,i,on,pic,title,hint){
 return '<button type="button" class="am-card" data-kbw="'+type+'" data-kbv="'+i+'" aria-pressed="'+(i===on)+'">'+pic+'<span class="am-text"><strong>'+title+'</strong><em>'+hint+'</em></span></button>';
 }
 function content(){
 const v=find(s,h),diff=find(s,1).price-find(s,0).price;
 const forms=shape.map((title,i)=>card('form',i,s,'<img alt="" src="/'+(i?4:2)+'.webp">',title,find(i,h).size+' см')).join('');
 const arms=['Без подлокотников','Хромированные'].map((title,i)=>card('arm',i,h,arm(i),title,i?'+ '+kbRub(diff):'Без доплаты')).join('');
 return {total:v.price,html:'<div class="os-body"><h4>Форма и спальное место</h4><div class="am-grid">'+forms+'</div><h4>Подлокотники</h4><div class="am-grid">'+arms+'</div><p class="os-hint">Вариант без подлокотников показан на иллюстрации.</p></div>'}
 }
 showChooser('Диана','Опции дивана',btn,content,(kind,i)=>{if(kind==='form')s=+i;else h=+i;const d=document.querySelector('.gd-dialog[open]');if(d){const img=d.querySelector('.kf-head img');if(img)img.src=s?'/3.webp':'/1.webp'}},()=>{
 const v=find(s,h);
 if(s!==start){GIZ_CHOICE[records[s].mu]={key:v.key,addons:{}};window.__TAB_REPLACE__=true;navOpen(ids[s])}
 else gizPick(ids[s],'key',v.key);
 tools.querySelector('.gd-open')?.focus({preventScroll:true})
 });
 document.querySelector('.am-dialog[open]').classList.add('os-dialog','gd-dialog');
 };
}

function menks(ev,id){
 const it=findItemById(id),opt=getSeatOption(id);
 if(!it||!opt||it.c!=='Тумбы под телевизор'||it.f!=='Микон'||opt.series!=='Мэнкс')return false;
 ev?.preventDefault();ev?.stopPropagation();
 const colors=getSeatVariants(opt), cube=!!colors;
 let on=isSeatOptionOn(id), index=getSeatVariantIndex(id)||0;
 const photo=({'8027392749':'3.webp','8027470722':'17.webp','8437998646':'7.webp','8413533709':'13.webp','8482498332':'10.webp','8316255694':'22.webp','8441613436':'28.webp','8390291474':'25.webp'})[id];
 const pic=file=>'<img alt="" class="mx-img" src="/parts/'+file+'">';
 const swatch=i=>'<span class="mx-cube mx-'+i+'" aria-hidden="true"><i></i></span>';
 function content(){
 const status=v=>{
   const state=getSeatOptionAvailability(it,opt,v);
   const tone=!state.loaded?'muted':state.available?'ok':'none';
   return '<small class="mx-stock '+tone+'">'+kbEscape(state.label)+'</small>';
 };
 const front=insert=>'<span class="mx-front mx-'+id+'">'+pic(photo)+(insert?swatch(index):'')+'</span>';
 const base=optionButton('mode','off',cube?'Без куба':'Подвесная',!on,'<b>Без доплаты</b>'+status(false),cube?front(false):pic(photo));
 const yes=optionButton('mode','on',cube?'Тумба + куб':'Тумба + ножки',on,'<b>+'+kbRub(opt.seatPrice)+'</b>'+status(true),cube?front(true):pic('19.webp'));
 let html='<div class="mx-wrap"><div class="mx-grid">'+base+yes+'</div>';
 if(cube&&on)html+='<h4>Цвет куба</h4><div class="mx-grid mx-colors">'+colors.map((v,i)=>optionButton('tone',i,v.color,i===index,'',swatch(i))).join('')+'</div>';
 html+='<p class="mx-note">'+(cube?'Куб показан в центральной нише схематично. Оттенки примерные.':(id==='8027470722'?'Для напольной установки добавляется комплект чёрных опор.':'Пример установки на ножки показан на белой тумбе. Цвет вашей тумбы сохранится.'))+'</p></div>';
 return {html,total:Number(it.p)+(on?Number(opt.seatPrice):0)};
 }
 showChooser('Мэнкс · '+it.w+' см · '+it.a['Цвет от производителя'],'Опции тумбы',ev?.target?.closest('button')||document.body,content,(key,v)=>{if(key==='mode')on=v==='on';else index=Number(v)},()=>{
 if(on&&cube)setSeatVariant(id,index);else setSeatOptionChoice(id,on);
 },{...it,img:photo?'/parts/'+photo:it.img});
 return true;
}


window.bedPreviewOptions = {menks,openStandard, renderVariantOptions,amikPanel,osPanel,gizSofaPanel};


  function render(it){
    const rec = kbRec(it);
    if (!rec) return false;
    const box = document.getElementById('mBedOptions');
    const tools = document.getElementById('mBedOptionTools');
    if (!box || !tools) return false;
    tools.replaceChildren();
    tools.style.display = 'none';
    tools.classList.remove('gizTools', 'kbTools');
    const st = kbEnsureState(it, rec);
    const info = kbCalc(rec, st);
    const hd = info.hd;
    const sizes = hd.sizes.map(s => optionButton('s', s, kbSizeText(s), s === st.s)).join('');
    const heights = rec.heights.length > 1 ? rec.heights.map(h =>
      optionButton('h', h.k, h.label, h.k === st.h)).join('') : '';
    const chosen = [info.baseObj?.n, st.pm ? 'Подъёмный механизм' : '', info.nastilObj?.n,
      ...info.chosen.map(x => x.item.n), ...info.addonsOn.map(x => x.a.n)].filter(Boolean);
    const hasOptions = hd.bases[st.s]?.length || hd.choices.length || hd.addons.length;
    const fabric = fabricNames(rec, st.c).map(n => n.replace(/^.*?«(.+?)».*$/, '$1')).join(', ') || 'Обивка';
    const row = (mode, title, detail, action) => `<button type="button" data-mode="${mode}" aria-haspopup="dialog">
      <span><b>${title}</b><small>${kbEscape(detail)}</small></span><strong>${action} <i aria-hidden="true">›</i></strong></button>`;
    box.style.display = 'block';
    box.innerHTML = `<div class="kf-config">
      ${section('Спальное место, см', sizes, 'kf-sizes')}
      ${section('Высота изголовья', heights, 'kf-height')}
      ${row('fabric', 'Ткань обивки', fabric + ' · ' + st.c + ' кат.', 'Изменить')}
      ${hasOptions ? row('options', 'Опции кровати', chosen.join(' · ') || (hd.bases[st.s]?.length ? 'Без основания' : 'Базовая комплектация'), chosen.length ? 'Изменить' : 'Выбрать') : ''}
      ${KB_NOTICE[it.id] ? '<p role="status">' + kbEscape(KB_NOTICE[it.id]) + '</p>' : ''}
      ${kbIsDefault(rec, st) ? '' : '<button type="button" class="kf-reset" data-kbw="reset">Сбросить выбор</button>'}
      </div>`;
    box.onclick = event => {
      const btn = event.target.closest('button');
      if (!btn) return;
      if (btn.dataset.mode) configure(it, rec, st, btn.dataset.mode, btn);
      else {
        pick(it.id, btn.dataset.kbw, btn.dataset.kbv);
        box.querySelector('[data-kbw="' + btn.dataset.kbw + '"][aria-pressed="true"]')?.focus({preventScroll:true});
      }
    };
    box.onchange = null;
    document.getElementById('mPri').innerHTML = mattressPricePairHtml(kbRub(info.total),info.regularTotal);
    document.getElementById('mTit').textContent = kbTitleFor(it, st);
    renderModalAttrs(kbPatchedItem(it, rec, st, info));
    return true;
  }

  function pick(id, what, val, grp){
    const it = (typeof findItemById === 'function') ? findItemById(id) : null;
    const rec = kbRec(it);
    if (!it || !rec) return;
    const key = String(it.id);
    const st = kbEnsureState(it, rec);
    delete KB_NOTICE[key];
    window.__attrFlashOnce = true;

    if (what === 'reset') {
      KB_STATE[key] = kbDefaultState(rec);
    } else if (what === 'h') {
      st.h = String(val);
    } else if (what === 's') {
      st.s = String(val);
    } else if (what === 'c') {
      st.c = String(val);
    } else if (what === 'base') {
      st.base = String(val || '');
    } else if (what === 'pm') {
      st.pm = (val === '1' || val === true);
    } else if (what === 'nastil') {
      st.nastil = String(val || '');
    } else if (what === 'ch') {
      st.ch = st.ch || {};
      st.ch[String(grp)] = String(val);
    } else if (what === 'addon') {
      st.addons = st.addons || {};
      if (st.addons[String(val)]) delete st.addons[String(val)];
      else st.addons[String(val)] = true;
    }

    kbNormalize(key, rec, KB_STATE[key]);
    render(it);
    try { if (typeof favSyncVariantUrl === 'function') favSyncVariantUrl(it.id); } catch (_) {}
  }

  function message(it){
    const rec = kbRec(it);
    if (!rec) return null;
    const st = kbEnsureState(it, rec);
    const info = kbCalc(rec, st);
    const parts = kbSummaryParts(rec, st, info);
    return {
      price: info.total,
      lines: ['\u2022 \u041a\u043e\u043c\u043f\u043b\u0435\u043a\u0442\u0430\u0446\u0438\u044f: ' + parts.join(', ')]
    };
  }

  function patchedItem(it){
    const rec = kbRec(it);
    if (!rec) return null;
    const st = kbEnsureState(it, rec);
    const info = kbCalc(rec, st);
    return kbPatchedItem(it, rec, st, info);
  }

  function title(it){
    const rec = kbRec(it);
    if (!rec) return '';
    const st = kbEnsureState(it, rec);
    return kbTitleFor(it, st);
  }

  function urlParams(it){
    const rec = kbRec(it);
    if (!rec) return [];
    const st = kbEnsureState(it, rec);
    const d = kbDefaultState(rec);
    const p = [];
    if (S.q || st.h !== d.h) p.push('kh=' + encodeURIComponent(st.h));
    if (S.q || st.s !== d.s) p.push('ks=' + encodeURIComponent(st.s));
    if (S.q || st.c !== d.c) p.push('kc=' + encodeURIComponent(st.c));
    if (st.base) p.push('kb=' + encodeURIComponent(st.base));
    if (st.pm) p.push('kp=1');
    if (st.nastil) p.push('kn=' + encodeURIComponent(st.nastil));
    const chDiff = [];
    Object.keys(st.ch || {}).forEach(k => {
      if (st.ch[k] !== d.ch[k]) chDiff.push(k + ':' + st.ch[k]);
    });
    if (chDiff.length) p.push('ke=' + encodeURIComponent(chDiff.join(',')));
    const ad = Object.keys(st.addons || {}).filter(k => st.addons[k]);
    if (ad.length) p.push('kd=' + encodeURIComponent(ad.join(',')));
    return p;
  }

  function applyUrlFromOpts(it, opts){
    if (!it || !opts) return;
    if (opts.fromCart || opts.kh || opts.ks || opts.kc || opts.kb || opts.kp || opts.kn || opts.ke || opts.kd) {
      KB_PRE.value = {
        id: String(it.id),
        kh: opts.kh || '',
        ks: opts.ks || '',
        kc: opts.kc || '',
        kb: opts.kb || '',
        kp: opts.kp || '',
        kn: opts.kn || '',
        ke: opts.ke || '',
        kd: opts.kd || ''
      };
    }else if(kbHas(it)&&(opts.fromBedTile||kbContext(it)?.dim||S.pMin||S.pMax)){
      const ctx=kbContext(it);
      if(ctx){const {ks,kh,kc}=ctx.best;KB_STATE[String(it.id)]={...kbDefaultState(kbRec(it)),s:ks,h:kh,c:kc};}
    }
  }

  window.koronaBed = {pool:kbPool,variantTitle:kbTitleFor,
    has: kbHas, tileRegular:kbTileRegular,
    render: render,
    pick: pick,
    message: message,
    title: title,
    patchedItem: patchedItem,
    urlParams: urlParams,
    applyUrl: applyUrlFromOpts
  };
})();

function amikThumb(it,li){if(it.f!=='Амик'||it.c!=='Диваны')return '';const x=li.t==='self'?it:findItemById(li.card);return x?.img?'<img class=amik-thumb alt="" src="'+esc(x.img)+'">':''}