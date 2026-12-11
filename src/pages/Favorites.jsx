import { Link } from "react-router-dom";
import AppNavbar from "../components/Navbar";
import ProductList from "../components/ProductList";

function Favorites({
  products,
  favorites,
  onToggleFavorite,
  onAddToCart,
  cart,
  cartCount,
}) {
  const savedProducts = products.filter((product) =>
    favorites.includes(product.id),
  );

  return (
    <>
      <AppNavbar cartCount={cartCount} />
      <main className="container py-5">
        <header className="account-page-heading">
          <p className="section-eyebrow">Saved for later</p>
          <h1>My favorites</h1>
          <p>{savedProducts.length} saved products</p>
        </header>
        {savedProducts.length ? (
          <ProductList
            products={savedProducts}
            cart={cart}
            favorites={favorites}
            onAddToCart={onAddToCart}
            onToggleFavorite={onToggleFavorite}
          />
        ) : (
          <div className="empty-results">
            <h2>No favorites yet</h2>
            <p>Save a product from the collection and it will appear here.</p>
            <Link className="button-primary" to="/">Browse products</Link>
          </div>
        )}
      </main>
      <footer className="store-footer">
        ElectroMart — considered tech for everyday life.
      </footer>
    </>
  );
}

export default Favorites;
