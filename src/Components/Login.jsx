// Importa React e os hooks de estado
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // reinserido

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [responseMessage, setResponseMessage] = useState('');

  const navigate = useNavigate();

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post('http://localhost:3000/auth/login', {
      email,
      password,
    });

    const { token } = res.data;
    localStorage.setItem('token', token);

    setResponseMessage('');
    onLoginSuccess(); // atualiza o estado de autenticação global (em App)

    navigate('/dashboard'); // 🔁 Força a navegação para /dashboard
  } catch (err) {
    console.log('Erro completo:', err);
    setResponseMessage(
      err.response?.data?.error ||
      err.response?.data?.message ||
      'Erro ao fazer login'
    );
  }
};

/*
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('http://localhost:3000/auth/login', {
        email,
        password,
      }, {
        // ⚠️ permite o uso de cookies se o backend futuramente usar
        withCredentials: true,
      });

      const { token } = res.data;

      // Armazena o token
      localStorage.setItem('token', token);

      // Espera 100ms antes de navegar (garante que o token seja lido)
      setTimeout(() => {
        navigate('/dashboard');
      }, 100);

    } catch (err) {
      console.log('Erro completo:', err);

      setResponseMessage(
        err.response?.data?.error ||
        err.response?.data?.message ||
        'Erro ao fazer login'
      );
    }
  };
*/
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Login - AumigoStay</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />

        <label style={styles.label}>Senha:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />

        <button type="submit" style={styles.button}>Entrar</button>

        {responseMessage && (
          <div style={styles.message}>
            <strong>{responseMessage}</strong>
          </div>
        )}
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '400px',
    margin: '100px auto',
    padding: '30px',
    borderRadius: '10px',
    backgroundColor: '#f0f0f0',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)',
    fontFamily: 'Arial, sans-serif',
  },
  title: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '20px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '5px',
    fontWeight: 'bold',
    color: '#555',
  },
  input: {
    padding: '10px',
    marginBottom: '15px',
    border: '1px solid #ccc',
    borderRadius: '5px',
  },
  button: {
    backgroundColor: '#4CAF50',
    color: 'white',
    padding: '10px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  message: {
    marginTop: '15px',
    textAlign: 'center',
    color: '#d32f2f',
  },
};

export default Login;
