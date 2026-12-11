import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

import { formatPrice } from "../utils/formatPrice";

function ProductCard({
  product,
  onAddToCart,
  quantityInCart,
  isFavorite,
  onToggleFavorite,
}) {
  const getStockStatus = () => {
    if (product.stock === 0) {
      return {
        label: "Out of Stock",
        className: "product-stock--out",
      };
    }

    if (product.stock <= 5) {
      return {
        label: `Only ${product.stock} left`,
        className: "product-stock--low",
      };
    }

    return {
      label: "In stock",
      className: "",
    };
  };

  const stockStatus = getStockStatus();
  const isOutOfStock = product.stock === 0;
  const isAtStockLimit = quantityInCart >= product.stock;
  const isUnavailable = isOutOfStock || isAtStockLimit;
  const actionLabel = isOutOfStock
    ? "Out of Stock"
    : isAtStockLimit
      ? "Max in cart"
      : "Add to Cart";

  return (
    <Card as="article" className="product-card">
      <div className="product-card__media">
        <Link
          to={`/product/${product.id}`}
          className="product-card__media-link"
          aria-label={`View details for ${product.name}`}>
          <Card.Img
            variant="top"
            src={product.image}
            alt={product.imageAlt}
            className="product-image"
            loading="lazy"
            decoding="async"
          />
        </Link>
        <span className={`badge product-stock ${stockStatus.className}`}>
          {stockStatus.label}
        </span>
        <button
          className="product-favorite-button"
          type="button"
          aria-label={isFavorite ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product.id)}
        >
          <svg viewBox="0 0 24 24" fill={isFavorite ? "currentColor" : "none"} aria-hidden="true">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
          </svg>
        </button>
      </div>
      <Card.Body className="d-flex flex-column">
        <p className="product-category">{product.category}</p>
        <Card.Title>
          <Link
            to={`/product/${product.id}`}
            className="product-card__title-link">
            {product.name}
          </Link>
        </Card.Title>
        <p className="product-brand">{product.brand}</p>
        {product.imageCredit ? (
          <p className="product-card__image-note">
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
            </a>{" "}
            ·{" "}
            <a
              href={product.imageCredit.licenseUrl}
              target="_blank"
              rel="noopener noreferrer">
              {product.imageCredit.license}
            </a>
          </p>
        ) : product.imageIsRepresentative ? (
          <p className="product-card__image-note">Representative photo</p>
        ) : null}
        <span
          className="product-rating"
          role="img"
          aria-label={`Rated ${product.rating} out of 5`}>
          <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="m10 1.8 2.5 5.1 5.6.8-4.1 4 .97 5.6L10 14.65l-4.97 2.62.95-5.58-4.05-3.96 5.6-.82L10 1.8Z" />
          </svg>
          {product.rating} <span aria-hidden="true">/ 5</span>
        </span>
        <p className="product-description">{product.description}</p>
        <p className="product-price">{formatPrice(product.price)}</p>

        <Button
          className="mt-auto"
          disabled={isUnavailable}
          aria-label={
            isUnavailable
              ? `${product.name}: ${actionLabel}`
              : `Add ${product.name} to cart`
          }
          onClick={() => onAddToCart(product)}>
          {actionLabel}
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
