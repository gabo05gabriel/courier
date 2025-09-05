// Importar dependencias
const express = require('express');
const { Client } = require('pg');
require('dotenv').config();  // Para cargar las variables de entorno desde .env
const cors = require('cors');  // Para permitir solicitudes CORS desde el frontend React

// Crear una instancia de la aplicación Express
const app = express();

// Puerto en el que el servidor va a escuchar
const port = 3001;  // Cambié el puerto a 3001 para evitar conflictos con React en 3000

// Configuración de conexión a la base de datos PostgreSQL
const client = new Client({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Conectar a la base de datos PostgreSQL
client.connect()
    .then(() => console.log('Conectado a PostgreSQL'))
    .catch((err) => {
        console.error('Error de conexión', err.stack);
        process.exit(1);  // Detener el servidor si no se puede conectar a la base de datos
    });

// Middleware para permitir solicitudes con cuerpos JSON
app.use(express.json());

// Habilitar CORS para todas las solicitudes
app.use(cors());  // Esto permite solicitudes desde cualquier origen (React en el puerto 3000)

// Ruta base para verificar si el servidor está en funcionamiento y mostrar los usuarios
app.get('/', async (req, res) => {
    try {
        const result = await client.query('SELECT * FROM usuarios');  // Consulta todos los usuarios
        const usuarios = result.rows;  // Guardamos los usuarios en una variable
        // Enviar los usuarios a la página web
        res.send(`
            <h1>Usuarios en la base de datos:</h1>
            <ul>
                ${usuarios.map(usuario => `
                    <li>
                        <strong>${usuario.nombre}</strong><br>
                        Email: ${usuario.email}<br>
                        Teléfono: ${usuario.telefono}<br>
                    </li>
                `).join('')}
            </ul>
        `);  // Respuesta con los usuarios en formato HTML
    } catch (err) {
        console.error('Error al obtener usuarios', err.stack);  // Si hay un error en la consulta
        res.status(500).send('Error al obtener usuarios');
    }
});

// Ruta para obtener todos los usuarios de la base de datos
app.get('/usuarios', async (req, res) => {
    try {
        const result = await client.query('SELECT * FROM usuarios');  // Consulta todos los usuarios
        res.json(result.rows);  // Devuelve los usuarios en formato JSON
    } catch (err) {
        console.error('Error al obtener usuarios', err.stack);  // Si hay un error en la consulta
        res.status(500).send('Error al obtener usuarios');
    }
});

// Ruta para crear un nuevo usuario
app.post('/usuarios', async (req, res) => {
    const { nombre, email, telefono, contrasena, rol_id } = req.body;

    // Verificar que todos los datos sean enviados
    if (!nombre || !email || !telefono || !contrasena || !rol_id) {
        return res.status(400).send('Faltan datos en la solicitud');
    }

    try {
        // Insertar un nuevo usuario en la base de datos
        const result = await client.query(
            'INSERT INTO usuarios (nombre, email, telefono, contrasena, rol_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [nombre, email, telefono, contrasena, rol_id]
        );
        res.status(201).json(result.rows[0]);  // Retorna el usuario recién creado
    } catch (err) {
        console.error('Error al crear usuario', err.stack);  // Si ocurre un error al crear el usuario
        res.status(500).send('Error al crear usuario');
    }
});

// Ruta para obtener un usuario por su ID
app.get('/usuarios/:id', async (req, res) => {
    const { id } = req.params;

    try {
        // Consultar un usuario por su ID
        const result = await client.query('SELECT * FROM usuarios WHERE usuario_id = $1', [id]);
        
        if (result.rows.length === 0) {
            return res.status(404).send('Usuario no encontrado');
        }

        res.json(result.rows[0]);  // Retorna el usuario con el ID proporcionado
    } catch (err) {
        console.error('Error al obtener el usuario', err.stack);  // Si hay un error en la consulta
        res.status(500).send('Error al obtener el usuario');
    }
});

// Ruta para actualizar un usuario por su ID
app.put('/usuarios/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, email, telefono, contrasena, rol_id } = req.body;

    // Verificar que todos los datos sean enviados
    if (!nombre || !email || !telefono || !contrasena || !rol_id) {
        return res.status(400).send('Faltan datos en la solicitud');
    }

    try {
        // Actualizar el usuario en la base de datos
        const result = await client.query(
            'UPDATE usuarios SET nombre = $1, email = $2, telefono = $3, contrasena = $4, rol_id = $5 WHERE usuario_id = $6 RETURNING *',
            [nombre, email, telefono, contrasena, rol_id, id]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).send('Usuario no encontrado');
        }

        res.json(result.rows[0]);  // Retorna el usuario actualizado
    } catch (err) {
        console.error('Error al actualizar usuario', err.stack);  // Si ocurre un error al actualizar el usuario
        res.status(500).send('Error al actualizar usuario');
    }
});

// Ruta para eliminar un usuario por su ID
app.delete('/usuarios/:id', async (req, res) => {
    const { id } = req.params;

    try {
        // Eliminar un usuario por su ID
        const result = await client.query('DELETE FROM usuarios WHERE usuario_id = $1 RETURNING *', [id]);

        if (result.rows.length === 0) {
            return res.status(404).send('Usuario no encontrado');
        }

        res.status(200).send('Usuario eliminado');
    } catch (err) {
        console.error('Error al eliminar usuario', err.stack);  // Si ocurre un error al eliminar el usuario
        res.status(500).send('Error al eliminar usuario');
    }
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
