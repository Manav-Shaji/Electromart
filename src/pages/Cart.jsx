import { Row, Col } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

import AppNavbar from "../components/Navbar";
import CartItem from "../components/CartItem";
import CartSummary from "../components/CartSummary";

function Cart({ cart, cartCount, onUpdateQuantity }) {
  const navigate = useNavigate();
  let cartHeading = "Your next favorite is just around the corner.";
  if (cartCount === 1) {
    cartHeading = "1 item ready when you are.";
  } else if (cartCount > 1) {
    cartHeading = `${cartCount} items ready when you are.`;
  }

  return (
    <>
      <AppNavbar cartCount={cartCount} />

      <main className="cart-page">
        <header className="cart-heading">
          <span className="eyebrow">Your selection</span>
          <h1>Shopping cart</h1>
          <p>{cartHeading}</p>
        </header>

        {cart.length > 0 ? (
          <Row className="g-4">
            <Col xs={12} lg={8}>
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={onUpdateQuantity}
                />
              ))}
            </Col>
            <Col xs={12} lg={4}>
              <CartSummary
                cart={cart}
                onCheckout={() => navigate("/checkout")}
              />
            </Col>
          </Row>
        ) : (
          <div className="empty-cart">
            <svg
              className="empty-cart__icon"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true">
              <path
                d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.5L21 8H6"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="10" cy="20" r="1.3" fill="currentColor" />
              <circle cx="18" cy="20" r="1.3" fill="currentColor" />
            </svg>
            <h2>Your cart is taking a breather.</h2>
            <p>Take a look around and find something you'll love using.</p>
            <Link to="/" className="button-primary">
              Continue exploring
            </Link>
          </div>
        )}
      </main>
      <footer className="store-footer">
        ElectroMart — considered tech for everyday life.
      </footer>
    </>
  );
}

export default Cart;
