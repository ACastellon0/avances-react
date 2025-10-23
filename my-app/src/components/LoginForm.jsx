import React, { useState } from 'react';

const LoginForm = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo: email, contraseña: password })
      });

      const data = await res.json();

      if (res.ok) {
        // ✅ Guardar el ID del usuario en localStorage
        localStorage.setItem('usuarioId', data.id);

        // ✅ También podés guardar el nombre o rol si lo necesitás
        localStorage.setItem('usuarioNombre', data.nombre);
        localStorage.setItem('usuarioRol', data.rol);

        onLogin(data);
      } else {
        alert(data.error || 'Error al iniciar sesión');
      }
    } catch (err) {
      console.error('Error al conectar con el backend:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        className="form-control mb-2"
        placeholder="Correo"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        className="form-control mb-2"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit" className="btn btn-primary w-100">Iniciar sesión</button>
    </form>
  );
};

export default LoginForm;