import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Páginas
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import MovieDetails from './pages/MovieDetails';
import Profile from './pages/Profile';
import Favorites from './pages/Favorites';

// Contexto de autenticacion
import { AuthProvider } from './context/AuthContext';

// Estilos globales
import './styles/globals.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Página principal */}
          <Route path="/" element={<Home />} />

          {/* Autenticación */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Detalles de película */}
          <Route path="/movie/:id" element={<MovieDetails />} />

          {/* Perfil de usuario */}
          <Route path="/profile" element={<Profile />} />

          {/* Favoritos y Ver luego */}
          <Route path="/favorites" element={<Favorites />} />

          {/* Ruta para no encontrada */}
          <Route path="*" element={<h2 style={{ color: 'white', textAlign: 'center', marginTop: '2rem' }}>Página no encontrada</h2>} />
        </Routes>
    </Router>
    </AuthProvider>
  );
}

export default App;