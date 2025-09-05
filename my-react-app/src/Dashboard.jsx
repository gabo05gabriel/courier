// src/Dashboard.jsx
import React from 'react';
import Navbar from './Navbar'; // Importa el Navbar
import { Link } from 'react-router-dom'; // Importa Link para navegar

function Dashboard() {
  return (
    <div className="dashboard">
      <Navbar /> {/* Navbar */}
      <h1>Bienvenido a V Courier</h1>
      <p>Este es tu Dashboard, donde puedes ver un resumen de las operaciones.</p>

      
    </div>
  );
}

export default Dashboard;
