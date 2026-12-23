import React from "react";

export default function Footer() {
  return (
    <footer className="admin-footer">
      <div className="container-fluid px-3 px-lg-4 d-flex flex-wrap align-items-center justify-content-between gap-2 py-3">
        <span className="text-muted small">
          &copy; {new Date().getFullYear()} <strong>BookPlaza</strong> Management Console · All rights reserved.
        </span>
        <div className="d-flex align-items-center gap-3 small">
          <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-2.5 py-1">
            <i className="fa-solid fa-circle me-1" style={{ fontSize: "7px" }} />
            API Connected
          </span>
          <span className="text-muted">v2.4.0</span>
        </div>
      </div>
    </footer>
  );
}