import { Card } from "react-bootstrap";

function CartSummary({ cart }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const distinctProducts = cart.length;

  const totalUnits = cart.reduce((total, item) => total + item.quantity, 0);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <Card as="aside" className="cart-summary">
      <Card.Body>
        <h2>Order summary</h2>

        <div className="summary-row">
          <span>Products</span>
          <strong>{distinctProducts}</strong>
        </div>

        <div className="summary-row">
          <span>Items</span>
          <strong>{totalUnits}</strong>
        </div>

        <div className="summary-total">
          <span>Subtotal</span>
          <strong>{formatPrice(totalPrice)}</strong>
        </div>
        <p className="summary-note">
          Taxes and delivery details are shown before checkout.
        </p>
      </Card.Body>
    </Card>
  );
}

export default CartSummary;
