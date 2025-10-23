import React, { useState, useEffect } from 'react';

const AddProductForm = ({
  producto, // opcional: si existe, estamos editando
  onProductoAgregado,
  onProductoActualizado,
  onClose
}) => {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');

  // Cargar datos si estamos editando
  useEffect(() => {
    if (producto) {
      setNombre(producto.nombre);
      setPrecio(producto.precio.toString());
    }
  }, [producto]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      nombre,
      precio: parseFloat(precio)
    };

    const url = producto
      ? `http://localhost:5000/productos/${producto.id}`
      : 'http://localhost:5000/productos';

    const method = producto ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (res.ok) {
        if (producto) {
          onProductoActualizado(data);
        } else {
          onProductoAgregado(data);
        }
        setNombre('');
        setPrecio('');
        onClose();
      } else {
        alert(data.error || 'Error al guardar producto');
      }
    } catch (err) {
      console.error('Error al conectar con el backend:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <h5 className="mb-3">
        {producto ? 'Editar producto' : 'Agregar nuevo producto'}
      </h5>

      <input
        type="text"
        className="form-control mb-2"
        placeholder="Nombre del producto"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
        disabled={!!producto} // deshabilitado si estamos editando
      />

      <input
        type="number"
        className="form-control mb-2"
        placeholder="Precio"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
        required
      />

      <button type="submit" className="btn btn-success w-100">
        Guardar
      </button>
      <button
        type="button"
        className="btn btn-link mt-2"
        onClick={onClose}
      >
        Cancelar
      </button>
    </form>
      );
};

export default AddProductForm;
