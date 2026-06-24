// auth.js – Módulo central de autenticação e controle de acesso (RBAC)
import axios from 'axios';
import { BASE_URL } from './config/axios';

const TOKEN_KEY = 'jwtToken';
const USER_KEY  = 'userData';

// ── Token ───────────────────────────────────────────────────────────────────

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function isAuthenticated() {
  const token = getToken();
  if (!token) return false;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    // Verifica se o token expirou
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      clearAuth();
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

// ── Roles ───────────────────────────────────────────────────────────────────

export function getRoles() {
  const token = getToken();
  if (!token) return [];
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    // Aceita claim "roles" como array ou como string separada por vírgula
    const raw = payload.roles || payload.role || [];
    if (Array.isArray(raw)) return raw;
    return typeof raw === 'string' ? raw.split(',') : [];
  } catch {
    return [];
  }
}

export function isAdmin() {
  const roles = getRoles();
  return roles.some(
    (r) => r === 'ADMIN' || r === 'ROLE_ADMIN'
  );
}

export function isUser() {
  return isAuthenticated() && !isAdmin();
}

// ── Login / Logout ──────────────────────────────────────────────────────────

export async function doLogin(username, password) {
  const response = await axios.post(`${BASE_URL}/usuarios/auth`, {
    login: username,
    senha: password,
  });
  const { token } = response.data;
  setToken(token);
  return token;
}

export function logout() {
  clearAuth();
  window.location.href = '/login';
}

// ── Axios Interceptor (injeta JWT em toda requisição) ───────────────────────

axios.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const status = error.response.status;
      if (status === 401) {
        clearAuth();
        window.location.href = '/login';
      }
      if (status === 403) {
        window.location.href = '/acesso-negado';
      }
    }
    return Promise.reject(error);
  }
);
