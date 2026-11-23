import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";

function App() {
  const [cart, setCart] = useState([]);

  // Add product to cart
  const addToCart = (product) => {
    if (product.stock <= 0) return;

    setCart((previous) => {
      const existingItem = previous.find((item) => item.id === product.id);

      if (existingItem) {
        if (existingItem.quantity >= product.stock) {
          return previous;
        }

        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [
        ...previous,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  // Increase or decrease cart quantity
  const updateQuantity = (productId, change) => {
    setCart((previous) =>
      previous
        .map((item) => {
          if (item.id === productId) {
            const newQuantity = item.quantity + change;

            if (newQuantity > item.stock) {
              return item;
            }

            return {
              ...item,
              quantity: newQuantity,
            };
          }

          return item;
        })
        .filter((item) => item.quantity > 0),
    );
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Home onAddToCart={addToCart} cart={cart} cartCount={cartCount} />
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
              onAddToCart={addToCart}
              cart={cart}
              cartCount={cartCount}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
