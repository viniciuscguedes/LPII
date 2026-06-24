import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function AcessoNegado() {
  const navigate = useNavigate();

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={{ color: '#d9534f' }}>⛔ Acesso Negado</h2>
        <p>Você não possui permissão para acessar esta página.</p>
        <button style={btnStyle} onClick={() => navigate(-1)}>
          Voltar
        </button>
      </div>
    </div>
  );
}

const pageStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '80vh',
};

const cardStyle = {
  textAlign: 'center',
  background: '#fff',
  padding: '2rem 3rem',
  borderRadius: '8px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
};

const btnStyle = {
  marginTop: '1rem',
  padding: '.5rem 2rem',
  background: '#0069d9',
  color: '#fff',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
};
