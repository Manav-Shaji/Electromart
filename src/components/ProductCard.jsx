import { Card, Button } from "react-bootstrap";
import { Heart, Star } from "lucide-react";
import { Link } from "react-router-dom";

function ProductCard({
  product,
  onAddToCart,
  quantityInCart,
  isFavorite,
  onToggleFavorite,
}) {
  let stockStatus;
  if (product.stock === 0) {
    stockStatus = {
      label: "Out of Stock",
      className: "product-stock--out",
    };
  } else if (product.stock <= 5) {
    stockStatus = {
      label: `Only ${product.stock} left`,
      className: "product-stock--low",
    };
  } else {
    stockStatus = {
      label: "In stock",
      className: "",
    };
  }

  const isOutOfStock = product.stock === 0;
  const isAtStockLimit = quantityInCart >= product.stock;
  const isUnavailable = isOutOfStock || isAtStockLimit;
  let actionLabel = "Add to Cart";
  if (isOutOfStock) {
    actionLabel = "Out of Stock";
  } else if (isAtStockLimit) {
    actionLabel = "Max in cart";
  }

  let imageNote = null;
  if (product.imageCredit) {
    imageNote = (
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
    );
  } else if (product.imageIsRepresentative) {
    imageNote = (
      <p className="product-card__image-note">Representative photo</p>
    );
  }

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
          <Heart
            fill={isFavorite ? "currentColor" : "none"}
            aria-hidden="true"
          />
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
        {imageNote}
        <span
          className="product-rating"
          role="img"
          aria-label={`Rated ${product.rating} out of 5`}>
          <Star fill="currentColor" aria-hidden="true" />
          {product.rating} <span aria-hidden="true">/ 5</span>
        </span>
        <p className="product-description">{product.description}</p>
        <p className="product-price">₹{product.price.toLocaleString("en-IN")}</p>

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
