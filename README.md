# Mini Shop

Невеликий інтернет-магазин на Vue 3 + TypeScript. Фінальний проєкт (лабораторна 7) з курсу «Клієнтські вебсистеми», команда Team 1.

Дані про товари беруться з [DummyJSON](https://dummyjson.com/docs/products). Кошик, обране, замовлення й власні відгуки зберігаються в localStorage браузера.

Демо: <https://mini-shop-teal-zeta.vercel.app/>

[Проект](https://github.com/users/Harlamis/projects/2)

## Команда

| Учасник               | GitHub                                       | Що робив                                                                  |
| --------------------- | -------------------------------------------- | ------------------------------------------------------------------------- |
| Єгор Данилюк (тімлід) | [@Harlamis](https://github.com/Harlamis)     | налаштування проєкту і CI, API-шар, сторінка товару, відгуки, хедер, тема |
| Георгій Братецький    | [@GeorgeBr](https://github.com/GeorgeBr)     | каталог: картка товару, пошук, фільтр, сортування, пагінація, обране      |
| Діана Івасюк          | [@cultureowo](https://github.com/cultureowo) | кошик, оформлення замовлення, сторінки замовлень                          |

## Що вміє

- Каталог з пошуком, фільтром за категорією, сортуванням і пагінацією. Параметри зберігаються в URL, тож посиланням на відфільтрований каталог можна поділитися.
- Сторінка товару: галерея, знижка, наявність, схожі товари.
- Обране з лічильником у хедері.
- Кошик: зміна кількості в межах наявності, видалення, підсумок.
- Оформлення замовлення з валідацією форми. Якщо кошик порожній, на сторінку оформлення не пускає. Якщо форму почали заповнювати, перед виходом питає підтвердження.
- Історія замовлень: перегляд, скасування, видалення.
- Власні відгуки до товарів: додати, змінити, видалити.
- Світла і темна тема.
- Стани завантаження, помилки з кнопкою повтору та порожні стани на кожній сторінці з даними.
- Адаптивна верстка, починаючи з 360 px.

DummyJSON не зберігає створені дані. Тому замовлення відправляється на `POST /carts/add` (з відповіді беремо суми), а саме замовлення з власним `id` (UUID) зберігається локально.

## Стек

- Vue 3.5, TypeScript 6, Vite 8
- Vue Router 5, Pinia 4 + pinia-plugin-persistedstate
- Nuxt UI 4 і Tailwind CSS 4
- axios (окремий клієнт з перехопленням помилок, запити скасовуються через AbortController)
- VeeValidate + Zod для форм
- ESLint, oxlint, Prettier, Steiger (перевірка FSD), husky + lint-staged, commitlint

## Запуск локально

Потрібен Node.js 22.18+ або 24.12+ (у CI використовується 24).

```sh
git clone https://github.com/Harlamis/mini-shop.git
cd mini-shop
npm ci
npm run dev
```

Застосунок відкриється на <http://localhost:5173>.

Адреса API за замовчуванням — `https://dummyjson.com`. Щоб змінити її, створіть файл `.env.local`:

```
VITE_API_BASE_URL=https://dummyjson.com
```

## Скрипти

| Команда              | Що робить                                     |
| -------------------- | --------------------------------------------- |
| `npm run dev`        | dev-сервер з hot reload                       |
| `npm run build`      | перевірка типів і production-збірка в `dist/` |
| `npm run preview`    | локальний перегляд зібраного `dist/`          |
| `npm run type-check` | лише перевірка типів (`vue-tsc`)              |
| `npm run lint`       | oxlint + ESLint з автовиправленням            |
| `npm run lint:fsd`   | перевірка архітектури FSD (Steiger)           |
| `npm run format`     | Prettier для `src/`                           |

## Архітектура

Код організовано за [Feature-Sliced Design](https://feature-sliced.design/). Шари, від верхнього до нижнього:

```
src/
├── app/        запуск застосунку, роутер, Pinia, глобальні стилі
├── pages/      сторінки: catalog, product-details, favorites, cart, checkout, orders, order-details, not-found
├── widgets/    великі блоки інтерфейсу: app-layout (хедер), cart-summary
├── features/   дії користувача: add-to-cart, toggle-favorite, search-products, sort-products,
│               filter-by-category, checkout, manage-order, write-review, toggle-theme
├── entities/   бізнес-сутності: product, category, cart, favorite, order, review
└── shared/     усе без бізнес-логіки: api (http, ApiError), lib (useRequest, formatPrice…), ui, config
```

Правила, яких дотримуємось:

- Шар може імпортувати лише шари нижче за себе. Слайси одного шару одне одного не імпортують.
- Кожен слайс має `index.ts`, і ззовні імпортується лише через нього.
- Формат відповідей DummyJSON (DTO) знають тільки репозиторії в `entities/*/api`. Решта коду працює з моделями після мапера.

Steiger перевіряє ці правила в CI.

## Маршрути

| Шлях               | Сторінка                                      |
| ------------------ | --------------------------------------------- |
| `/`                | редирект на `/products`                       |
| `/products`        | каталог (`?q`, `?category`, `?sort`, `?page`) |
| `/products/:id`    | товар                                         |
| `/favorites`       | обране                                        |
| `/cart`            | кошик                                         |
| `/checkout`        | оформлення (лише з непорожнім кошиком)        |
| `/orders`          | мої замовлення                                |
| `/orders/:orderId` | деталі замовлення                             |
| будь-який інший    | 404                                           |

CI (GitHub Actions) на кожен PR і push у `main` запускає: oxlint + ESLint → Steiger → `vue-tsc` → `vite build`.
