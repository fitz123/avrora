# Plan: Аврора — прототип главной страницы

## Goal

Создать адаптивный, production-quality прототип главной страницы нового медиасайта «Аврора» в публичном GitHub-репозитории. Фактическое наполнение берётся с текущей «Авроры», а визуальный язык строится по редакционной логике The Washington Post: газетная сетка, контрастная типографика, тонкие разделители, плотная иерархия материалов и сдержанная палитра. Бренд остаётся собственным: текстовый знак «Аврора» в доступном blackletter-шрифте и только материалы «Авроры».

## Approved outcome and constraints

- Сначала реализуется только главная страница как визуальный и адаптивный прототип; после её утверждения начинается остальной сайт.
- Код — собственная разработка в GitHub; репозиторий должен быть публичным.
- Название «Аврора» набирается готическим/blackletter-шрифтом по логике газетного мастхеда, без отдельного логотип-файла.
- Контент и фактура — с <https://ontonet.org/avrora>; интерфейс текущего сайта не копируется.
- Главный дизайн-референс — <https://www.washingtonpost.com>, но без копирования защищённого логотипа, проприетарных шрифтов или чужих новостных материалов.
- Будущий продукт предусматривает анонимные комментарии и редакторский вход через Telegram для одного редактора с расширением до двух-трёх, но этот backend не входит в первый прототип.

## Non-goals

- Не реализовывать в этом цикле комментарии, базу данных, Telegram Login, роли редакторов, CMS или административную панель.
- Не делать внутренние страницы статей, эфиров, редакции, поиска, подписки или пожертвований функциональными.
- Не мигрировать весь архив текущего сайта и не строить автоматический импорт.
- Не копировать код, логотип, Postoni/Franklin или иные закрытые активы The Washington Post.
- Не выбирать и не подключать платный production-хостинг, домен или backend-провайдера.
- Не раздувать прототип дизайн-системой общего назначения или преждевременной CMS-архитектурой.

## Context and evidence

- Исходная страница содержит навигацию «Лента / Эфиры / Редакция», слоган «Наша точка зрения станет Вашей точкой опоры», блок свежих эфиров, достижения, обращение главного редактора Дмитрия Евстафьева, восемь целей развития, партнёров и контакты.
- Зафиксированы четыре актуальных заголовка эфиров и доступные изображения текущей «Авроры» в task research bundle.
- The Washington Post использует белый фон, почти чёрный текст, blackletter-мастхед, serif-заголовки, sans-serif-метаданные, тонкие правила и модульную газетную сетку без SaaS-карточек и теней.
- Локальный репозиторий: `/Users/minime/src/avrora-site`.
- Feature branch: `feature/homepage-prototype`.
- Из-за запрета на nested `claude` CLI Fable-проход недоступен в этом runtime; план подготовлен Minime и проверяется только cut-pass без расширения scope.

## Technical direction

- Next.js с TypeScript и App Router как основа, пригодная для будущих серверных функций без их реализации сейчас.
- Локально подключённые open-source шрифты: blackletter для мастхеда, контрастный serif для заголовков, нейтральный sans-serif для интерфейса.
- Собственные CSS-токены и обычные CSS Modules/global CSS; без тяжёлого UI-фреймворка.
- Данные прототипа вынести в typed fixture, чтобы контент не был размазан по JSX.
- Автоматические unit/component tests и один узкий Playwright smoke-набор для desktop/mobile.

## Validation commands

```bash
npm ci
npm run lint
npm run test -- --run
npm run build
npm run test:e2e
```

## Tasks

### Task 1: Bootstrap the editorial frontend foundation
**Goal:** Создать минимальную проверяемую Next.js-основу и визуальные токены прототипа.
**Serves:** Собственная разработка на GitHub и будущая расширяемость медиасайта без реализации backend раньше утверждения главной.

- [x] Scaffold a minimal Next.js TypeScript App Router project without a UI framework or backend dependencies.
- [x] Add local open-source font packages and define color, type, spacing, rule and max-width tokens matching the approved newspaper direction.
- [x] Create typed homepage fixtures from the retained Aurora facts and source links; do not copy Washington Post copy or assets.
- [x] Configure lint, unit/component testing and Playwright smoke testing with deterministic scripts.
- [x] Add focused tests for fixture integrity and the root page shell, then run the task-level checks.

### Task 2: Build the Aurora masthead and editorial navigation
**Goal:** Реализовать узнаваемую газетную шапку «Авроры» и верхнюю иерархию главной.
**Serves:** Указание написать «Аврора» готическим шрифтом по логике Washington Post и использовать его айдентику/типографику как основной референс.

- [x] Build a slim utility row, centered blackletter text masthead, Aurora tagline, section navigation and restrained action controls.
- [x] Make navigation and controls semantic, keyboard-accessible and responsive without cloning Washington Post trademarks or exact proprietary styling.
- [x] Add a compact mobile treatment that preserves the masthead and primary sections instead of collapsing into an empty generic header.
- [x] Add component tests for visible brand text, navigation landmarks, labels and mobile-safe structure.
- [x] Run lint and focused tests before the next task.

### Task 3: Compose the responsive Aurora homepage
**Goal:** Собрать полноценную главную с реальной фактурой «Авроры» и газетной редакционной иерархией.
**Serves:** Требование использовать текущую «Аврору» только как источник информации и сделать главную прототипом для утверждения всей визуальной системы.

- [x] Build a lead-news composition and supporting story grid from Aurora material, using headline scale, image hierarchy, whitespace and thin rules rather than rounded cards/shadows.
- [x] Add clearly separated modules for latest broadcasts, editorial statement, the eight development goals, achievements and partner/contact footer content.
- [x] Use only Aurora-owned/source imagery or neutral local placeholders with explicit provenance; optimize dimensions and avoid hotlink-dependent layout breakage.
- [x] Implement responsive desktop, tablet and mobile layouts with deliberate editorial re-ordering and no horizontal overflow.
- [x] Add component assertions and Playwright desktop/mobile smoke checks for key sections, masthead, viewport fit and primary navigation.

### Task 4: Perform the prototype acceptance pass
**Goal:** Довести прототип до состояния, которое можно безопасно показать Сане для визуального утверждения.
**Serves:** Утверждённая этапность «сначала главная — затем утверждение всей штуки» и публичный GitHub-формат.

- [ ] Run accessibility and semantic checks; fix contrast, heading order, image alt text, focus states and reduced-motion behavior within prototype scope.
- [ ] Review desktop and mobile screenshots against the approved Aurora-content/Washington-Post-language brief and remove generic template/SaaS styling.
- [ ] Update README with local commands, prototype scope, source attribution, open-source font choices and explicit deferred functionality.
- [ ] Run the full validation command set and record exact passing evidence.
- [ ] Confirm the final diff contains no secrets, personal email metadata, copied Washington Post assets or backend/CMS scope creep.

## Post-completion

- Create `fitz123/avrora` as a public repository and push only after the public-repo email-privacy gate is confirmed; local commits already use the GitHub no-reply identity.
- Configure squash-only merges, author-identity CI and GitHub secret scanning/push protection through the public-repo workflow.
- Open a PR for the prototype, complete CI/review, then provide Sanya with the public repository/preview and desktop/mobile evidence.
- Backend architecture for anonymous comments, moderation, Telegram editor login and multi-editor roles is a separate approved phase after visual acceptance.
