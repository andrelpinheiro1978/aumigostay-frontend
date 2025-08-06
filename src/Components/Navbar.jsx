// Importa o React
import React from 'react';

// Define o componente Navbar e espera receber uma função de logout como prop
function Navbar({ onLogout }) {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      padding: '10px 20px',
      backgroundColor: '#858',
      color: 'white'
    }}>
      <div><strong>🐾 AumigoStay</strong></div>

      {/* Botão de logout */}
      <button
        onClick={() => {
          localStorage.removeItem('token'); // Limpa o token
          if (typeof onLogout === 'function') onLogout(); // Chama a função recebida
        }}
        style={{
          padding: '8px 16px',
          backgroundColor: '#ff5c5c',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Logout
      </button>
    </nav>
  );
}

export default Navbar;
