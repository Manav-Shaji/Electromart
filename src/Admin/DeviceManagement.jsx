import { Container, Form, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import {
  changeUserRole,
  DEMO_ADMIN_EMAIL,
} from "../redux/userSlice.js";
import { productDeleted } from "../redux/productsSlice.js";

function DeviceManagement() {
  const users = useSelector((state) => state.user.users);
  const products = useSelector((state) => state.products);
  const currentUser = useSelector((state) => state.user.currentUser);
  const visibleProducts =
    currentUser?.role === "admin"
      ? products
      : products.filter(
          (product) => product.sellerEmail === currentUser?.email,
        );
  const dispatch = useDispatch();

  const handleRoleChange = (email, role) => {
    dispatch(changeUserRole({ email, role }));
    toast.success("User role updated.");
  };

  const handleDeleteProduct = (product) => {
    if (window.confirm(`Delete ${product.name} from the catalog?`)) {
      dispatch(productDeleted(product.id));
      toast.success("Product removed from the catalog.");
    }
  };

  return (
    <>
      <main className="admin-page">
        <Container>
          <header className="account-page-heading">
            <p className="section-eyebrow">Administration</p>
            <h1>Product list</h1>
            <Link className="btn btn-primary mt-3" to="/devices/add">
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
                  {visibleProducts.map((product, index) => (
                    <tr key={product.id}>
                      <td>{index + 1}</td>
                      <td>{product.name}</td>
                      <td>{product.brand}</td>
                      <td>{product.category}</td>
                      <td>₹{product.price.toLocaleString("en-IN")}</td>
                      <td>{product.stock}</td>
                      <td className="d-flex gap-2">
                        <Link className="btn btn-sm btn-outline-primary" to={`/devices/${product.id}/edit`}>Edit</Link>
                        <button className="btn btn-sm btn-outline-danger" type="button" onClick={() => handleDeleteProduct(product)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </div>
          {currentUser?.role === "admin" && (
          <>
          <header className="account-page-heading mt-5">
            <p className="section-eyebrow">Administration</p>
            <h2>User list</h2>
          </header>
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
                            disabled={account.email === DEMO_ADMIN_EMAIL}
                            onChange={(event) =>
                              handleRoleChange(
                                account.email,
                                event.target.value,
                              )
                            }
                          >
                            <option value="user">User</option>
                            <option value="seller">Seller</option>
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
          </>
          )}
        </Container>
      </main>
      <footer className="store-footer">
        ElectroMart — considered tech for everyday life.
      </footer>
    </>
  );
}

export default DeviceManagement;
