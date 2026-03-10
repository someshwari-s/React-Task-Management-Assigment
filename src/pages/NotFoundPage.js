import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export const NotFoundPage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div
      style={{
        maxWidth: 480,
        margin: "3rem auto 0",
        padding: "1.75rem 1.9rem",
        borderRadius: 16,
        border: "1px solid #1f2937",
        background:
          "radial-gradient(circle at 0 0, rgba(99,102,241,0.16), transparent 55%) #020617",
      }}
    >
      <h1 style={{ margin: 0, marginBottom: "0.5rem", fontSize: "1.4rem" }}>Page not found</h1>
      <p style={{ margin: 0, marginBottom: "1rem", color: "#9ca3af", fontSize: "0.9rem" }}>
        The page you are looking for does not exist or may have been moved.
      </p>

      <Link
        to={isAuthenticated ? "/dashboard" : "/login"}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 999,
          padding: "0.55rem 0.9rem",
          background: "linear-gradient(135deg, #22c55e, #0ea5e9)",
          color: "#020617",
          fontSize: "0.85rem",
          fontWeight: 600,
        }}
      >
        Go back home
      </Link>
    </div>
  );
};

