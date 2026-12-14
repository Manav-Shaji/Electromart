import { Container } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";

import AppNavbar from "../components/Navbar";
import { formatPrice } from "../utils/formatPrice";

function ProductDetails({
  products,
  onAddToCart,
  cart,
  cartCount,
  favorites,
  onToggleFavorite,
}) {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));
  const quantityInCart =
    cart.find((item) => item.id === product?.id)?.quantity ?? 0;
  const isOutOfStock = product?.stock === 0;
  const isAtStockLimit = product ? quantityInCart >= product.stock : false;
  const isUnavailable = isOutOfStock || isAtStockLimit;

  if (!product) {
    return (
      <>
        <AppNavbar cartCount={cartCount} />
        <main>
          <Container className="product-details-page">
            <div className="empty-results">
              <h1>Product not found</h1>
              <p>This item may no longer be available in the collection.</p>
              <Link className="button-primary" to="/">
                Back to collection
              </Link>
            </div>
          </Container>
        </main>
      </>
    );
  }

  let actionLabel = "Add to Cart";
  if (isOutOfStock) {
    actionLabel = "Out of Stock";
  } else if (isAtStockLimit) {
    actionLabel = "Max in cart";
  }

  let stockLabel = "In stock and ready to ship";
  if (product.stock === 0) {
    stockLabel = "Currently unavailable";
  } else if (product.stock <= 5) {
    stockLabel = `Only ${product.stock} left`;
  }

  return (
    <>
      <AppNavbar cartCount={cartCount} />
      <main>
        <Container className="product-details-page">
          <nav className="details-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Collection</Link>
            <span aria-hidden="true">/</span>
            <span>{product.name}</span>
          </nav>

          <article className="product-details">
            <div className="product-details__media">
              <img
                src={product.image}
                alt={product.imageAlt}
                className="product-details__image"
              />
              {product.imageCredit ? (
                <p className="product-details__image-note">
                  Photo:{" "}
                  <a
                    href={product.imageCredit.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer">
                    {product.imageCredit.title}
                  </a>{" "}
                  by{" "}
                  <a
                    href={product.imageCredit.authorUrl}
                    target="_blank"
                    rel="noopener noreferrer">
                    {product.imageCredit.author}
                  </a>
                </p>
              ) : null}
            </div>

            <div className="product-details__content">
              <span className="eyebrow">
                {product.brand} / {product.category}
              </span>
              <h1>{product.name}</h1>

              <div className="product-details__rating" aria-label={`${product.rating} out of 5 stars`}>
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="m10 1.8 2.5 5.1 5.6.8-4.1 4 .97 5.6L10 14.65l-4.97 2.62.95-5.58-4.05-3.96 5.6-.82L10 1.8Z" />
                </svg>
                <strong>{product.rating}</strong>
                <span>out of 5</span>
              </div>

              <p className="product-details__description">
                {product.description}
              </p>

              <button
                type="button"
                className="button-secondary product-details__favorite"
                aria-pressed={favorites.includes(product.id)}
                onClick={() => onToggleFavorite(product.id)}
              >
                {favorites.includes(product.id) ? "Remove from favorites" : "Save to favorites"}
              </button>

              <div className="product-details__price-row">
                <strong>{formatPrice(product.price)}</strong>
                <span className={isOutOfStock ? "stock-status stock-status--out" : "stock-status"}>
                  {stockLabel}
                </span>
              </div>

              <button
                type="button"
                className="button-primary product-details__add"
                disabled={isUnavailable}
                onClick={() => onAddToCart(product)}>
                {actionLabel}
                {!isUnavailable && (
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 12h14m-6-6 6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>

              <dl className="product-details__facts">
                <div>
                  <dt>Brand</dt>
                  <dd>{product.brand}</dd>
                </div>
                <div>
                  <dt>Category</dt>
                  <dd>{product.category}</dd>
                </div>
                <div>
                  <dt>Availability</dt>
                  <dd>{product.stock} in stock</dd>
                </div>
              </dl>
            </div>
          </article>
        </Container>
      </main>

      <footer className="store-footer">
        ElectroMart — considered tech for everyday life.
      </footer>
    </>
  );
}

export default ProductDetails;
