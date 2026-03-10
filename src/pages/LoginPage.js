import React, { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export const LoginPage = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = login(username.trim(), password.trim());
    if (!ok) {
      setError("Please enter a username and password.");
      return;
    }
    setError("");
    navigate("/dashboard", { replace: true });
  };

  return (
    <div
      style={{
        maxWidth: 420,
        margin: "4rem auto 0",
        padding: "2rem 2.25rem",
        borderRadius: 16,
        background: "rgba(15,23,42,0.95)",
        boxShadow: "0 24px 60px rgba(15,23,42,0.9)",
        border: "1px solid rgba(55,65,81,0.7)",
      }}
    >
      <h1 style={{ marginBottom: "0.5rem", fontSize: "1.5rem" }}>Welcome back</h1>
      <p style={{ margin: 0, marginBottom: "1.75rem", color: "#9ca3af", fontSize: "0.9rem" }}>
        Sign in to access your multi-user task dashboard.
      </p>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem" }}>
        <label style={{ display: "grid", gap: "0.35rem", fontSize: "0.85rem" }}>
          <span>Username</span>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g. alice"
            style={{
              padding: "0.6rem 0.75rem",
              borderRadius: 8,
              border: "1px solid #374151",
              background: "#020617",
              color: "#e5e7eb",
            }}
          />
        </label>

        <label style={{ display: "grid", gap: "0.35rem", fontSize: "0.85rem" }}>
          <span>Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            style={{
              padding: "0.6rem 0.75rem",
              borderRadius: 8,
              border: "1px solid #374151",
              background: "#020617",
              color: "#e5e7eb",
            }}
          />
        </label>

        {error && (
          <div
            style={{
              fontSize: "0.8rem",
              color: "#fecaca",
              background: "rgba(127,29,29,0.3)",
              borderRadius: 8,
              padding: "0.5rem 0.6rem",
            }}
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          style={{
            marginTop: "0.5rem",
            borderRadius: 999,
            border: "none",
            padding: "0.65rem 0.75rem",
            background:
              "linear-gradient(135deg, #22c55e, #22c55e 40%, #0ea5e9 75%, #6366f1 100%)",
            color: "#020617",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Continue
        </button>
      </form>
    </div>
  );
};

