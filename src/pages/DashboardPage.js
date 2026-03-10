import React, { useMemo } from "react";

export const DashboardPage = ({ tasks, loading, error }) => {
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "completed").length;
    const inProgress = tasks.filter((t) => t.status === "in-progress").length;
    const pending = tasks.filter((t) => t.status === "pending").length;

    return { total, completed, inProgress, pending };
  }, [tasks]);

  return (
    <div>
      <h1 style={{ marginBottom: "0.25rem" }}>Dashboard</h1>
      <p style={{ marginTop: 0, marginBottom: "1.5rem", color: "#9ca3af", fontSize: "0.9rem" }}>
        Overview of all tasks in the workspace.
      </p>

      {loading && (
        <div style={{ marginBottom: "1rem", fontSize: "0.85rem", color: "#9ca3af" }}>
          Loading tasks...
        </div>
      )}
      {error && (
        <div
          style={{
            marginBottom: "1rem",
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

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
          gap: "0.9rem",
        }}
      >
        <div
          style={{
            padding: "0.9rem 1rem",
            borderRadius: 12,
            border: "1px solid #1f2937",
            background:
              "radial-gradient(circle at 0 0, rgba(56,189,248,0.18), transparent 55%) #020617",
          }}
        >
          <div style={{ fontSize: "0.8rem", color: "#9ca3af" }}>Total tasks</div>
          <div style={{ fontSize: "1.6rem", fontWeight: 600 }}>{stats.total}</div>
        </div>

        <div
          style={{
            padding: "0.9rem 1rem",
            borderRadius: 12,
            border: "1px solid #1f2937",
            background:
              "radial-gradient(circle at 0 0, rgba(34,197,94,0.18), transparent 55%) #020617",
          }}
        >
          <div style={{ fontSize: "0.8rem", color: "#9ca3af" }}>Completed</div>
          <div style={{ fontSize: "1.6rem", fontWeight: 600 }}>{stats.completed}</div>
        </div>

        <div
          style={{
            padding: "0.9rem 1rem",
            borderRadius: 12,
            border: "1px solid #1f2937",
            background:
              "radial-gradient(circle at 0 0, rgba(234,179,8,0.18), transparent 55%) #020617",
          }}
        >
          <div style={{ fontSize: "0.8rem", color: "#9ca3af" }}>In progress</div>
          <div style={{ fontSize: "1.6rem", fontWeight: 600 }}>{stats.inProgress}</div>
        </div>

        <div
          style={{
            padding: "0.9rem 1rem",
            borderRadius: 12,
            border: "1px solid #1f2937",
            background:
              "radial-gradient(circle at 0 0, rgba(249,115,22,0.18), transparent 55%) #020617",
          }}
        >
          <div style={{ fontSize: "0.8rem", color: "#9ca3af" }}>Pending</div>
          <div style={{ fontSize: "1.6rem", fontWeight: 600 }}>{stats.pending}</div>
        </div>
      </section>
    </div>
  );
};

