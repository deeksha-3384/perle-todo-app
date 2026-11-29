const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new Error('Cannot reach the server. Please check your connection.');
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }
  return data;
}

export const getTasks = () => request('/tasks');

export const createTask = (title) =>
  request('/tasks', { method: 'POST', body: JSON.stringify({ title }) });

export const updateTask = (id, title) =>
  request(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify({ title }) });

export const toggleTask = (id) =>
  request(`/tasks/${id}/toggle`, { method: 'PATCH' });

export const deleteTask = (id) => request(`/tasks/${id}`, { method: 'DELETE' });