import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

function ElectromartSideNavbar() {
  const currentUser = useSelector((state) => state.user.currentUser);
  const links = [
    { to: "/electromart/dashboard", label: "Dashboard" },
    { to: "/devices", label: "Device catalog" },
    ...(currentUser?.role === "admin"
      ? [{ to: "/admin/customers", label: "Customers" }]
      : []),
  ];

  return (
    <aside className="admin-sidebar border-end flex-shrink-0 p-3">
      <nav className="nav flex-column gap-2" aria-label="Admin navigation">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `admin-sidebar-link nav-link${isActive ? " active fw-semibold" : ""}`
            }>
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default ElectromartSideNavbar;
