import { useState } from "react";
import { Container, Form, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate } from "react-router-dom";

import AppNavbar from "../components/Navbar";
import { formatPrice } from "../utils/formatPrice";
import { changeUserRole } from "../redux/userSlice.js";
import { productDeleted } from "../redux/productsSlice.js";

function Admin({ cartCount }) {
  const user = useSelector((state) => state.user.currentUser);
  const users = useSelector((state) => state.user.users);
  const products = useSelector((state) => state.products);
  const dispatch = useDispatch();
  const [roleMessage, setRoleMessage] = useState("");

  if (!user || user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  const handleRoleChange = (email, role) => {
    dispatch(changeUserRole({ email, role }));
    setRoleMessage("User role updated.");
  };

  const handleDeleteProduct = (product) => {
    if (window.confirm(`Delete ${product.name} from the catalog?`)) {
      dispatch(productDeleted(product.id));
    }
  };

  return (
    <>
      <AppNavbar cartCount={cartCount} />
      <main className="admin-page">
        <Container>
          <header className="account-page-heading">
            <p className="section-eyebrow">Administration</p>
            <h1>Product list</h1>
            <Link className="btn btn-primary mt-3" to="/admin/products/add">
              Add product
            </Link>
          </header>
          <div className="admin-table-panel">
            <div className="table-responsive">
              <Table bordered hover className="admin-table mb-0">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Product Name</th>
                    <th>Brand</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product, index) => (
                    <tr key={product.id}>
                      <td>{index + 1}</td>
                      <td>{product.name}</td>
                      <td>{product.brand}</td>
                      <td>{product.category}</td>
                      <td>{formatPrice(product.price)}</td>
                      <td>{product.stock}</td>
                      <td className="d-flex gap-2">
                        <Link className="btn btn-sm btn-outline-primary" to={`/admin/products/${product.id}/edit`}>Edit</Link>
                        <button className="btn btn-sm btn-outline-danger" type="button" onClick={() => handleDeleteProduct(product)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </div>
          <header className="account-page-heading mt-5">
            <p className="section-eyebrow">Administration</p>
            <h2>User list</h2>
          </header>
          {roleMessage && (
            <p className="text-muted" role="status">
              {roleMessage}
            </p>
          )}
          <div className="admin-table-panel">
            <div className="table-responsive">
              <Table bordered hover className="admin-table mb-0">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="text-center">
                        No users found.
                      </td>
                    </tr>
                  ) : (
                    users.map((account) => (
                      <tr key={account.email}>
                        <td>{account.name}</td>
                        <td>{account.email}</td>
                        <td>
                          <Form.Select
                            aria-label={`Role for ${account.name}`}
                            value={account.role}
                            onChange={(event) =>
                              handleRoleChange(
                                account.email,
                                event.target.value,
                              )
                            }
                          >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                          </Form.Select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
            </div>
          </div>
        </Container>
      </main>
      <footer className="store-footer">
        ElectroMart — considered tech for everyday life.
      </footer>
    </>
  );
}

export default Admin;
