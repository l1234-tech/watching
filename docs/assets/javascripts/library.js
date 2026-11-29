(() => {
  const seed = [
    ["Алиса в пограничье — сезоны 1–3","series",1,2020],["Универ. Молодые — сезоны 1–2","series",1,2024],["Мама в 16","series",1,2019],["Игра в кальмара — сезоны 1–3","series",1,2021],["Уэнсдей — сезон 2","series",1,2022],["Игра престолов","series",1,2011],["Ходячие мертвецы","series",0,2010],["Эйфория","series",1,2019],["Пацаны","series",1,2019],["Дом дракона","series",0,2022],["FAM — сезон 2","series",1,null],
    ["История игрушек — части 1–4","cartoons",1,1995],["Мадагаскар — части 1–3","cartoons",1,2005],["Тачки — части 1–3","cartoons",1,2006],["Рик и Морти — сезоны 8–9","cartoons",1,2013],["Унесённые призраками","cartoons",1,2001],["Ходячий замок","cartoons",1,2004],
    ["Гэмблер","films",1,null],["Грязь","films",1,2013],["Парк Юрского периода","films",1,1993],["Поймай меня, если сможешь","films",1,2002],["Невероятные приключения Шурика","films",1,2025],["Аватар — фильмы 1–3","films",1,2009],["Алиса в Стране чудес (Тим Бёртон) — части 1–2","films",1,2010],["Иван Васильевич меняет всё","films",1,2023],["Американский пирог — части 1–2","films",1,1999],["Мальчишник в Вегасе","films",1,2009],["СуперПерцы","films",1,2007],["Дюна — части 1–2","films",1,2021],["Поезд в Пусан","films",1,2016],["Довод","films",1,2020],["Вот это драма","films",1,2026],["Бэкрумс","films",1,2026],["Люди Икс / Люди Икс 2","films",1,2000],["Третий лишний","films",1,2012],
    ["Соло левелинг — сезоны 1–2","anime",1,2024],["Кайдзю № 8 — сезон 1","anime",1,2024],["Дандадан — сезон 1","anime",1,2024],["Семья шпионов — сезон 1","anime",1,2022],["Стальной алхимик","anime",1,2003],["Аркейн","anime",1,2021],["Психопаспорт","anime",1,2012],["Магичка — сезон 3","anime",1,2020],["Магичка: фильм 1","anime",1,2021],["Магичка: фильм 2","anime",0,null],["Человек-бензопила — сезон 1","anime",1,2022],["Человек-бензопила: фильм","anime",1,2025],["Дандадан — сезон 2","anime",1,2025],["Адский рай — сезон 1","anime",1,2023],["Адский рай — сезон 2","anime",1,2026],["Клинок: фильм","anime",1,2025],["Семья шпионов — сезоны 1–3","anime",1,2022],["Гачиакута","anime",1,2025],["Допы к моей геройской академии","anime",1,2016],["Лазарь","anime",1,2025],["Моя геройская академия 😭😭😭","anime",1,2016],["Обещанный Неверленд","anime",1,2019],["Баскетбол Куроко","anime",1,2012],["Блич","anime",0,2004],["Пожарные","anime",1,2019],["Эта фарфоровая кукла влюбилась","anime",0,2022],["Ателье колдовских колпаков — сезон 1","anime",1,2026],["Игра лжецов 💀💀💀","anime",1,2026]
  ].map(([title,category,watched,year])=>({id:crypto.randomUUID(),title,category,watched:!!watched,year,poster:""}));
  const key='watching-library-v1', posterKey='watching-poster-cache-v1';
  const names={all:'Вся коллекция',films:'Фильмы',series:'Сериалы и шоу',cartoons:'Мультфильмы',anime:'Аниме'};
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let items;
  try {
    const saved=JSON.parse(localStorage.getItem(key));
    if(Array.isArray(saved)){items=saved.map(i=>{const match=seed.find(x=>x.title===i.title);return {...(match||{}),...i,year:Object.prototype.hasOwnProperty.call(i,'year')?i.year:(match?.year??null),poster:i.poster||''};});}
    else items=seed;
  } catch { items=seed; }
  let cache={}; try{cache=JSON.parse(localStorage.getItem(posterKey))||{};}catch{}
  const root=document.getElementById('watching-app'); if(!root)return;
  let filter='all',query='';
  const persist=()=>localStorage.setItem(key,JSON.stringify(items));
  function placeholder(title){
    const words=esc(title).replace(/ — .*/, '').slice(0,42);
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 630"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#182923"/><stop offset=".55" stop-color="#39564b"/><stop offset="1" stop-color="#b77750"/></linearGradient></defs><rect width="420" height="630" fill="url(#g)"/><circle cx="325" cy="135" r="130" fill="#f0c477" opacity=".18"/><path d="M0 485 420 265v365H0" fill="#101915" opacity=".56"/><text x="34" y="485" fill="#fff" font-family="Arial,sans-serif" font-size="31" font-weight="700">${words}</text><text x="34" y="548" fill="#f0c477" font-family="Arial,sans-serif" font-size="13" letter-spacing="4">НАШИ СМОТРЯШКИ</text></svg>`;
    return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  }
  function wikiQuery(title){return title.replace(/\s*\([^)]*\)/g,'').replace(/\s*[—–-]\s*(сезон|сезоны|часть|части|фильм|фильмы).*/i,'').replace(/\s*😭+|\s*💀+/gu,'').trim();}
  let observer;
  function loadPosters(){
    observer?.disconnect();
    observer=new IntersectionObserver(entries=>entries.forEach(async entry=>{
      if(!entry.isIntersecting)return;
      const img=entry.target;observer.unobserve(img);
      const item=items.find(i=>i.id===img.dataset.posterId);if(!item||item.poster)return;
      const q=wikiQuery(item.title), cached=cache[q];
      if(cached){img.src=cached;return;}
      try{
        const url=`https://ru.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrlimit=1&prop=pageimages&piprop=thumbnail&pithumbsize=600&format=json&origin=*`;
        const response=await fetch(url);if(!response.ok)throw 0;
        const data=await response.json(),page=Object.values(data.query?.pages||{})[0],thumb=page?.thumbnail?.source;
        if(thumb){cache[q]=thumb;localStorage.setItem(posterKey,JSON.stringify(cache));img.src=thumb;}
      }catch{}
    }),{rootMargin:'240px'});
    root.querySelectorAll('img[data-poster-id]').forEach(img=>observer.observe(img));
  }
  function render(){
    const list=items.filter(i=>(filter==='all'||i.category===filter)&&i.title.toLocaleLowerCase('ru').includes(query.toLocaleLowerCase('ru')));
    const done=items.filter(i=>i.watched).length, pct=items.length?Math.round(done/items.length*100):0;
    root.innerHTML=`<section class="library-hero"><div class="hero-copy"><p class="eyebrow">НАША ОБЩАЯ КОЛЛЕКЦИЯ</p><h1>Истории,<br><em>которые мы смотрели.</em></h1><p class="hero-note">Любимые фильмы, сериалы и аниме — в одном месте.</p><button class="action hero-add" id="add">＋ Добавить просмотр</button></div><div class="hero-art" aria-hidden="true"><span class="hero-orbit orbit-one"></span><span class="hero-orbit orbit-two"></span><span class="hero-ticket">НАШИ<br>СМОТРЯШКИ <b>✦</b></span><span class="hero-stamp">КИНО<br>ВМЕСТЕ</span></div></section>
      <section class="collection-summary"><div><span class="summary-value">${items.length}</span><span class="summary-label">в нашей коллекции</span></div><div><span class="summary-value">${done}</span><span class="summary-label">уже посмотрели</span></div><div class="progress-block"><div class="progress-copy"><span>Прогресс просмотра</span><b>${pct}%</b></div><div class="progress-track"><i style="width:${pct}%"></i></div></div></section>
      <section class="library-section"><div class="section-heading"><div><p class="eyebrow">ЛИСТАЙТЕ И ВЫБИРАЙТЕ</p><h2>Наша коллекция</h2></div><div class="library-actions"><button class="action quiet" id="export">Экспорт</button><button class="action quiet" id="import">Импорт</button><input id="file" type="file" accept="application/json" hidden></div></div>
      <div class="library-tools"><label class="search-wrap"><span>⌕</span><input id="search" type="search" placeholder="Найти фильм или сериал…" value="${esc(query)}"></label><div class="filters">${Object.entries(names).map(([k,v])=>`<button class="filter ${filter===k?'active':''}" data-filter="${k}">${v}${k==='all'?`<span>${items.length}</span>`:''}</button>`).join('')}</div></div>
      <div class="poster-grid">${list.map(i=>`<article class="poster-card ${i.watched?'is-watched':''}"><div class="poster-wrap"><img loading="lazy" data-poster-id="${esc(i.id)}" src="${i.poster?esc(i.poster):(cache[wikiQuery(i.title)]||placeholder(i.title))}" alt="Постер: ${esc(i.title)}"><button class="watch-toggle" data-watch="${esc(i.id)}" aria-label="${i.watched?'Отметить как не просмотренное':'Отметить просмотренным'}">${i.watched?'✓':'○'}</button><button class="edit-item" data-edit="${esc(i.id)}" aria-label="Изменить">•••</button>${i.watched?'<span class="watched-tag">ПОСМОТРЕЛИ</span>':''}</div><h3>${esc(i.title)}</h3><p class="card-meta">${names[i.category]} <span>·</span> ${i.year||'год не указан'}</p></article>`).join('')}</div>${list.length?'':'<p class="empty">Ничего не нашлось — попробуйте изменить запрос.</p>'}</section>`;
    root.querySelector('#search').addEventListener('input',e=>{query=e.target.value;const pos=e.target.selectionStart;render();const input=root.querySelector('#search');input.focus();input.setSelectionRange(pos,pos);});
    root.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;render();});
    root.querySelectorAll('[data-watch]').forEach(b=>b.onclick=()=>{const i=items.find(x=>x.id===b.dataset.watch);i.watched=!i.watched;persist();render();});
    root.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>edit(items.find(x=>x.id===b.dataset.edit)));
    root.querySelector('#add').onclick=()=>edit({id:crypto.randomUUID(),title:'',category:filter==='all'?'films':filter,watched:false,year:null,poster:''},true);
    root.querySelector('#export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(items,null,2)],{type:'application/json'}));a.download='nashi-smotryashki.json';a.click();URL.revokeObjectURL(a.href);};
    root.querySelector('#import').onclick=()=>root.querySelector('#file').click();
    root.querySelector('#file').onchange=async e=>{try{const data=JSON.parse(await e.target.files[0].text());if(!Array.isArray(data))throw 0;items=data.map(i=>({id:i.id||crypto.randomUUID(),title:String(i.title||''),category:names[i.category]?i.category:'films',watched:!!i.watched,year:i.year?Number(i.year):null,poster:String(i.poster||'')})).filter(i=>i.title);persist();render();}catch{alert('Не удалось прочитать файл списка.');}};
    loadPosters();
  }
  function edit(item,isNew=false){
    const dialog=document.createElement('dialog');dialog.className='edit-dialog';
    dialog.innerHTML=`<form method="dialog" id="edit-form"><p class="eyebrow">${isNew?'НОВАЯ ЗАПИСЬ':'РЕДАКТИРОВАНИЕ'}</p><h2>${isNew?'Добавить в библиотеку':'Изменить карточку'}</h2><label>Название<input name="title" required maxlength="120" value="${esc(item.title)}"></label><label>Раздел<select name="category">${Object.entries(names).filter(([k])=>k!=='all').map(([k,v])=>`<option value="${k}" ${item.category===k?'selected':''}>${v}</option>`).join('')}</select></label><label>Год выхода<input name="year" type="number" min="1888" max="2100" placeholder="Например, 2024" value="${item.year||''}"></label><label>Ссылка на постер<input name="poster" type="url" placeholder="https://… (можно оставить пустым)" value="${esc(item.poster)}"></label><label class="check-label"><input name="watched" type="checkbox" ${item.watched?'checked':''}> Уже посмотрели</label><div class="dialog-actions"><button class="action quiet" value="cancel">Отмена</button>${!isNew?'<button type="button" class="delete-item">Удалить</button>':''}<button class="action" value="save">Сохранить</button></div></form>`;
    document.body.append(dialog);dialog.showModal();
    dialog.querySelector('form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.currentTarget);item.title=String(f.get('title')).trim();item.category=String(f.get('category'));item.year=Number(f.get('year'))||null;item.poster=String(f.get('poster')).trim();item.watched=f.has('watched');if(isNew)items.push(item);persist();dialog.close();render();};
    dialog.querySelector('.delete-item')?.addEventListener('click',()=>{if(confirm(`Удалить «${item.title}» из библиотеки?`)){items=items.filter(x=>x.id!==item.id);persist();dialog.close();render();}});
    dialog.addEventListener('close',()=>dialog.remove());
  }
  render();
})();
