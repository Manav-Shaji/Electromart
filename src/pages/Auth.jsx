import { useState } from "react";
import { Formik } from "formik";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import AppNavbar from "../components/Navbar";
import {
  loginSchema,
  registrationSchema,
} from "../validation/authSchema";
import {
  DEMO_ADMIN_EMAIL,
  userLogin,
  userRegister,
} from "../redux/userSlice.js";

function Auth({ cartCount }) {
  const location = useLocation();
  const [mode, setMode] = useState(
    location.pathname === "/register" ? "register" : "login",
  );
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);
  const users = useSelector((state) => state.user.users);

  if (user) {
    return <Navigate to="/profile" replace />;
  }

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setMessage("");
    navigate(nextMode === "register" ? "/register" : "/login");
  };

  const handleSubmit = (values) => {
    setMessage("");

    if (mode === "register") {
      const email = values.email.trim().toLowerCase();
      if (users.some((account) => account.email === email)) {
        setMessage("An account already exists with this email.");
        return;
      }

      const profile = {
        name: values.name.trim(),
        email,
        phone: "",
        location: "",
        role: email === DEMO_ADMIN_EMAIL ? "admin" : "user",
      };
      dispatch(userRegister({ ...profile, password: values.password }));
      dispatch(userLogin(profile));
      navigate("/profile");
      return;
    }

    const email = values.email.trim().toLowerCase();
    const account = users.find(
      (item) => item.email === email && item.password === values.password,
    );
    if (!account) {
      setMessage("Email or password is incorrect.");
      return;
    }

    dispatch(
      userLogin({
        name: account.name,
        email: account.email,
        phone: account.phone || "",
        location: account.location || "",
        role: account.role === "admin" ? "admin" : "user",
      }),
    );
    navigate(location.state?.from || "/");
  };

  const initialValues =
    mode === "register"
      ? {
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
        }
      : {
          email: "",
          password: "",
        };
  const validationSchema =
    mode === "register" ? registrationSchema : loginSchema;

  return (
    <>
      <AppNavbar cartCount={cartCount} />
      <main className="auth-page">
        <section
          className="auth-card"
          aria-label={mode === "login" ? "Login" : "Create account"}>
          <div className="auth-card__visual">
            <div>
              <span className="eyebrow">ElectroMart members</span>
              <h1>Better tech, all in one place.</h1>
              <p>
                Save your details, review your collection, and make every
                visit feel a little more personal.
              </p>
            </div>
            <div className="auth-benefit">
              <span aria-hidden="true">EM</span>
              <div>
                <strong>Member account</strong>
                <small>Fast access to your profile</small>
              </div>
            </div>
          </div>

          <div className="auth-card__form">
            <div className="auth-tabs" role="tablist" aria-label="Account options">
              <button
                type="button"
                role="tab"
                aria-selected={mode === "login"}
                className={mode === "login" ? "active" : ""}
                onClick={() => switchMode("login")}>
                Login
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "register"}
                className={mode === "register" ? "active" : ""}
                onClick={() => switchMode("register")}>
                Register
              </button>
            </div>

            <header className="auth-heading">
              <span>{mode === "login" ? "Welcome back" : "Join ElectroMart"}</span>
              <h2>
                {mode === "login"
                  ? "Sign in to your account"
                  : "Create your account"}
              </h2>
            </header>

            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
              enableReinitialize>
              {({
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                handleSubmit,
              }) => (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  onChange={() => setMessage("")}>
                  {mode === "register" && (
                    <div className="auth-field">
                      <label htmlFor="auth-name">Full name</label>
                      <input
                        id="auth-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Alex Morgan"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {touched.name && errors.name && (
                        <p className="auth-message">{errors.name}</p>
                      )}
                    </div>
                  )}

                  <div className="auth-field">
                    <label htmlFor="auth-email">Email address</label>
                    <input
                      id="auth-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    {touched.email && errors.email && (
                      <p className="auth-message">{errors.email}</p>
                    )}
                  </div>

                  <div className="auth-field">
                    <label htmlFor="auth-password">Password</label>
                    <input
                      id="auth-password"
                      name="password"
                      type="password"
                      autoComplete={
                        mode === "login"
                          ? "current-password"
                          : "new-password"
                      }
                      placeholder="At least 6 characters"
                      value={values.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    {touched.password && errors.password && (
                      <p className="auth-message">{errors.password}</p>
                    )}
                  </div>

                  {mode === "register" && (
                    <>
                      <div className="auth-field">
                        <label htmlFor="auth-confirm-password">
                          Confirm password
                        </label>
                        <input
                          id="auth-confirm-password"
                          name="confirmPassword"
                          type="password"
                          autoComplete="new-password"
                          placeholder="Repeat your password"
                          value={values.confirmPassword}
                          onChange={handleChange}
                          onBlur={handleBlur}
                        />
                        {touched.confirmPassword &&
                          errors.confirmPassword && (
                            <p className="auth-message">
                              {errors.confirmPassword}
                            </p>
                          )}
                      </div>
                    </>
                  )}

                  {message && (
                    <p className="auth-message" role="alert">
                      {message}
                    </p>
                  )}

                  <button type="submit" className="button-primary auth-submit">
                    {mode === "login" ? "Login" : "Create account"}
                  </button>
                </form>
              )}
            </Formik>

            <p className="small text-muted mt-3 mb-0">
              Demo only: account details and passwords are stored in this
              browser and are not secure authentication. The local demo
              administrator account uses {DEMO_ADMIN_EMAIL}.
            </p>
            <p className="auth-switch">
              {mode === "login"
                ? "New to ElectroMart?"
                : "Already have an account?"}
              <button
                type="button"
                onClick={() =>
                  switchMode(mode === "login" ? "register" : "login")
                }>
                {mode === "login" ? "Create an account" : "Sign in"}
              </button>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

export default Auth;
