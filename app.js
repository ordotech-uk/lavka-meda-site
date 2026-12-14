/* =========================================================
   Лавка мёда — настройки, товары и логика сайта
   Всё, что клиент может захотеть поменять, — в первых блоках.
   ========================================================= */

const CONFIG = {
  WHATSAPP: '996700101901',
  PHONES: ['+996 700 101 901', '+996 776 101 901', '+996 506 101 901'],
  EMAIL: 'lavkameda.kg@mail.ru',
  ADDRESS: 'г. Бишкек, ул. Салтанат, 29',
  CRM_WEBHOOK: '',   // адрес приёма заявок в CRM; пусто — не отправлять
  INSTAGRAM: '',     // ссылка на Instagram; пусто — не показывать
  GA4_ID: '',        // Google Analytics 4, например 'G-XXXXXXX'
  YM_ID: '',         // Яндекс Метрика, например '12345678'
  META_PIXEL_ID: '', // Meta Pixel
};

/* Магазины, где продаётся мёд. Пусто — блок «Где купить» скрыт.
   Пример: { name: 'Супермаркет …', address: 'ул. …, 1' } */
const STORES = [];

/* ---------- Товары ----------
   cat: honey | mix | comb | bee | gift
   variants: label — фасовка, price — цена в сомах, from: true — цена «от»,
             img — своё фото у этой фасовки (необязательно)
   tone — цвет мёда для рисованной банки, пока нет фото */
const PRODUCTS = [
  // Натуральный мёд
  { id: 'atbashi', cat: 'honey', name: 'Ат-Башинский мёд', short: 'Ат-Башинский', img: 'img/atbashi.webp', tone: '#F4DE9A',
    desc: 'Фасовка от 140 г до 1,5 кг и весовой мёд (цена за 1 кг).',
    variants: [
      { label: '140 г', price: 85, img: 'img/atbashi140.webp' }, { label: '200 г', price: 110, img: 'img/atbashi200.webp' },
      { label: '350 г', price: 170, img: 'img/atbashi.webp' }, { label: '500 г', price: 225, img: 'img/atbashi500.webp' },
      { label: '1 кг', price: 405, img: 'img/atbashi1000.webp' }, { label: '1,5 кг', price: 595, img: 'img/atbashi1500.webp' },
      { label: 'На вес, в таре', price: 400, img: 'img/atbashi-tara.webp' }, { label: 'На вес, в ведре', price: 350, img: 'img/atbashi-vedro.webp' },
    ] },
  { id: 'gorny', cat: 'honey', name: 'Горный мёд', short: 'Горный', img: 'img/gorny.webp', tone: '#E8A626',
    desc: 'Фасовка от 150 г до 1,6 кг и весовой мёд (цена за 1 кг).',
    variants: [
      { label: '150 г', price: 85, img: 'img/gorny150.webp' }, { label: '230 г', price: 110, img: 'img/gorny230.webp' },
      { label: '350 г', price: 170, img: 'img/gorny.webp' }, { label: '500 г', price: 225, img: 'img/gorny500.webp' },
      { label: '800 г', price: 330, img: 'img/gorny800.webp' }, { label: '1,2 кг', price: 480, img: 'img/gorny1200.webp' },
      { label: '1,6 кг', price: 600, img: 'img/gorny1600.webp' },
      { label: 'На вес, в таре', price: 400, img: 'img/gorny-tara.webp' }, { label: 'На вес, в ведре', price: 350, img: 'img/stream.webp' },
    ] },
  { id: 'grechka', cat: 'honey', name: 'Гречишный мёд', short: 'Гречишный', img: 'img/grechka.webp', tone: '#8A4515',
    variants: [{ label: '350 г', price: 170 }, { label: '500 г', price: 225, img: 'img/grechka500.webp' }, { label: '1 кг', price: 400, from: true, img: 'img/grechka1000.webp' }] },
  { id: 'podsolnuh', cat: 'honey', name: 'Подсолнечниковый мёд', short: 'Подсолнечниковый', img: 'img/podsolnuh.webp', tone: '#F2B421',
    variants: [{ label: '1 кг', price: 400, from: true }] },
  { id: 'esparcet', cat: 'honey', name: 'Эспарцетовый мёд', short: 'Эспарцетовый', img: 'img/esparcet.webp', tone: '#F6D272',
    variants: [{ label: '350 г', price: 170 }, { label: '1 кг', price: 350, from: true, img: 'img/esparcet1000.webp' }] },
  { id: 'toktogul', cat: 'honey', name: 'Токтогульский мёд', short: 'Токтогульский', img: 'img/toktogul.webp', tone: '#E9B44C',
    variants: [{ label: '350 г', price: 170 }, { label: '1 кг', price: 350, from: true, img: 'img/toktogul1000.webp' }] },

  // Мёд в сотах
  { id: 'soty', cat: 'comb', name: 'Мёд в сотах', short: 'В сотах', img: 'img/soty350.webp', tone: '#EDA51F', shape: 'comb',
    variants: [
      { label: '150 г', price: 120, img: 'img/soty150.webp' },
      { label: '350 г', price: 260, img: 'img/soty350.webp' },
      { label: 'Секция', price: 600, from: true, img: 'img/soty-ramka.webp' },
    ] },

  // Смеси
  { id: 'oreh', cat: 'mix', name: 'Мёд с грецкими орехами', img: 'img/oreh.webp', tone: '#B9772C', desc: 'Состав: горный мёд, грецкие орехи.',
    variants: [{ label: '350 г', price: 260 }] },
  { id: 'suhofrukt', cat: 'mix', name: 'Мёд с орехами и сухофруктами', short: 'С сухофруктами', img: 'img/suhofrukt.webp', tone: '#A35B29', desc: 'Мёд, орехи и сухофрукты.',
    variants: [{ label: '350 г', price: 260 }] },
  { id: 'megamix', cat: 'mix', name: 'Мега микс', img: 'img/megamix.webp', tone: '#8E4B22', desc: 'Мёд с орехами и сухофруктами.',
    variants: [{ label: '350 г', price: 260 }] },
  { id: 'immuno', cat: 'mix', name: 'Иммунносмесь', short: 'Иммунносмесь', img: 'img/immuno.webp', tone: '#9D5B1F',
    variants: [{ label: '350 г', price: 260 }, { label: '1 кг', price: 550, from: true, img: 'img/immuno1000.webp' }] },
  { id: 'pylca-med', cat: 'mix', name: 'Мёд с пыльцой', img: 'img/pylca-med.webp', tone: '#E39A1C',
    variants: [{ label: '350 г', price: 260 }, { label: '1 кг', price: 450, from: true, img: 'img/pylca-med1000.webp' }] },
  { id: 'perga-med', cat: 'mix', name: 'Мёд с пергой', img: 'img/perga-med.webp', tone: '#87501F',
    variants: [{ label: '350 г', price: 260 }, { label: '1 кг', price: 450, from: true, img: 'img/perga-med1000.webp' }] },
  { id: 'oblepiha', cat: 'mix', name: 'Мёд с облепихой', img: 'img/oblepiha.webp', tone: '#E8781E', desc: 'Состав: эспарцетовый мёд, облепиха.',
    variants: [{ label: '350 г', price: 260 }, { label: '1 кг', price: 450, from: true, img: 'img/oblepiha1000.webp' }] },
  { id: 'imbir', cat: 'mix', name: 'Мёд с имбирём', img: 'img/imbir.webp', tone: '#D9A441',
    variants: [{ label: '350 г', price: 260 }, { label: '1 кг', price: 450, from: true, img: 'img/imbir1000.webp' }] },
  { id: 'koriza', cat: 'mix', name: 'Мёд с корицей', img: 'img/koriza.webp', tone: '#93592B',
    variants: [{ label: '350 г', price: 260 }, { label: '1 кг', price: 450, from: true, img: 'img/koriza1000.webp' }] },
  { id: 'propolis-med', cat: 'mix', name: 'Мёд с прополисом', img: 'img/propolis-med.webp', tone: '#77502A',
    variants: [{ label: '350 г', price: 260 }, { label: '1 кг', price: 450, from: true, img: 'img/propolis-med1000.webp' }] },
  { id: 'tmin', cat: 'mix', name: 'Мёд с тмином', img: 'img/tmin.webp', tone: '#9A6B2E',
    variants: [{ label: '350 г', price: 260 }, { label: '1 кг', price: 450, from: true, img: 'img/tmin1000.webp' }] },
  { id: 'mumie', cat: 'mix', name: 'Мёд с мумиё', img: 'img/mumie.webp', tone: '#4E2D17',
    variants: [{ label: '1 кг', price: 450, from: true }] },

  // Пчелопродукция
  { id: 'pylca', cat: 'bee', name: 'Пыльца', img: 'img/pylca.webp', tone: '#E9A21F', desc: 'Пчелиная обножка.',
    variants: [{ label: '100 г', price: 150 }, { label: '1 кг', price: 1000 }] },
  { id: 'perga', cat: 'bee', name: 'Перга', img: 'img/perga.webp', tone: '#6B3E1F',
    variants: [{ label: '100 г', price: 230 }, { label: '1 кг', price: 1500 }] },
  { id: 'propolis', cat: 'bee', name: 'Прополис', img: 'img/propolis.webp', tone: '#4F3420',
    variants: [{ label: '10 г', price: 100 }, { label: '1 кг', price: 5000 }] },

  // Подарки (первый — крупной карточкой)
  { id: 'nabor6', cat: 'gift', name: 'Набор 6 в 1', img: 'img/nabor6.webp', shape: 'box', tone: '#F2B421', desc: 'С орехами и сухофруктами, Ат-Башинский, горный, в сотах, с облепихой, Иммунносмесь.',
    variants: [{ label: 'Набор', price: 1950 }] },
  { id: 'nabor4', cat: 'gift', name: 'Набор 4 в 1', img: 'img/nabor4.webp', shape: 'box', tone: '#E8A626', desc: 'Четыре вида мёда в коробке.',
    variants: [{ label: 'Набор', price: 1450 }] },
  { id: 'nabor2', cat: 'gift', name: 'Набор 2 в 1', img: 'img/nabor2.webp', shape: 'box', tone: '#F4DE9A', desc: 'Два вида на выбор из четырёх: с орехами и сухофруктами, Ат-Башинский, горный, в сотах.',
    variants: [{ label: 'Набор', price: 950 }] },
  { id: 'shkatulka', cat: 'gift', name: 'Сотовый мёд в шкатулке', img: 'img/shkatulka.webp', shape: 'comb', tone: '#EDA51F', desc: 'Мёд в сотах в деревянной шкатулке.',
    variants: [{ label: 'Шкатулка', price: 750 }] },
  { id: 'bochonki', cat: 'gift', name: 'Бочонок из липы', img: 'img/bochonki.webp', shape: 'barrel', tone: '#E8A626', desc: 'Бочонок из липы, изнутри обработан пчелиным воском.',
    variants: [{ label: '300 г', price: 800 }, { label: '500 г', price: 1000 }, { label: '1 кг', price: 1500 }] },
  { id: 'kids', cat: 'gift', name: 'Мёд с игрушкой «Ми-мишки»', img: 'img/igrushki.webp', shape: 'box', tone: '#F6D272', desc: 'Мёд и игрушка в одной коробке — подарок для детей.',
    variants: [{ label: '1 шт.', price: 100 }] },
  { id: 'domik', cat: 'gift', name: 'Мёд в домике', img: 'img/domik.webp', shape: 'box', tone: '#E8A626', desc: 'Баночки мёда в деревянном домике.',
    variants: [{ label: '1 шт.', price: 150 }] },
];

/* Категории магазина (shop.html) */
const CATS = [
  { id: 'honey', name: 'Натуральный мёд', icon: 'i-jar',
    text: 'Мёд с собственной пасеки и от проверенных пчеловодов Кыргызстана. Горный, Ат-Башинский, эспарцетовый, гречишный и другие сорта — в баночках от 140 г, в больших фасовках и на вес.' },
  { id: 'mix', name: 'Мёд с добавками', icon: 'i-dipper',
    text: 'Мёд с орехами, сухофруктами, пыльцой, пергой, облепихой, имбирём и корицей. Банка 350 г или фасовка 1 кг.' },
  { id: 'comb', name: 'Мёд в сотах', icon: 'i-bee',
    text: 'Натуральные соты в контейнерах 150 и 350 г и целые секции.' },
  { id: 'bee', name: 'Пчелопродукция', icon: 'i-cabin',
    text: 'Пыльца, перга и прополис — в небольшой фасовке и на вес.' },
  { id: 'gift', name: 'Подарочные наборы', icon: 'i-gift',
    text: 'Наборы мёда в коробках, бочонки из липы, мёд в шкатулке и подарки для детей. Соберём набор под ваш бюджет.' },
];
const catOf = (id) => CATS.find((c) => c.id === id);
const productUrl = (p) => `product.html?id=${encodeURIComponent(p.id)}`;

/* Полка на первом экране: [id товара, номер фасовки для фото] */
const SHELF = [['atbashi'], ['gorny'], ['grechka'], ['esparcet'], ['toktogul'], ['soty', 1], ['suhofrukt'], ['immuno']];

/* Для бизнеса */
const B2B = [
  { name: 'Горный', kg: 350, stick: 8 },
  { name: 'Эспарцетовый', kg: 350, stick: 8 },
  { name: 'Ат-Башинский', kg: 400, stick: 10 },
];

/* Новогодние подарки (по новогоднему каталогу) */
const NEW_YEAR = {
  fill: [
    { name: 'Мёд в баночках 40–350 г', price: 'от 70 сом' },
    { name: 'Чай: чёрный, зелёный, фруктовый — 19 видов', price: '150 сом / 50 г' },
    { name: 'Шоколад и конфеты', price: 'от 60 сом' },
    { name: 'Орехи и сухофрукты', price: '500–4500 сом / кг' },
    { name: 'Крем и мыло', price: '300–900 сом' },
    { name: 'Свечи восковые и ароматические', price: '100–1200 сом' },
  ],
  pack: [
    { name: 'Коробки крафт и с бантиками', price: '100–800 сом' },
    { name: 'Корзины', price: '100–1800 сом' },
    { name: 'Деревянные ящики и шкатулки', price: '100–1500 сом' },
    { name: 'Бочонки из липы', price: 'от 800 сом' },
    { name: 'Шопперы и сумки', price: '300–1500 сом' },
    { name: 'Мешочки', price: '10–500 сом' },
  ],
  gallery: ['img/ny/ny22.webp', 'img/ny/ny18.webp', 'img/ny/ny20.webp', 'img/ny/ny23.webp', 'img/ny/ny25.webp', 'img/ny/ny28.webp',
    'img/ny/ny29.webp', 'img/ny/ny04.webp', 'img/ny/ny08.webp', 'img/ny/ny12.webp', 'img/ny/ny13.webp'],
};

/* Каталоги для скачивания (лёгкие копии PDF клиента) */
const CATALOGS = [
  { title: 'Каталог 2026', text: 'Весь мёд, смеси, пчелопродукция и подарочные наборы.', file: 'catalogs/lavka-meda-katalog-2026.pdf', cover: 'img/cover-2026.webp', pages: 62, size: '4,9 МБ' },
  { title: 'Бонбоньерки', text: 'Цены, объёмы, дополнительные элементы и наши работы.', file: 'catalogs/lavka-meda-bonbonerki.pdf', cover: 'img/cover-bonbon.webp', pages: 12, size: '1,4 МБ' },
  { title: 'Новогодний каталог', text: 'Наборы «Собери сам»: наполнение, упаковка и готовые подарки.', file: 'catalogs/lavka-meda-novogodnij.pdf', cover: 'img/cover-ny.webp', pages: 29, size: '4 МБ' },
  { title: 'Для кафе и ресторанов', text: 'Коммерческое предложение для HoReCa с ценами.', file: 'catalogs/lavka-meda-horeca.pdf', cover: 'img/cover-horeca.webp', pages: 1, size: '0,1 МБ' },
];

/* Калькулятор бонбоньерок */
const BONBON = {
  min: 30,
  max: 5000,
  volumes: [
    { g: 40, price: 70, img: 'img/bon40.webp' },
    { g: 100, price: 100, img: 'img/bon100.webp' },
    { g: 150, price: 150, img: 'img/bon150.webp' },
    { g: 250, price: 200, img: 'img/bon250.webp' },
    { g: 350, price: 250, img: 'img/bon350.webp' },
  ],
  kinds: ['Ат-Башинский', 'В сотах', 'Горный', 'Иммунносмесь', 'Мега микс', 'С грецкими орехами', 'С имбирём', 'С корицей',
    'С куркумой', 'С облепихой', 'С пергой', 'С прополисом', 'С пыльцой', 'С сузмо', 'С сухофруктами и орехами', 'С тмином', 'Эспарцетовый'],
  extras: [
    { id: 'spoon', name: 'Деревянная ложка', price: 20 },
    { id: 'stamen', name: 'Тычинки', price: 20 },
    { id: 'flowers', name: 'Живые цветочки', price: 25 },
    { id: 'box', name: 'Коробочка', price: 20 },
    { id: 'bag', name: 'Мешочек', price: 20 },
    { id: 'keyring', name: 'Брелок', price: 20 },
  ],
  works: ['img/bon-works1.webp', 'img/bon40.webp', 'img/bon100.webp', 'img/bon150.webp', 'img/bon250.webp', 'img/bon-works2.webp', 'img/bon350.webp'],
};

/* =========================================================
   Дальше — логика. Менять не нужно.
   ========================================================= */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NB = ' ';
const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NB) + NB + 'сом';
const fmtNum = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NB);
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const telHref = (p) => 'tel:' + p.replace(/[^\d+]/g, '');
const waLink = (text) => `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(text)}`;

/* ---------- хранилище ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* хранилище недоступно — работаем в памяти */ } },
};

/* ---------- рисованные банки в стиле логотипа (пока нет фото) ---------- */
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.max(0, Math.min(255, v + amt));
  return '#' + ((c(n >> 16) << 16) | (c((n >> 8) & 255) << 8) | c(n & 255)).toString(16).padStart(6, '0');
}
function art(shape = 'jar', tone = '#F2B421', label = '') {
  const S = '#3C2216';
  const dark = shade(tone, -38);
  const lbl = label ? `<text x="60" y="104" text-anchor="middle" font-family="Unbounded, sans-serif" font-size="9.5" font-weight="600" fill="${S}">${esc(label)}</text>` : '';
  if (shape === 'box') {
    return `<svg viewBox="0 0 120 150" aria-hidden="true"><g stroke="${S}" stroke-width="3" stroke-linejoin="round">
      <path d="M18 52h84v86H18z" fill="#FFF3CF"/><path d="M12 38h96v18H12z" fill="${tone}"/>
      <path d="M60 38v100" stroke-width="10" stroke="${S}"/><path d="M60 38v100" stroke-width="5" stroke="#C8487A"/>
      <path d="M60 38c-8-16-30-18-28-6 1 6 14 6 28 6zM60 38c8-16 30-18 28-6-1 6-14 6-28 6z" fill="#C8487A"/>
      <path d="M28 74h22v30H28z" fill="${dark}" opacity=".9"/><path d="M70 74h22v30H70z" fill="${tone}"/>
      <path d="M28 112h64" stroke-width="2"/></g></svg>`;
  }
  if (shape === 'barrel') {
    return `<svg viewBox="0 0 120 150" aria-hidden="true"><g stroke="${S}" stroke-width="3" stroke-linejoin="round">
      <path d="M30 22h60c10 28 10 90 0 118H30c-10-28-10-90 0-118z" fill="#D9A46A"/>
      <path d="M44 22c-5 30-5 88 0 118M76 22c5 30 5 88 0 118M60 22v118" fill="none" stroke-width="2"/>
      <path d="M24 50h72M24 112h72" stroke-width="6" stroke="${S}"/>
      <ellipse cx="60" cy="22" rx="30" ry="8" fill="${tone}"/></g></svg>`;
  }
  if (shape === 'bucket') {
    return `<svg viewBox="0 0 120 150" aria-hidden="true"><g stroke="${S}" stroke-width="3" stroke-linejoin="round">
      <path d="M24 34c0-28 72-28 72 0" fill="none"/>
      <path d="M18 40h84l-8 100H26z" fill="#FFF8E1"/><path d="M14 34h92v12H14z" fill="${tone}"/>
      <path d="M30 70h60v40H30z" fill="${tone}"/><path d="M44 90h32" stroke-width="2"/></g></svg>`;
  }
  if (shape === 'bonbon') {
    return `<svg viewBox="0 0 120 150" aria-hidden="true"><g stroke="${S}" stroke-width="3" stroke-linejoin="round">
      <path d="M26 58c0-6 4-10 10-10h48c6 0 10 4 10 10v68c0 8-6 14-14 14H40c-8 0-14-6-14-14z" fill="${tone}"/>
      <path d="M14 44c10-22 82-22 92 0-6 10-12 4-18 10-8-6-14 2-28 2s-20-8-28-2c-6-6-12 0-18-10z" fill="#FFF3CF"/>
      <path d="M30 56c20 6 40 6 60 0" fill="none" stroke="#C8487A" stroke-width="4"/>
      <circle cx="60" cy="96" r="18" fill="#FFF8E1"/><path d="M60 86l8 5v10l-8 5-8-5V91z" fill="${tone}" stroke-width="2"/></g></svg>`;
  }
  const comb = shape === 'comb'
    ? `<g fill="${dark}" stroke="${S}" stroke-width="1.6" opacity=".55">${[[44, 62], [60, 62], [76, 62], [52, 76], [68, 76], [44, 90], [60, 90], [76, 90], [52, 104], [68, 104], [44, 118], [60, 118], [76, 118]].map(([x, y]) => `<path d="M${x} ${y - 7}l6 3.5v7l-6 3.5-6-3.5v-7z"/>`).join('')}</g>`
    : `<path d="M30 60c3 0 3 64 0 72" fill="none" stroke="#FFF8E1" stroke-width="4" stroke-linecap="round" opacity=".55"/>`;
  const tag = label ? '' : (shape === 'comb' ? '' : `<rect x="34" y="82" width="52" height="34" rx="4" fill="#E2C596" stroke="${S}" stroke-width="2.4"/><path d="M60 90l7 4v8l-7 4-7-4v-8z" fill="${tone}" stroke="${S}" stroke-width="2"/>`);
  return `<svg viewBox="0 0 120 150" aria-hidden="true"><g stroke="${S}" stroke-width="3" stroke-linejoin="round">
    <rect x="30" y="10" width="60" height="18" rx="4" fill="${S}"/><path d="M34 16h52" stroke="#6B3E1F" stroke-width="2"/>
    <path d="M36 28h48v8H36z" fill="#FFF8E1"/>
    <path d="M20 50c0-8 6-14 14-14h52c8 0 14 6 14 14v76c0 8-6 14-14 14H34c-8 0-14-6-14-14z" fill="${tone}"/></g>
    ${comb}${tag}${lbl}</svg>`;
}

function logoSVG(light = false) {
  const ink = light ? '#FFF8E1' : '#3C2216';
  const bg = light ? 'transparent' : '#F7E3A1';
  return `<svg class="logo-svg" viewBox="0 0 120 120" role="img" aria-label="Лавка мёда">
    <defs><path id="lgTop${light ? 'L' : ''}" d="M22 64a38 38 0 0 1 76 0"/><path id="lgBot${light ? 'L' : ''}" d="M20 70a40 40 0 0 0 80 0"/></defs>
    <circle cx="60" cy="60" r="57" fill="${bg}" stroke="${ink}" stroke-width="3"/>
    <text font-family="Unbounded, sans-serif" font-size="15" font-weight="700" fill="${ink}" text-anchor="middle"><textPath href="#lgTop${light ? 'L' : ''}" startOffset="50%">Лавка</textPath></text>
    <text font-family="Unbounded, sans-serif" font-size="15" font-weight="700" fill="${ink}" text-anchor="middle"><textPath href="#lgBot${light ? 'L' : ''}" startOffset="50%">Мёда</textPath></text>
    <g stroke="${ink}" stroke-linecap="round" fill="none">
      <path d="M43 60 60 45l17 15" stroke-width="4.5"/><path d="M55 41l10 7M65 41l-10 7" stroke-width="2.5"/>
      <path d="M47 64h26M47 70h26M47 76h26" stroke-width="4"/>
    </g>
    <g stroke="${ink}" stroke-width="1.8" fill="none">
      <ellipse cx="25" cy="70" rx="5" ry="8" transform="rotate(-25 25 70)"/><path d="M20 68l9 -3M21 73l8 -3"/><ellipse cx="22" cy="58" rx="4" ry="2.5"/>
      <ellipse cx="95" cy="70" rx="5" ry="8" transform="rotate(25 95 70)"/><path d="M100 68l-9 -3M99 73l-8 -3"/><ellipse cx="98" cy="58" rx="4" ry="2.5"/>
    </g></svg>`;
}

/* Картинка с запасным рисунком: если файла нет — рисуем банку */
function picture(src, alt, fallbackHTML, { eager = false, cls = '' } = {}) {
  const wrap = document.createElement('span');
  wrap.className = 'pic ' + cls;
  wrap.style.display = 'contents';
  const img = new Image();
  img.alt = alt;
  img.decoding = 'async';
  if (!eager) img.loading = 'lazy';
  img.width = 400; img.height = 500;
  img.onerror = () => { wrap.innerHTML = fallbackHTML; };
  img.src = src;
  wrap.appendChild(img);
  return wrap;
}

function variantImg(p, vi) { return (p.variants[vi] && p.variants[vi].img) || p.img; }
function minPrice(p) { return Math.min(...p.variants.map((v) => v.price)); }
function hasFrom(p) { return p.variants.length > 1 || p.variants.some((v) => v.from); }
function hexHTML(price, from, lg = false) {
  return `<div class="hex${lg ? ' hex--lg' : ''}" aria-label="${from ? 'от ' : ''}${price} сом"><div class="hex__in">${from ? '<span class="hex__from">от</span>' : ''}<span class="hex__num">${fmtNum(price)}</span><span class="hex__cur">сом</span></div></div>`;
}
function autoDesc(p) {
  if (p.desc) return p.desc;
  const v = p.variants;
  if (v.length === 1) return `Фасовка ${v[0].label}.`;
  return `${v.length} вида фасовки: от ${v[0].label} до ${v[v.length - 1].label}.`.replace('5 вида', '5 видов').replace('6 вида', '6 видов').replace('7 вида', '7 видов');
}

/* ---------- аналитика и метки ---------- */
function track(name, params = {}) {
  try {
    if (window.gtag) window.gtag('event', name, params);
    if (window.ym && CONFIG.YM_ID) window.ym(CONFIG.YM_ID, 'reachGoal', name, params);
    if (window.fbq) window.fbq('trackCustom', name, params);
  } catch (e) { /* аналитика не должна ломать сайт */ }
}
function loadAnalytics() {
  if (CONFIG.GA4_ID) {
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + CONFIG.GA4_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', CONFIG.GA4_ID);
  }
  if (CONFIG.YM_ID) {
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = Date.now();
    const s = document.createElement('script'); s.async = true; s.src = 'https://mc.yandex.ru/metrika/tag.js';
    document.head.appendChild(s);
    window.ym(CONFIG.YM_ID, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true });
  }
  if (CONFIG.META_PIXEL_ID) {
    const f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
    f.queue = []; f.loaded = true; f.version = '2.0';
    const s = document.createElement('script'); s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(s);
    window.fbq('init', CONFIG.META_PIXEL_ID); window.fbq('track', 'PageView');
  }
}
function saveUTM() {
  const q = new URLSearchParams(location.search);
  const utm = {};
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach((k) => { if (q.get(k)) utm[k] = q.get(k); });
  if (Object.keys(utm).length) store.set('lavka_utm', utm);
}

/* ---------- отправка заявок ---------- */
function sendToCRM(payload) {
  if (!CONFIG.CRM_WEBHOOK) return;
  const body = JSON.stringify({
    source: 'website',
    created_at: new Date().toISOString(),
    page: location.href,
    utm: store.get('lavka_utm', {}),
    ...payload,
  });
  const ctrl = 'AbortController' in window ? new AbortController() : null;
  const t = ctrl ? setTimeout(() => ctrl.abort(), 5000) : 0;
  fetch(CONFIG.CRM_WEBHOOK, {
    method: 'POST', mode: 'no-cors', keepalive: true,
    headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body,
    signal: ctrl ? ctrl.signal : undefined,
  }).catch((e) => console.warn('CRM: заявка не отправлена', e)).finally(() => clearTimeout(t));
}
function openWhatsApp(text) {
  track('whatsapp_click');
  const w = window.open(waLink(text), '_blank', 'noopener');
  if (!w) location.href = waLink(text);
}
function doneHTML(title = 'Заявка отправлена, мы перезвоним') {
  return `<div class="done" role="status" tabindex="-1">
    <span class="ico"><svg><use href="#i-bee"/></svg></span>
    <h3>${title}</h3>
    <p>Если WhatsApp не открылся, позвоните нам: <a href="${telHref(CONFIG.PHONES[0])}">${CONFIG.PHONES[0].replace(/ /g, NB)}</a></p>
  </div>`;
}

/* ---------- проверка полей ---------- */
function phoneDigits(v) { return v.replace(/\D/g, '').replace(/^996/, ''); }
function maskPhone(input) {
  input.addEventListener('focus', () => { if (!input.value) input.value = '+996 '; });
  input.addEventListener('blur', () => { if (input.value.trim() === '+996') input.value = ''; });
  input.addEventListener('input', () => {
    let d = input.value.replace(/\D/g, '');
    if (d.startsWith('996')) d = d.slice(3); else if (d.startsWith('0')) d = d.slice(1);
    d = d.slice(0, 9);
    const parts = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 9)].filter(Boolean);
    input.value = '+996 ' + parts.join(' ');
  });
}
function validate(form) {
  let ok = true;
  let first = null;
  $$('[required]', form).forEach((el) => {
    const field = el.closest('.field');
    let valid = el.value.trim().length > 1;
    if (el.hasAttribute('data-phone')) valid = phoneDigits(el.value).length === 9;
    field.classList.toggle('is-invalid', !valid);
    const err = $('.field__err', field);
    if (err) err.hidden = valid;
    el.setAttribute('aria-invalid', String(!valid));
    if (!valid && !first) first = el;
    if (!valid) ok = false;
  });
  if (first) first.focus();
  return ok;
}
function clearErrorOnInput(form) {
  form.addEventListener('input', (e) => {
    const field = e.target.closest('.field.is-invalid');
    if (field) { field.classList.remove('is-invalid'); const err = $('.field__err', field); if (err) err.hidden = true; }
  });
}
function isBot(form) { const hp = $('.hp', form); return hp && hp.value; }

/* =========================================================
   Каталог
   ========================================================= */
const selectedVariant = {}; // id -> индекс фасовки

function cardHTMLShell(p, feature = false) {
  const el = document.createElement('article');
  el.className = 'card' + (feature ? ' card--feature' : '');
  el.id = 'p-' + p.id;
  return el;
}

function renderCard(p, feature = false) {
  const vi = selectedVariant[p.id] ?? 0;
  const v = p.variants[vi];
  const el = cardHTMLShell(p, feature);
  const plate = document.createElement('div');
  plate.className = 'card__plate';
  plate.appendChild(picture(variantImg(p, vi), `${p.name}, ${v.label}`, art(p.shape, p.tone)));
  if (p.badge) plate.insertAdjacentHTML('beforeend', `<span class="badge">${esc(p.badge)}</span>`);
  const link = document.createElement('a');
  link.className = 'card__link';
  link.href = productUrl(p);
  link.setAttribute('aria-label', `${p.name} — подробнее`);
  link.appendChild(plate);
  el.appendChild(link);
  el.insertAdjacentHTML('beforeend', `
    <h3 class="card__name"><a href="${productUrl(p)}">${esc(p.name)}</a></h3>
    <p class="card__desc">${esc(autoDesc(p))}</p>
    ${p.variants.length > 1 ? `<div class="variants" role="group" aria-label="Фасовка">${p.variants.map((x, i) =>
      `<button type="button" class="variant" aria-pressed="${i === vi}" data-v="${i}">${esc(x.label)}</button>`).join('')}</div>` : ''}
    <div class="card__buy">
      ${hexHTML(v.price, v.from, feature)}
      <button type="button" class="btn btn--green" data-add="${p.id}">В корзину</button>
    </div>
    <a class="card__ask" href="${waLink(`Здравствуйте! Хочу узнать про «${p.name}», ${v.label}.`)}" target="_blank" rel="noopener" data-ask>Спросить в WhatsApp</a>`);

  el.addEventListener('click', (e) => {
    const vb = e.target.closest('[data-v]');
    if (vb) {
      selectedVariant[p.id] = +vb.dataset.v;
      const fresh = renderCard(p, feature);
      el.replaceWith(fresh);
      $(`[data-v="${vb.dataset.v}"]`, fresh).focus();
      return;
    }
    if (e.target.closest('[data-add]')) addToCart(p.id, selectedVariant[p.id] ?? 0);
    if (e.target.closest('[data-ask]')) track('whatsapp_click', { item: p.id });
  });
  return el;
}

let currentCat = 'honey';
function renderCatalog(cat = currentCat) {
  currentCat = cat;
  const panel = $('#panel');
  panel.innerHTML = '';
  PRODUCTS.filter((p) => p.cat === cat).forEach((p) => panel.appendChild(renderCard(p)));
  panel.setAttribute('aria-labelledby', 'tab-' + cat);
}
function initTabs() {
  const tabs = $$('#catalogTabs [role=tab]');
  const select = (tab, focus) => {
    tabs.forEach((t) => { const on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    if (focus) tab.focus();
    renderCatalog(tab.dataset.cat);
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      let j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') j = 0;
      if (e.key === 'End') j = tabs.length - 1;
      if (j !== null) { e.preventDefault(); select(tabs[j], true); }
    });
  });
  return select;
}

function renderGifts() {
  const grid = $('#giftsGrid');
  PRODUCTS.filter((p) => p.cat === 'gift').forEach((p, i) => grid.appendChild(renderCard(p, i === 0)));
}

/* ---------- полка ---------- */
function renderShelf(selectTab) {
  const ul = $('#shelfJars');
  SHELF.forEach(([id, vi = 0], i) => {
    const p = byId(id);
    if (!p) return;
    const li = document.createElement('li');
    li.style.display = 'contents';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'jar';
    btn.style.setProperty('--i', i);
    btn.setAttribute('aria-label', `${p.name}, от ${minPrice(p)} сом — показать в каталоге`);
    const pic = document.createElement('span');
    pic.className = 'jar__pic';
    pic.appendChild(picture(variantImg(p, vi), '', art(p.shape, p.tone), { eager: true }));
    btn.appendChild(pic);
    btn.insertAdjacentHTML('beforeend', `<span class="jar__tag" aria-hidden="true"><b>${esc(p.short || p.name)}</b>${hasFrom(p) ? 'от ' : ''}${fmt(minPrice(p))}</span>`);
    btn.addEventListener('click', () => {
      const tab = $(`#catalogTabs [data-cat="${p.cat}"]`);
      if (tab) selectTab(tab);
      const card = $('#p-' + p.id);
      if (!card) return;
      card.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
      card.classList.add('is-flash');
      setTimeout(() => card.classList.remove('is-flash'), 1600);
      const add = $('[data-add]', card);
      if (add) setTimeout(() => add.focus({ preventScroll: true }), 500);
    });
    li.appendChild(btn);
    ul.appendChild(li);
  });
}

/* =========================================================
   Корзина
   ========================================================= */
let cart = store.get('lavka_cart_v1', []).filter((it) => byId(it.id) && byId(it.id).variants[it.vi]);
const saveCart = () => store.set('lavka_cart_v1', cart);
const lineOf = (it) => { const p = byId(it.id); const v = p.variants[it.vi]; return { p, v, sum: v.price * it.qty }; };
const cartTotals = () => cart.reduce((a, it) => { const l = lineOf(it); a.sum += l.sum; a.from = a.from || !!l.v.from; a.qty += it.qty; return a; }, { sum: 0, from: false, qty: 0 });

function addToCart(id, vi, qty = 1) {
  const it = cart.find((x) => x.id === id && x.vi === vi);
  if (it) it.qty += qty; else cart.push({ id, vi, qty });
  saveCart(); updateCount(true); renderCart();
  const p = byId(id);
  toast(`Добавлено: ${p.name}, ${p.variants[vi].label}${qty > 1 ? ' × ' + qty : ''}`);
  track('add_to_cart', { item: id, variant: p.variants[vi].label, price: p.variants[vi].price });
}
function updateCount(bump = false) {
  const n = cartTotals().qty;
  $$('[data-cart-count]').forEach((el) => {
    el.textContent = n; el.hidden = n === 0;
    if (bump) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  });
  $$('[data-open-cart]').forEach((b) => b.setAttribute('aria-label', n ? `Открыть корзину, товаров: ${n}` : 'Открыть корзину'));
}

function renderCart() {
  const body = $('#cartBody');
  if (!cart.length) {
    body.innerHTML = `<div class="cart-empty"><span class="ico"><svg><use href="#i-cart-ico"/></svg></span>
      <h3>Корзина пока пустая</h3><p>Выберите мёд и фасовку в каталоге.</p>
      <a class="btn btn--green" href="#catalog" data-close-cart>Выбрать мёд</a></div>`;
    return;
  }
  const t = cartTotals();
  const keepForm = $('#checkout', body);
  const saved = keepForm ? Object.fromEntries(new FormData(keepForm)) : store.get('lavka_checkout', {});
  body.innerHTML = `
    <ul>${cart.map((it, i) => { const { p, v, sum } = lineOf(it); return `
      <li class="ci">
        <div class="ci__pic" data-pic="${i}"></div>
        <div>
          <p class="ci__name">${esc(p.name)}</p>
          <p class="ci__var">${esc(v.label)} · ${v.from ? 'от ' : ''}${fmt(v.price)}</p>
          <div class="ci__qty">
            <button type="button" data-q="${i}" data-d="-1" aria-label="Меньше: ${esc(p.name)}">−</button>
            <span aria-label="Количество">${it.qty}</span>
            <button type="button" data-q="${i}" data-d="1" aria-label="Больше: ${esc(p.name)}">+</button>
          </div>
        </div>
        <div class="ci__right"><p class="ci__sum">${v.from ? 'от ' : ''}${fmt(sum)}</p><button type="button" class="ci__del" data-del="${i}">Удалить</button></div>
      </li>`; }).join('')}</ul>
    <div class="cart-total"><span>Итого</span><b>${t.from ? 'от ' : ''}${fmt(t.sum)}</b></div>
    ${t.from ? '<p class="cart-total__note">Точную сумму подтвердим при заказе.</p>' : ''}
    <ul class="cart-perks">
      <li><svg class="u"><use href="#u-check"/></svg>Бесплатная доставка по городу</li>
      <li><svg class="u"><use href="#u-check"/></svg>Наличный и безналичный расчёт</li>
      <li><svg class="u"><use href="#u-check"/></svg>Обмен и возврат</li>
    </ul>
    <form class="checkout" id="checkout" novalidate>
      <h3>Оформление</h3>
      <div class="field"><label for="cName">Имя</label><input id="cName" name="name" autocomplete="name" required><p class="field__err" hidden>Как к вам обращаться?</p></div>
      <div class="field"><label for="cPhone">Телефон</label><input id="cPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+996 ___ ___ ___" required data-phone><p class="field__err" hidden>Укажите телефон, чтобы мы могли перезвонить.</p></div>
      <div class="field"><label for="cAddr">Адрес доставки</label><input id="cAddr" name="address" autocomplete="street-address" placeholder="Улица, дом, квартира"></div>
      <div class="field"><label for="cCom">Комментарий</label><textarea id="cCom" name="comment" rows="2" placeholder="Удобное время, ориентир"></textarea></div>
      <input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button class="btn btn--green btn--block btn--lg" type="submit"><svg class="u" aria-hidden="true"><use href="#u-wa"/></svg>Заказать в WhatsApp</button>
    </form>`;
  cart.forEach((it, i) => {
    const { p } = lineOf(it);
    $(`[data-pic="${i}"]`, body).appendChild(picture(variantImg(p, it.vi), '', art(p.shape, p.tone)));
  });
  const form = $('#checkout', body);
  ['name', 'phone', 'address', 'comment'].forEach((k) => { if (saved[k]) form.elements[k].value = saved[k]; });
  maskPhone(form.elements.phone);
  clearErrorOnInput(form);
  form.addEventListener('input', () => store.set('lavka_checkout', Object.fromEntries(new FormData(form))));
  form.addEventListener('submit', submitOrder);
}

function submitOrder(e) {
  e.preventDefault();
  const form = e.currentTarget;
  if (isBot(form) || !validate(form)) return;
  const d = Object.fromEntries(new FormData(form));
  const t = cartTotals();
  const lines = cart.map((it, i) => { const { p, v, sum } = lineOf(it); return `${i + 1}. ${p.name}, ${v.label} × ${it.qty} — ${v.from ? 'от ' : ''}${fmt(sum)}`; });
  const text = ['Здравствуйте! Хочу заказать:', ...lines, `Итого: ${t.from ? 'от ' : ''}${fmt(t.sum)}`, '',
    `Имя: ${d.name}`, `Телефон: ${d.phone}`, d.address && `Адрес: ${d.address}`, d.comment && `Комментарий: ${d.comment}`]
    .filter((x) => x !== undefined && x !== '' || x === '').filter((x, i, a) => !(x === '' && a[i - 1] === '')).join('\n').replace(/ /g, ' ');
  openWhatsApp(text);
  sendToCRM({
    type: 'order', name: d.name, phone: d.phone, address: d.address || '', comment: d.comment || '',
    items: cart.map((it) => { const { p, v } = lineOf(it); return { id: p.id, name: p.name, variant: v.label, qty: it.qty, price: v.price, price_from: !!v.from }; }),
    bonbon: null, b2b: null, total: t.sum, total_is_from: t.from,
  });
  track('lead_submit', { type: 'order', value: t.sum });
  cart = []; saveCart(); updateCount(); store.set('lavka_checkout', {});
  $('#cartBody').innerHTML = doneHTML();
  $('#cartBody .done').focus();
}

/* открытие/закрытие корзины */
let lastFocus = null;
function openCart() {
  lastFocus = document.activeElement;
  renderCart();
  const d = $('#cart'), o = $('#overlay');
  d.hidden = false; o.hidden = false;
  requestAnimationFrame(() => d.classList.add('is-open'));
  document.body.classList.add('cart-open');
  document.body.style.overflow = 'hidden';
  $('[data-close-cart]', d).focus();
  if (cart.length) track('begin_checkout', { value: cartTotals().sum });
}
function closeCart() {
  const d = $('#cart'), o = $('#overlay');
  d.classList.remove('is-open'); o.hidden = true;
  document.body.classList.remove('cart-open');
  document.body.style.overflow = '';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(() => { d.hidden = true; }, reduce ? 0 : 280);
  if (lastFocus) lastFocus.focus();
}
function initCart() {
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-cart]')) { e.preventDefault(); openCart(); }
    const close = e.target.closest('[data-close-cart]');
    if (close) { if (close.tagName !== 'A') e.preventDefault(); closeCart(); }
    const q = e.target.closest('[data-q]');
    if (q) {
      const it = cart[+q.dataset.q];
      it.qty += +q.dataset.d;
      if (it.qty < 1) cart.splice(+q.dataset.q, 1);
      saveCart(); updateCount(); renderCart();
      const again = $(`[data-q="${q.dataset.q}"][data-d="${q.dataset.d}"]`);
      (again || $('[data-close-cart]')).focus();
    }
    const del = e.target.closest('[data-del]');
    if (del) { cart.splice(+del.dataset.del, 1); saveCart(); updateCount(); renderCart(); $('[data-close-cart]').focus(); }
  });
  $('#overlay').addEventListener('click', closeCart);
  document.addEventListener('keydown', (e) => {
    const d = $('#cart');
    if (d.hidden) return;
    if (e.key === 'Escape') closeCart();
    if (e.key === 'Tab') { // фокус остаётся в корзине
      const f = $$('a[href], button:not([disabled]), input:not(.hp), textarea, [tabindex="0"]', d).filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  updateCount();
}

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.innerHTML = `<span>${esc(msg)}</span><button type="button" data-open-cart>Оформить</button>`;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 3500);
}

/* =========================================================
   Калькулятор бонбоньерок
   ========================================================= */
const calc = { vol: 2, qty: 50, extras: new Set() };

function initCalc() {
  const vols = $('#volumes');
  const maxG = Math.max(...BONBON.volumes.map((v) => v.g));
  BONBON.volumes.forEach((v, i) => {
    const h = Math.round(46 + (v.g / maxG) * 70);
    const lab = document.createElement('label');
    lab.className = 'vol';
    lab.innerHTML = `<input type="radio" name="vol" value="${i}" ${i === calc.vol ? 'checked' : ''}>
      <span class="vol__box"><span class="vol__pic" style="height:${h}px"></span><span class="vol__g">${v.g} г</span><span class="vol__p">${fmt(v.price)}</span></span>`;
    $('.vol__pic', lab).innerHTML = art('bonbon', ['#F4DE9A', '#F6D272', '#F2B421', '#E8A626', '#E39A1C'][i]);
    vols.appendChild(lab);
  });
  vols.addEventListener('change', (e) => { calc.vol = +e.target.value; updateCalc(); });

  $('#kind').innerHTML = BONBON.kinds.map((k) => `<option>${esc(k)}</option>`).join('');

  const ex = $('#extras');
  BONBON.extras.forEach((x) => {
    ex.insertAdjacentHTML('beforeend', `<label class="extra"><input type="checkbox" value="${x.id}"><span class="extra__box"><b>${esc(x.name)}</b><span>+${fmt(x.price)} за шт.</span></span></label>`);
  });
  ex.addEventListener('change', (e) => { e.target.checked ? calc.extras.add(e.target.value) : calc.extras.delete(e.target.value); updateCalc(); });

  const qi = $('#qtyInput'), qr = $('#qtyRange'), warn = $('#qtyWarn');
  qi.max = BONBON.max; qi.min = BONBON.min; qr.min = BONBON.min;
  const setQty = (n, fromInput = false) => {
    n = Math.round(Number(n) || 0);
    warn.hidden = true;
    if (n < BONBON.min) { if (!fromInput) { n = BONBON.min; } else { return; } }
    n = Math.min(n, BONBON.max);
    calc.qty = n;
    if (!fromInput) qi.value = n;
    qr.value = Math.min(n, +qr.max);
    updateCalc();
  };
  qr.addEventListener('input', () => setQty(qr.value));
  qi.addEventListener('input', () => setQty(qi.value, true));
  qi.addEventListener('change', () => {
    const n = Math.round(Number(qi.value) || 0);
    if (n < BONBON.min) { warn.hidden = false; qi.value = BONBON.min; calc.qty = BONBON.min; qr.value = BONBON.min; updateCalc(); }
    else setQty(n);
  });
  $$('[data-qty-step]').forEach((b) => b.addEventListener('click', () => setQty(calc.qty + +b.dataset.qtyStep)));

  const date = $('#bDate');
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  date.min = iso(today);
  date.addEventListener('change', () => {
    const d = new Date(date.value + 'T00:00');
    const days = Math.round((d - today) / 864e5);
    $('#dateWarn').hidden = !(date.value && days >= 0 && days < 7);
  });

  const form = $('#calc');
  $$('[data-phone]', form).forEach(maskPhone);
  clearErrorOnInput(form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (isBot(form) || !validate(form)) return;
    const r = calcResult();
    const d = Object.fromEntries(new FormData(form));
    const ex = r.extras.map((x) => x.name.toLowerCase());
    const text = [
      'Здравствуйте! Хочу заказать бонбоньерки:',
      `Объём: ${r.v.g} г`, `Мёд: ${d.kind}`, `Количество: ${r.qty} шт.`,
      `Дополнительно: ${ex.length ? ex.join(', ') : 'нет'}`,
      `Итого: ${fmt(r.total)} (${fmt(r.per)} за штуку)`,
      d.date ? `Дата праздника: ${d.date.split('-').reverse().join('.')}` : null, '',
      `Имя: ${d.name}`, `Телефон: ${d.phone}`,
    ].filter((x) => x !== null).join('\n').replace(/ /g, ' ');
    openWhatsApp(text);
    sendToCRM({
      type: 'bonbon', name: d.name, phone: d.phone, address: '', comment: '', items: [],
      bonbon: { volume_g: r.v.g, kind: d.kind, qty: r.qty, extras: r.extras.map((x) => x.name), date: d.date || '', price_per_item: r.per },
      b2b: null, total: r.total, total_is_from: false,
    });
    track('lead_submit', { type: 'bonbon', value: r.total });
    $('.summary').innerHTML = doneHTML();
    $('.summary .done').focus();
  });

  updateCalc();
}
function calcResult() {
  const v = BONBON.volumes[calc.vol];
  const extras = BONBON.extras.filter((x) => calc.extras.has(x.id));
  const per = v.price + extras.reduce((a, x) => a + x.price, 0);
  return { v, extras, per, qty: calc.qty, total: per * calc.qty };
}
let calcTracked = false;
function updateCalc() {
  const r = calcResult();
  if (!$('#calcTotal')) return;
  $('#calcTotal').textContent = fmt(r.total);
  $('#calcPer').textContent = `${fmt(r.per)} за штуку × ${fmtNum(r.qty)} шт.`;
  $('#calcLines').innerHTML = [
    `<li><span>Баночка ${r.v.g} г с мёдом</span><span>${fmt(r.v.price)}</span></li>`,
    ...r.extras.map((x) => `<li><span>${esc(x.name)}</span><span>+${fmt(x.price)}</span></li>`),
  ].join('');
  if (calcTracked) track('bonbon_calculate', { total: r.total });
  calcTracked = true;
}

function initWorks() {
  const grid = $('#worksGrid');
  grid.innerHTML = BONBON.works.map((src, i) =>
    `<li><button type="button" data-lightbox="works" data-src="${src}" aria-label="Открыть фото работы ${i + 1}"><img src="${src}" alt="Бонбоньерки с мёдом" width="400" height="400" loading="lazy"></button></li>`).join('');
  $$('img', grid).forEach((img) => img.addEventListener('error', () => { img.closest('li').remove(); if (!grid.children.length) $('#works').hidden = true; }));

  const lb = $('#lightbox'), lbImg = $('#lbImg');
  let list = [], cur = 0;
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lightbox]');
    if (!b) return;
    list = $$(`[data-lightbox="${b.dataset.lightbox}"]`).map((x) => x.dataset.src);
    cur = list.indexOf(b.dataset.src);
    lbImg.src = b.dataset.src; lbImg.alt = $('img', b).alt;
    if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
  });
  const go = (d) => { cur = (cur + d + list.length) % list.length; lbImg.src = list[cur]; };
  $$('[data-lb]', lb).forEach((b) => b.addEventListener('click', () => go(+b.dataset.lb)));
  $('[data-lb-close]', lb).addEventListener('click', () => lb.close());
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
}

/* =========================================================
   Новогодние подарки и каталоги
   ========================================================= */
function initNewYear() {
  const li = (x) => `<li><span>${esc(x.name)}</span><b>${esc(x.price)}</b></li>`;
  $('#nyFill').innerHTML = NEW_YEAR.fill.map(li).join('');
  $('#nyPack').innerHTML = NEW_YEAR.pack.map(li).join('');
  $('#nyGallery').innerHTML = NEW_YEAR.gallery.map((src, i) =>
    `<li><button type="button" data-lightbox="ny" data-src="${src}" aria-label="Открыть фото набора ${i + 1}"><img src="${src}" alt="Новогодний подарочный набор" width="1100" height="778" loading="lazy"></button></li>`).join('');
}
function initCatalogs() {
  const word = (n) => (n % 10 === 1 && n % 100 !== 11 ? 'страница' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'страницы' : 'страниц'));
  $('#catsList').innerHTML = CATALOGS.map((c) => `
    <li class="cat">
      <a class="cat__cover" href="${c.file}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="${c.cover}" alt="" loading="lazy" width="560" height="396"></a>
      <div class="cat__body">
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.text)}</p>
        <p class="cat__meta">PDF · ${c.pages} ${word(c.pages)} · ${c.size}</p>
        <div class="cat__btns">
          <a class="btn btn--outline" href="${c.file}" target="_blank" rel="noopener" data-cat="${esc(c.title)}">Открыть</a>
          <a class="btn btn--green" href="${c.file}" download data-cat="${esc(c.title)}">Скачать</a>
        </div>
      </div>
    </li>`).join('');
  $('#catsList').addEventListener('click', (e) => { const a = e.target.closest('[data-cat]'); if (a) track('catalog_download', { catalog: a.dataset.cat }); });
}


/* =========================================================
   Магазин: shop.html и product.html
   ========================================================= */
const PRICE_RANGES = [
  { id: '', name: 'Любая цена' },
  { id: '0-200', name: 'до 200 сом', min: 0, max: 200 },
  { id: '200-500', name: '200–500 сом', min: 200, max: 500 },
  { id: '500-1000', name: '500–1000 сом', min: 500, max: 1000 },
  { id: '1000-', name: 'от 1000 сом', min: 1000, max: Infinity },
];
const SORTS = [
  { id: '', name: 'Сначала популярные' },
  { id: 'cheap', name: 'Сначала дешевле' },
  { id: 'dear', name: 'Сначала дороже' },
  { id: 'name', name: 'По названию' },
];
const plural = (n, a, b, c) => (n % 10 === 1 && n % 100 !== 11 ? a : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? b : c));

function initShop() {
  const params = new URLSearchParams(location.search);
  const state = {
    cat: catOf(params.get('cat')) ? params.get('cat') : '',
    price: PRICE_RANGES.some((r) => r.id === params.get('price')) ? params.get('price') : '',
    sort: SORTS.some((r) => r.id === params.get('sort')) ? params.get('sort') : '',
    q: params.get('q') || '',
  };

  // боковое меню
  const count = (cat) => PRODUCTS.filter((p) => !cat || p.cat === cat).length;
  $('#shopCats').innerHTML = [{ id: '', name: 'Все товары', icon: 'i-store' }, ...CATS].map((c) => `
    <li><a href="shop.html${c.id ? '?cat=' + c.id : ''}" data-cat="${c.id}">
      <span class="ico ico--sm"><svg><use href="#${c.icon}"/></svg></span><span>${esc(c.name)}</span><small>${count(c.id)}</small></a></li>`).join('');
  $('#shopPrice').innerHTML = PRICE_RANGES.map((r) => `
    <label class="radio"><input type="radio" name="price" value="${r.id}"><span>${esc(r.name)}</span></label>`).join('');
  $('#shopSort').innerHTML = SORTS.map((r) => `<option value="${r.id}">${esc(r.name)}</option>`).join('');

  const grid = $('#shopGrid');
  function apply(push) {
    const cat = catOf(state.cat);
    const range = PRICE_RANGES.find((r) => r.id === state.price);
    const q = state.q.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => !state.cat || p.cat === state.cat);
    if (range && range.id) list = list.filter((p) => p.variants.some((v) => v.price >= range.min && v.price < range.max));
    if (q) list = list.filter((p) => (p.name + ' ' + (p.desc || '')).toLowerCase().includes(q));
    if (state.sort === 'cheap') list = [...list].sort((a, b) => minPrice(a) - minPrice(b));
    if (state.sort === 'dear') list = [...list].sort((a, b) => minPrice(b) - minPrice(a));
    if (state.sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'ru'));

    const title = cat ? cat.name : 'Все товары';
    $('#shopTitle').textContent = title;
    $('#crumbCat').textContent = title;
    document.title = `${title} — купить в Бишкеке | Лавка мёда`;
    $('#shopCount').textContent = `${list.length} ${plural(list.length, 'товар', 'товара', 'товаров')}`;
    $('#shopText').textContent = cat ? cat.text : 'Весь ассортимент Лавки мёда: натуральный мёд, мёд с добавками, мёд в сотах, пчелопродукция и подарочные наборы. Бесплатная доставка по Бишкеку.';
    $$('#shopCats a').forEach((a) => a.setAttribute('aria-current', a.dataset.cat === state.cat ? 'page' : 'false'));
    $$('#shopPrice input').forEach((i) => { i.checked = i.value === state.price; });
    $('#shopSort').value = state.sort;
    $('#shopSearch').value = state.q;
    $('#shopReset').hidden = !(state.price || state.q);

    grid.innerHTML = '';
    list.forEach((p) => grid.appendChild(renderCard(p)));
    $('#shopEmpty').hidden = list.length > 0;

    const u = new URLSearchParams();
    Object.entries(state).forEach(([k, v]) => { if (v) u.set(k, v); });
    const url = 'shop.html' + (u.toString() ? '?' + u : '');
    if (push) history.pushState(null, '', url); else history.replaceState(null, '', url);
  }

  $('#shopCats').addEventListener('click', (e) => {
    const a = e.target.closest('a[data-cat]');
    if (!a) return;
    e.preventDefault();
    state.cat = a.dataset.cat;
    apply(true);
    if (innerWidth < 900) $('#shopMain').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('#shopPrice').addEventListener('change', (e) => { state.price = e.target.value; apply(); });
  $('#shopSort').addEventListener('change', (e) => { state.sort = e.target.value; apply(); });
  let t;
  $('#shopSearch').addEventListener('input', (e) => { clearTimeout(t); t = setTimeout(() => { state.q = e.target.value; if (state.q.trim()) state.cat = ''; apply(); }, 200); });
  $('#shopSearchForm').addEventListener('submit', (e) => e.preventDefault());
  $$('[data-shop-reset]').forEach((b) => b.addEventListener('click', () => { state.price = ''; state.q = ''; apply(); }));
  window.addEventListener('popstate', () => {
    const p = new URLSearchParams(location.search);
    state.cat = catOf(p.get('cat')) ? p.get('cat') : '';
    apply();
  });
  apply();
}

function initProduct() {
  const root = $('#product');
  const p = byId(new URLSearchParams(location.search).get('id'));
  if (!p) {
    root.innerHTML = `<div class="pp-missing"><h1>Товар не найден</h1><p>Возможно, ссылка устарела.</p><a class="btn btn--green btn--lg" href="shop.html">Перейти в магазин</a></div>`;
    return;
  }
  const cat = catOf(p.cat);
  document.title = `${p.name} — купить в Бишкеке | Лавка мёда`;
  const md = $('meta[name="description"]');
  if (md) md.content = `${p.name}: ${p.variants.map((v) => v.label).join(', ')}. Цена от ${minPrice(p)} сом. Бесплатная доставка по Бишкеку.`;
  $('#crumbCat').textContent = cat.name;
  $('#crumbCat').href = 'shop.html?cat=' + cat.id;
  $('#crumbName').textContent = p.name;

  const st = { vi: 0, qty: 1 };
  const imgs = [...new Set([p.img, ...p.variants.map((v) => v.img).filter(Boolean)])];

  root.innerHTML = `
    <div class="pp">
      <div class="pp__gallery">
        <div class="pp__plate" id="ppPlate"></div>
        ${imgs.length > 1 ? `<div class="pp__thumbs" id="ppThumbs">${imgs.map((src, i) => `<button type="button" data-img="${src}" aria-label="Фото ${i + 1}"><img src="${src}" alt="" loading="lazy" width="80" height="80"></button>`).join('')}</div>` : ''}
      </div>
      <div class="pp__info">
        <p class="kicker">${esc(cat.name)}</p>
        <h1 class="pp__title">${esc(p.name)}</h1>
        <p class="pp__desc">${esc(autoDesc(p))}</p>
        ${p.variants.length > 1 ? `<p class="pp__label">Фасовка</p><div class="variants" role="group" aria-label="Фасовка" id="ppVariants">${p.variants.map((v, i) => `<button type="button" class="variant" data-v="${i}">${esc(v.label)}</button>`).join('')}</div>` : `<p class="pp__label">Фасовка: <b>${esc(p.variants[0].label)}</b></p>`}
        <div class="pp__buy">
          <div id="ppPrice"></div>
          <div class="qty" aria-label="Количество">
            <button type="button" data-step="-1" aria-label="Меньше">−</button>
            <input id="ppQty" type="number" min="1" max="999" value="1" inputmode="numeric" aria-label="Количество">
            <button type="button" data-step="1" aria-label="Больше">+</button>
          </div>
        </div>
        <p class="pp__sum" id="ppSum"></p>
        <div class="pp__btns">
          <button type="button" class="btn btn--green btn--lg" id="ppAdd"><svg class="u" aria-hidden="true"><use href="#u-cart"/></svg>В корзину</button>
          <a class="btn btn--outline btn--lg" id="ppOne" href="#" target="_blank" rel="noopener"><svg class="u" aria-hidden="true"><use href="#u-wa"/></svg>Купить в 1 клик</a>
        </div>
        <ul class="pp__perks">
          <li><span class="ico ico--sm"><svg><use href="#i-truck"/></svg></span>Бесплатная доставка по&nbsp;Бишкеку</li>
          <li><span class="ico ico--sm"><svg><use href="#i-cash"/></svg></span>Наличный и&nbsp;безналичный расчёт</li>
          <li><span class="ico ico--sm"><svg><use href="#i-return"/></svg></span>Обмен и&nbsp;возврат</li>
          <li><span class="ico ico--sm"><svg><use href="#i-cert"/></svg></span>Продукция сертифицирована</li>
        </ul>
      </div>
    </div>
    <div class="pp__more">
      <section>
        <h2>Фасовка и&nbsp;цены</h2>
        <table class="ptable"><thead><tr><th>Фасовка</th><th>Цена</th></tr></thead>
          <tbody>${p.variants.map((v) => `<tr><td>${esc(v.label)}</td><td>${v.from ? 'от ' : ''}${fmt(v.price)}</td></tr>`).join('')}</tbody></table>
        ${p.variants.some((v) => v.from) ? '<p class="catalog__note">Цены с&nbsp;пометкой «от» подтвердим при заказе.</p>' : ''}
      </section>
      <section>
        <h2>Доставка и&nbsp;оплата</h2>
        <p>Доставляем бесплатно по&nbsp;Бишкеку. Заявки принимаем круглосуточно, работаем 6&nbsp;дней в&nbsp;неделю. Можно забрать самим: ${esc(CONFIG.ADDRESS)}.</p>
        <p>Оплата наличными или безналичным переводом. Для кафе, ресторанов и&nbsp;магазинов — <a href="index.html#business">оптовые цены</a>.</p>
      </section>
    </div>`;

  const plate = $('#ppPlate');
  const show = (src) => {
    plate.innerHTML = '';
    plate.appendChild(picture(src, p.name, art(p.shape, p.tone), { eager: true }));
    $$('#ppThumbs button').forEach((b) => b.setAttribute('aria-current', b.dataset.img === src));
  };
  function update(changeImg) {
    const v = p.variants[st.vi];
    $$('#ppVariants .variant').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.v === st.vi));
    $('#ppPrice').innerHTML = hexHTML(v.price, v.from, true);
    $('#ppQty').value = st.qty;
    $('#ppSum').textContent = st.qty > 1 ? `${st.qty} × ${fmt(v.price)} = ${v.from ? 'от ' : ''}${fmt(v.price * st.qty)}` : '';
    $('#ppOne').href = waLink(`Здравствуйте! Хочу купить: ${p.name}, ${v.label} × ${st.qty} — ${v.from ? 'от ' : ''}${fmt(v.price * st.qty)}.`);
    if (changeImg) show(variantImg(p, st.vi));
  }
  root.addEventListener('click', (e) => {
    const vb = e.target.closest('[data-v]');
    if (vb) { st.vi = +vb.dataset.v; update(true); }
    const qb = e.target.closest('[data-step]');
    if (qb) { st.qty = Math.min(999, Math.max(1, st.qty + +qb.dataset.step)); update(); }
    const tb = e.target.closest('[data-img]');
    if (tb) show(tb.dataset.img);
  });
  $('#ppQty').addEventListener('change', (e) => { st.qty = Math.min(999, Math.max(1, parseInt(e.target.value, 10) || 1)); update(); });
  $('#ppAdd').addEventListener('click', () => addToCart(p.id, st.vi, st.qty));
  $('#ppOne').addEventListener('click', () => track('one_click', { item: p.id }));
  update(true);

  // похожие товары
  const rel = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id);
  const more = (rel.length >= 4 ? rel : [...rel, ...PRODUCTS.filter((x) => x.cat !== p.cat && x.cat !== 'gift')]).slice(0, 4);
  const rg = $('#related');
  more.forEach((x) => rg.appendChild(renderCard(x)));
  track('view_item', { item: p.id });
}

/* =========================================================
   Для бизнеса
   ========================================================= */
function initB2B() {
  $('#b2bRows').innerHTML = B2B.map((r) => `<tr><td>${esc(r.name)}</td><td>${fmt(r.kg)}</td><td>${fmt(r.stick)}</td></tr>`).join('');
  const form = $('#b2bForm');
  $$('[data-phone]', form).forEach(maskPhone);
  clearErrorOnInput(form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (isBot(form) || !validate(form)) return;
    const fd = new FormData(form);
    const d = Object.fromEntries(fd);
    const want = fd.getAll('want');
    const text = [
      'Здравствуйте! Заявка от заведения.',
      `Заведение: ${d.org}`, want.length ? `Интересует: ${want.join(', ').toLowerCase()}` : null,
      d.volume ? `Объём в месяц: ${d.volume}` : null, d.comment ? `Комментарий: ${d.comment}` : null, '',
      `Имя: ${d.name}`, `Телефон: ${d.phone}`,
    ].filter((x) => x !== null).join('\n');
    openWhatsApp(text);
    sendToCRM({
      type: 'b2b', name: d.name, phone: d.phone, address: '', comment: d.comment || '', items: [], bonbon: null,
      b2b: { org: d.org, wants: want, volume: d.volume || '' }, total: 0, total_is_from: false,
    });
    track('lead_submit', { type: 'b2b' });
    form.innerHTML = doneHTML();
    $('.done', form).focus();
  });
}

/* =========================================================
   Общие мелочи
   ========================================================= */
function initContacts() {
  $$('.js-tel, .js-tel-plain').forEach((a) => {
    const p = CONFIG.PHONES[+a.dataset.phone || 0];
    a.href = telHref(p);
    if (a.classList.contains('js-tel')) a.textContent = p.replace(/ /g, NB);
    a.addEventListener('click', () => track('phone_click'));
  });
  $$('.js-mail').forEach((a) => { a.href = 'mailto:' + CONFIG.EMAIL; a.textContent = CONFIG.EMAIL; });
  $$('.js-wa').forEach((a) => {
    a.href = waLink(a.dataset.waText || 'Здравствуйте!');
    a.target = '_blank'; a.rel = 'noopener';
    a.addEventListener('click', () => track('whatsapp_click'));
  });
  $$('.js-insta').forEach((a) => { if (CONFIG.INSTAGRAM) { a.href = CONFIG.INSTAGRAM; a.hidden = false; } });
  const q = encodeURIComponent('Бишкек, ' + CONFIG.ADDRESS.replace(/^г\.\s*Бишкек,\s*/, ''));
  if ($('#map2gis')) $('#map2gis').href = 'https://2gis.kg/bishkek/search/' + q;
  if ($('#mapGoogle')) $('#mapGoogle').href = 'https://www.google.com/maps/search/?api=1&query=' + q;
  $('#year').textContent = new Date().getFullYear();

  if (STORES.length && $('#stores')) {
    $('#stores').hidden = false;
    $('#storesList').innerHTML = STORES.map((s) => `<li><b>${esc(s.name)}</b><br>${esc(s.address)} · <a href="https://2gis.kg/bishkek/search/${encodeURIComponent(s.address)}" target="_blank" rel="noopener">на карте</a></li>`).join('');
  }
}

/* статичные картинки с запасным вариантом */
function initFallbacks() {
  const handle = (img) => {
    const kind = img.dataset.fallback;
    const span = document.createElement('span');
    span.style.display = 'contents';
    if (kind === 'logo') span.innerHTML = logoSVG(false);
    else if (kind === 'logo-light') span.innerHTML = logoSVG(true).replace('class="logo-svg"', 'class="logo-svg footer__logo"');
    else if (kind === 'emblem') span.innerHTML = logoSVG(false).replace('class="logo-svg"', 'class="logo-svg emblem"');
    else if (kind === 'bucket') span.innerHTML = art('bucket', '#F2B421');
    else if (kind === 'bonrow') span.innerHTML = `<svg viewBox="0 0 460 200" aria-hidden="true">${[0, 1, 2, 3].map((i) => `<g transform="translate(${18 + i * 108} ${i % 2 ? 40 : 20}) scale(1.05)">${art('bonbon', ['#F2B421', '#F4DE9A', '#E8A626', '#F6D272'][i]).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`).join('')}</svg>`;
    else { const fig = img.closest('figure'); (fig || img).remove(); return; }
    img.replaceWith(span);
  };
  $$('img[data-fallback]').forEach((img) => {
    if (img.complete && img.naturalWidth === 0) handle(img);
    else img.addEventListener('error', () => handle(img), { once: true });
  });
}

function initHeader() {
  const header = $('#header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const burger = $('#burger'), nav = $('#nav');
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    $('use', burger).setAttribute('href', open ? '#u-close' : '#u-menu');
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
}

function initMobileBar() {
  const bar = $('#mbar');
  const hero = $('.hero');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => bar.classList.toggle('is-visible', !e.isIntersecting), { rootMargin: '-120px 0px 0px 0px' }).observe(hero);
  } else bar.classList.add('is-visible');
  document.addEventListener('focusin', (e) => { if (e.target.matches('input, textarea, select')) document.body.classList.add('form-focus'); });
  document.addEventListener('focusout', () => document.body.classList.remove('form-focus'));
}

document.addEventListener('DOMContentLoaded', () => {
  saveUTM();
  loadAnalytics();
  initFallbacks();
  initContacts();
  initHeader();
  if ($('#catalogTabs')) {
    const selectTab = initTabs();
    renderCatalog('honey');
    renderShelf(selectTab);
    renderGifts();
    initCalc();
    initNewYear();
    initCatalogs();
    initWorks();
    initB2B();
  }
  if ($('#shopGrid')) initShop();
  if ($('#product')) initProduct();
  initCart();
  initMobileBar();
});
