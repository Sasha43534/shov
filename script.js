{
  // ===== Коллекция 04 «Хамсин» (бренд, модели и цены вымышленные) =====
  const SIZES = {
    verh: ['XS', 'S', 'M', 'L', 'XL'],
    niz: ['28', '30', '31', '32', '33', '34', '36'],
    obuv: ['39', '40', '41', '42', '43', '44', '45']
  };
  const CHARTS = {
    verh: { head: ['Размер', 'Грудь, см', 'Длина, см'], rows: [['XS', 96, 66], ['S', 102, 68], ['M', 108, 70], ['L', 114, 72], ['XL', 120, 74]] },
    niz: { head: ['Размер', 'Талия, см', 'Бёдра, см'], rows: [['28', 72, 92], ['30', 77, 97], ['31', 80, 99], ['32', 82, 102], ['33', 85, 104], ['34', 87, 107], ['36', 92, 112]] },
    obuv: { head: ['EU', 'Стопа, см', 'US'], rows: [['39', 25, 6.5], ['40', 25.7, 7], ['41', 26.3, 8], ['42', 27, 8.5], ['43', 27.7, 9.5], ['44', 28.3, 10], ['45', 29, 11]] }
  };

  const CATS = {
    verh: {
      line: 'Трикотаж и хлопок, к которым возвращаешься каждое утро.',
      spec: [['Капсула', '04 · В'], ['Ткани', 'меринос, хлопок, футер'], ['Посадка', 'свободная, плечо чуть спущено'], ['Моделей', '5']],
      look: { title: 'Суббота в Яффо', note: 'Кардиган поверх молочной футболки, тёмный деним и лоферы — от завтрака до вечерней прогулки у моря.', ids: ['v1', 'b6', 's4'] }
    },
    niz: {
      line: 'Деним, который садится по фигуре и не спорит с остальным.',
      spec: [['Капсула', '04 · Н'], ['Ткани', 'японский деним 9–14 oz'], ['Посадка', 'slim, straight, свободные шорты'], ['Моделей', '3']],
      look: { title: 'Обычный вторник', note: 'Индиго, мягкое худи и белые кожаные кеды — форма на каждый день без усилий.', ids: ['b1', 'v3', 's2'] }
    },
    obuv: {
      line: 'Кожа и замша, которые становятся только лучше со временем.',
      spec: [['Капсула', '04 · О'], ['Материалы', 'замша, гладкая кожа, каучук'], ['Колодка', 'стандартная, полнота F'], ['Моделей', '4']],
      look: { title: 'Лето в Тель-Авиве', note: 'Трикотажное поло, светлые шорты и мокасины на босу ногу — для жары, но без пляжной небрежности.', ids: ['v5', 'b5', 's5'] }
    }
  };

  // Каждая вещь: ткань, посадка, особенности, уход и с чем носить
  const P = [
    // ВЕРХ
    { id: 'v1', cat: 'verh', sku: 'SH-04-В01', name: 'Кардиган Dune', price: 389, color: ['Песочный меланж', '#d6c7ad'], out: ['XS'], flat: true,
      desc: 'Главная вещь капсулы. Объёмная английская резинка с дорожками кос, глубокий V-вырез и пять матовых перламутровых пуговиц. Носится как лёгкая куртка поверх футболки или застёгнутым — как джемпер.',
      fabric: '60% хлопок, 40% шерсть мериноса', fit: 'Прямая, длина до середины бедра, слегка спущенное плечо',
      feat: ['Меринос греет, хлопок не даёт перегреться в тёплом помещении', 'Пряжа крупного кручения почти не скатывается', 'Плотные резинки на манжетах держат форму'],
      care: 'Ручная стирка при 30 °C, сушить в расправленном виде на горизонтали.',
      pair: ['v2', 'b6', 's4'], pairNote: 'С молочной футболкой и тёмным денимом — мягкий контраст беж и индиго, лоферы делают образ собраннее.' },
    { id: 'v2', cat: 'verh', sku: 'SH-04-В02', name: 'Футболка Base', price: 119, color: ['Молочный', '#f3efe6'], flat: true,
      desc: 'Плотная футболка, которая не просвечивает и не теряет форму. Чуть квадратный силуэт, ворот-лапша в 2 см лежит ровно и не растягивается.',
      fabric: '100% органический хлопок, кулирная гладь 220 г/м²', fit: 'Слегка оверсайз, прямой низ, рукав до середины плеча',
      feat: ['Пряжа пенье: гладкая, мягкая, без ворса', 'Ткань предварительно усажена — после стирки размер не меняется', 'Молочный тон мягче оптически белого и идёт к бежевому'],
      care: 'Стирка при 30 °C наизнанку, не сушить в машине.',
      pair: ['v1', 'b1', 's2'], pairNote: 'База под кардиган или самостоятельно с индиго и белыми кедами.' },
    { id: 'v3', cat: 'verh', sku: 'SH-04-В03', name: 'Худи Oat', price: 289, color: ['Овсяный меланж', '#ddd6c8'], out: ['XL'], flat: true,
      desc: 'Уютное худи без логотипов: двойной капюшон держит форму, плоские шнурки, карман-кенгуру. Выглядит аккуратнее спортивного за счёт плотного футера и чистых швов.',
      fabric: '82% хлопок, 18% переработанный полиэстер, футер с начёсом 380 г/м²', fit: 'Свободная, спущенное плечо, длина до бедра',
      feat: ['Мягкий начёс внутри, гладкая петля снаружи', 'Двойной капюшон не заваливается', 'Плотная резинка по низу и на манжетах'],
      care: 'Стирка при 30 °C наизнанку, гладить с изнанки.',
      pair: ['b1', 's2', 'v2'], pairNote: 'С зауженным индиго и белыми кедами — спокойный городской образ на выходные.' },
    { id: 'v4', cat: 'verh', sku: 'SH-04-В04', name: 'Свитер Olive Cable', price: 359, color: ['Олива', '#55613a'], flat: true,
      desc: 'Рыбацкий свитер с центральной дорожкой «колосок» и ромбами по бокам. Круглый ворот в рубчик, глубокий насыщенный оливковый цвет.',
      fabric: '70% шерсть ягнёнка, 30% альпака', fit: 'Прямая, классическая длина, рукав втачной',
      feat: ['Альпака делает вязку лёгкой и не колючей', 'Рельефные косы держат объём и тепло', 'Оливковый — нейтральный цвет: идёт к дениму, бежевому и коричневому'],
      care: 'Ручная стирка в шерстяном средстве, сушить в горизонтальном положении.',
      pair: ['b6', 's1', 'v2'], pairNote: 'С сырым денимом и замшевыми чукка — тёплый образ на зимний Иерусалим.' },
    { id: 'v5', cat: 'verh', sku: 'SH-04-В05', name: 'Поло Navy Knit', price: 249, color: ['Тёмно-синий', '#24304a'], flat: true,
      desc: 'Трикотажное поло тонкой вязки — элегантная альтернатива футболке. Мягкий воротник, планка на три пуговицы, ровные манжеты.',
      fabric: '100% мериносовая шерсть экстратонкой вязки, 18,5 мкм', fit: 'Приталенная, длина чуть ниже пояса',
      feat: ['Тонкий меринос дышит и подходит даже для израильского лета', 'Не мнётся в дороге', 'Мягкий воротник не требует глажки'],
      care: 'Деликатная стирка при 30 °C, сушить на горизонтали.',
      pair: ['b5', 's5', 'b1'], pairNote: 'Со светлыми шортами и мокасинами на босу ногу, вечером — с индиго.' },
    // НИЗ
    { id: 'b6', cat: 'niz', sku: 'SH-04-Н01', name: 'Джинсы Raw Navy', price: 349, color: ['Тёмно-синий', '#25324a'], out: ['36'],
      desc: 'Сырой деним без стирки и искусственного износа. Со временем ткань повторит ваши складки, и джинсы станут только вашими.',
      fabric: '100% хлопок, японский селвидж 14 oz', fit: 'Straight: средняя посадка, прямая штанина',
      feat: ['Кромка селвидж видна на подвороте', 'Медные болты и заклёпки', 'В первые недели может отдавать краску на светлое'],
      care: 'Как можно реже стирать, холодная вода, наизнанку.',
      pair: ['v1', 'v4', 's4'], pairNote: 'Тёмный индиго — самый нарядный деним коллекции: с кардиганом и лоферами или со свитером.' },
    { id: 'b1', cat: 'niz', sku: 'SH-04-Н02', name: 'Джинсы Slim Indigo', price: 299, color: ['Индиго', '#3a5a86'],
      desc: 'Узкие к низу джинсы в среднем индиго с мягкой стиркой. Немного эластана — удобно весь день, не вытягиваются на коленях.',
      fabric: '98% хлопок, 2% эластан, 12 oz', fit: 'Slim: средняя посадка, сужение от колена',
      feat: ['Эластан сохраняет форму', 'Мягкая энзимная стирка, без потёртостей', 'Длина под небольшой подворот'],
      care: 'Стирка при 30 °C наизнанку, без отбеливателя.',
      pair: ['v3', 'v2', 's2'], pairNote: 'Идёт ко всему верху коллекции — проще всего с худи и белыми кедами.' },
    { id: 'b5', cat: 'niz', sku: 'SH-04-Н03', name: 'Шорты Summer Denim', price: 189, color: ['Светлый деним', '#a9c0d8'],
      desc: 'Для израильского лета: лёгкий светлый деним, высокая посадка и аккуратный подворот. Небольшие потёртости, края обработаны и не сыплются.',
      fabric: '100% хлопок, лёгкий деним 9 oz', fit: 'Свободная, высокая посадка, длина до середины бедра',
      feat: ['Лёгкая ткань не греет в жару', 'Подворот закреплён стежком', 'Глубокие передние карманы'],
      care: 'Стирка при 30 °C, сушить на воздухе.',
      pair: ['v5', 's5', 'v2'], pairNote: 'С трикотажным поло и мокасинами — летний smart casual.' },
    // ОБУВЬ
    { id: 's4', cat: 'obuv', sku: 'SH-04-О01', name: 'Лоферы Horsebit', price: 549, color: ['Коньяк', '#9a5a2c'],
      desc: 'Классические лоферы с латунной пряжкой-трензелем. Мягкая замша и кожаная подкладка: можно носить на босу ногу.',
      fabric: 'Телячья замша, подкладка из натуральной кожи', fit: 'Стандартная полнота F, мягкий задник',
      feat: ['Кожаная подошва с резиновой набойкой', 'Пряжка из массивной латуни', 'Замша с водоотталкивающей пропиткой'],
      care: 'Щётка для замши, пропитка раз в сезон.',
      pair: ['v1', 'b6', 'v5'], pairNote: 'Делают нарядным самый простой деним: с кардиганом или поло.' },
    { id: 's1', cat: 'obuv', sku: 'SH-04-О02', name: 'Чукка Stone', price: 489, color: ['Графитовая замша', '#4c4c4a'],
      desc: 'Ботинки до щиколотки с двумя парами люверсов на светлой каучуковой подошве. Тепло в декабре, не жарко в марте.',
      fabric: 'Замша, подошва из натурального каучука', fit: 'Стандартная полнота F, мягкая колодка',
      feat: ['Каучук не скользит на мокрой плитке', 'Строчка по ранту', 'Стелька из кожи с пробкой повторяет стопу'],
      care: 'Щётка и пропитка для замши, не сушить у батареи.',
      pair: ['v4', 'b6', 'v3'], pairNote: 'Зимний вариант: оливковый свитер, сырой деним.' },
    { id: 's5', cat: 'obuv', sku: 'SH-04-О03', name: 'Мокасины Driver', price: 459, color: ['Карамель', '#b0703d'], out: ['45'],
      desc: 'Мягкие мокасины ручной прошивки с подошвой из резиновых шипов. Для поездок, набережной и летних вечеров.',
      fabric: 'Гладкая кожа, подошва-«шипы» из резины', fit: 'Стандартная полнота F, разнашиваются по стопе',
      feat: ['Без подкладки — лёгкие и дышат', 'Ручная обтяжка мыса', 'Гнутся вместе со стопой'],
      care: 'Крем для гладкой кожи в тон, протирать влажной тканью.',
      pair: ['v5', 'b5', 'v2'], pairNote: 'На босу ногу с шортами и поло.' },
    { id: 's2', cat: 'obuv', sku: 'SH-04-О04', name: 'Кеды Court White', price: 399, color: ['Белый', '#f6f6f4'],
      desc: 'Минималистичные белые кеды из гладкой кожи с перфорацией. Самая универсальная пара: от джинсов до шерстяных брюк.',
      fabric: 'Гладкая телячья кожа, литая подошва', fit: 'Стандартная полнота F, мягкий язычок',
      feat: ['Подошва пришита по кругу, а не только приклеена', 'Перфорация для вентиляции', 'Сменная стелька'],
      care: 'Протирать влажной тканью, крем для белой кожи.',
      pair: ['b1', 'v3', 'v2'], pairNote: 'С индиго и худи — самая простая формула на каждый день.' }
  ];

  // ===== Утилиты =====
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const byId = id => P.find(p => p.id === id);
  const ils = n => '₪ ' + n.toLocaleString('ru-RU');
  const src = id => `images/${id}.${id[0] === 'v' ? 'jpg' : 'webp'}`;
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };
  const plural = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 10 || h >= 20) ? b : c; };
  // Плавный переход между состояниями (View Transitions), если браузер умеет
  function transition(fn) {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return fn();
    const t = document.startViewTransition(fn);
    t.ready.catch(() => {});
    t.finished.catch(() => {});
  }

  let toastT;
  function toast(text, action) {
    const t = $('#toast');
    t.replaceChildren(text);
    if (action) {
      const b = document.createElement('button');
      b.textContent = action[0];
      b.onclick = action[1];
      t.append(b);
    }
    t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('show'), 3400);
  }

  // ===== Каталог =====
  let cat = 'verh';
  const sizesLine = p => SIZES[p.cat].map(s => (p.out || []).includes(s) ? `<s>${s}</s>` : s).join(' ');
  const card = (p, i) => `
    <button class="card ${i === 0 ? 'lead' : ''} ${p.flat ? 'flat' : ''}" data-open="${p.id}" style="--d:${i * 70}ms" aria-label="${p.name}, ${ils(p.price)}">
      <span class="c-top"><span>${p.sku}</span><span class="dot"><span>${p.color[0]}</span><i style="background:${p.color[1]}"></i></span></span>
      <span class="c-img"><img src="${src(p.id)}" alt="${p.name}, ${p.color[0].toLowerCase()}" ${i > 1 ? 'loading="lazy"' : ''}></span>
      <span class="c-bot">
        <span class="c-name">${p.name}</span>
        <span class="c-price">${ils(p.price)}</span>
        <span class="c-sizes" aria-label="Размеры">${sizesLine(p)}</span>
      </span>
    </button>`;

  function render() {
    const c = CATS[cat], list = P.filter(p => p.cat === cat);
    $('#catLine').textContent = c.line;
    $('#catSpec').innerHTML = c.spec.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    $('#grid').innerHTML = list.map(card).join('');
    $('#grid').dataset.n = list.length;
    $('#lookTitle').textContent = `Образ: ${c.look.title}`;
    $('#lookNote').textContent = c.look.note;
    const items = c.look.ids.map(byId);
    $('#lookRow').innerHTML = items.map(p => `
      <button class="look-tile ${p.flat ? 'flat' : ''}" data-open="${p.id}" aria-label="${p.name}, ${ils(p.price)}">
        <span class="c-top"><span>${p.sku}</span></span>
        <span class="c-img"><img src="${src(p.id)}" alt="${p.name}" loading="lazy"></span>
        <span class="c-bot"><span class="c-name">${p.name}</span><span class="c-price">${ils(p.price)}</span></span>
      </button>`).join('') + `
      <div class="look-sum">
        <span>${items.length} ${plural(items.length, 'вещь', 'вещи', 'вещей')} из трёх категорий</span>
        <div><b>${ils(items.reduce((s, p) => s + p.price, 0))}</b><span>за весь образ</span></div>
      </div>`;
    setTabs(cat);
  }

  // ===== Адреса: #verh / #niz / #obuv — каталог, #p/<артикул> — страница товара =====
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let view = '';          // 'cat' или 'product'
  let pendingImg = null;  // фото карточки, из которого «вырастает» фото товара

  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    const pm = h.match(/^p\/(\w+)$/);
    const p = pm && byId(pm[1]);
    const from = pendingImg; pendingImg = null;
    if (p) {
      if (from) from.style.viewTransitionName = 'product';
      transition(() => {
        if (from) from.style.viewTransitionName = '';
        showProduct(p);
        $('#pvImg').style.viewTransitionName = 'product';
      });
      setTimeout(() => { $('#pvImg').style.viewTransitionName = ''; }, 700);
      return;
    }
    const next = h in CATS ? h : 'verh';
    const wasProduct = view === 'product';
    if (next === cat && view === 'cat') return;
    transition(() => {
      cat = next; view = 'cat'; document.body.classList.remove('on-product');
      $('#catalog').hidden = false;
      $('#product').hidden = true;
      document.title = 'SHOV — одежда, к которой возвращаешься';
      render();
      const top = sentinel.offsetTop;
      if (wasProduct || scrollY > top) scrollTo({ top, behavior: 'instant' });
    });
  }
  addEventListener('hashchange', route);

  // Вкладки «прилипают» и становятся компактнее
  const sentinel = document.createElement('div');
  $('#tabs').before(sentinel);
  new IntersectionObserver(([e]) => $('#tabs').classList.toggle('stuck', !e.isIntersecting)).observe(sentinel);

  // Нажатие на вещь открывает её страницу
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]');
    if (!o) return;
    pendingImg = o.querySelector('img');
    location.hash = 'p/' + o.dataset.open;
  });

  // ===== Страница товара =====
  let cur = null, size = null;

  function setTabs(c) {
    $$('.tab').forEach(t => {
      const on = t.dataset.cat === c;
      t.classList.toggle('on', on);
      t.setAttribute('aria-current', on ? 'page' : 'false');
    });
    moveInk();
  }

  function showProduct(p) {
    view = 'product'; document.body.classList.add('on-product');
    $('#catalog').hidden = true;
    $('#product').hidden = false;
    fill(p);
    setTabs(p.cat);
    document.title = `${p.name} — SHOV`;
    // Сразу под закреплёнными вкладками: фото видно целиком с первой секунды
    scrollTo({ top: sentinel.offsetTop, behavior: 'instant' });
  }

  function fill(p) {
    cur = p; size = null;
    const img = $('#pvImg');
    img.src = src(p.id);
    img.alt = `${p.name}, ${p.color[0].toLowerCase()}`;
    img.classList.toggle('flat', !!p.flat);
    $('#pvFig').classList.toggle('flat', !!p.flat);
    const catName = { verh: 'Верх', niz: 'Низ', obuv: 'Обувь' }[p.cat];
    $('#pdBack').href = '#' + p.cat;
    $('#pdBack').textContent = `← ${catName}`;
    const list = P.filter(q => q.cat === p.cat);
    $('#pdPos').textContent = `${String(list.indexOf(p) + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
    $('#pvSku').textContent = `${p.sku} · Коллекция 04`;
    $('#pvName').textContent = p.name;
    $('#pvPrice').textContent = ils(p.price);
    $('#pvDesc').textContent = p.desc;
    const avail = SIZES[p.cat].filter(s => !(p.out || []).includes(s));
    $('#pvFacts').innerHTML = [
      ['Цвет', `<i style="background:${p.color[1]}"></i>${p.color[0]}`],
      ['Ткань', p.fabric],
      ['Посадка и фасон', p.fit],
      ['В наличии', avail.join(' · ')]
    ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    $('#pvMore').innerHTML = `
      <details open><summary>Особенности материала</summary><div class="body"><ul>${p.feat.map(f => `<li>${f}</li>`).join('')}</ul></div></details>
      <details open><summary>Уход</summary><div class="body"><p>${p.care}</p></div></details>
      <details><summary>Доставка и возврат</summary><div class="body"><p>По Израилю бесплатно, 2–4 рабочих дня. Можно примерить при курьере, возврат в течение 30 дней.</p></div></details>`;
    $('#pvPairNote').textContent = p.pairNote;
    $('#pvPair').innerHTML = p.pair.map(byId).map(q => `
      <a href="#p/${q.id}" aria-label="Открыть: ${q.name}">
        <span class="c-img ${q.flat ? 'flat' : ''}"><img src="${src(q.id)}" alt="" loading="lazy"></span>
        <span class="n">${q.name}</span><span class="p">${ils(q.price)}</span>
      </a>`).join('');
    $('#pvFig').classList.remove('zoom');
    $('#pvSizes').innerHTML = SIZES[p.cat].map(s => {
      const out = (p.out || []).includes(s);
      return `<button role="radio" aria-checked="false" data-s="${s}" ${out ? 'disabled title="Нет в наличии"' : ''}>${s}</button>`;
    }).join('');
    const ch = CHARTS[p.cat];
    $('#chart').innerHTML = `<table><tr>${ch.head.map(h => `<th>${h}</th>`).join('')}</tr>${ch.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
    $('#pvErr').textContent = '';
    $('#pvAdd').textContent = `Добавить в корзину — ${ils(p.price)}`;
    // Ещё из категории — чтобы страница заканчивалась естественно
    $('#pdRelated').innerHTML = list.filter(q => q !== p).map((q, i) => card(q, i + 1)).join('');
  }

  // Лупа: на компьютере фото увеличивается следом за курсором, на телефоне — по нажатию
  const fig = $('#pvFig');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  function aim(e) {
    const r = fig.getBoundingClientRect();
    const x = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
    const y = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1);
    fig.style.setProperty('--zx', (x * 100).toFixed(1) + '%');
    fig.style.setProperty('--zy', (y * 100).toFixed(1) + '%');
  }
  let raf = 0;
  fig.addEventListener('pointermove', e => {
    if (!fig.classList.contains('zoom')) return;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => aim(e));
  });
  fig.addEventListener('pointerenter', e => { if (finePointer.matches) { aim(e); fig.classList.add('zoom'); } });
  fig.addEventListener('pointerleave', () => { if (finePointer.matches) fig.classList.remove('zoom'); });
  fig.addEventListener('click', e => { aim(e); fig.classList.toggle('zoom'); });
  $('#zoomHint').textContent = finePointer.matches ? 'Наведите, чтобы рассмотреть ткань' : 'Нажмите, чтобы увеличить';

  function step(d) {
    const list = P.filter(p => p.cat === cur.cat);
    location.hash = 'p/' + list[(list.indexOf(cur) + d + list.length) % list.length].id;
  }
  $('#pvPrev').addEventListener('click', () => step(-1));
  $('#pvNext').addEventListener('click', () => step(1));
  addEventListener('keydown', e => {
    if (view !== 'product' || cartEl.classList.contains('open') || e.target.closest('input, .sizes')) return;
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });

  $('#pvSizes').addEventListener('click', e => {
    const b = e.target.closest('[data-s]');
    if (!b || b.disabled) return;
    size = b.dataset.s;
    $$('#pvSizes button').forEach(x => x.setAttribute('aria-checked', String(x === b)));
    $('#pvErr').textContent = '';
  });
  $('#chartBtn').addEventListener('click', () => {
    const c = $('#chart'), open = c.hidden;
    c.hidden = !open;
    $('#chartBtn').setAttribute('aria-expanded', String(open));
  });
  $('#pvAdd').addEventListener('click', () => {
    if (!size) { $('#pvErr').textContent = 'Выберите размер'; $('#pvSizes').querySelector('button:not(:disabled)')?.focus(); return; }
    add(cur.id, size);
  });

  // ===== Бегунок под активной вкладкой =====
  function moveInk() {
    const on = $('.tab.on'), ink = $('#tabInk');
    if (!on || !ink) return;
    ink.style.setProperty('--x', on.offsetLeft + 'px');
    ink.style.setProperty('--w', on.offsetWidth + 'px');
    ink.classList.add('ready');
  }
  // Высота вкладок постоянна; по ней закрепляется фото на странице товара
  function syncTabsH() {
    document.documentElement.style.setProperty('--stuck-h', $('#tabs').offsetHeight + 'px');
  }
  addEventListener('resize', moveInk);
  new ResizeObserver(() => { moveInk(); syncTabsH(); }).observe($('#tabs'));
  syncTabsH();

  // ===== Корзина =====
  let cart = store.get('shov-cart', []).filter(l => l && P.some(p => p.id === l.id)); // [{id, size, qty}]
  const cartEl = $('#cart'), veil = $('#veil');
  const save = () => store.set('shov-cart', cart);
  const count = () => cart.reduce((s, l) => s + l.qty, 0);
  const total = () => cart.reduce((s, l) => s + byId(l.id).price * l.qty, 0);

  function add(id, s) {
    const l = cart.find(x => x.id === id && x.size === s);
    if (l) l.qty++; else cart.push({ id, size: s, qty: 1 });
    save(); renderCart();
    const n = $('#bagN');
    n.classList.add('pop'); setTimeout(() => n.classList.remove('pop'), 300);
    toast(`${byId(id).name} · ${s} — в корзине`, ['Открыть корзину', openCart]);
  }

  function renderCart() {
    $('#bagN').textContent = count();
    $('#cartFoot').hidden = !cart.length;
    if (!cart.length) {
      $('#lines').innerHTML = '<li class="empty"><b>Пока пусто</b>Выберите вещь в каталоге — размер можно уточнить в карточке товара.</li>';
      return;
    }
    $('#lines').innerHTML = cart.map((l, i) => {
      const p = byId(l.id);
      return `<li class="line">
        <div class="line-img"><img src="${src(p.id)}" alt="" class="${p.flat ? 'flat' : ''}"></div>
        <div>
          <div class="line-name">${p.name}</div>
          <div class="line-meta">${p.sku} · ${p.color[0]} · размер ${l.size}</div>
          <div class="line-row">
            <div class="qty">
              <button data-dec="${i}" aria-label="Уменьшить количество">−</button>
              <output aria-live="polite">${l.qty}</output>
              <button data-inc="${i}" aria-label="Увеличить количество">+</button>
            </div>
            <span class="line-price">${ils(p.price * l.qty)}</span>
          </div>
          <button class="rm" data-rm="${i}">Удалить</button>
        </div>
      </li>`;
    }).join('');
    $('#sumItems').textContent = `${count()} ${plural(count(), 'вещь', 'вещи', 'вещей')} · ${ils(total())}`;
    $('#sumTotal').textContent = ils(total());
  }

  $('#lines').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const { inc, dec, rm } = b.dataset;
    if (inc !== undefined) cart[inc].qty++;
    if (dec !== undefined) { if (cart[dec].qty > 1) cart[dec].qty--; else cart.splice(dec, 1); }
    if (rm !== undefined) {
      const [gone] = cart.splice(rm, 1);
      toast(`${byId(gone.id).name} удалён`, ['Вернуть', () => { cart.splice(rm, 0, gone); save(); renderCart(); $('#toast').classList.remove('show'); }]);
    }
    save(); renderCart();
  });

  function openCart() {
    cartEl.classList.add('open');
    cartEl.removeAttribute('inert');
    cartEl.setAttribute('aria-hidden', 'false');
    veil.hidden = false;
    $('#toast').classList.remove('show');
    $('#cartClose').focus();
  }
  function closeCart() {
    cartEl.classList.remove('open');
    cartEl.setAttribute('inert', '');
    cartEl.setAttribute('aria-hidden', 'true');
    veil.hidden = true;
    $('#bagOpen').focus();
  }
  $('#bagOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  veil.addEventListener('click', closeCart);
  addEventListener('keydown', e => { if (e.key === 'Escape' && cartEl.classList.contains('open')) closeCart(); });

  $('#checkout').addEventListener('click', () => {
    const sum = total(), n = count(), no = 'SH-' + String(Date.now()).slice(-5);
    cart = []; save(); renderCart();
    $('#lines').innerHTML = `<li class="done"><b>Заказ ${no} принят</b><p>${n} ${plural(n, 'вещь', 'вещи', 'вещей')} на ${ils(sum)}.</p><p>Это демонстрационный магазин: заказ никуда не отправлен, оплата не списывается.</p></li>`;
  });

  // Экспорт каталога как таблицы (для просмотрщика)
  addEventListener('claude:export', e => e.detail.setRows('#grid', P.map(p => ({
    'Артикул': p.sku, 'Категория': { verh: 'Верх', niz: 'Низ', obuv: 'Обувь' }[p.cat], 'Товар': p.name,
    'Цвет': p.color[0], 'Цена': ils(p.price), 'Размеры в наличии': SIZES[p.cat].filter(s => !(p.out || []).includes(s)).join(' ')
  }))));

  // ===== Старт =====
  renderCart();
  route();
}
