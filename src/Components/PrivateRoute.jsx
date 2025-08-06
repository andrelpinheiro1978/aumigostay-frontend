// Importa o React
import React from 'react';
// Importa o componente Navigate do React Router DOM para redirecionamento
import { Navigate } from 'react-router-dom';

/**
 * 🔐 Componente de rota protegida.
 * @param {boolean} isAuthenticated - Indica se o usuário está autenticado.
 * @param {JSX.Element} children - O conteúdo que será renderizado se autenticado.
 * @returns {JSX.Element} - Conteúdo protegido ou redirecionamento.
 */
function PrivateRoute({ isAuthenticated, children }) {
  // ✅ Se estiver autenticado, renderiza o conteúdo (ex: Dashboard)
  if (isAuthenticated) return children;

  // 🚫 Caso contrário, redireciona para o login
  return <Navigate to="/" replace />;
  // O `replace` evita empilhar no histórico do navegador
}

export default PrivateRoute;
