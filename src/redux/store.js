import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productsSlice.js";
import themeReducer from "./themeSlice.js";
import userReducer from "./userSlice.js";
import ordersReducer from "./ordersSlice.js";

const USER_STORAGE_KEY = "electromart-user-state";
const PRODUCTS_STORAGE_KEY = "electromart-products";

export function loadFromStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

const store = configureStore({
  reducer: {
    user: userReducer,
    theme: themeReducer,
    products: productsReducer,
    orders: ordersReducer,
  },
  preloadedState: {
    user: loadFromStorage(USER_STORAGE_KEY, {
      users: [],
      currentUser: null,
      favoritesByUser: {},
    }),
  },
});

let currentTheme = store.getState().theme.mode;
document.documentElement.dataset.theme = currentTheme;

store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(state.user));
  localStorage.setItem("theme", state.theme.mode);
  localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(state.products));
  localStorage.setItem("electromart-orders", JSON.stringify(state.orders));

  if (state.theme.mode !== currentTheme) {
    currentTheme = state.theme.mode;
    document.documentElement.dataset.theme = currentTheme;
  }
});

export default store;
