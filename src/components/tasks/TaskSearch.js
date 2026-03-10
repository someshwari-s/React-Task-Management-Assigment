import React from "react";

export const TaskSearch = ({ value, onChange }) => {
  return (
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search tasks by title or description..."
      style={{
        width: "100%",
        padding: "0.6rem 0.75rem",
        borderRadius: 999,
        border: "1px solid #374151",
        background: "#020617",
        color: "#e5e7eb",
        fontSize: "0.85rem",
      }}
    />
  );
};

