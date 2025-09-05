// src/components/Usuarios.jsx
import React, { useState, useEffect } from 'react';

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [usuarioId, setUsuarioId] = useState(null);

  // Fetch usuarios desde la API del backend
  useEffect(() => {
    const fetchUsuarios = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/usuarios');
        const data = await response.json();
        setUsuarios(data); // Establece los usuarios obtenidos en el estado
      } catch (err) {
        console.error('Error al obtener los usuarios:', err);
      }
    };

    fetchUsuarios();
  }, []);

  // Manejo del formulario para agregar o editar usuarios
  const handleSubmit = (e) => {
    e.preventDefault();
    const nuevoUsuario = { usuario_id: usuarioId || Date.now(), nombre, email, telefono, contrasena };

    if (usuarioId) {
      // Actualizar usuario
      setUsuarios(usuarios.map((usuario) =>
        usuario.usuario_id === usuarioId ? nuevoUsuario : usuario
      ));
    } else {
      // Agregar nuevo usuario
      setUsuarios([...usuarios, nuevoUsuario]);
    }

    // Limpiar el formulario
    limpiarFormulario();
  };

  // Eliminar un usuario
  const eliminarUsuario = (id) => {
    setUsuarios(usuarios.filter((usuario) => usuario.usuario_id !== id));
  };

  // Editar un usuario
  const editarUsuario = (usuario) => {
    setNombre(usuario.nombre);
    setEmail(usuario.email);
    setTelefono(usuario.telefono);
    setContrasena(usuario.contrasena);
    setUsuarioId(usuario.usuario_id);
  };

  // Limpiar el formulario después de agregar o editar
  const limpiarFormulario = () => {
    setNombre('');
    setEmail('');
    setTelefono('');
    setContrasena('');
    setUsuarioId(null);
  };

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">Lista de Usuarios</h2>
      <form onSubmit={handleSubmit} className="form-group">
        <input
          type="text"
          className="form-control"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <input
          type="email"
          className="form-control"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="text"
          className="form-control"
          placeholder="Teléfono"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
        />
        <input
          type="password"
          className="form-control"
          placeholder="Contraseña"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
        />
        <button type="submit" className="btn btn-primary mt-3">
          {usuarioId ? 'Actualizar Usuario' : 'Agregar Usuario'}
        </button>
      </form>

      <ul className="list-group mt-4">
        {usuarios.map((usuario) => (
          <li key={usuario.usuario_id} className="list-group-item">
            <div>
              <strong>{usuario.nombre}</strong><br />
              Email: {usuario.email}<br />
              Teléfono: {usuario.telefono}
            </div>
            <div>
              <button onClick={() => editarUsuario(usuario)} className="btn btn-warning btn-sm mx-2">
                Editar
              </button>
              <button onClick={() => eliminarUsuario(usuario.usuario_id)} className="btn btn-danger btn-sm">
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Usuarios;
