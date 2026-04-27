const BASE = '/api';

// All requests use credentials: 'include' so session cookie is sent
const opts = (method = 'GET', body) => ({
  method,
  credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  ...(body ? { body: JSON.stringify(body) } : {}),
});

export const getMe = async () => {
  const res = await fetch(`${BASE}/auth/me`, opts());
  if (!res.ok) return null;
  return res.json();
};

export const logout = async () => {
  await fetch(`${BASE}/auth/logout`, opts('POST'));
};

export const fetchAndExtractTasks = async () => {
  const res = await fetch(`${BASE}/tasks/fetch`, opts('POST'));
  if (!res.ok) throw new Error('Failed to fetch tasks');
  return res.json();
};

export const getMyTasks = async () => {
  const res = await fetch(`${BASE}/tasks/my`, opts());
  if (!res.ok) throw new Error('Failed to get tasks');
  return res.json();
};

export const markTaskDone = async (taskId) => {
  const res = await fetch(`${BASE}/tasks/${taskId}/done`, opts('PATCH'));
  if (!res.ok) throw new Error('Failed to mark done');
  return res.json();
};

export const deleteTask = async (taskId) => {
  const res = await fetch(`${BASE}/tasks/${taskId}`, opts('DELETE'));
  if (!res.ok) throw new Error('Failed to delete');
};
