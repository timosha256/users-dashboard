# Users Dashboard

**Демо:** https://tim-users-dashboard.vercel.app

Тестовое на дашборд пользователей поверх `https://dummyjson.com/users`. Решил не делать "минимально проходимо", а собрать то, что я реально пишу на работе: Vite + React + TS, FSD, нормальный URL-state, тёмная тема, адаптив. Ниже коротко что и почему.

## Запуск

```bash
npm install
npm run dev
```

И открыть `http://localhost:5173`.

Скрипты:

- `npm run dev` — дев-сервер
- `npm run build` — `tsc -b` + прод-сборка
- `npm run preview` — поднять прод-сборку локально
- `npm run lint` / `npm run lint:fix` — ESLint
- `npm run format` — Prettier
- `npm test` / `npm run test:watch` — Vitest
- `npm run test:coverage` — покрытие

Если нужно поменять API — `VITE_API_BASE_URL` в `.env`, по умолчанию `https://dummyjson.com`.

## Стек и почему именно так

**UI: shadcn/ui + Tailwind v4.** В прод-проектах последние пару лет это базовый выбор. Компоненты копируются прямо в `src/shared/ui/`, поэтому я их правлю как обычный код, без вечного "оберну в свой Button". Tailwind v4 — конфиг в CSS, без `tailwind.config.js`.

**Серверное состояние: TanStack Query.** Кэш, дедуп, `placeholderData: keepPreviousData` чтобы при пагинации не моргали скелетоны — всё бесплатно. На таких задачах его не выбирать сложно объяснить.

**URL-state: nuqs.** Поиск, фильтры, сортировка, страница — всё пишется в search params. Это не "красиво", это требование: должны работать back/forward в браузере, и ссылку с конкретным срезом данных должно быть можно скинуть коллеге. На стороне React Query это автоматически меняет queryKey, дальше всё само.

**Роутинг: react-router v7 в SPA-режиме (`createBrowserRouter`).** Без framework-mode, без Next.js — задание мелкое, сервер не нужен. Страницы лениво грузятся через `React.lazy`, чтобы первый чанк был лёгкий.

**UI-state: zustand с persist.** Только под одну вещь — режим отображения (table/grid). Это персональная настройка пользователя, в URL ей делать нечего. Можно было бы и `useState` + ручной `localStorage.setItem`, но zustand тут это буквально три строчки и сразу даёт хук.

**Валидация ответов: zod.** Парсю всё, что приходит от API, через схему. На тестовом это выглядит избыточно, но я к этому привык: пока зависишь от внешнего API — лучше упасть на парсинге, чем потом ловить `Cannot read properties of undefined` где-то в третьем компоненте.

**Тема: next-themes.** Да, "next" в названии, но в Vite оно работает: `attribute="class"`, `system` по умолчанию, persist в localStorage, без FOUC.

**Графики: recharts.** Один маленький BarChart в виджете статистики. Темизируется через CSS-переменные.

**Тесты: Vitest + RTL.** Тот же конфиг что и Vite, не нужно отдельной инфраструктуры.

**Тулинг: Prettier, ESLint, Husky + lint-staged.** Pre-commit гоняет ESLint и Prettier по затронутым файлам. ESLint правилом `no-restricted-imports` следит за границами слоёв FSD — если я случайно из `entities` попробую затянуть `widgets`, оно упадёт.

## Архитектура (FSD)

Импорты строго **сверху вниз**:

```
app  →  pages  →  widgets  →  features  →  entities  →  shared
```

Слои одного уровня между собой не общаются. Это не моё хотелка — это сразу проверяется линтером (см. `eslint.config.js`, секция `fsdBoundaries`).

Что где лежит:

- **`src/app/`** — провайдеры (Query, Router, Theme, Nuqs), root-layout, глобальный CSS. Сюда падает всё, что должно быть на самом верху дерева.
- **`src/pages/`** — `users/`, `user-details/`, `not-found/`. Страница — тонкая, она только собирает виджеты и фичи в композицию.
- **`src/widgets/`** — `header`, `users-toolbar`, `users-table`, `users-grid`, `users-stats` (KPI + BarChart), `pagination`, `user-details-tabs`. Куски страницы, которые сами по себе осмысленны.
- **`src/features/`** — по одной фиче на действие: `search-users`, `filter-users`, `sort-users`, `paginate-users`, `toggle-view`, `toggle-theme`. У каждой свой UI и свой хук (`useSearchQuery`, `useGenderFilter`, `useSort`, `usePagination`, `useViewMode`).
- **`src/entities/user/`** — модель пользователя: типы, zod-схемы, `userApi`, фабрика queryKeys, хуки `useUsers` / `useUserById`, презентационные `UserCard` и `UserAvatar`.
- **`src/shared/`** — общие примитивы. `ui/` — shadcn-компоненты, `lib/` — `cn`, `debounce`, `formatters`, `test-utils`, `api/httpClient.ts` (axios + интерсептор ошибок), `config/` (env, constants, routes), `hooks/` (`useMediaQuery` через `useSyncExternalStore`, `useDebouncedValue`).

## Что в итоге на экране

- Поиск с дебаунсом 300 мс (через `/users/search`), пишется в `?q=`.
- Фильтр по полу (`/users/filter?key=gender&value=…`).
- Сортировка по столбцу таблицы — клик по заголовку циклирует `asc → desc → off`.
- Серверная пагинация, `keepPreviousData` чтобы при переключении страниц не было моргания.
- Тоггл "таблица / карточки", запоминается в localStorage. На мобилке принудительно карточки (таблица там бессмысленна).
- Виджет со статистикой сверху: total, распределение по полу, средний возраст, число стран + столбчатый чарт по возрастным группам. Считается на клиенте по выборке из 100 пользователей.
- Страница `/users/:id` со всем профилем, разнесённым по табам: Profile / Address / Company / Bank / (Crypto если есть).
- Тёмная / светлая / системная темы.

## Адаптивность

Брейкпоинты Tailwind: `sm 640 / md 768 / lg 1024 / xl 1280`.

На что обращать внимание:

- На <768px фильтры открываются в `Sheet` справа, на ≥768 — inline в тулбаре.
- На <768px таблица недоступна, рендерится грид-карточек — это делается через `useMediaQuery`, а не `hidden md:block`. Так экономится DOM и shadcn `<Table>` не пытается жить на 360px.
- KPI-сетка: 1 колонка → 2 → 4.
- Табы на странице деталей на узких экранах скроллятся горизонтально.

## Тесты

Скромно, но по делу — 5 файлов, 14 кейсов:

| Что                                    | Что проверяет                                                  |
| -------------------------------------- | -------------------------------------------------------------- |
| `shared/lib/debounce.test.ts`          | debounce реально откладывает, `cancel` отменяет                |
| `shared/lib/formatters.test.ts`        | `getInitials` / `capitalize` / `formatAddress` на пустых       |
| `entities/user/ui/UserCard.test.tsx`   | имя, контакты, fallback-инициалы, ссылка на детали             |
| `features/search-users/SearchInput.test.tsx` | чтение `?q=` из URL, кнопка clear                        |
| `widgets/pagination/UsersPagination.test.tsx` | диапазон/total, клик на "next"                          |

Запускается обычным `npm test`. Покрытие именно тем, что я бы покрыл и в реальном проекте: утилиты, презентационные компоненты, контракт между URL и UI. Не покрывал то, что и так проверяется типами или браузером.

## Чего сознательно не делал

- **Виртуализация списка.** У dummyjson всего ~208 пользователей и серверная пагинация. `react-virtual` тут только лишний код.
- **MSW.** Для пяти тестов хватило мокать React Query через провайдеры. На реальной фиче с тремя апи я бы поднял.
- **i18n.** Задание под одну локаль, добавить `i18next` это пара часов, но это уже не про тестовое.
- **E2E.** Vitest + RTL покрывают логику; Playwright я бы добавил в реальный проект, не сюда.
- **State manager на всё (Redux/MobX).** Серверное состояние закрывает Query, локальное UI-состояние — компонентами, постраничное — URL. Глобальный store здесь был бы пустой.

## Несколько мелочей, на которые мог не обратить внимание ревьюер

- В `useMediaQuery` стоит `useSyncExternalStore`, а не привычный `useState + addEventListener` — иначе React 19 ругается на setState в effect, и по делу.
- В `httpClient` есть interceptor, который нормализует axios-ошибки в обычные `Error` с человеческим `message`. Это чтобы ошибки React Query можно было показывать как `error.message` без `instanceof AxiosError`.
- Все цвета в CSS на OKLCH — это родной формат shadcn-токенов сейчас. Темнее/светлее настраивается одним числом, дизайнеру удобнее.
- `placeholderData: keepPreviousData` в `useUsers` — без него пагинация моргает скелетонами, и юзер видит "сломанный" интерфейс на 200 мс при каждой смене страницы.
