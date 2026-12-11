import { createSlice } from "@reduxjs/toolkit";
import starterProducts from "../data/products.js";

const STORAGE_KEY = "electromart-products";

function isValidProduct(product) {
  return (
    product !== null &&
    typeof product === "object" &&
    !Array.isArray(product) &&
    Number.isSafeInteger(product.id) &&
    product.id > 0 &&
    ["name", "brand", "category", "description", "image", "imageAlt"].every(
      (field) => typeof product[field] === "string",
    ) &&
    Number.isFinite(product.price) &&
    Number.isFinite(product.rating) &&
    Number.isSafeInteger(product.stock) &&
    product.stock >= 0
  );
}

function loadProducts() {
  try {
    const savedProducts = localStorage.getItem(STORAGE_KEY);
    if (!savedProducts) {
      return starterProducts;
    }

    const products = JSON.parse(savedProducts);
    if (!Array.isArray(products)) {
      throw new TypeError("Saved ElectroMart products must be a list.");
    }
    const validProducts = products.filter(isValidProduct);
    if (validProducts.length !== products.length) {
      console.warn("Some invalid ElectroMart products were ignored.");
    }
    return validProducts;
  } catch (error) {
    console.error("Could not read saved ElectroMart products.", error);
    return starterProducts;
  }
}

const productsSlice = createSlice({
  name: "products",
  initialState: loadProducts(),
  reducers: {
    productAdded(state, action) {
      const nextId = Math.max(Date.now(), ...state.map((product) => product.id + 1));
      state.push({ ...action.payload, id: nextId });
    },
    productUpdated(state, action) {
      const index = state.findIndex((product) => product.id === action.payload.id);
      if (index !== -1) {
        state[index] = action.payload;
      }
    },
    productDeleted(state, action) {
      return state.filter((product) => product.id !== action.payload);
    },
  },
});

export const { productAdded, productUpdated, productDeleted } = productsSlice.actions;
export default productsSlice.reducer;
