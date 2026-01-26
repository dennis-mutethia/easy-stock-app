// src/utils/api.js

export const apiFetch = async (endpoint, options = {}) => {  
  const API_BASE_URL = import.meta.env.PROD 
  ? 'https://easy-stock-backend.vercel.app' 
  : '/api';  // Uses Vite proxy in dev

  const token = localStorage.getItem('token');

  const headers = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers,
  };

  const response = await fetch(`${API_BASE_URL}/${endpoint}`, config);

  if (response.status === 401) {
    localStorage.removeItem('token');
    window.location.href = '/';
    throw new Error('Unauthorized');
  }

  return response;
};