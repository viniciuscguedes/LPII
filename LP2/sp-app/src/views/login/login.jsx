import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { doLogin, isAuthenticated } from '../../auth';

export default function Login() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Se já está autenticado, redireciona para a listagem principal
  React.useEffect(() => {
    if (isAuthenticated()) {
      navigate('/listagem-times', { replace: true });
    }
  }, [navigate]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const form = e.target;
      await doLogin(form.username.value, form.password.value);
      navigate('/listagem-times', { replace: true });
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Credenciais inválidas';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>Entrar</h2>
        <form onSubmit={onSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Usuário"
            required
            style={inputStyle}
          />
          <input
            type="password"
            name="password"
            placeholder="Senha"
            required
            style={inputStyle}
          />
          <button type="submit" style={buttonStyle} disabled={loading}>
            {loading ? 'Entrando...' : 'Login'}
          </button>
        </form>
        {error && <div style={errorStyle}>{error}</div>}
      </div>
    </div>
  );
}

const pageStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '100vh',
  background: '#f0f2f5',
  margin: 0,
};

const containerStyle = {
  background: '#fff',
  padding: '2rem',
  borderRadius: '8px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  width: '320px',
  fontFamily: 'Arial, sans-serif',
};

const inputStyle = {
  width: '100%',
  padding: '.5rem',
  margin: '.5rem 0',
  border: '1px solid #ccc',
  borderRadius: '4px',
  boxSizing: 'border-box',
};

const buttonStyle = {
  width: '100%',
  padding: '.5rem',
  background: '#0069d9',
  color: '#fff',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  marginTop: '.5rem',
};

const errorStyle = {
  color: '#d9534f',
  marginTop: '.5rem',
  textAlign: 'center',
};
