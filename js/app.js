const FAV_KEY='lfj183.favorites.v1';
let verifs, modules, itemsById=new Map();
const $=s=>document.querySelector(s);

function show(id, subtitle){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  $('#'+id).classList.add('active');
  $('#subtitle').textContent=subtitle;
}
function favs(){try{return JSON.parse(localStorage.getItem(FAV_KEY))||[]}catch{return[]}}
function saveFavs(v){localStorage.setItem(FAV_KEY,JSON.stringify(v))}
function isFav(id){return favs().includes(id)}
function toggleFav(id){let f=favs();f=f.includes(id)?f.filter(x=>x!==id):[...f,id];saveFavs(f);renderVerifs(currentTab())}
function currentTab(){return document.querySelector('.tab.active')?.dataset.tab||'favoris'}

function makeRow(it){
  const wrap=document.createElement('div');wrap.className='quick';
  const star=document.createElement('button');star.className='star';star.textContent=isFav(it.id)?'⭐':'☆';
  star.onclick=e=>{e.preventDefault();e.stopPropagation();toggleFav(it.id)};
  const link=document.createElement('a');link.className='red-button';link.href=it.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=it.label;
  wrap.append(star,link);return wrap;
}
function renderVerifs(cat='favoris'){
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t.dataset.tab===cat));
  const box=$('#verifs-content');box.innerHTML='';
  let title='',list=[];
  if(cat==='favoris'){title='⭐ Favoris';list=favs().map(id=>itemsById.get(id)).filter(Boolean)}
  else{const c=verifs.categories.find(x=>x.id===cat);title=(cat==='engins'?'🚒 ':cat==='lots'?'📦 ':'🎖️ ')+c.label;list=c.items}
  const head=document.createElement('div');head.className='section-title';head.innerHTML=`<h3>${title}</h3><span class="count">${list.length} ${list.length>1?'éléments':'élément'}</span>`;box.appendChild(head);
  if(!list.length){const e=document.createElement('div');e.className='empty';e.textContent=cat==='favoris'?'Aucun favori pour le moment. Appuie sur ☆ dans Engins, Lots ou Spécialités pour en ajouter.':'Aucun élément.';box.appendChild(e);return}
  const grid=document.createElement('div');grid.className=cat==='favoris'?'grid-buttons':'list-buttons';
  list.forEach(it=>grid.appendChild(makeRow(it)));box.appendChild(grid);
}
function renderHome(){
  const box=$('#module-list');box.innerHTML='';
  modules.modules.forEach(m=>{
    const btn=document.createElement('button');btn.className='module-card'+(m.enabled?'':' disabled');
    btn.innerHTML=`<img src="${m.icon}" alt=""><span>${m.label}${m.enabled?'':'<small class="soon">Bientôt disponible</small>'}</span><b>${m.enabled?'›':''}</b>`;
    if(m.id==='verifications')btn.onclick=()=>{show('verifs','Vérifications');renderVerifs('favoris')};
    box.appendChild(btn);
  });
  show('home','Accueil');
}
document.addEventListener('click',e=>{
  if(e.target.matches('[data-back]'))show(e.target.dataset.back,e.target.dataset.back==='home'?'Accueil':'Vérifications');
  const tab=e.target.closest('[data-tab]');if(tab)renderVerifs(tab.dataset.tab);
});
Promise.all([fetch('config/verifs.json').then(r=>r.json()),fetch('config/modules.json').then(r=>r.json())]).then(([v,m])=>{
  verifs=v;modules=m;v.categories.forEach(c=>c.items.forEach(it=>itemsById.set(it.id,it)));renderHome();
  if('serviceWorker'in navigator)navigator.serviceWorker.register('service-worker.js');
});
