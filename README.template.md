# <div id="top"></div>

<!-- readme-kit:header style="modern" theme="emerald-clean" title="БЕЗ ПЛАШКИ MAX" subtitle="Пегас и ИнфоБелГУ — без лишних окон" spec1="BROWSERS: CHROMIUM + FIREFOX" spec2="TARGETS: PEGAS + DEKANAT" spec3="DATA: ZERO COLLECTION" tag="v1.2.1" out="assets/generated/header.svg" -->

<div align="center">

<!-- readme-kit:navbar style="modern" theme="emerald-clean" clickable="true" items="Что убирает*:#что-убирает,Скачать:#скачать,Установка:#установка,Как работает:#как-это-работает,Разработка:#для-разработчиков" out="assets/generated/navbar.svg" -->

<br/>

<!-- readme-kit:divider style="modern" theme="emerald-clean" out="assets/generated/divider-top.svg" -->

</div>

## Что убирает

**Без плашки MAX** — небольшое открытое расширение, которое скрывает всплывающее окно **«Вход через мессенджер MAX»** на двух сайтах БелГУ:

| Сайт | Что исчезает | Что остаётся |
| :--- | :--- | :--- |
| [Пегас](https://pegas.bsuedu.ru/) | Модальное окно MAX, затемнение и блокировка прокрутки | Обычная работа курса и остальные диалоги Moodle |
| [ИнфоБелГУ: Учебный процесс](https://dekanat.bsuedu.ru/) | Плашка MAX с кнопкой «Привязать» | Доступ к странице и прокрутка |

Расширение ничего не отправляет наружу, не читает cookies и не перехватывает сетевые запросы.

<!-- readme-kit:features style="modern" theme="emerald-clean" columns="2" title="КЛЮЧЕВЫЕ ОСОБЕННОСТИ" out="assets/generated/features.svg" -->
- icon="zap" title="Пегас (Moodle)" desc="Скрывает модалку MAX, затемнение и возвращает прокрутку" badge="ПЕГАС"
- icon="layers" title="Деканат (Shadow DOM)" desc="Обходит и старый #modal, и закрытый Shadow DOM со случайными тегами" badge="ДЕКАНАТ" highlight="true"
- icon="shield" title="Ноль разрешений" desc="Без permissions, фонового скрипта, аналитики и сетевых запросов" badge="PRIVACY"
- icon="code" title="Chromium и Firefox" desc="Единый исходник MV3 и воспроизводимая сборка без зависимостей" badge="MV3"
<!-- /readme-kit:features -->

<!-- readme-kit:metrics style="modern" theme="emerald-clean" out="assets/generated/metrics.svg" -->
- label="САЙТА" value="2" delta="Пегас + Деканат" trend="neutral"
- label="СБОР ДАННЫХ" value="0" status="ЛОКАЛЬНО"
- label="ВЕРСИЯ" value="1.2.1" status="АКТУАЛЬНО"
- label="ЛИЦЕНЗИЯ" value="MIT" status="OPEN SOURCE"
<!-- /readme-kit:metrics -->

<!-- readme-kit:quote style="modern" theme="emerald-clean" badge="NOTE" title="ПРИВАТНОСТЬ" subtitle="Всё происходит только в вашем браузере" out="assets/generated/quote-privacy.svg" -->
**В расширении нет фонового скрипта, аналитики, рекламы и внешних запросов.** CSS и небольшой скрипт запускаются только на `pegas.bsuedu.ru` и `dekanat.bsuedu.ru`, а затем просто скрывают нужное окно.
<!-- /readme-kit:quote -->

## Скачать

| Для кого | Файл | Что делать |
| :--- | :--- | :--- |
| Chrome, Edge, Яндекс Браузер, Opera, Brave, Vivaldi и другие Chromium-браузеры | [bez-plashki-max-chromium.zip](https://github.com/Kazinagg/bez-plashki-max/releases/latest/download/bez-plashki-max-chromium.zip) | Распаковать и загрузить как распакованное расширение |
| Firefox 121+ | [bez-plashki-max-firefox.xpi](https://github.com/Kazinagg/bez-plashki-max/releases/latest/download/bez-plashki-max-firefox.xpi) | Загрузить как временное дополнение |

Все версии и исходники — на странице [GitHub Releases](https://github.com/Kazinagg/bez-plashki-max/releases/latest).

## Установка

<!-- readme-kit:steps style="modern" theme="emerald-clean" layout="horizontal" title="БЫСТРЫЙ СТАРТ" out="assets/generated/steps-install.svg" -->
- num="01" title="Скачать" cmd="bez-plashki-max-chromium.zip" desc="Или .xpi для Firefox 121+"
- num="02" title="Загрузить" cmd="chrome://extensions" desc="Режим разработчика → Распакованное"
- num="03" title="Обновить" cmd="F5 на сайте" desc="Плашка MAX больше не появляется"
<!-- /readme-kit:steps -->

### Chrome, Edge, Яндекс Браузер и другие Chromium-браузеры

1. Скачайте **`bez-plashki-max-chromium.zip`** и **полностью распакуйте** его в постоянную папку. Внутри должны лежать `manifest.json`, `hide-max-banner.css`, `hide-max-banner.js` и папка `icons`.
2. Откройте страницу расширений своего браузера:

   | Браузер | Адрес страницы расширений |
   | :--- | :--- |
   | Google Chrome | `chrome://extensions` |
   | Microsoft Edge | `edge://extensions` |
   | Яндекс Браузер | `browser://extensions` |
   | Opera | `opera://extensions` |
   | Brave | `brave://extensions` |
   | Vivaldi | `vivaldi://extensions` |

3. Включите **«Режим разработчика»** (Developer mode).
4. Нажмите **«Загрузить распакованное»** (Load unpacked) и выберите папку, в которой лежит `manifest.json`.
5. Убедитесь, что расширение **«Без плашки MAX — Пегас и Деканат»** включено, и обновите вкладки Пегаса и Деканата.

> **Яндекс Браузер.** После загрузки он может написать: «Яндекс Браузер не может проверить происхождение расширения» — это обычное предупреждение для распакованных расширений. Если архив скачан из этого репозитория, нажмите **«Оставить расширение»**.

> **Важно.** Распакованное расширение работает из выбранной папки: не удаляйте и не перемещайте её. При запуске Chrome или Edge могут показать предупреждение о расширениях в режиме разработчика — его можно просто закрыть.

### Firefox

1. Скачайте **`bez-plashki-max-firefox.xpi`**.
2. Введите в адресной строке `about:debugging#/runtime/this-firefox`.
3. Нажмите **«Загрузить временное дополнение…»** (Load Temporary Add-on…).
4. Выберите скачанный `.xpi` (или файл `manifest.json` из папки `firefox` репозитория).
5. Расширение появится в списке до перезапуска Firefox. Обновите вкладки Пегаса и Деканата.

<!-- readme-kit:callout style="modern" theme="emerald-clean" type="warning" title="FIREFOX: ВРЕМЕННАЯ УСТАНОВКА" subtitle="После перезапуска Firefox XPI нужно загрузить снова" out="assets/generated/callout-firefox.svg" -->

**Почему так.** Обычный Firefox разрешает постоянно устанавливать только дополнения, подписанные Mozilla. Наш XPI не подписан, поэтому штатный способ для него — временная загрузка через `about:debugging`. Для постоянной работы без публикации в AMO нужна подпись Mozilla (unlisted-дистрибуция) либо специальная сборка Firefox (Developer Edition, Nightly или ESR) с отключённой проверкой подписей.

### Другие браузеры

- **Chromium, Opera, Brave, Vivaldi, Atom и другие Chromium-браузеры** используют ту же сборку, что Chrome и Edge: откройте страницу расширений браузера и повторите шаги для Chromium.
- **Safari** не устанавливает Chromium- и Firefox-пакеты напрямую: для него нужна отдельная сборка через `safari-web-extension-converter` и Xcode на macOS. В этот релиз Safari не входит.
- **Мобильные браузеры** (Chrome для Android, Firefox для Android и др.) не поддерживаются: инструкции относятся к десктопным версиям.

## Проверка

**Пегас**

1. Откройте [страницу курса](https://pegas.bsuedu.ru/course/view.php?id=15521) и обновите её.
2. Подождите несколько секунд: Moodle может подгружать шаблоны с задержкой до минуты.
3. Окна «Вход через мессенджер MAX» нет, фон не затемнён, прокрутка и остальные кнопки курса работают.
4. Перейдите по другой ссылке внутри Пегаса и убедитесь, что окно не вернулось.

**Деканат**

1. Откройте [главную ИнфоБелГУ](https://dekanat.bsuedu.ru/) или другую страницу Деканата.
2. Обновите страницу или перейдите по ссылке внутри сайта.
3. Плашки MAX нет; страница и прокрутка доступны. Правило продолжает действовать и после того, как сайт попытается показать плашку через JavaScript.

## Обновление и удаление

- **Chromium-браузеры.** Скачайте новый ZIP из Releases, замените файлы в той же папке и нажмите кнопку **«Обновить»** (круговая стрелка) на карточке расширения. Затем обновите вкладки сайтов. Можно также удалить старую версию и загрузить новую папку.
- **Firefox.** Скачайте новый XPI и снова загрузите его через `about:debugging`; старую временную копию при необходимости удалите там же.
- Расширение установлено вне магазина, поэтому **не обновляется автоматически** — новая версия берётся со страницы Releases.
- Для удаления нажмите **«Удалить»** на карточке расширения (или «Удалить» в `about:debugging` для временного дополнения Firefox).

## Как это работает

<!-- readme-kit:flow style="modern" theme="emerald-clean" layout="pipeline" title="СХЕМА РАБОТЫ" out="assets/generated/flow-arch.svg" -->
- label="document_start" sub="CSS :has() + Observer" icon="zap"
- label="Детектор MAX" sub="atob / Shadow DOM" icon="layers" edge="match"
- label="Штатный выход" sub="dialog.close() / hide" icon="shield" highlight="true"
<!-- /readme-kit:flow -->

<!-- readme-kit:window style="modern" theme="emerald-clean" title="ПОД КАПОТОМ" tag="LOCAL ONLY" out_top="assets/generated/window-top.svg" out_bottom="assets/generated/window-bottom.svg" -->

**Пегас.** Плагин `local_bsubanner` создаёт обычное Moodle-модальное окно с кнопкой «Привязать» и ссылкой `/auth/max/`. CSS-правило с `:has()` скрывает это окно и его затемняющую подложку ещё до первой отрисовки. Когда Moodle добавляет окну класс `show`, наблюдатель `MutationObserver` штатно нажимает кнопку закрытия — сайт сам снимает `modal-open` с `<body>` и возвращает прокрутку.

**Деканат.** Старый блок `#modal.modal` со ссылкой `/auth/max/` по-прежнему скрывается CSS-правилом с `display: none !important`. Для обновлённой плашки, которую сайт монтирует в закрытый Shadow DOM со случайными именами тегов и классов, нативным `<dialog>.showModal()` и картинками в `data:image/png`, работают два слоя защиты: распознавание inline-скрипта со ссылкой `/auth/max/` (включая `atob(...)`) и структурная проверка закрытого Shadow DOM через `openOrClosedShadowRoot`. Найденное окно штатно закрывается через `dialog.close()` и удаляется из DOM.

**Границы работы.** Селекторы и детектор привязаны к ссылке `/auth/max/` и структуре обфусцированной плашки MAX, поэтому обычные диалоги и служебные окна сайтов не затрагиваются. Расширение не использует `permissions`, фоновые страницы и сетевые запросы — только `content_scripts` на двух доменах.

<!-- /readme-kit:window -->

## Для разработчиков

Исходник Chromium-сборки лежит в `extension/`, а `firefox/` и архивы генерируются из него:

```bash
git clone https://github.com/Kazinagg/bez-plashki-max.git
cd bez-plashki-max
python scripts/build.py
```

После сборки:

- `release/bez-plashki-max-chromium.zip` — распаковать в постоянную папку и загрузить как распакованное расширение;
- `release/bez-plashki-max-firefox.xpi` — загрузить через `about:debugging#/runtime/this-firefox`;
- `release/SHA256SUMS.txt` — контрольные суммы архивов.

`firefox/` не редактируют вручную: его пересобирает `scripts/build.py` из `extension/` (добавляет `browser_specific_settings.gecko`, id `bez-plashki-max@kazinagg.github.io` и `strict_min_version: 121.0`). Для работы нужен Python 3.9+ и стандартная библиотека.

<!-- readme-kit:filetree style="modern" theme="emerald-clean" title="СТРУКТУРА РЕПОЗИТОРИЯ" out="assets/generated/filetree.svg" -->
bez-plashki-max/
├── extension/          # Chromium: manifest.json, CSS, JS, иконки *
├── firefox/            # сгенерированная Firefox-сборка
├── scripts/build.py    # сборка firefox/ и архивов в release/
├── assets/generated/   # SVG-блоки ReadmeKit
├── README.template.md  # исходный шаблон этого README
├── README.md
└── LICENSE
<!-- /readme-kit:filetree -->

Дизайн README собран через **ReadmeKit 7.2** в стиле **modern** с темой **emerald-clean**. В репозитории хранится и шаблон `README.template.md`, и сгенерированные SVG-ассеты.

## Совместимость и проверка

| Браузер | Версия при проверке | Статус |
| :--- | :--- | :--- |
| Microsoft Edge | 159 (Chromium 159) | ✅ проверено: Пегас и Деканат |
| Яндекс Браузер | 26.11.3.960 (Chromium 154) | ✅ проверено: Пегас и Деканат |
| Mozilla Firefox | 162.0.1 | ✅ проверено: Пегас и Деканат (XPI, временное дополнение) |
| Google Chrome, Opera, Brave, Vivaldi | — | общая Chromium-сборка; отдельный прогон не проводился |

Нужен Chromium 105+ или Firefox 121+ — из-за CSS-селектора `:has()`. Проверка выполнена 25 декабря 2026 года.

## Лицензия

[MIT](LICENSE) © 2026 Kazinagg. Проект неофициальный и не связан с НИУ «БелГУ»; названия сайтов и сервисов упомянуты только для описания совместимости.

<div align="center">

<!-- readme-kit:footer style="modern" theme="emerald-clean" status="БЕЗ ПЛАШКИ MAX // ЛОКАЛЬНО И ПРИВАТНО" sub="v1.2.1 · MIT · GitHub" nav="НАВЕРХ" out="assets/generated/footer.svg" -->

</div>
