import { useState, useEffect, useCallback } from "react";

const API_URL = "https://jsonplaceholder.typicode.com/todos";

const mapApiTask = (apiTask) => ({
  id: apiTask.id,
  title: apiTask.title,
  description: `Task from user ${apiTask.userId}`,
  status: apiTask.completed ? "completed" : "pending",
  priority: apiTask.completed ? "low" : "medium",
});

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(API_URL);
        if (!res.ok) {
          throw new Error("Failed to fetch tasks");
        }
        const data = await res.json();
        const mapped = data.slice(0, 20).map(mapApiTask);
        setTasks(mapped);
      } catch (err) {
        setError(err.message || "Unable to load tasks");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const addTask = useCallback((task) => {
    setTasks((prev) => {
      const maxId = prev.length ? Math.max(...prev.map((t) => t.id)) : 0;
      return [...prev, { ...task, id: maxId + 1 }];
    });
  }, []);

  const updateTask = useCallback((id, updates) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, ...updates } : task)));
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  return {
    tasks,
    loading,
    error,
    addTask,
    updateTask,
    deleteTask,
  };
};

