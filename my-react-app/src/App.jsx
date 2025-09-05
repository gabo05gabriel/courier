// src/App.jsx
import React from 'react';
import './App.css';  // Importamos el archivo de estilos (asegurate de que sea solo CSS)
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'; // Importa el Router
import Dashboard from './Dashboard'; // Importa el componente Dashboard
import Usuarios from './Usuarios'; // Importa el componente Usuarios

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Dashboard />} /> {/* Ruta para el Dashboard */}
          <Route path="/usuarios" element={<Usuarios />} /> {/* Ruta para el CRUD de Usuarios */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
