import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "./App.css";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import AdminAddProduct from "./pages/AdminAddProduct";
import Favorites from "./pages/Favorites";
import Protect from "./utils/Protect";
import Unauthorized from "./pages/Unauthorized";
import { favoriteToggled } from "./redux/userSlice.js";

const CART_STORAGE_KEY = "electromart-cart";

function readSavedCart(products) {
  let savedCart;
  try {
    savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
  } catch (error) {
    console.error("Could not read the saved ElectroMart cart.", error);
    return [];
  }

  if (savedCart === null) {
    return [];
  }

  try {
    const savedItems = JSON.parse(savedCart);
    if (!Array.isArray(savedItems)) {
      throw new TypeError("Saved ElectroMart cart must be a list.");
    }

    const restoredItems = new Map();
    savedItems.forEach((savedItem) => {
      const product = products.find((item) => item.id === savedItem?.id);
      if (
        !product ||
        product.stock < 1 ||
        !Number.isSafeInteger(savedItem.quantity) ||
        savedItem.quantity < 1
      ) {
        console.warn("An invalid ElectroMart cart item was ignored.");
        return;
      }

      const quantity = Math.min(
        (restoredItems.get(product.id)?.quantity ?? 0) + savedItem.quantity,
        product.stock,
      );
      restoredItems.set(product.id, { ...product, quantity });
    });

    return [...restoredItems.values()];
  } catch (error) {
    console.error("Could not parse the saved ElectroMart cart.", error);
    return [];
  }
}

function saveCart(cart) {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    return true;
  } catch (error) {
    console.error("Could not save the ElectroMart cart.", error);
    return false;
  }
}

function App() {
  const products = useSelector((state) => state.products);
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);
  const favoritesKey = user?.email || "guest";
  const favorites = useSelector(
    (state) => state.user.favoritesByUser[favoritesKey] || [],
  );
  const toggleFavorite = (productId) => {
    const isFavorite = favorites.includes(productId);
    dispatch(favoriteToggled(productId));
    if (isFavorite) {
      toast.info("Removed from favorites.");
    } else {
      toast.success("Added to favorites.");
    }
  };
  const [cart, setCart] = useState(() => readSavedCart(products));
  const cartRef = useRef(cart);

  const addToCart = (product) => {
    if (product.stock <= 0) {
      toast.error("This product is out of stock.");
      return;
    }

    const currentCart = cartRef.current;
    const existingItem = currentCart.find((item) => item.id === product.id);
    if (existingItem && existingItem.quantity >= product.stock) {
      toast.error("You have reached the available stock limit.");
      return;
    }

    const nextCart = existingItem
      ? currentCart.map((item) =>
          item.id === product.id
            ? { ...product, quantity: item.quantity + 1 }
            : item,
        )
      : [...currentCart, { ...product, quantity: 1 }];

    cartRef.current = nextCart;
    setCart(nextCart);
    if (!saveCart(nextCart)) {
      toast.warning("Cart updated for this visit but could not be saved.");
      return;
    }
    toast.success(`${product.name} added to cart.`);
  };

  const updateQuantity = (productId, change) => {
    const nextCart = cartRef.current
      .map((item) => {
        if (item.id === productId) {
          const newQuantity = item.quantity + change;
          if (newQuantity > item.stock) {
            return item;
          }
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);

    cartRef.current = nextCart;
    setCart(nextCart);
    saveCart(nextCart);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={2000} />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              products={products}
              onAddToCart={addToCart}
              cart={cart}
              cartCount={cartCount}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              cartCount={cartCount}
              onUpdateQuantity={updateQuantity}
            />
          }
        />
        <Route
          path="/product/:id"
          element={
            <ProductDetails
              products={products}
              onAddToCart={addToCart}
              cart={cart}
              cartCount={cartCount}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route path="/auth" element={<Auth cartCount={cartCount} />} />
        <Route path="/login" element={<Auth cartCount={cartCount} />} />
        <Route path="/register" element={<Auth cartCount={cartCount} />} />
        <Route path="/profile" element={<Profile cartCount={cartCount} />} />
        <Route
          path="/favorites"
          element={
            <Favorites
              products={products}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onAddToCart={addToCart}
              cart={cart}
              cartCount={cartCount}
            />
          }
        />
        <Route
          path="/unauthorized"
          element={<Unauthorized cartCount={cartCount} />}
        />
        <Route element={<Protect />}>
        <Route path="/admin" element={<Admin cartCount={cartCount} />} />
        <Route
          path="/Admin/ListProducts"
          element={<Admin cartCount={cartCount} />}
        />
        <Route
          path="/admin/products/add"
          element={<AdminAddProduct cartCount={cartCount} />}
        />
        <Route
          path="/admin/products/:id/edit"
          element={<AdminAddProduct cartCount={cartCount} />}
        />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
