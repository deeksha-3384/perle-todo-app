import { useState, useEffect, useCallback, useMemo } from 'react';
import * as taskApi from '../api/taskApi';

export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'completed'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setTasks(await taskApi.getTasks());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // Runs an API action, updates the UI with its result, and re-throws
  // errors so the calling component can react (e.g. keep the input text).
  const run = async (action, onSuccess) => {
    setError('');
    try {
      const result = await action();
      onSuccess(result);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const addTask = (title) =>
    run(() => taskApi.createTask(title), (task) => setTasks((prev) => [task, ...prev]));

  const editTask = (id, title) =>
    run(() => taskApi.updateTask(id, title), (updated) =>
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)))
    );

  const toggleTask = (id) =>
    run(() => taskApi.toggleTask(id), (updated) =>
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)))
    );

  const removeTask = (id) =>
    run(() => taskApi.deleteTask(id), () =>
      setTasks((prev) => prev.filter((t) => t._id !== id))
    );

  const counts = useMemo(
    () => ({
      all: tasks.length,
      active: tasks.filter((t) => !t.completed).length,
      completed: tasks.filter((t) => t.completed).length,
    }),
    [tasks]
  );

  const filteredTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((t) => !t.completed);
    if (filter === 'completed') return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  return {
    tasks: filteredTasks,
    counts,
    filter,
    setFilter,
    loading,
    error,
    clearError: () => setError(''),
    reload: loadTasks,
    addTask,
    editTask,
    toggleTask,
    removeTask,
  };
}