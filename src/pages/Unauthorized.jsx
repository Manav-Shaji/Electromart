import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import AppNavbar from "../components/Navbar";

function Unauthorized({ cartCount }) {
  return (
    <>
      <AppNavbar cartCount={cartCount} />
      <main className="account-page">
        <Container>
          <h1>403 - Unauthorized</h1>
          <p>You do not have permission to access this page.</p>
          <Link className="btn btn-primary" to="/">
            Return to the store
          </Link>
        </Container>
      </main>
    </>
  );
}

export default Unauthorized;
