import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const THEME_KEY = "bookplaza.admin.colorTheme";

function getPreferredTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.setAttribute("data-bs-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
}

export default function LoginPage() {
  const navigate = useNavigate();

  const [data, setData] = useState({ username: "", password: "" });
  const [remember, setRemember] = useState(false);
  const [validated, setValidated] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    applyTheme(getPreferredTheme());
    document.body.classList.add("auth-body");
    return () => document.body.classList.remove("auth-body");
  }, []);

  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") || "light"
  );
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setTheme(document.documentElement.getAttribute("data-theme") || "light");
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  function handleThemeToggle() {
    applyTheme(theme === "dark" ? "light" : "dark");
  }

  function getInputData(e) {
    const { name, value } = e.target;
    setError("");
    setData((old) => ({ ...old, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setValidated(true);
    if (!e.target.checkValidity()) return;

    setLoading(true);
    try {
      let response = await fetch(
        `${process.env.REACT_APP_BACKEND_SERVER}/api/user/login`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            username: data.username,
            password: data.password,
          }),
        }
      );
      response = await response.json();

      if (response.result === "Done" && response.data.active === false) {
        setError("Your account is inactive. Please contact support.");
      } else if (response.result === "Done") {
        if (
          response.data.role === "Admin" ||
          response.data.role === "Super Admin"
        ) {
          localStorage.setItem("login", true);
          localStorage.setItem("name", response.data.name);
          localStorage.setItem("userid", response.data._id);
          localStorage.setItem("role", response.data.role);
          localStorage.setItem("token", response.token);
          const incomplete = [
            "address",
            "state",
            "pin",
            "phone",
            "name",
            "city",
          ].some((f) => !response.data[f]);
          navigate(incomplete ? "/profile" : "/");
        } else {
          setError("You are not authorized to access the admin portal.");
          localStorage.setItem("login", false);
        }
      } else {
        setError("Invalid username/email or password.");
      }
    } catch {
      setError("Unable to connect to the authentication server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Floating theme toggle */}
      <button
        className="icon-button theme-toggle auth-theme-toggle"
        type="button"
        onClick={handleThemeToggle}
        aria-label="Switch color theme"
        title="Switch color theme"
      >
        <i
          className={theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill"}
          aria-hidden="true"
        />
      </button>

      <main className="auth-page d-flex align-items-center justify-content-center min-vh-100 py-5">
        <section className="auth-card shadow-lg p-4 p-sm-5 rounded-4" style={{ maxWidth: 460, width: "100%" }}>
          {/* Brand Header */}
          <div className="text-center mb-4">
            <div
              className="d-inline-flex align-items-center justify-content-center mb-3 rounded-circle shadow-sm"
              style={{
                width: 64,
                height: 64,
                background: "linear-gradient(135deg, #C8922A, #8A3046)",
                color: "#fff",
                fontSize: 26,
              }}
            >
              <i className="fa-solid fa-book-open" />
            </div>
            <h1 className="h3 fw-bold mb-1">
              Book<span style={{ color: "#C8922A" }}>Plaza</span>
            </h1>
            <p className="text-muted small mb-0">
              Admin &amp; Store Management Console
            </p>
          </div>

          {/* Form */}
          <form
            className={`needs-validation${validated ? " was-validated" : ""}`}
            noValidate
            onSubmit={handleSubmit}
          >
            {error && (
              <div className="alert alert-danger py-2 px-3 mb-3 small d-flex align-items-center gap-2" role="alert">
                <i className="bi bi-exclamation-triangle-fill flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Username / Email */}
            <div className="mb-3">
              <label className="form-label small fw-semibold" htmlFor="loginUserName">
                Username or Email Address
              </label>
              <div className="input-group">
                <span className="input-group-text bg-transparent text-muted">
                  <i className="bi bi-person" />
                </span>
                <input
                  className="form-control"
                  id="loginUserName"
                  name="username"
                  value={data.username}
                  onChange={getInputData}
                  placeholder="admin@bookplaza.com"
                  required
                />
              </div>
              <div className="invalid-feedback">Please enter your username or email.</div>
            </div>

            {/* Password */}
            <div className="mb-3">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <label className="form-label small fw-semibold mb-0" htmlFor="loginPassword">
                  Password
                </label>
                <Link className="small text-decoration-none fw-semibold" to="/forgot-password" style={{ color: "#C8922A" }}>
                  Forgot password?
                </Link>
              </div>
              <div className="input-group">
                <span className="input-group-text bg-transparent text-muted">
                  <i className="bi bi-lock" />
                </span>
                <input
                  className="form-control"
                  id="loginPassword"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  minLength={6}
                  value={data.password}
                  onChange={getInputData}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  tabIndex={-1}
                >
                  <i className={showPassword ? "bi bi-eye-slash" : "bi bi-eye"} />
                </button>
              </div>
              <div className="invalid-feedback">Password must be at least 6 characters.</div>
            </div>

            {/* Remember me */}
            <div className="form-check mb-4">
              <input
                className="form-check-input"
                type="checkbox"
                id="rememberMe"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <label className="form-check-label small text-muted" htmlFor="rememberMe">
                Remember me on this computer
              </label>
            </div>

            <button
              className="btn btn-primary w-100 py-2.5 fw-bold shadow-sm"
              type="submit"
              disabled={loading}
              style={{
                background: "linear-gradient(135deg, #C8922A, #A87520)",
                borderColor: "#C8922A",
                color: "#fff",
              }}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
                  Authenticating…
                </>
              ) : (
                <>
                  <i className="bi bi-box-arrow-in-right me-2" />
                  Sign In to Console
                </>
              )}
            </button>
          </form>

          <div className="text-center mt-4 pt-3 border-top">
            <a
              href="http://localhost:3000"
              target="_blank"
              rel="noopener noreferrer"
              className="small text-muted text-decoration-none"
            >
              <i className="fa-solid fa-arrow-left me-1" /> Return to Customer Storefront
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
