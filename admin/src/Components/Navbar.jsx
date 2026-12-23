import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const notifications = [
  { to: "/checkout",    title: "New order placed",          time: "Just now"      },
  { to: "/user",        title: "New reader registered",     time: "15 mins ago"   },
  { to: "/contactUs",   title: "Support ticket received",   time: "1 hour ago"    },
];

const THEME_KEY = "bookplaza.admin.colorTheme";

function getPreferredTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.setAttribute("data-bs-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
}

export default function Navbar({ toggleSidebar }) {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        const token = localStorage.getItem("token");
        const userId = localStorage.getItem("userid");

        if (!token || !userId) {
          navigate("/login");
          return;
        }

        const res = await fetch(
          `${process.env.REACT_APP_BACKEND_SERVER}/api/user/${userId}`,
          {
            headers: { Authorization: token },
            signal: controller.signal,
          }
        );

        if (!res.ok) {
          navigate("/login");
          return;
        }

        const json = await res.json();
        if (json.data) setData(json.data);
        else navigate("/login");
      } catch (err) {
        if (err.name !== "AbortError") navigate("/login");
      }
    })();

    return () => controller.abort();
  }, [navigate]);

  useEffect(() => {
    applyTheme(getPreferredTheme());
  }, []);

  function handleThemeToggle() {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  }

  function logout() {
    localStorage.clear();
    navigate("/login");
  }

  const displayName = data?.name || localStorage.getItem("name") || "Store Admin";
  const displayRole = data?.role || localStorage.getItem("role") || "Admin";

  return (
    <nav className="navbar admin-navbar navbar-expand bg-white">
      <div className="container-fluid px-3 px-lg-4">
        {/* Hamburger Toggle */}
        <button
          className="sidebar-toggle"
          type="button"
          onClick={toggleSidebar}
          aria-controls="adminSidebar"
          aria-label="Toggle sidebar"
        >
          <span /><span /><span />
        </button>

        {/* Global Catalog Search */}
        <form
          className="d-none d-md-flex ms-3 flex-grow-1 search-form"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            const q = searchTerm.trim();
            if (q) navigate(`/book?q=${encodeURIComponent(q)}`);
          }}
        >
          <div className="search-input-wrap position-relative w-100" style={{ maxWidth: 380 }}>
            <i className="bi bi-search search-input-icon" />
            <input
              className="form-control search-input ps-5"
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search books, orders, users…"
              aria-label="Search catalog"
            />
          </div>
        </form>

        {/* Right Actions */}
        <div className="navbar-actions ms-auto d-flex align-items-center gap-2">

          {/* View Storefront Link */}
          <a
            href="http://localhost:3000"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-outline-primary rounded-pill d-none d-sm-inline-flex align-items-center gap-2 px-3 py-1 fw-semibold text-decoration-none"
            title="Open Customer Storefront"
          >
            <i className="fa-solid fa-store" />
            <span>View Store</span>
            <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: "10px" }} />
          </a>

          {/* Theme Toggle */}
          <button
            className="icon-button theme-toggle"
            type="button"
            onClick={handleThemeToggle}
            aria-label="Switch color theme"
            title="Switch light/dark theme"
          >
            <ThemeIcon />
          </button>

          {/* Notifications Dropdown */}
          <div className="dropdown">
            <button
              className="icon-button"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              aria-label="Notifications"
            >
              {notifications.length > 0 && <span className="notification-dot" />}
              <i className="bi bi-bell" aria-hidden="true" />
            </button>
            <div className="dropdown-menu dropdown-menu-end notification-menu shadow-lg border-0">
              <div className="dropdown-header fw-bold text-body d-flex justify-content-between align-items-center py-2 px-3">
                <span>Recent Activity</span>
                <span className="badge bg-primary-subtle text-primary rounded-pill">3 new</span>
              </div>
              <div className="dropdown-divider my-0" />
              {notifications.map(({ to, title, time }, idx) => (
                <Link key={idx} className="dropdown-item py-2 px-3 d-flex flex-column" to={to}>
                  <span className="notification-title fw-semibold">{title}</span>
                  <span className="notification-time text-muted small">{time}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Profile Dropdown */}
          <div className="dropdown">
            <button
              className="profile-button dropdown-toggle d-flex align-items-center gap-2"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <img
                className="avatar-img avatar-sm"
                src={!avatarFailed && data?.pic ? data.pic : "https://i.pravatar.cc/100"}
                onError={() => setAvatarFailed(true)}
                alt={displayName}
              />
              <div className="d-none d-lg-flex flex-column text-start" style={{ lineHeight: 1.2 }}>
                <span className="profile-name fw-bold text-truncate" style={{ maxWidth: 140 }}>
                  {displayName}
                </span>
                <span className="text-muted" style={{ fontSize: "11px" }}>
                  {displayRole}
                </span>
              </div>
            </button>
            <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0">
              <li className="px-3 py-2 border-bottom">
                <p className="mb-0 fw-bold">{displayName}</p>
                <small className="text-muted">{data?.email || "admin@bookplaza.com"}</small>
              </li>
              <li>
                <Link className="dropdown-item py-2" to="/profile">
                  <i className="bi bi-person me-2" />
                  My Profile
                </Link>
              </li>
              <li>
                <Link className="dropdown-item py-2" to="/update-profile">
                  <i className="bi bi-gear me-2" />
                  Edit Profile
                </Link>
              </li>
              <li><hr className="dropdown-divider my-1" /></li>
              <li>
                <button
                  className="dropdown-item text-danger py-2 w-100 text-start border-0 bg-transparent"
                  onClick={logout}
                >
                  <i className="bi bi-box-arrow-right me-2" />
                  Sign Out
                </button>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </nav>
  );
}

function ThemeIcon() {
  const [theme, setTheme] = React.useState(
    () => document.documentElement.getAttribute("data-theme") || "light"
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setTheme(document.documentElement.getAttribute("data-theme") || "light");
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  return (
    <i
      className={theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill"}
      aria-hidden="true"
    />
  );
}