import React, { useEffect, useState } from 'react';
import RoleModal from './RoleModal';

const UserList = ({ user }) => {
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editNombre, setEditNombre] = useState('');
  const [editRol, setEditRol] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/usuarios')
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error('Error al cargar usuarios:', err));
  }, []);

  const handleDelete = async (usuario) => {
    if (usuario.rol === 'admin' && usuario.nombre !== 'Allan') {
      alert('Solo el admin Allan puede hacer esa acción');
      return;
    }

    if (usuario.nombre === 'Allan') {
      const confirm1 = window.confirm('¿Estás seguro de que quieres eliminarte?');
      if (!confirm1) return;
      const confirm2 = window.confirm('Esta acción es irreversible. ¿Confirmas eliminarte?');
      if (!confirm2) return;
    }

    const res = await fetch(`http://localhost:5000/usuarios/${usuario.id}`, {
      method: 'DELETE'
    });
    if (res.ok) {
      setUsers(users.filter((u) => u.id !== usuario.id));
    }
  };

  const handleEdit = (usuario) => {
    setEditId(usuario.id);
    setEditNombre(usuario.nombre);
    setEditRol(usuario.rol);
  };

  const handleUpdate = async () => {
    const res = await fetch(`http://localhost:5000/usuarios/${editId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre: editNombre, rol: editRol })
    });
    const data = await res.json();
    if (res.ok) {
      setUsers(users.map((u) => (u.id === editId ? data : u)));
      setEditId(null);
      setEditNombre('');
      setEditRol('');
    }
  };

  const handleAssign = async (id, nuevoRol) => {
    const res = await fetch(`http://localhost:5000/usuarios/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rol: nuevoRol })
    });
    const data = await res.json();
    if (res.ok) {
      setUsers(users.map((u) => (u.id === id ? data : u)));
    }
  };

const cambiarEstado = async (id, nuevoEstado) => {
  const res = await fetch(`http://localhost:5000/usuarios/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ activo: nuevoEstado })
  });
  const data = await res.json();
  if (res.ok) {
    setUsers(users.map((u) => (u.id === id ? data : u)));
  }
};

  return (
    <div className="p-3 bg-light border rounded">
      <h5>Integrantes registrados</h5>
      <ul className="list-group">
        {users.map((u) => (
          <li key={u.id} className="list-group-item d-flex justify-content-between align-items-center">
            {editId === u.id ? (
              <div className="w-100">
                <input
                  type="text"
                  className="form-control mb-1"
                  value={editNombre}
                  onChange={(e) => setEditNombre(e.target.value)}
                />
                <select
                  className="form-select mb-1"
                  value={editRol}
                  onChange={(e) => setEditRol(e.target.value)}
                >
                  <option value="admin">admin</option>
                  <option value="trabajador">trabajador</option>
                  <option value="cliente">cliente</option>
                </select>
                <button className="btn btn-sm btn-primary me-2" onClick={handleUpdate}>Guardar</button>
                <button className="btn btn-sm btn-secondary" onClick={() => setEditId(null)}>Cancelar</button>
              </div>
            ) : (
              <>
                <span>{u.nombre} ({u.rol})</span>
                <span className={`badge ${getRoleColor(u.rol)}`}>{u.rol}</span>
                {user?.rol === 'admin' && (
  <div className="btn-group ms-2">
    <button className="btn btn-sm btn-warning" onClick={() => handleEdit(u)}>Editar</button>
    {u.nombre !== 'Allan' && (
      <button
        className={`btn btn-sm ${u.activo ? 'btn-outline-danger' : 'btn-outline-success'}`}
        onClick={() => cambiarEstado(u.id, !u.activo)}
      >
        {u.activo ? 'Desactivar' : 'Activar'}
      </button>
    )}
    <button className="btn btn-sm btn-dark" onClick={() => { setSelectedUser(u); setShowModal(true); }}>
      Asignar rol
    </button>
  </div>
)}
              </>
            )}
          </li>
        ))}
      </ul>


      {showModal && selectedUser && (
        <RoleModal
          usuario={selectedUser}
          onClose={() => setShowModal(false)}
          onAssign={handleAssign}
        />
      )}
    </div>
  );
};

const getRoleColor = (rol) => {
  switch (rol) {
    case 'admin':
      return 'bg-danger';      // rojo
    case 'trabajador':
      return 'bg-warning';     // amarillo
    case 'cliente':
      return 'bg-success';     // verde
    default:
      return 'bg-secondary';   // gris
  }
};

export default UserList;