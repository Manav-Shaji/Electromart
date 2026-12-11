import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productsSlice.js";
import themeReducer from "./themeSlice.js";
import userReducer from "./userSlice.js";

const USER_STORAGE_KEY = "electromart-user-state";
const PRODUCTS_STORAGE_KEY = "electromart-products";

function loadUserState() {
  try {
    const savedState = localStorage.getItem(USER_STORAGE_KEY);
    if (!savedState) {
      return { users: [], currentUser: null, favoritesByUser: {} };
    }

    const userState = JSON.parse(savedState);
    if (
      !userState ||
      typeof userState !== "object" ||
      !Array.isArray(userState.users)
    ) {
      throw new TypeError("Saved ElectroMart user state is invalid.");
    }

    return {
      ...userState,
      favoritesByUser:
        userState.favoritesByUser &&
        typeof userState.favoritesByUser === "object" &&
        !Array.isArray(userState.favoritesByUser)
          ? Object.fromEntries(
              Object.entries(userState.favoritesByUser)
                .filter(([, ids]) => Array.isArray(ids))
                .map(([email, ids]) => [
                  email,
                  [...new Set(ids.filter(Number.isSafeInteger))],
                ]),
            )
          : {},
    };
  } catch (error) {
    console.error("Could not read saved ElectroMart account data.", error);
    return { users: [], currentUser: null, favoritesByUser: {} };
  }
}

const store = configureStore({
  reducer: {
    user: userReducer,
    theme: themeReducer,
    products: productsReducer,
  },
  preloadedState: {
    user: loadUserState(),
  },
});

let currentTheme = store.getState().theme.mode;
document.documentElement.dataset.theme = currentTheme;

store.subscribe(() => {
  const state = store.getState();

  try {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(state.user));
    localStorage.setItem("theme", state.theme.mode);
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(state.products));
  } catch (error) {
    console.error("Could not save ElectroMart application state.", error);
  }

  if (state.theme.mode !== currentTheme) {
    currentTheme = state.theme.mode;
    document.documentElement.dataset.theme = currentTheme;
  }
});

export default store;
