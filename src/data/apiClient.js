import axios from 'axios';

// Placeholder only: configure baseURL and interceptors here when backend APIs are added later.
export const apiClient = axios.create({
  baseURL: '/api',
  timeout: 10000,
});
