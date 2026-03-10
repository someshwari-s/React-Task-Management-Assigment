import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export const Layout = ({ children }) => {
  const { pathname } = useLocation();
  const { isAuthenticated, logout, user } = useAuth();

  return (
    <div>
      <header
        style={{
          borderBottom: "1px solid #1f2937",
          padding: "0.75rem 1rem",
          background: "#020617",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span
              style={{
                width: 32,
                height: 32,
                borderRadius: "999px",
                background:
                  "radial-gradient(circle at 10% 0, #22c55e, #0ea5e9 40%, #6366f1 80%)",
                boxShadow: "0 0 20px rgba(56, 189, 248, 0.35)",
              }}
            />
            <div>
              <div style={{ fontWeight: 600, fontSize: "0.95rem" }}>Task Manager</div>
              <div style={{ fontSize: "0.75rem", color: "#9ca3af" }}>
                Multi-user task dashboard
              </div>
            </div>
          </div>

          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              fontSize: "0.9rem",
            }}
          >
            {isAuthenticated && (
              <>
                <Link
                  to="/dashboard"
                  style={{
                    padding: "0.35rem 0.7rem",
                    borderRadius: "999px",
                    background: pathname === "/dashboard" ? "#1f2937" : "transparent",
                    color: "#e5e7eb",
                  }}
                >
                  Dashboard
                </Link>
                <Link
                  to="/tasks"
                  style={{
                    padding: "0.35rem 0.7rem",
                    borderRadius: "999px",
                    background: pathname.startsWith("/tasks") ? "#1f2937" : "transparent",
                    color: "#e5e7eb",
                  }}
                >
                  Tasks
                </Link>
              </>
            )}
            {!isAuthenticated && (
              <Link
                to="/login"
                style={{
                  padding: "0.35rem 0.7rem",
                  borderRadius: "999px",
                  background: pathname === "/login" ? "#1f2937" : "transparent",
                  color: "#e5e7eb",
                }}
              >
                Login
              </Link>
            )}

            {isAuthenticated && (
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "#9ca3af",
                  }}
                >
                  {user?.username}
                </span>
                <button
                  type="button"
                  onClick={logout}
                  style={{
                    borderRadius: "999px",
                    border: "1px solid #374151",
                    background: "transparent",
                    color: "#e5e7eb",
                    padding: "0.3rem 0.7rem",
                    cursor: "pointer",
                    fontSize: "0.8rem",
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </nav>
        </div>
      </header>

      <main className="app-main">{children}</main>
    </div>
  );
};

