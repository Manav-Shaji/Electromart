import { useDispatch, useSelector } from "react-redux";
import { changeUserRole } from "../redux/userSlice.js";

const ROLES = ["user", "seller", "admin"];

function CustomerManagement() {
  const dispatch = useDispatch();
  const users = useSelector((state) =>
    state.user.users || state.user.accounts || [],
  );

  return (
    <main className="admin-page" style={{ padding: "2rem" }}>
      <section style={{ maxWidth: "960px", margin: "0 auto" }}>
        <h1>User roles</h1>
        <div className="table-responsive">
          <table className="table">
            <thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.email}>
                  <td>{user.name || user.fullName || "N/A"}</td>
                  <td>{user.email}</td>
                  <td>
                    <select
                      aria-label={`Role for ${user.email}`}
                      value={user.role || "user"}
                      disabled={user.role === "admin"}
                      onChange={(event) =>
                        dispatch(changeUserRole({ email: user.email, role: event.target.value }))
                      }>
                      {ROLES.map((role) => <option key={role} value={role}>{role}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default CustomerManagement;
