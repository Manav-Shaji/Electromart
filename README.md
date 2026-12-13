# ElectroMart

ElectroMart is an electronics-store practice project built with React and Vite.
It uses Redux Toolkit, React Bootstrap, React Router, Formik, and Yup.

## Run the project

```bash
npm install
npm run dev
```

Open the local address printed by Vite. Check the project with:

```bash
npm run lint
npm run build
```

## Where to find things

| Location | Purpose |
| --- | --- |
| `src/main.jsx` | Starts React, loads Bootstrap styles, and provides Redux. |
| `src/App.jsx` | Connects product, details, cart, favourites, account, and admin routes; owns cart state. |
| `src/pages/` | Store, product details, cart, favourites, account, and admin pages. |
| `src/components/` | Product cards, search, filters, sorting, cart items, and navigation. |
| `src/data/products.js` | Starter product catalog. |
| `src/redux/` | Product, user, and theme state, plus the Redux store. |
| `src/utils/formatPrice.js`, `src/validation/` | Price formatting and account form validation. |
| `src/App.css`, `src/index.css` | App and global styles. |

## How the app works

1. `src/main.jsx` makes the Redux store available to the app.
2. `src/App.jsx` connects URLs to pages and keeps the shared cart state.
3. Product and favourite actions use Redux; cart actions update cart state and save it in `localStorage`.
4. The Redux store saves the catalog, account-related state, favourites, and theme in `localStorage`.
5. Cart actions check product stock before adding items or increasing quantities.

## React concepts to notice

- Components display products, page content, and cart items.
- Props pass product data and event handlers to child components.
- Redux shares the catalog and favourites between pages.
- Array methods help display and select products.
- React Router connects URLs to page components.

> Demo only: account information stored in this browser is not real security and must not be used for real accounts.
