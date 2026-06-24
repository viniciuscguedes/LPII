import React from 'react';

import { Route, Routes, BrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute';

// ── Login & Acesso Negado ──────────────────────────────────────────────────
import Login from './views/login/login.jsx';
import AcessoNegado from './views/acesso-negado.jsx';

// ── Listagens ──────────────────────────────────────────────────────────────
import ListagemUsuarios from './views/listagem/listagem-usuarios';
import ListagemCompeticao from './views/listagem/listagem-competicao';
import ListagemJogador from './views/listagem/listagem-jogador';
import ListagemTecnico from './views/listagem/listagem-tecnico';
import ListagemTimes from './views/listagem/listagem-times';
import ListagemJogadoresPorTime from './views/listagem/listagem-jogadores-por-time';
import ListagemTecnicoPorTime from './views/listagem/listagem-tecnico-por-time';
import ListagemCompeticoesPorTime from './views/listagem/listagem-competicoes-por-time';
import ListagemEstatisticasJogador from './views/listagem/listagem-estatisticas-jogador';
import ListagemEstatisticasTime from './views/listagem/listagem-estatisticas-time';

// ── Cadastros ──────────────────────────────────────────────────────────────
import CadastroTecnico from './views/cadastro/cadastro-tecnico';
import CadastroTime from './views/cadastro/cadastro-time';
import CadastroUsuario from './views/cadastro/cadastro-usuario';
import CadastroJogador from './views/cadastro/cadastro-jogador';
import CadastroCompeticao from './views/cadastro/cadastro-competicao';
import CadastroEstatisticasJogador from './views/cadastro/cadastro-estatisticas-jogador';
import CadastroEstatisticasTime from './views/cadastro/cadastro-estatisticas-time';

import Navbar from './components/navbar';

function Rotas() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* ── Rotas Públicas ──────────────────────────────────────────── */}
        <Route path="/login" element={<Login />} />
        <Route path="/acesso-negado" element={<AcessoNegado />} />

        {/* ── Rota raiz → redireciona para /login ─────────────────────── */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* ── Listagens (USER + ADMIN) ────────────────────────────────── */}
        {/* OBS: listagem-usuarios é SOMENTE ADMIN */}
        <Route
          path="/listagem-usuarios"
          element={
            <AdminRoute>
              <ListagemUsuarios />
            </AdminRoute>
          }
        />
        <Route
          path="/listagem-competicao"
          element={
            <ProtectedRoute>
              <ListagemCompeticao />
            </ProtectedRoute>
          }
        />
        <Route
          path="/listagem-jogador"
          element={
            <ProtectedRoute>
              <ListagemJogador />
            </ProtectedRoute>
          }
        />
        <Route
          path="/listagem-tecnico"
          element={
            <ProtectedRoute>
              <ListagemTecnico />
            </ProtectedRoute>
          }
        />
        <Route
          path="/listagem-times"
          element={
            <ProtectedRoute>
              <ListagemTimes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/jogadores-por-time/:idTime?"
          element={
            <ProtectedRoute>
              <ListagemJogadoresPorTime />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tecnico-por-time/:idTime"
          element={
            <ProtectedRoute>
              <ListagemTecnicoPorTime />
            </ProtectedRoute>
          }
        />
        <Route
          path="/competicoes-por-time/:idTime"
          element={
            <ProtectedRoute>
              <ListagemCompeticoesPorTime />
            </ProtectedRoute>
          }
        />
        <Route
          path="/estatisticas-jogador/:idJogador"
          element={
            <ProtectedRoute>
              <ListagemEstatisticasJogador />
            </ProtectedRoute>
          }
        />
        <Route
          path="/estatisticas-time/:idTime"
          element={
            <ProtectedRoute>
              <ListagemEstatisticasTime />
            </ProtectedRoute>
          }
        />

        {/* ── Cadastros (SOMENTE ADMIN) ───────────────────────────────── */}
        <Route
          path="/cadastro-tecnico/:idParam?"
          element={
            <AdminRoute>
              <CadastroTecnico />
            </AdminRoute>
          }
        />
        <Route
          path="/cadastro-usuarios/:idParam?"
          element={
            <AdminRoute>
              <CadastroUsuario />
            </AdminRoute>
          }
        />
        <Route
          path="/cadastro-time/:idParam?"
          element={
            <AdminRoute>
              <CadastroTime />
            </AdminRoute>
          }
        />
        <Route
          path="/cadastro-jogador/:idParam?"
          element={
            <AdminRoute>
              <CadastroJogador />
            </AdminRoute>
          }
        />
        <Route
          path="/cadastro-competicao"
          element={
            <AdminRoute>
              <CadastroCompeticao />
            </AdminRoute>
          }
        />
        <Route
          path="/cadastro-competicao/:idParam"
          element={
            <AdminRoute>
              <CadastroCompeticao />
            </AdminRoute>
          }
        />
        <Route
          path="/cadastro-estatisticas-jogador/:idJogador"
          element={
            <AdminRoute>
              <CadastroEstatisticasJogador />
            </AdminRoute>
          }
        />
        <Route
          path="/cadastro-estatisticas-time/:idTime"
          element={
            <AdminRoute>
              <CadastroEstatisticasTime />
            </AdminRoute>
          }
        />

        {/* ── Qualquer rota desconhecida → login ──────────────────────── */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Rotas;
