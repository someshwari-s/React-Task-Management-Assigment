import React, { useMemo, useState } from "react";
import { TaskList } from "../components/tasks/TaskList";
import { TaskForm } from "../components/tasks/TaskForm";
import { TaskFilters } from "../components/tasks/TaskFilters";
import { TaskSearch } from "../components/tasks/TaskSearch";
import { useDebounce } from "../hooks/useDebounce";

export const TasksPage = ({
  tasks,
  loading,
  error,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
}) => {
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 400);

  const filteredTasks = useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase();
    return tasks.filter((task) => {
      if (filterStatus !== "all" && task.status !== filterStatus) {
        return false;
      }
      if (!term) return true;
      const inTitle = task.title.toLowerCase().includes(term);
      const inDesc = (task.description || "").toLowerCase().includes(term);
      return inTitle || inDesc;
    });
  }, [tasks, filterStatus, debouncedSearch]);

  return (
    <div>
      <h1 style={{ marginBottom: "0.25rem" }}>Tasks</h1>
      <p style={{ marginTop: 0, marginBottom: "1.25rem", color: "#9ca3af", fontSize: "0.9rem" }}>
        Manage, filter, and search tasks assigned to users.
      </p>

      <div
        style={{
          display: "grid",
          gap: "1rem",
          marginBottom: "1.25rem",
        }}
      >
        <TaskSearch value={searchTerm} onChange={setSearchTerm} />
        <TaskFilters status={filterStatus} onStatusChange={setFilterStatus} />
      </div>

      <TaskForm onSubmit={onAddTask} />

      {loading && (
        <div style={{ marginTop: "1rem", fontSize: "0.85rem", color: "#9ca3af" }}>
          Loading tasks...
        </div>
      )}
      {error && (
        <div
          style={{
            marginTop: "1rem",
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

      <div style={{ marginTop: "1rem" }}>
        <TaskList
          tasks={filteredTasks}
          onToggleStatus={(id, status) => onUpdateTask(id, { status })}
          onDelete={onDeleteTask}
        />
      </div>
    </div>
  );
};

