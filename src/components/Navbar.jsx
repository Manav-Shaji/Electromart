import { Container, Navbar, Nav, NavDropdown } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { toggleTheme } from "../redux/themeSlice.js";
import { userLogout } from "../redux/userSlice.js";

function AppNavbar({ cartCount = 0 }) {
  const cartLabel = `Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`;
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);
  const theme = useSelector((state) => state.theme.mode);
  const accountLabel = user ? user.name : "Account";
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(userLogout());
    toast.info("You have been logged out.");
    navigate("/");
  };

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
                aria-label={cartLabel}>
                Cart
                <span className="cart-count" aria-hidden="true">
                  {cartCount}
                </span>
              </Nav.Link>
              <Nav.Link as={NavLink} to="/favorites">
                Favorites
              </Nav.Link>
              <Nav.Link as={NavLink} to="/profile" className="account-link">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.7" />
                  <path
                    d="M5.5 20c.8-4 3-6 6.5-6s5.7 2 6.5 6"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
                <span>{accountLabel}</span>
              </Nav.Link>
              {user ? (
                <Nav.Link as="button" type="button" onClick={handleLogout}>
                  Sign out
                </Nav.Link>
              ) : (
                <Nav.Link as={NavLink} to="/login">
                  Sign in
                </Nav.Link>
              )}
              <button
                type="button"
                className="theme-toggle"
                onClick={() => dispatch(toggleTheme())}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>
                {theme === "light" ? "Dark" : "Light"}
              </button>
              {["admin", "seller"].includes(user?.role) && (
                <NavDropdown
                  title="Admin"
                  id="electromart-admin-menu"
                  align="end">
                  <NavDropdown.Item
                    as={NavLink}
                    to="/electromart/dashboard">
                    ElectroMart dashboard
                  </NavDropdown.Item>
                </NavDropdown>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default AppNavbar;
