// 📦 Importações principais do React
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// 🧩 Importa os componentes da aplicação
import Login from './Components/Login';
import Dashboard from './Components/Dashboard';
import PrivateRoute from './Components/PrivateRoute';

function App() {
  // 🔐 Estado que indica se o usuário está autenticado
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // ✅ Ao carregar o App, verifica se há token no localStorage
  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsAuthenticated(!!token); // Se existir token, está autenticado
  }, []);

  // ✅ Após login bem-sucedido, atualiza o estado para autenticado
  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  // 🚪 Função para logout
  const handleLogout = () => {
    localStorage.removeItem('token');  // Remove o token
    setIsAuthenticated(false);         // Atualiza o estado
  };

  return (
    <BrowserRouter>
      <Routes>

        {/* 🔓 Rota pública: Login */}
        <Route
          path="/"
          element={<Login onLoginSuccess={handleLoginSuccess} />}
        />

        {/* 🔒 Rota protegida: Dashboard */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute isAuthenticated={isAuthenticated}>
              <Dashboard onLogout={handleLogout} />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
