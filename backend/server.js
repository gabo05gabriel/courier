// server.js
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg'); // PostgreSQL client

const app = express();
const port = 5000;

// Habilitar CORS
app.use(cors());

// Configuración de la conexión a PostgreSQL
const pool = new Pool({
  host: 'crossover.proxy.rlwy.net',
  port: 40695,
  user: 'postgres',
  password: 'OgnOBIGvrOGSZLLSwelkrHIDpKducfQm',
  database: 'railway',
});

// Endpoint para obtener los usuarios
app.get('/api/usuarios', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM usuarios');
    res.json(result.rows); // Devolvemos los usuarios en formato JSON
  } catch (err) {
    console.error(err);
    res.status(500).send('Error en el servidor');
  }
});

// Iniciar el servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`);
});
