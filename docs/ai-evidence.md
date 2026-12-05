---
title: "03 — AI Evidence"
subtitle: "TSIS #01 · Software Engineering · KBTU"
author: "Dilyara Nokhat"
date: "5–6 December 2026"
---

**Tool:** Claude by Anthropic, in the Claude app (web). **Model shown:** `claude-sonnet-5-5`.
For the code review in E6 the assistant started a separate sub-agent (same model) with no knowledge of how the code was written.

**How to read this file**

- Each exchange gives my exact prompt, the complete text response, the files or output produced, and my evaluation.
- Prompts were originally in Russian and are kept as written, with spelling mistakes.
- Where the assistant worked with tools (writing files, running tests), the response lists what was produced. The resulting code is in the repository at the commit named.

**AI-use record (summary)**

| # | Date | Phase | Prompt summary | Output used | Problems found | Changes I made | Verified by |
|---|---|---|---|---|---|---|---|
| E1 | 5 Dec 15:46 | Planning | Assignment PDF + "guide me step by step" | Step plan, deliverables, questionnaire | None | Filled the questionnaire | Compared with PDF slides |
| E2 | 5 Dec 16:52 | Implementation | Facts document, photo, design reference | v0.1 site (commit `a9088be`) | E-mail typo in my doc, unknown project, copyright of posters | Answered questions | Opened locally |
| E3 | 5 Dec 16:58 | Implementation | Answers: e-mail, Vibothim, full name, posters with credit | Poster cards with credits + fallback | Needed poster files | Downloaded 12 posters | Screenshot of page |
| E4 | 5 Dec 17:34 | Debugging | "KZ does nothing", name in Cyrillic, posters, GitHub link | Diagnosis, fixes (commit `9691e2f`) | My way of opening the ZIP | Extracted ZIP first | Click test in browser |
| E5 | 5 Dec 17:54–18:06 | Deployment debugging | File Manager screenshot; SSL message | Upload & Unzip steps; shared certificate | `[1]` in file names | Re-uploaded | Live URL opened |
| E6 | 6 Dec 01:40 | Review | Agent reviews code against AGENTS.md, security, a11y | 14 findings | Some suggestions did not fit | Accept/correct/reject table | Re-ran each case |
| E7 | 6 Dec 01:45 | Testing / refactoring | Apply accepted fixes, write tests | Commit `cba4e56`, 16 tests | – | – | 16/16 PASS |

# E1 — Planning

**Prompt (exact):** attached file *Lesson 14 – Software Engineering – TSIS 01.pdf* +

```
что нужно сделать сопроваждай меня по шагово
```

**Response (complete):**

```
Дедлайн — завтра, 6 декабря в 23:59, значит у нас примерно 32 часа. Это реально, но работать нужно по чёткому плану. Я поведу тебя шаг за шагом, а часть работы (код, документы, диаграммы) могу делать вместе с тобой.

## Что в итоге нужно отправить (4 вещи)
1. 01_Report.pdf — требования, бэклог, этика, дизайн, UML, тесты, запуск, рефлексия
2. Ссылка на репозиторий (GitHub) — код + README.md + AGENTS.md
3. 03_AI_Evidence.pdf — минимум 6 диалогов с ИИ (промпт + ответ + твоя оценка)
4. 04_Demo.txt — HTTPS-ссылка на сайт, ID последнего коммита, ограничения

## План по времени

Сегодня (5 дек)
- Шаг 1. Собрать информацию о тебе (≈20 мин) ← начинаем отсюда
- Шаг 2. Требования: 8 FR, 6 NFR, 6 user stories с Given/When/Then (≈1 ч, я подготовлю черновик)
- Шаг 3. Карта сайта, wireframes, 2 UML-диаграммы в Mermaid (≈1 ч)
- Шаг 4. Генерация сайта с ИИ на трёх языках (≈2–3 ч). Важно: сохраняй каждый промпт и ответ — это пойдёт в 03_AI_Evidence
- Шаг 5. Создать GitHub-репозиторий, загрузить код, делать осмысленные коммиты

Завтра (6 дек)
- Шаг 6. Регистрация на InfinityFree, загрузка файлов в htdocs, проверка HTTPS
- Шаг 7. 12+ тестов, тест с другим человеком (друг/одногруппник), таблица трассируемости
- Шаг 8. Агентное ревью кода: 3 принятых, 1 исправленное, 1 отклонённое предложение
- Шаг 9. Собрать PDF-файлы, рефлексия 400–600 слов, отправить письмо до вечера, а не в 23:50 (InfinityFree иногда тормозит)

Пара важных моментов: работа индивидуальная, и на защите ты должна уметь объяснить каждую строку кода — поэтому я буду объяснять, что делаю. Claude есть в списке разрешённых инструментов, так что наш диалог можно использовать как AI-evidence.

## Шаг 1 — пришли мне информацию о себе
Только то, что готова опубликовать (без телефона, адреса, оценок, ИИН):

1. Имя (как писать на сайте) и твоя специальность в KBTU, курс
2. Школа, которую окончила (название, город, год — по желанию)
3. Пройденные предметы (3–6 штук, можно с одной фразой, что изучала)
4. Хобби и интересы
5. Достижения и внеучебная активность (олимпиады, клубы, волонтёрство, сертификаты)
6. Проекты (учебные тоже подходят)
7. Планы на будущее (учёба/карьера)
8. Контакт: рабочая почта, GitHub, LinkedIn — что не жалко показать
9. Хочешь ли фото на сайте? И есть ли пожелания к стилю (минимализм как у Karpathy, цвета и т.п.)

Можно писать вперемешку на русском — переводы на казахский и английский сделаем вместе, а ты потом проверишь их сама (это требование задания).
```

**My evaluation.** ⟦edit in your own words⟧

- Useful: the plan matched the eight tasks and four deliverables in the PDF, and the questionnaire made me separate public facts from private ones before any code existed.
- I checked the deliverables list against the "Submission package" slides.
- Weakness: the plan was optimistic about time.

# E2 — Implementation: first version

**Prompt (exact):** attached file *Information for Web-site.docx*. Content (as written by me):

```
1. Имя Dilyara but close people called me Dilika и твоя специальность в KBTU Information system , курс 3 year
2. Школа, которую окончила Шәкір Жексенбае атындағы мектеп бөбекжай кешені Бөкейордасы Ауданы
3. Пройденные предметы любимые предмет которые мне нравилось учиться Linear Algerbre Calculus 2 Russian Language with BRB(my one of the fav teachers) Computer Network
4. Хобби и интересы
   Мои хоббы; Смотреть аниме сериалы, подняться в горы, изучать новые языки сейчас изучаю китайский язык в плане испанский немецкий и французский прочитать книги
   Интересы : изучать различные научные расследнование ,всемирное история
   Верховая езда, фиктавание, бокс,научить стрелять из лука , теннис ,
5. Достижения и внеучебная
   президент школы в старшем классе
   Алтын белгі иегері
   Главный организатор в студентческим клубе Тумар
6. Проекты (учебные тоже подходят)
   Сайт Сауда [screenshot]
   Сайт Vibothim
7. Планы на будущее (учёба/карьера)
   Стать ИИ инженером
   Поступить в магистратуру
   Посетить лучшие вузы мира
8. Контакт: dilaranohat@gmai.com
9. Хочешь ли фото на сайте? [my photo]
Хочу чтобы там был выкладтка с моим любимыми сериалами и аниме
Список ; Магический битва, Клинок рассекающий демонов, Какой скандал донхуа, Монолог фармацепта, Игра престолов, Королева Чорин, Винценцо, Твое имя, Ходячий Замок, Дитя погоды, Зонтик Королевы, Хваран
Хочу чтобы в сайте был картинки указанок выше
Дизайн сайта примерно такой [reference image: pixel-art "digital garden" landing page in blue and cream]
```

**Response, part 1 (complete), sent before coding:**

```
Получила твой документ — всё прочитала, включая фото и референс дизайна (пиксельный «digital garden» в голубых тонах). Шаг 2–4 начинаю прямо сейчас: делаю первую версию сайта на 3 языках в этом стиле, с твоим фото и разделом «Любимые аниме и сериалы».

Пока я работаю, ответь коротко на 4 вопроса (можно одним сообщением):

1. Почта: в документе dilaranohat@gmai.com — это опечатка, правильно @gmail.com? (И точно эту почту можно показать публично?)
2. Проект Vibothim: что это за сайт — 1–2 предложения (для чего, на чём сделан, учебный или свой)? И Sauda — это учебный проект интернет-магазина, верно? Делала одна или в команде?
3. Фамилия — нужна для темы письма («Software Engineering - TSIS #01 - Фамилия Имя») и для футера сайта. Писать фамилию на сайте или только имя Dilyara?
4. Картинки аниме: официальные постеры защищены авторским правом, а задание (Task 2) требует указать владельца каждой картинки и оценить риск copyright. Я предлагаю сделать свои пиксельные карточки-иконки для каждого тайтла (зонтик, замок, меч и т.д., без персонажей) — это безопасно и в стиле сайта. Подходит? Или хочешь именно постеры (тогда ты сама их скачаешь и мы подпишем источник)?

Небольшие правки в тексте я сделаю сама: «Алтын белгі» — укажу как «Алтын белгі (золотой знак отличия)», «фиктавание» понимаю как фехтование, верно?
```

**Response, part 2, tool work.** Files created:

- `site/index.html`, `education.html`, `life.html`, `projects.html`, `contact.html`, `404.html`
- `css/style.css`
- `js/i18n.js` (kk/ru/en dictionary)
- `js/sprites.js` (original pixel icons)
- `js/main.js` (language switch, menu, form validation)
- `.htaccess`, `README.md`, `AGENTS.md`, `tools/check-i18n.js`

Other work:

- The photo was cropped.
- The Sauda screenshot had the browser tabs removed and another user's name blurred.
- The tool output "OK: 135 keys x 3 languages".
- Screenshots were taken in Chromium at 1280 px and 390 px.
- **First usable output:** commit `a9088be`.

**Response, part 3 (complete), when delivering v0.1:** the message is given in E3 together with my answers, because I answered while v0.1 was being finished.

**My evaluation.** ⟦edit⟧

- The assistant asked about real gaps before inventing anything: the e-mail typo, the unknown project, my surname, the copyright of the posters. That was the most important quality of this exchange.
- It also flagged a privacy point on its own: my teacher's initials were not published.
- I checked v0.1 locally against my document.

# E3 — Implementation: answers and posters

**Prompt (exact):**

```
почта; да там отпечатка проект про музыкальный сайт учебный проект полное имя Dilyara Nokhat  постеры в полно в интернете и чтобы сохранить авторскую праву укажем автора думаю так честнее
```

**Response (complete):**

```
Первая версия сайта (v0.1) готова: 5 страниц и страница 404, переключатель KZ/RU/EN на каждой странице, твоё фото, пиксельный стиль по твоему референсу. Посмотри скриншоты и архив site-v0.1.zip. Весь текст я проверила скриптом: ключей 136, во всех трёх языках одинаковый набор и нет пустых строк.

Что поменяла по твоему ответу:
- Почта теперь dilaranohat@gmail.com, полное имя Dilyara Nokhat.
- Vibothim подписан как «учебный проект — музыкальный веб-сайт».
- Постеры: у каждой карточки есть подпись правообладателя (© HBO, © Studio Ghibli, © tvN / Studio Dragon и т.д.). Над карточками стоит пометка: «некоммерческое использование, удалю по запросу правообладателя». Если файла постера нет, вместо него показывается пиксельная иконка, сайт при этом не ломается. Указать автора — честно, но это не то же самое, что разрешение. Поэтому в отчёте (Task 2) мы запишем это как риск, который ты сознательно приняла.

## Шаг 4б — тебе нужно скачать постеры
Скачай по одному постеру на каждый тайтл, лучше вертикальные, шириной примерно 300–400 px. Переименуй файлы точно так и пришли мне все 12 сюда:
[table: Магическая битва → jujutsu-kaisen.jpg; Клинок, рассекающий демонов → demon-slayer.jpg; Какой скандал → kakoi-skandal.jpg; Монолог фармацевта → apothecary-diaries.jpg; Игра престолов → game-of-thrones.jpg; Королева Чорин → mr-queen.jpg; Винченцо → vincenzo.jpg; Твоё имя → your-name.jpg; Ходячий замок → howls-moving-castle.jpg; Дитя погоды → weathering-with-you.jpg; Под зонтиком королевы → queens-umbrella.jpg; Хваран → hwarang.jpg]

Запиши, с какого сайта скачала каждый постер. Источники нужны для таблицы в отчёте.

## Ответь на 3 вопроса
1. «Какой скандал»: как дунхуа называется в оригинале или на английском? И кто студия? Без этого не могу подписать правообладателя.
2. Имя кириллицей: сейчас на русском стоит «Диляра Нохат», на казахском «Дилара Нохат». Как правильно?
3. Проверь переводы, особенно казахский. Это требование задания: за непроверенный перевод снижают оценку. Открой архив, запусти index.html и нажми KZ. Ошибки присылай списком, я исправлю.

## Пока ждёшь — сделай параллельно (≈15 мин)
- GitHub: создай публичный репозиторий personal-website (без README, он у нас уже есть). Ссылку пришли мне.
- InfinityFree: зарегистрируйся на infinityfree.com и создай аккаунт хостинга с бесплатным поддоменом, например dilyara-nokhat.free.nf. Пока только создай, файлы загрузим вместе.

Пока ты этим занимаешься, я пишу документы для отчёта: требования (8 FR, 6 NFR, 6 user stories), бэклог, оценку приватности и UML-диаграммы.

Наш диалог — это и есть твои AI-exchanges для 03_AI_Evidence. Первый — планирование, второй — генерация сайта по твоему документу. Только не удаляй этот чат.
```

**Code produced:**

- A poster `<img>` with an `error` handler that falls back to the pixel icon.
- A `credit` field for each title.
- A copyright note in three languages.

**My evaluation.** ⟦edit⟧

- The assistant followed my decision on the posters but clearly told me that a credit is not a permission. I agree, and this went into my risk assessment.
- It tested the fallback with a fake poster before giving the result to me.

# E4 — Debugging

**Prompt (exact):** 12 poster images attached +

```
Автор аниме «Какой скандал!» (Cheng He Titong) — Инцзюнь Ци.  На кириллицей Нохат Дильяра и на русс и на казах  . KZ нажимается но не ничего не меняется русский тоже  гитхаб сскл : https://github.com/di1yara/personal-website.git  infinity free создала бесплатный акк все что ты просил я сделала
```

**Response, tool work.**

1. A Playwright script opened the page and clicked KZ, RU, EN, KZ, over both `file://` and `http://`. Output:

   ```
   start en Dilyara Nokhat
   kk kk | Дилара Нохат | Дилара — Басты бет | ?lang=kk
   ru ru | Диляра Нохат | Диляра — Главная | ?lang=ru
   en en | Dilyara Nokhat | Dilyara — Home | ?lang=en
   ```

   Conclusion: the code works in Chromium. The likely cause was opening `index.html` from inside the ZIP, without the `js/` folder.
2. Hardening: `history.replaceState` was wrapped in try/catch, and English fallback labels were added in the nav.
3. The name was changed to «Дильяра Нохат» in kk and ru, and the credit «© Qi Yingjun (original novel)» was added.
4. Posters were cropped to 5:7 and resized to 360×504 JPEG (544 KB in total).
5. Commit `9691e2f`. The remote `origin` was set to my GitHub URL.

**Response, final text (complete):**

```
Все 12 постеров уже на сайте, у каждого подписан автор. Имя на русском и казахском теперь «Дильяра Нохат». У «Какой скандал!» стоит подпись «© Qi Yingjun (original novel)».

Почему KZ/RU не переключались. Я проверила переключение кликами в браузере: оно работает, и меняются текст, заголовок вкладки и язык страницы. Скорее всего, ты открыла index.html прямо из архива, не распаковав его. Тогда браузер не находит папку js/, и кнопки «мертвые». Распакуй архив и открой файл из распакованной папки. На всякий случай я сделала переключение надёжнее. Я запишу это в отчёт как первый дефект: «найден при тестировании → причина → исправление». В Task 6 такие записи как раз нужны.

## Шаг 5 — загружаем сайт на InfinityFree (≈10 мин)
1. Распакуй htdocs-upload.zip.
2. В InfinityFree открой аккаунт хостинга → Control Panel → Online File Manager → папку htdocs.
3. Удали там файл index2.html (если он есть).
4. Загрузи всё содержимое распакованной папки в htdocs: файлы .html, папки css, js, assets и файл .htaccess. Загружать нужно сами файлы, а не папку целиком.
5. В панели InfinityFree найди Free SSL Certificates, выпусти сертификат для своего поддомена и установи его. Это может занять 5–30 минут.
6. Открой https://твой-поддомен/ и пришли мне ссылку.

## Шаг 6 — загружаем репозиторий на GitHub (≈10 мин)
Мои коммиты уже сохранены в архиве. Если загрузить файлы через сайт GitHub, история коммитов потеряется, поэтому так:
1. Установи GitHub Desktop (desktop.github.com) и войди в свой аккаунт.
2. Распакуй personal-website-repo.zip.
3. В GitHub Desktop: File → Add local repository → выбери папку dilyara-site.
4. Нажми Publish / Push origin. Ссылка на твой репозиторий там уже прописана.

Если GitHub Desktop не получится поставить, напиши мне, сделаем по-другому.

Пока ты загружаешь, я пишу документацию: требования (FR, NFR, user stories), бэклог, приватность, sitemap, wireframes и UML. Потом мы с тобой проведём тесты и агентное ревью кода.

Ещё одно: казахский перевод всё ещё нужно проверить тебе. Когда сайт заработает, пройди по страницам на KZ и пришли мне список ошибок.
```

**My evaluation.** ⟦edit⟧

- The assistant did not just rewrite code. It first reproduced my report with an automated click test and found that the problem was how I opened the files.
- I confirmed this: after extracting the ZIP, the buttons worked.
- It added a small robustness fix anyway.

# E5 — Deployment debugging

**Prompt 1 (exact):** screenshot of the InfinityFree File Manager showing `htdocs` with `404[1].html` and `contact[1].html`, plus the quoted line "Шаг 5 — загружаем сайт на InfinityFree (≈10 мин)" and:

```
я правильно делаю? так продолжать?
```

**Response 1 (complete):**

```
Почти правильно, но есть две проблемы. Их легко исправить:

1. Неправильные имена файлов. У тебя 404[1].html и contact[1].html. Приписку [1] добавил браузер, когда ты скачала файл повторно. С такими именами ссылки на сайте не будут работать: сайт ищет contact.html, а не contact[1].html.
2. Загрузка по одному файлу. Так легко забыть папки css, js, assets, а без них сайт сломается.

Удобнее загрузить всё одним архивом, InfinityFree сам его распакует:

1. Отметь галочками 404[1].html и contact[1].html → нажми Delete.
2. Дважды кликни на папку htdocs, чтобы оказаться внутри неё. Вверху в пути должно быть htdocs.
3. Слева нажми Upload & Unzip и выбери файл htdocs-upload.zip прямо целиком, не распаковывая.
4. После загрузки внутри htdocs должны быть: index.html, education.html, life.html, projects.html, contact.html, 404.html, .htaccess и папки css, js, assets. Если в имени файла видишь [1], значит что-то не так.
5. Файл «files for your website should be uploaded here!» можно удалить.

⚠️ Файлы .htaccess, .override и DO NOT UPLOAD FILES HERE снаружи htdocs не трогай. Это служебные файлы InfinityFree. Наш .htaccess ляжет отдельно, внутрь htdocs.

Потом выпусти SSL-сертификат (Control Panel → Free SSL Certificates). Наш .htaccess автоматически переводит посетителей на https://. Поэтому, пока сертификат не установлен, сайт может не открываться или браузер будет ругаться. Подожди, пока сертификат станет активным, и пришли мне ссылку.
```

**Prompt 2 (exact):** screenshot of the SSL Certificates page +

```
что нажимать
```

**Response 2 (complete):**

```
Нажимай фиолетовую кнопку «+ New SSL Certificate». Дальше по шагам:

1. Выбери домен — свой поддомен из списка, например dilyara-nokhat.free.nf.
2. Provider — выбери Let's Encrypt (или GoGetSSL, если будет только он).
3. Нажми Create / Request. Откроется страница сертификата со статусом Pending или Validating.
4. На поддоменах InfinityFree проверка домена обычно проходит сама. Если на странице появится кнопка «Add records automatically» или «Request Certificate», нажми её.
5. Когда статус станет Issued или Ready, нажми «Install». Чаще всего это занимает 5–20 минут, страницу можно обновлять.

Пока ждёшь, можешь уже проверить сайт: открой https://твой-поддомен. Иногда у поддоменов InfinityFree HTTPS работает сразу, тогда сертификат и не нужен. Если открылось без ошибки и с замочком, пришли мне ссылку.

Если на каком-то шаге увидишь что-то непонятное, пришли скриншот, как сейчас.
```

**Prompt 3 (exact):**

```
New SSL Certificate
Enter the domain of the website for which you want an SSL certificate.
Domain
Free subdomains no longer support custom SSL certificates and are automatically protected by a system-wide certificate.
Next, you can choose how to get an SSL certificate for it.  ??
```

**Response 3 (complete):**

```
Хорошая новость: сертификат выпускать не нужно. Надпись говорит, что бесплатные поддомены InfinityFree уже защищены общим сертификатом, HTTPS работает автоматически.

Закрой это окно и сделай так:

1. Открой в браузере https:// + твой поддомен, например https://dilyara-nokhat.free.nf. Точный адрес есть в Hosting Accounts → твой аккаунт → поле Domain.
2. Проверь, что в адресной строке стоит замочек и открылась твоя главная страница с фото.
3. Если видишь страницу InfinityFree «domain is being set up» или ошибку, подожди 5–15 минут: новые поддомены иногда включаются не сразу.

Пришли мне ссылку, когда сайт откроется. Если не откроется, пришли скриншот того, что видишь.

Для отчёта я запишу как ограничение хостинга: «Свой SSL-сертификат на бесплатном поддомене не устанавливается; HTTPS обеспечивает общий сертификат InfinityFree».
```

**Result:** I opened https://dilyara-nokhat.free.nf/index.html?lang=en, and the site worked.

**My evaluation.** ⟦edit⟧

- The assistant's SSL instructions in Response 2 were outdated for free subdomains. The hosting page itself showed the correct information, and the assistant then corrected its advice.
- Lesson: AI instructions about third-party services must be checked against the real interface.

# E6 — Agentic code review

**Prompt to the review agent (exact):**

```
You are reviewing a small static personal website (student assignment) as an independent code reviewer. Do NOT modify any files — read only.

Repository: /home/claude/dilyara-site
- AGENTS.md (scope, constraints, acceptance criteria) and README.md — read these first.
- site/ : index.html, education.html, life.html, projects.html, contact.html, 404.html, css/style.css, js/i18n.js (all text in kk/ru/en), js/sprites.js (pixel art → inline SVG), js/main.js (language switching, mobile menu, favourites grid with poster images, contact form validation that opens mailto:), .htaccess (deployed on InfinityFree free hosting, Apache, free subdomain with shared HTTPS).
- tools/check-i18n.js checks translation keys (run: `node tools/check-i18n.js`).

You may serve it locally: `cd site && python3 -m http.server 8790` and use Playwright (require('playwright') works; chromium.launch() needs no options; abort requests to fonts.googleapis.com / fonts.gstatic.com since there is no internet).

Review against: (1) the acceptance criteria in AGENTS.md, (2) security (XSS, injection via URL params or form, headers, mailto handling, secrets), (3) accessibility (WCAG 2.1 AA: landmarks, headings, labels, focus, contrast, alt text, keyboard, lang attributes, reduced motion), (4) maintainability, (5) robustness/graceful failure (no JS, missing images, storage blocked, 404 page served at nested paths), (6) performance (image sizes, render blocking).

Verify claims by checking code or running it; do not speculate. Return a numbered list of 8–15 concrete findings, each: severity (high/medium/low), file:line, problem, evidence, specific suggested fix. Mark uncertain ones "uncertain". Under 900 words.
```

**Response of the review agent (complete):**

```
Review of /home/claude/dilyara-site. I changed no files. `node tools/check-i18n.js` passes (136 keys × 3 languages). I ran Playwright checks against a local server on port 8790. They passed for these: no horizontal scroll at 360px on all 6 pages, switching language still works and carries over when localStorage throws, `?lang=<img…>` is rejected by the whitelist, and the JS form validation shows translated errors and moves focus to the first bad field.

1. High — the contact form sends data to the server when JS is off (site/contact.html:52). The form has no action or method, so the browser's default GET submits to the page itself. Evidence: with JS disabled, submitting gave contact.html?name=Ann&email=a%40b.co&message=hello+there+friend. This breaks the acceptance criterion "never sends data to a server", and the details also end up in server logs and browser history. Fix: put action="mailto:dilaranohat@gmail.com" method="post" enctype="text/plain" on the form as a no-JS fallback, or have JS add the form.

2. High — the 404 page loses all CSS and JS at nested paths (site/.htaccess:3, site/404.html:13,59-61). ErrorDocument serves the 404 page at the requested URL, so relative paths resolve from that folder. Evidence: serving 404.html at /blog/old/post gave 404s for /blog/old/css/style.css and /blog/old/js/{sprites,i18n,main}.js, and window.Sprites was undefined. The nav links (index.html) also break. Fix: use root-absolute paths (/css/style.css, /js/..., /index.html) in 404.html, or add <base href="/">.

3. High — copyrighted posters break the project's own rules (site/assets/img/posters/*.jpg, site/js/i18n.js:449-461). AGENTS.md says "No copyrighted images (posters, logos)", yet there are 12 official posters (HBO, Ghibli, tvN and others). A credit line is not a licence. Fix: delete the posters and rely on the existing pixel-sprite fallback (onPosterError already handles missing files), or get the author to sign off on this exception explicitly and record it in AGENTS.md.

4. High — with JS off there is no navigation on mobile (site/css/style.css:265-269, index.html:34). Below 820px, .site-nav is display:none and only JS opens it. Evidence: with no JS at 360px, the nav was not visible and the Menu button was visible but did nothing. Fix: only hide the nav when JS is running, e.g. .js-ready .site-nav{display:none}, and hide .menu-toggle when JS is off.

5. Medium — content is empty without JS, including the privacy statement (contact.html:79-81, index.html:76-79, life.html:44-68). Many data-i18n elements have no fallback text. Evidence: the no-JS #privacy text was only "PRIVACY\nPRIVACY STATEMENT". The hobby chips, achievements, home cards and favourites are also blank. Fix: put the English text in the HTML as the default, as the nav already does, and add a <noscript> note for the favourites grid.

6. Medium — the home logo link has no accessible name on small screens (index.html:19 on all pages, style.css:284). At 560px or narrower the "Dilyara" span is display:none, and the SVG is aria-hidden. Evidence: the ARIA snapshot at 360px shows link: with no name. Fix: add aria-label="Dilyara — home" (translated) to .brand, or hide the text visually with a .visually-hidden class instead of display:none.

7. Medium — some text fails AA contrast (style.css:149, style.css:147, style.css:38). Measured against the background #f7f3ea:
   - Pink .hero-nick (#e86a9a): 2.72:1.
   - Blue .hero-kicker and links (#4a6fd8): 4.16:1.
   Both are normal-size text, which needs 4.5:1. Fix: darken the pink to about #b8336a and the blue to about #3556b8, then measure again.

8. Low — the focus outline is low contrast (style.css:16,40). The pink --focus outline is 2.72:1 against the background, below the 3:1 that WCAG 1.4.11 asks for. Fix: use --ink for the outline, or a double outline with ink and pink.

9. Medium, uncertain — security headers are incomplete (site/.htaccess:8-12). There is no Content-Security-Policy, Strict-Transport-Security or Permissions-Policy. The site has no inline scripts, so a CSP is easy, but the inline style="" attributes would need 'unsafe-inline' for styles. Suggested CSP: default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; form-action mailto:; frame-ancestors 'self'. Add HSTS only after SSL is active. Uncertain: whether InfinityFree honours mod_headers must be checked with curl -I on the live site.

10. Low, uncertain — the HTTPS redirect may break before SSL is installed (.htaccess:4-7). The rule redirects unconditionally, so if the free certificate isn't issued yet, every visit lands on an HTTPS error. Fix: deploy the rule only after the certificate works, and say so in the README deploy steps.

11. Low — render-blocking Google Fonts (index.html:12, same on every page). A synchronous stylesheet from a third-party host delays first paint and sends visitors' IPs to Google (this is disclosed in privacy.p3). Fix: self-host the two OFL fonts as woff2 with font-display:swap. This also simplifies the CSP and the privacy text.

12. Low — the project screenshot is oversized (projects.html:48). sauda.jpg is 1280×724 but is shown in a card about 350px wide. Fix: export it at about 720px wide, or add srcset.

13. Low — the language buttons' accessible names are country codes (index.html:30-32). Screen readers hear "KZ / RU / EN". title is ignored because the buttons have text, and "KZ" is a country code while the language code is kk. Fix: aria-label="Қазақша", "Русский", "English".

14. Low — maintainability (tools/check-i18n.js:17-23, main.js:156, all HTML pages).
    - check-i18n.js only checks keys found in HTML. It doesn't check keys used from JS (contact.err.*, type.*, meta.<page>.*, poster.alt) or the per-language titles in FAVOURITES. Fix: add those to the check.
    - clearFormErrors actually re-translates errors, so a name like retranslateErrors would be accurate.
    - The header and footer are copied across 6 pages, and inline style="" overrides bypass the design tokens. Move them into CSS classes.
```

**My decisions:** see the table in 01_Report §7.

- **Accepted (9):** findings 1, 2, 4, 6, 7, 8, 12, 13, and 9 with changes.
- **Corrected (1):** finding 5.
- **Rejected (3):** findings 3, 10 and 11.
- **Partly accepted:** finding 14.

**My evaluation.** ⟦edit⟧

- The review was evidence-based. The reviewer actually ran the site with JavaScript disabled and at a nested URL, which I would not have thought to do.
- Finding 1 was a real privacy bug.
- Finding 3 contradicts a decision I made on purpose. Finding 10 was based on general knowledge that does not apply to InfinityFree free subdomains: the hosting page itself told me so in E5.

# E7 — Refactoring and testing

**Prompt.** The assistant continued from E6 using my decisions: apply the accepted findings, use a `<noscript>` notice instead of duplicating text, keep the posters, record the exception in AGENTS.md, and write automated tests.

**Response, tool work.**

- Edited `contact.html` (mailto fallback), `404.html` (root-absolute paths), `style.css` (contrast tokens, focus ring, no-JS navigation), `i18n.js` (`brand.home` key), `main.js` (rename), `.htaccess` (CSP, Permissions-Policy), `check-i18n.js` (keys used from JS), and resized `sauda.jpg`.
- Created `tools/test-site.js` with 16 Playwright tests.
- Commit `cba4e56` "Apply agentic code review fixes and add automated tests".

Test output (complete):

```
T01 | PASS | Every page loads in kk/ru/en without JavaScript errors | 18 page/language combinations
T02 | PASS | Language buttons change text, <html lang>, <title> and meta description | Дильяра Нохат / Дильяра Нохат / Dilyara Nokhat
T03 | PASS | Chosen language is kept when navigating to another page | Менің білімім
T04 | PASS | No horizontal scrolling at 360, 768 and 1280 px on all pages | 18 checks
T05 | PASS | All internal links and image sources point to existing files | 84 references checked
T06 | PASS | Every image has alt text and loads (life page: 12 posters) | 14 images
T07 | PASS | Empty contact form shows translated errors and focuses the first bad field | kk: "Атыңызды енгізіңіз (кемінде 2 таңба)." → en: "Please enter your name (at least 2 characters)."
T08 | PASS | Invalid email is rejected; valid form builds a mailto link and shows status | status shown: Opening your email app. If nothing opens…
T09 | PASS | Keyboard: first Tab focuses the skip link, which moves to <main> | ok
T10 | PASS | Mobile menu: button toggles aria-expanded, Escape closes it | ok
T11 | PASS | Graceful failure: a missing poster is replaced by the pixel icon | 1 card fell back to icon
T12 | PASS | 404 page keeps its styles when served at a nested URL | css + js loaded
T13 | PASS | Without JavaScript: notice shown, mobile nav visible, form falls back to mailto | ok
T14 | PASS | Each page has exactly one <h1>, UTF-8 charset and a viewport meta | 6 pages
T15 | PASS | Kazakh letters (ә ғ қ ң ө ұ ү һ і) are present and rendered as text | found: ә ғ қ ң ө ұ ү і
T16 | PASS | URL parameter ?lang= cannot inject markup (whitelist) | fell back to kk

16/16 passed
```

**My evaluation.** ⟦edit⟧

- Every accepted review finding now has a test that would fail if the bug came back (T12, T13).
- The automated tests run on a local copy. The same checks on the live site are my manual tests M01–M08.
