import React from 'react';
import { Navigate } from 'react-router-dom';
import { isAuthenticated, isAdmin } from '../auth';

/**
 * ProtectedRoute – só permite acesso a usuários autenticados.
 * Caso contrário, redireciona para /login.
 */
export function ProtectedRoute({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

/**
 * AdminRoute – só permite acesso a usuários com role ADMIN.
 * Usuários autenticados sem permissão veem "Acesso Negado".
 * Usuários não autenticados vão para /login.
 */
export function AdminRoute({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  if (!isAdmin()) {
    return <Navigate to="/acesso-negado" replace />;
  }
  return children;
}
