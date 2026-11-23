import { Card, Button, Row, Col } from "react-bootstrap";

function CartItem({ item, onUpdateQuantity }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Card as="article" className="cart-item mb-3">
      <Card.Body>
        <Row className="align-items-center g-3">
          <Col xs={4} md={2}>
            <div className="cart-image-wrap">
              <Card.Img
                src={item.image}
                alt={item.name}
                className="cart-image"
                loading="lazy"
              />
            </div>
          </Col>

          <Col xs={8} md={4}>
            <h2>{item.name}</h2>
            <p className="cart-item__brand">{item.brand}</p>
            <strong>{formatPrice(item.price)}</strong>
          </Col>

          <Col xs={7} md={3}>
            <div
              className="quantity-controls"
              role="group"
              aria-label={`Quantity: ${item.quantity}`}>
              <Button
                variant="outline-secondary"
                aria-label={`Remove one ${item.name} from cart`}
                onClick={() => onUpdateQuantity(item.id, -1)}>
                −
              </Button>

              <span className="quantity-value" aria-live="polite">
                {item.quantity}
              </span>

              <Button
                variant="outline-secondary"
                disabled={item.quantity >= item.stock}
                aria-label={`Add one ${item.name} to cart`}
                onClick={() => onUpdateQuantity(item.id, 1)}>
                +
              </Button>
            </div>
          </Col>

          <Col xs={5} md={3} className="text-end">
            <strong className="cart-line-total">
              {formatPrice(item.price * item.quantity)}
            </strong>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
}

export default CartItem;
