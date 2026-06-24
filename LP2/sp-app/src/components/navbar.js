import React from 'react';
import 'bootswatch/dist/flatly/bootstrap.css';

import NavbarItem from './navbarItem';
import { isAuthenticated, isAdmin, logout } from '../auth';
import { useLocation, Link } from 'react-router-dom';

function Navbar() {
  const location = useLocation(); // Força o componente a re-renderizar quando a rota muda

  // Não exibe a navbar se o usuário não está autenticado (tela de login)
  if (!isAuthenticated()) {
    return null;
  }

  const admin = isAdmin();

  return (
    <div className='navbar navbar-expand-lg fixed-top navbar-dark bg-primary'>
      <div className='container'>
        <Link to='/' className='navbar-brand'>
          SCOUT-PRO
        </Link>
        <button
          className='navbar-toggler'
          type='button'
          data-toggle='collapse'
          data-target='#navbarResponsive'
          aria-controls='navbarResponsive'
          aria-expanded='false'
          aria-label='Toggle navigation'
        >
          <span className='navbar-toggler-icon'></span>
        </button>
        <div className='collapse navbar-collapse' id='navbarResponsive'>
          <ul className='navbar-nav'>
            {/* Listagem de Usuários – SOMENTE ADMIN */}
            {admin && (
              <NavbarItem render='true' href='/listagem-usuarios' label='Usuários' />
            )}
            <NavbarItem render='true' href='/listagem-tecnico' label='Técnicos' />
            <NavbarItem render='true' href='/listagem-times' label='Times' />
            <NavbarItem render='true' href='/listagem-jogador' label='Jogadores' />
            <NavbarItem render='true' href='/listagem-competicao' label='Competições' />
          </ul>
          <ul className='navbar-nav ms-auto' style={{ marginLeft: 'auto' }}>
            <li className='nav-item'>
              <button
                className='btn btn-outline-light btn-sm'
                onClick={logout}
                style={{ marginTop: '6px' }}
              >
                Sair
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
