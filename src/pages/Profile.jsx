import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import AppNavbar from "../components/Navbar";

import { updateUserProfile, userLogout } from "../redux/userSlice.js";

function Profile({ cartCount }) {
  const user = useSelector((state) => state.user.currentUser);
  const users = useSelector((state) => state.user.users);
  const orders = useSelector((state) => state.orders || []);
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [profileError, setProfileError] = useState("");
  const navigate = useNavigate();

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name")).trim();

    if (!name) {
      setProfileError("Please enter a name that is not only whitespace.");
      setIsEditing(true);
      return;
    }

    setProfileError("");
    const email = String(formData.get("email")).trim().toLowerCase();
    const emailIsUsed = users.some(
      (account) => account.email !== user.email && account.email === email,
    );
    if (emailIsUsed) {
      setProfileError("An account already exists with this email.");
      setIsEditing(true);
      return;
    }

    dispatch(updateUserProfile({
      oldEmail: user.email,
      profile: {
      name,
      email,
      phone: String(formData.get("phone")).trim(),
      location: String(formData.get("location")).trim(),
      },
    }));
    setIsEditing(false);
    toast.success("Profile updated successfully.");
  };

  const handleLogout = () => {
    dispatch(userLogout());
    toast.info("You have been logged out.");
    navigate("/auth");
  };

  const handleCancel = () => {
    setProfileError("");
    setIsEditing(false);
  };

  const userOrders = orders
    .filter((order) => order.userEmail === user?.email)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const totalOrders = userOrders.length;
  const totalSpent = userOrders.reduce(
    (total, order) => total + Number(order.totalAmount || 0),
    0,
  );
  const recentOrders = userOrders.slice(0, 3);

  const firstName = user.name.split(" ")[0];
  const initials = user.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <>
      <AppNavbar cartCount={cartCount} />
      <main className="profile-page">
        <header className="profile-heading">
          <span className="eyebrow">My account</span>
          <h1>Good to see you, {firstName}.</h1>
        </header>

        <section className="profile-layout" aria-label="Profile">
          <aside className="profile-summary">
            <div className="profile-avatar" aria-hidden="true">{initials}</div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <div className="profile-summary__meta">
              <div>
                <strong>{user.role === "admin" ? "Admin" : "Member"}</strong>
                <span>
                  ElectroMart {user.role === "admin" ? "administrator" : "account"}
                </span>
              </div>
              <div>
                <strong>{totalOrders}</strong>
                <span>Orders placed</span>
              </div>
              <div>
                <strong>₹{totalSpent.toLocaleString("en-IN")}</strong>
                <span>Total spent</span>
              </div>
            </div>
            <button type="button" className="profile-logout" onClick={handleLogout}>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M10 5H5v14h5M14 8l4 4-4 4m4-4H9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Logout
            </button>
          </aside>

          <div className="profile-details">
            <div className="profile-details__header">
              <div>
                <span>Personal information</span>
                <h2>Profile details</h2>
              </div>
              {!isEditing && (
                <button type="button" className="profile-edit" onClick={() => setIsEditing(true)}>
                  Edit profile
                </button>
              )}
            </div>

            {isEditing ? (
              <form className="profile-form" onSubmit={handleSubmit}>
                {profileError && (
                  <p className="profile-error" role="alert">{profileError}</p>
                )}
                <div className="profile-field">
                  <label htmlFor="profile-name">Full name</label>
                  <input id="profile-name" name="name" defaultValue={user.name} required />
                </div>
                <div className="profile-field">
                  <label htmlFor="profile-email">Email address</label>
                  <input id="profile-email" name="email" type="email" defaultValue={user.email} required />
                </div>
                <div className="profile-field">
                  <label htmlFor="profile-phone">Phone</label>
                  <input id="profile-phone" name="phone" type="tel" defaultValue={user.phone} placeholder="Add phone number" />
                </div>
                <div className="profile-field">
                  <label htmlFor="profile-location">Location</label>
                  <input id="profile-location" name="location" defaultValue={user.location} placeholder="City, Country" />
                </div>
                <div className="profile-form__actions">
                  <button type="button" className="profile-cancel" onClick={handleCancel}>Cancel</button>
                  <button type="submit" className="button-primary">Save changes</button>
                </div>
              </form>
            ) : (
              <dl className="profile-data">
                <div>
                  <dt>Full name</dt>
                  <dd>{user.name}</dd>
                </div>
                <div>
                  <dt>Email address</dt>
                  <dd>{user.email}</dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>{user.phone || "Not added"}</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>{user.location || "Not added"}</dd>
                </div>
              </dl>
            )}
          </div>
        </section>

        {recentOrders.length > 0 && (
          <section className="profile-orders" aria-labelledby="recent-orders">
            <div className="profile-orders__header">
              <div>
                <span>My account</span>
                <h2 id="recent-orders">Recent orders</h2>
              </div>
              <button
                type="button"
                className="profile-edit"
                onClick={() => navigate("/")}>
                Continue shopping
              </button>
            </div>
            <div className="profile-order-list">
              {recentOrders.map((order) => (
                <div className="profile-order-row" key={order.id}>
                  <div>
                    <strong>{order.id}</strong>
                    <span>{new Date(order.date).toLocaleString("en-IN")}</span>
                  </div>
                  <div>
                    <strong>{order.totalItems} items</strong>
                    <span>
                      ₹{order.totalAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}

export default Profile;
