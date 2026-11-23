import { Container, Navbar, Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";

function AppNavbar({ cartCount = 0 }) {
  return (
    <>
      <div className="announcement-bar">
        Good gear for every day — discover something worth keeping
      </div>
      <Navbar expand="lg" className="store-nav">
        <Container>
          <Navbar.Brand as={NavLink} to="/">
            <svg
              className="brand-mark"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true">
              <rect x="3" y="3" width="11" height="11" rx="3" fill="currentColor" />
              <rect
                x="18"
                y="3"
                width="11"
                height="11"
                rx="3"
                fill="currentColor"
                opacity=".55"
              />
              <rect
                x="3"
                y="18"
                width="11"
                height="11"
                rx="3"
                fill="currentColor"
                opacity=".55"
              />
              <rect x="18" y="18" width="11" height="11" rx="3" fill="currentColor" />
            </svg>
            ElectroMart
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="main-navbar" aria-label="Toggle navigation" />

          <Navbar.Collapse id="main-navbar">
            <Nav className="ms-auto">
              <Nav.Link as={NavLink} to="/" end>
                Discover
              </Nav.Link>
              <Nav.Link
                as={NavLink}
                to="/cart"
                aria-label={`Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}>
                Cart
                <span className="cart-count" aria-hidden="true">
                  {cartCount}
                </span>
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default AppNavbar;
