import React, { useState } from 'react';

const RoleModal = ({ usuario, onClose, onAssign }) => {
  const [rol, setRol] = useState(usuario.rol);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onAssign(usuario.id, rol);
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content p-4 bg-white border rounded">
        <h5>Asignar rol a {usuario.nombre}</h5>
        <form onSubmit={handleSubmit}>
          <select
            className="form-select mb-3"
            value={rol}
            onChange={(e) => setRol(e.target.value)}
          >
            <option value="admin">admin</option>
            <option value="trabajador">trabajador</option>
            <option value="cliente">cliente</option>
          </select>
          <button type="submit" className="btn btn-primary me-2">Asignar</button>
          <button type="button" className="btn btn-secondary" onClick={onClose}>Cancelar</button>
        </form>
      </div>
    </div>
  );
};

export default RoleModal;