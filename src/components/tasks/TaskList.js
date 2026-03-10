import React from "react";
import { Link } from "react-router-dom";

const statusColor = (status) => {
  if (status === "completed") return "#22c55e";
  if (status === "in-progress") return "#eab308";
  return "#f97316";
};

const priorityLabel = (priority) => {
  if (priority === "high") return "High";
  if (priority === "low") return "Low";
  return "Medium";
};

export const TaskList = ({ tasks, onToggleStatus, onDelete }) => {
  if (!tasks.length) {
    return (
      <div
        style={{
          padding: "1rem 1.2rem",
          borderRadius: 12,
          border: "1px dashed #374151",
          fontSize: "0.85rem",
          color: "#9ca3af",
        }}
      >
        No tasks match your filters yet.
      </div>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gap: "0.75rem",
      }}
    >
      {tasks.map((task) => (
        <article
          key={task.id}
          style={{
            borderRadius: 12,
            border: "1px solid #1f2937",
            padding: "0.75rem 0.9rem",
            background: "#020617",
            display: "grid",
            gridTemplateColumns: "minmax(0,1fr) auto",
            gap: "0.5rem 0.75rem",
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <button
                type="button"
                onClick={() =>
                  onToggleStatus(
                    task.id,
                    task.status === "completed" ? "pending" : "completed"
                  )
                }
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 999,
                  border: "1px solid #374151",
                  background:
                    task.status === "completed"
                      ? "radial-gradient(circle at 30% 20%, #22c55e, #22c55e 60%, transparent 70%)"
                      : "transparent",
                  cursor: "pointer",
                }}
                aria-label="Toggle task status"
              />
              <Link
                to={`/tasks/${task.id}`}
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                {task.title}
              </Link>
            </div>
            {task.description && (
              <p
                style={{
                  margin: "0.25rem 0 0",
                  fontSize: "0.8rem",
                  color: "#9ca3af",
                }}
              >
                {task.description}
              </p>
            )}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <span
              style={{
                fontSize: "0.75rem",
                padding: "0.2rem 0.55rem",
                borderRadius: 999,
                border: "1px solid #374151",
                color: statusColor(task.status),
              }}
            >
              {task.status}
            </span>
            <span
              style={{
                fontSize: "0.75rem",
                padding: "0.2rem 0.55rem",
                borderRadius: 999,
                border: "1px solid #374151",
                color: "#e5e7eb",
              }}
            >
              {priorityLabel(task.priority)}
            </span>
            <button
              type="button"
              onClick={() => onDelete(task.id)}
              style={{
                fontSize: "0.75rem",
                padding: "0.25rem 0.45rem",
                borderRadius: 999,
                border: "1px solid #4b5563",
                background: "transparent",
                color: "#fca5a5",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
};

