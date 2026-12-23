import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const navSections = [
  {
    heading: "Core",
    items: [
      { to: "/", icon: "bi-speedometer2", label: "Dashboard", badge: null },
    ],
  },
  {
    heading: "Store & Catalog",
    items: [
      { to: "/banner",      icon: "bi-images",          label: "Banners" },
      { to: "/category",    icon: "bi-grid-fill",       label: "Categories" },
      { to: "/subcategory", icon: "bi-diagram-3-fill",  label: "Subcategories" },
      { to: "/Publisher",   icon: "bi-building",        label: "Publishers" },
      { to: "/book",        icon: "bi-book-half",       label: "Books Inventory" },
      { to: "/checkout",    icon: "bi-bag-check-fill",  label: "Orders & Sales" },
    ],
  },
  {
    heading: "Audience & Support",
    items: [
      { to: "/testimonial", icon: "bi-chat-quote-fill",    label: "Reviews & Testimonials" },
      { to: "/newsletter",  icon: "bi-envelope-paper-fill", label: "Newsletter Subscribers" },
      { to: "/contactUs",   icon: "bi-headset",             label: "Customer Queries" },
    ],
  },
  {
    heading: "Administration",
    items: [
      { to: "/user", icon: "bi-people-fill", label: "Staff & Users" },
    ],
  },
];

export default function Sidebar({ onLinkClick }) {
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const token = localStorage.getItem("token");
        const userid = localStorage.getItem("userid");
        if (!token || !userid) {
          navigate("/login");
          return;
        }

        let response = await fetch(
          `${process.env.REACT_APP_BACKEND_SERVER}/api/user/${userid}`,
          { headers: { Authorization: token } }
        );
        response = await response.json();
        if (response.data) setData(response.data);
        else navigate("/login");
      } catch {
        navigate("/login");
      }
    })();
  }, [navigate]);

  const name = data?.name || localStorage.getItem("name") || "Store Admin";
  const role = data?.role || localStorage.getItem("role") || "Administrator";

  return (
    <aside className="admin-sidebar" id="adminSidebar" aria-label="Main navigation">
      {/* Brand Header */}
      <div className="sidebar-header">
        <NavLink className="brand-mark" to="/" aria-label="BookPlaza Dashboard">
          <span className="brand-icon">
            <i className="fa-solid fa-book-open" aria-hidden="true" />
          </span>
          <span className="brand-copy">
            <span className="brand-title">Book<em>Plaza</em></span>
            <span className="brand-subtitle">Management Console</span>
          </span>
        </NavLink>
      </div>

      {/* Navigation Sections */}
      <nav className="sidebar-nav">
        {navSections.map((section, sIdx) => (
          <div key={sIdx} className="sidebar-section">
            <div className="sidebar-section-title">
              <span>{section.heading}</span>
            </div>
            {section.items.map(({ to, icon, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                onClick={() => {
                  if (!window.matchMedia("(min-width: 992px)").matches) {
                    onLinkClick?.();
                  }
                }}
              >
                <span className="nav-icon">
                  <i className={`bi ${icon}`} aria-hidden="true" />
                </span>
                <span className="nav-text">{label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* User Info Card */}
      <div className="sidebar-user">
        <div className="sidebar-user-top">
          <img
            className="avatar-img avatar-md sidebar-user-avatar"
            src={data?.pic ? `${data.pic}` : "https://i.pravatar.cc/100"}
            alt={name}
          />
          <div className="sidebar-user-meta">
            <strong className="sidebar-user-name">{name}</strong>
            <span className="sidebar-user-role">{role}</span>
          </div>
        </div>
      </div>

      {/* System Status Footer */}
      <div className="sidebar-footer">
        <span className="status-dot" />
        <span className="sidebar-footer-text">BookPlaza v2.4 · Online</span>
      </div>
    </aside>
  );
}