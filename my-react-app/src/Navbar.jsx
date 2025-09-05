// src/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom'; // Importa Link para la navegación
import './App.css'; // Si quieres agregar estilos personalizados

function Navbar() {
  return (
    <nav className="navbar">
      <ul className="navbar-list">
        <li><Link to="/">Dashboard</Link></li> {/* Link a Dashboard */}
        <li><Link to="/usuarios">Usuarios</Link></li> {/* Link a Usuarios */}
        <li><Link to="/rutas">Rutas</Link></li> {/* Link a Rutas */}
        <li><Link to="/zonas">Zonas</Link></li> {/* Link a Zonas */}
        <li><Link to="/entregas">Entregas</Link></li> {/* Link a Entregas */}
        <li><Link to="/recojos">Recojos</Link></li> {/* Link a Recojos */}
      </ul>
    </nav>
  );
}

export default Navbar;
