import { Card } from "react-bootstrap";

function CartSummary({ cart, onCheckout }) {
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
          <strong>₹{totalPrice.toLocaleString("en-IN")}</strong>
        </div>
        <p className="summary-note">
          Taxes and delivery details are shown before checkout.
        </p>
        <button
          type="button"
          className="button-primary w-100"
          onClick={onCheckout}>
          Continue to checkout
        </button>
      </Card.Body>
    </Card>
  );
}

export default CartSummary;
