import React from "react";
import { useParams, Link } from "react-router-dom";

export const TaskDetailPage = ({ tasks, loading, error }) => {
  const { id } = useParams();
  const taskId = Number(id);
  const task = tasks.find((t) => t.id === taskId);

  return (
    <div>
      <Link
        to="/tasks"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.3rem",
          fontSize: "0.8rem",
          color: "#9ca3af",
          marginBottom: "0.75rem",
        }}
      >
        ← Back to tasks
      </Link>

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

      {!loading && !error && !task && (
        <div
          style={{
            padding: "1rem 1.2rem",
            borderRadius: 12,
            border: "1px dashed #374151",
            fontSize: "0.9rem",
          }}
        >
          Task not found.
        </div>
      )}

      {task && (
        <article
          style={{
            marginTop: "0.5rem",
            padding: "1rem 1.2rem",
            borderRadius: 16,
            border: "1px solid #1f2937",
            background:
              "radial-gradient(circle at 0 0, rgba(56,189,248,0.15), transparent 55%) #020617",
          }}
        >
          <h1 style={{ margin: 0, marginBottom: "0.25rem" }}>{task.title}</h1>
          <p style={{ margin: 0, marginBottom: "0.75rem", color: "#9ca3af", fontSize: "0.9rem" }}>
            {task.description || "No description provided."}
          </p>

          <dl
            style={{
              display: "grid",
              gridTemplateColumns: "auto minmax(0,1fr)",
              gap: "0.35rem 1rem",
              fontSize: "0.85rem",
            }}
          >
            <dt style={{ color: "#9ca3af" }}>Status</dt>
            <dd style={{ margin: 0, textTransform: "capitalize" }}>{task.status}</dd>

            <dt style={{ color: "#9ca3af" }}>Priority</dt>
            <dd style={{ margin: 0, textTransform: "capitalize" }}>{task.priority}</dd>

            <dt style={{ color: "#9ca3af" }}>ID</dt>
            <dd style={{ margin: 0 }}>#{task.id}</dd>
          </dl>
        </article>
      )}
    </div>
  );
};

