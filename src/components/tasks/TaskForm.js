import React, { useState } from "react";

const emptyTask = {
  title: "",
  description: "",
  status: "pending",
  priority: "medium",
};

export const TaskForm = ({ onSubmit }) => {
  const [form, setForm] = useState(emptyTask);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSubmit({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
    });
    setForm(emptyTask);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "grid",
        gap: "0.75rem",
        padding: "0.85rem 1rem",
        borderRadius: 12,
        border: "1px solid #1f2937",
        background: "#020617",
      }}
    >
      <div style={{ display: "grid", gap: "0.5rem" }}>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="New task title"
          style={{
            padding: "0.55rem 0.65rem",
            borderRadius: 8,
            border: "1px solid #374151",
            background: "#020617",
            color: "#e5e7eb",
            fontSize: "0.85rem",
          }}
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Optional description"
          rows={2}
          style={{
            padding: "0.55rem 0.65rem",
            borderRadius: 8,
            border: "1px solid #374151",
            background: "#020617",
            color: "#e5e7eb",
            fontSize: "0.85rem",
            resize: "vertical",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.5rem",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", gap: "0.5rem", fontSize: "0.8rem" }}>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            style={{
              padding: "0.4rem 0.55rem",
              borderRadius: 999,
              border: "1px solid #374151",
              background: "#020617",
              color: "#e5e7eb",
            }}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In progress</option>
            <option value="completed">Completed</option>
          </select>

          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
            style={{
              padding: "0.4rem 0.55rem",
              borderRadius: 999,
              border: "1px solid #374151",
              background: "#020617",
              color: "#e5e7eb",
            }}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <button
          type="submit"
          style={{
            borderRadius: 999,
            border: "none",
            padding: "0.45rem 0.9rem",
            background: "linear-gradient(135deg, #22c55e, #0ea5e9)",
            color: "#020617",
            fontSize: "0.8rem",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Add task
        </button>
      </div>
    </form>
  );
};

