import React from "react";

export const TaskFilters = ({ status, onStatusChange }) => {
  const options = [
    { value: "all", label: "All" },
    { value: "pending", label: "Pending" },
    { value: "in-progress", label: "In progress" },
    { value: "completed", label: "Completed" },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "0.45rem",
        fontSize: "0.8rem",
      }}
    >
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onStatusChange(opt.value)}
          style={{
            borderRadius: 999,
            border: "1px solid #374151",
            padding: "0.35rem 0.7rem",
            background: status === opt.value ? "#111827" : "transparent",
            color: status === opt.value ? "#e5e7eb" : "#9ca3af",
            cursor: "pointer",
          }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
};

