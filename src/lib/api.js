const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api/v1';

class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('auth_token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new ApiError(data.error || 'Request failed', response.status, data);
  }

  return data.data;
}

export const api = {
  auth: {
    login: (email, password) => request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
    register: (email, password, name) => request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    }),
  },

  users: {
    getProfile: () => request('/users/profile'),
    updateProfile: (data) => request('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  },

  academic: {
    getCourses: () => request('/academic/courses'),
    getCourse: (id) => request(`/academic/courses/${id}`),
    createCourse: (data) => request('/academic/courses', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    updateCourse: (id, data) => request(`/academic/courses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    deleteCourse: (id) => request(`/academic/courses/${id}`, {
      method: 'DELETE',
    }),
    getChapters: (courseId) => request(`/academic/courses/${courseId}/chapters`),
    getAttendance: (courseId) => request(`/academic/courses/${courseId}/attendance`),
  },

  vitality: {
    getLogs: (type) => request(`/vitality/logs${type ? `?type=${type}` : ''}`),
    createLog: (data) => request('/vitality/logs', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    getGoals: () => request('/vitality/goals'),
    createGoal: (data) => request('/vitality/goals', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    updateGoalProgress: (id, progress) => request(`/vitality/goals/${id}/progress`, {
      method: 'PATCH',
      body: JSON.stringify({ progress }),
    }),
  },

  productivity: {
    getProjects: () => request('/productivity/projects'),
    getProject: (id) => request(`/productivity/projects/${id}`),
    createProject: (data) => request('/productivity/projects', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    getTasks: (projectId) => request(`/productivity/tasks${projectId ? `?projectId=${projectId}` : ''}`),
    createTask: (data) => request('/productivity/tasks', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    updateTask: (id, data) => request(`/productivity/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    deleteTask: (id) => request(`/productivity/tasks/${id}`, {
      method: 'DELETE',
    }),
    getDayPlanner: (date) => request(`/productivity/day-planner?date=${date}`),
    createDayPlannerEntry: (data) => request('/productivity/day-planner', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  },
};

export { ApiError };