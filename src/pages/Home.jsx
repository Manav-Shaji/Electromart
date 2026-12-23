import { useState } from "react";
import { Container } from "react-bootstrap";
import { ArrowRight, Package, ShieldCheck, Sparkles } from "lucide-react";

import AppNavbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import SortDropdown from "../components/SortDropdown";
import ProductList from "../components/ProductList";

function sortProducts(productsToSort, sortOption) {
  const sortedProducts = [...productsToSort];

  sortedProducts.sort((firstProduct, secondProduct) => {
    switch (sortOption) {
      case "price-asc":
        return firstProduct.price - secondProduct.price;
      case "price-desc":
        return secondProduct.price - firstProduct.price;
      case "rating-asc":
        return firstProduct.rating - secondProduct.rating;
      case "rating-desc":
        return secondProduct.rating - firstProduct.rating;
      case "name-asc":
        return firstProduct.name.localeCompare(secondProduct.name);
      case "name-desc":
        return secondProduct.name.localeCompare(firstProduct.name);
      default:
        return 0;
    }
  });

  return sortedProducts;
}

function Home({
  products,
  onAddToCart,
  cart,
  cartCount,
  favorites,
  onToggleFavorite,
}) {
  const [search, setSearch] = useState("");

  const [filters, setFilters] = useState({
    category: "All",
    brand: "All",
    stock: "All",
  });

  const [sortOption, setSortOption] = useState("default");
  const featuredProduct =
    products.find((product) => product.isFeatured) ?? products[0];

  let filteredProducts = [...products];
  if (search !== "") {
    const searchText = search.toLowerCase();
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(searchText) ||
        product.brand.toLowerCase().includes(searchText),
    );
  }
  if (filters.category !== "All") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === filters.category,
    );
  }
  if (filters.brand !== "All") {
    filteredProducts = filteredProducts.filter(
      (product) => product.brand === filters.brand,
    );
  }
  if (filters.stock === "In Stock") {
    filteredProducts = filteredProducts.filter((product) => product.stock > 0);
  } else if (filters.stock === "Out of Stock") {
    filteredProducts = filteredProducts.filter((product) => product.stock === 0);
  } else if (filters.stock !== "All") {
    filteredProducts = [];
  }

  const sortedProducts = sortProducts(filteredProducts, sortOption);

  const hasActiveFilters =
    search.trim() !== "" ||
    filters.category !== "All" ||
    filters.brand !== "All" ||
    filters.stock !== "All";

  const resetFilters = () => {
    setSearch("");
    setFilters({ category: "All", brand: "All", stock: "All" });
    setSortOption("default");
  };

  return (
    <>
      <AppNavbar cartCount={cartCount} />

      <main>
        <Container fluid className="storefront px-0">
          <section className="hero" aria-labelledby="hero-heading">
            <div className="hero-copy-block">
              <span className="eyebrow">Good gear, thoughtfully found</span>
              <h1 id="hero-heading">
                Make room for <em>better</em> tech.
              </h1>
              <p className="hero-copy">
                Everyday essentials and standout devices, picked to make work,
                play, and everything in between feel a little better.
              </p>
              <a className="button-primary" href="#catalog">
                Explore the collection
                <ArrowRight aria-hidden="true" />
              </a>
            </div>
            <div className="hero-visual">
              <img
                src={featuredProduct.image}
                alt={`${featuredProduct.name}, one of this week's featured picks`}
                fetchPriority="high"
              />
              <div className="hero-note">
                <span>Featured pick</span>
                <strong>{featuredProduct.name}</strong>
              </div>
            </div>
          </section>

          <section className="benefit-strip" aria-label="Shopping highlights">
            <div className="benefit">
              <ShieldCheck aria-hidden="true" />
              <span>Clear, honest product details</span>
            </div>
            <div className="benefit">
              <Package aria-hidden="true" />
              <span>Know what's in stock</span>
            </div>
            <div className="benefit">
              <Sparkles aria-hidden="true" />
              <span>Find a fit for your everyday</span>
            </div>
          </section>

          <section id="catalog" className="catalog" aria-labelledby="catalog-heading">
            <div className="section-heading">
              <div>
                <span className="eyebrow">The collection</span>
                <h2 id="catalog-heading">Find your next favorite.</h2>
              </div>
              <p>Explore useful tech from the brands you know and love.</p>
            </div>

            <div className="catalog-tools">
              <SearchBar search={search} onSearchChange={setSearch} />
              <FilterPanel
                filters={filters}
                onFilterChange={setFilters}
                products={products}
              />
            </div>

            <div className="results-toolbar">
              <span aria-live="polite">
                Showing <strong>{sortedProducts.length}</strong> of{" "}
                <strong>{products.length}</strong> products
              </span>
              <SortDropdown
                sortOption={sortOption}
                onSortChange={setSortOption}
              />
            </div>

            {sortedProducts.length > 0 ? (
              <ProductList
                products={sortedProducts}
                onAddToCart={onAddToCart}
                cart={cart}
                favorites={favorites}
                onToggleFavorite={onToggleFavorite}
              />
            ) : (
              <div className="empty-results">
                <h3>No products found</h3>
                <p>Try a different search or clear your filters to start over.</p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    className="button-primary"
                    onClick={resetFilters}>
                    Clear search and filters
                  </button>
                )}
              </div>
            )}
          </section>
        </Container>
      </main>

      <footer className="store-footer">
        ElectroMart — considered tech for everyday life.
      </footer>
    </>
  );
}

export default Home;
