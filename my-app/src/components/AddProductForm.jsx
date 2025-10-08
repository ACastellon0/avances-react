import React, { useState } from 'react';

const AddProductForm = ({ onAdd, onClose }) => {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/productos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, precio: parseFloat(precio) })
      });
      const data = await res.json();
      if (res.ok) {
        onAdd(data);
        setNombre('');
        setPrecio('');
        onClose(); // Cierra el formulario
      } else {
        alert(data.error || 'Error al agregar producto');
      }
    } catch (err) {
      console.error('Error al conectar con el backend:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <input
        type="text"
        className="form-control mb-2"
        placeholder="Nombre del producto"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
      />
      <input
        type="number"
        className="form-control mb-2"
        placeholder="Precio"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
        required
      />
      <button type="submit" className="btn btn-success w-100">Guardar</button>
      <button type="button" className="btn btn-link mt-2" onClick={onClose}>Cancelar</button>
    </form>
  );
};

export default AddProductForm;