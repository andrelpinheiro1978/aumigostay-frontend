import React from 'react';
import Navbar from './Navbar';

// Componente de dashboard protegido
function Dashboard({ onLogout }) {
  return (
    <div>
      {/* Navbar com botão de logout */}
      <Navbar onLogout={onLogout} />

      {/* Conteúdo da dashboard */}
      <div style={{ padding: '20px' }}>
        <h2>Bem-vindo à Dashboard 🐾</h2>
        <p>Agora você está logado na aplicação AumigoStay.</p>
      </div>
    </div>
  );
}

export default Dashboard;
