import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "./App.css";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";
import Checkout from "./pages/Checkout.jsx";
import OrderSuccess from "./pages/OrderSuccess.jsx";
import ElectromartAdminLayout from "./Layouts/ElectromartAdminLayout.jsx";
import ElectromartDashboard from "./Admin/ElectromartDashboard.jsx";
import CustomerManagement from "./Admin/CustomerManagement.jsx";
import DeviceManagement from "./Admin/DeviceManagement.jsx";
import DeviceEditor from "./Admin/DeviceEditor.jsx";
import Favorites from "./pages/Favorites";
import Protect from "./utils/Protect";
import Unauthorized from "./pages/Unauthorized";
import { favoriteToggled } from "./redux/userSlice.js";
import { loadFromStorage } from "./redux/store.js";

const CART_STORAGE_KEY = "electromart-cart";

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
  const [cart, setCart] = useState(() =>
    loadFromStorage(CART_STORAGE_KEY, []),
  );

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    if (product.stock <= 0) {
      toast.error("This product is out of stock.");
      return;
    }

    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem && existingItem.quantity >= product.stock) {
      toast.error("You have reached the available stock limit.");
      return;
    }

    const nextCart = existingItem
      ? cart.map((item) =>
          item.id === product.id
            ? { ...product, quantity: item.quantity + 1 }
            : item,
        )
      : [...cart, { ...product, quantity: 1 }];

    setCart(nextCart);
    toast.success(`${product.name} added to cart.`);
  };

  const updateQuantity = (productId, change) => {
    const nextCart = cart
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

    setCart(nextCart);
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
        <Route element={<Protect allowedRoles={["user", "seller", "admin"]} />}>
          <Route
            path="/checkout"
            element={
              <Checkout cart={cart} onClearCart={() => setCart([])} />
            }
          />
          <Route
            path="/order-success/:orderId"
            element={<OrderSuccess />}
          />
        </Route>
        <Route element={<Protect allowedRoles={["admin", "seller"]} />}>
          <Route element={<ElectromartAdminLayout cartCount={cartCount} />}>
            <Route
              path="/electromart/dashboard"
              element={
                <ElectromartDashboard
                  devices={products}
                  deviceLabel="devices"
                />
              }
            />
            <Route
              path="/devices"
              element={<DeviceManagement />}
            />
            <Route
              path="/devices/add"
              element={<DeviceEditor />}
            />
            <Route
              path="/devices/:id/edit"
              element={<DeviceEditor />}
            />
            <Route element={<Protect allowedRoles={["admin"]} />}>
              <Route
                path="/admin/customers"
                element={<CustomerManagement />}
              />
            </Route>
            <Route
              path="/dashboard"
              element={<Navigate to="/electromart/dashboard" replace />}
            />
            <Route
              path="/product/list"
              element={<Navigate to="/devices" replace />}
            />
            <Route
              path="/Admin/ListProducts"
              element={<Navigate to="/devices" replace />}
            />
            <Route
              path="/admin/products/add"
              element={<Navigate to="/devices/add" replace />}
            />
            <Route
              path="/admin/users"
              element={<Navigate to="/admin/customers" replace />}
            />
            <Route
              path="/admin"
              element={<Navigate to="/electromart/dashboard" replace />}
            />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
