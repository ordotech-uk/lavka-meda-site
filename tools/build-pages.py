"""Собирает shop.html и product.html из «рамки» index.html (шапка, иконки, подвал, корзина).
Запуск из папки сайта:  python3 tools/build-pages.py
Перезапускайте после правок шапки или подвала в index.html."""
import re

src = open('index.html', encoding='utf-8').read()
head_end = src.index('</head>')
head = src[:head_end]
head = re.sub(r'\s*<script type="application/ld\+json">.*?</script>', '', head, flags=re.S)
body_start = src.index('<body>')
main_start = src.index('<main id="main">')
main_end = src.index('</main>') + len('</main>')
top = src[body_start:main_start]
bottom = src[main_end:]

def local(html):
    # якоря главной страницы ведут на index.html
    return re.sub(r'href="#(?!u-|i-|main\b)([\w-]+)"', r'href="index.html#\1"', html)

top, bottom = local(top), local(bottom)

def page(title, desc, main):
    h = re.sub(r'<title>.*?</title>', f'<title>{title}</title>', head)
    h = re.sub(r'<meta name="description" content=".*?">', f'<meta name="description" content="{desc}">', h)
    h = re.sub(r'<meta property="og:title" content=".*?">', f'<meta property="og:title" content="{title}">', h)
    return f'{h}</head>\n{top}<main id="main" class="shop-page">\n{main}\n</main>{bottom}'

SHOP = '''  <div class="container">
    <nav class="crumbs" aria-label="Навигация"><a href="index.html">Главная</a><span>›</span><a href="shop.html">Магазин</a><span>›</span><span id="crumbCat" aria-current="page">Все товары</span></nav>
    <div class="shop">
      <aside class="shop__side" aria-label="Категории и фильтры">
        <h2 class="shop__h">Категории</h2>
        <ul class="shop__cats" id="shopCats"></ul>
        <ul class="shop__links">
          <li><a href="index.html#bonbon">Бонбоньерки на&nbsp;праздник&nbsp;→</a></li>
          <li><a href="index.html#newyear">Новогодние наборы «Собери сам»&nbsp;→</a></li>
          <li><a href="index.html#business">Для кафе и&nbsp;магазинов&nbsp;→</a></li>
        </ul>
        <details class="shop__filter" open>
          <summary class="shop__h">Цена</summary>
          <div id="shopPrice"></div>
        </details>
        <div class="shop__note"><span class="ico ico--sm"><svg><use href="#i-truck"/></svg></span><p><b>Бесплатная доставка</b> по&nbsp;Бишкеку. Заявки принимаем круглосуточно.</p></div>
      </aside>
      <div class="shop__main" id="shopMain">
        <h1 class="shop__title" id="shopTitle">Все товары</h1>
        <div class="shop__bar">
          <form class="shop__search" id="shopSearchForm" role="search">
            <input type="search" id="shopSearch" placeholder="Поиск: горный, соты, орехи…" aria-label="Поиск по магазину">
          </form>
          <span class="shop__count" id="shopCount"></span>
          <button type="button" class="shop__reset" id="shopReset" data-shop-reset hidden>Сбросить фильтры</button>
          <label class="shop__sort"><span>Сортировка</span><select id="shopSort"></select></label>
        </div>
        <div class="products" id="shopGrid"></div>
        <div class="shop__empty" id="shopEmpty" hidden>
          <p>Ничего не нашлось. Попробуйте другой запрос или напишите нам&nbsp;— подберём.</p>
          <button type="button" class="btn btn--outline" data-shop-reset>Сбросить фильтры</button>
        </div>
        <p class="catalog__note">Цены с&nbsp;пометкой «от» подтвердим при заказе.</p>
        <div class="shop__text"><p id="shopText"></p></div>
      </div>
    </div>
  </div>'''

PRODUCT = '''  <div class="container">
    <nav class="crumbs" aria-label="Навигация"><a href="index.html">Главная</a><span>›</span><a href="shop.html">Магазин</a><span>›</span><a id="crumbCat" href="shop.html"></a><span>›</span><span id="crumbName" aria-current="page"></span></nav>
    <div id="product"></div>
    <section class="pp__related">
      <h2>Вам может понравиться</h2>
      <div class="products" id="related"></div>
    </section>
  </div>'''

open('shop.html', 'w', encoding='utf-8').write(page(
    'Магазин мёда — купить мёд в Бишкеке | Лавка мёда',
    'Натуральный мёд, мёд с добавками, мёд в сотах, пчелопродукция и подарочные наборы. Цены, фасовка от 140 г, бесплатная доставка по Бишкеку.',
    SHOP))
open('product.html', 'w', encoding='utf-8').write(page(
    'Товар | Лавка мёда',
    'Натуральный мёд с бесплатной доставкой по Бишкеку.',
    PRODUCT))
print('shop.html, product.html — готово')
