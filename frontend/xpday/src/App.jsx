import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // Para roteamento
import Landing from "./pages/Landing"; // Importa via index.js (placeholder por enquanto)
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks"; //  Importa TasksPage e TaskDetails
import Profile from "./pages/Profile";
import Auth from "./pages/Auth"; // Importa Longin e RegisterPage
import "./index.css";
function App() {
  return (
    <Router>
      {/* Envolve tudo para habiltar navegação*/}
      <div className="min-h-screen bg-gray-50">
        {/* Container global com estilo Tailwind (fundo neutro) */}
        <Routes>
          {/* Define as rotas da aplicação */}
          <Route path="/" element={<Landing />} /> {/* Página inicial */}
          <Route path="/dashboard" element={<Dashboard />} />{" "}
          {/* Painel principal */}
          <Route path="/tasks" element={<Tasks />} />{" "}
          {/* Lista e detalhes de tarefas */}
          <Route path="/profile" element={<Profile />} />{" "}
          {/* Página de perfil do usuário */}
          <Route path="/auth" element={<Auth />} />{" "}
          {/*Subrotas para login/register (ex.: /auth/login) */}
          {/* Rota 404 simples para URLs inválidas */}
          <Route
            path="*"
            element={
              <div className="p-8 text-center text-red-500">
                404 - Página Não Encontrada
              </div>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
