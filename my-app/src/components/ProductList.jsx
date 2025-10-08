import React, { useEffect, useState } from 'react';
import AddProductForm from './AddProductForm';

const ProductList = ({ user }) => {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editNombre, setEditNombre] = useState('');
  const [editPrecio, setEditPrecio] = useState('');
  const canEdit = user?.rol === 'admin' || user?.rol === 'trabajador';

  useEffect(() => {
    fetch('http://localhost:5000/productos')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error('Error al cargar productos:', err));
  }, []);

  const handleAdd = (nuevoProducto) => {
    setProducts([...products, nuevoProducto]);
  };

  const handleDelete = async (id) => {
    const res = await fetch(`http://localhost:5000/productos/${id}`, {
      method: 'DELETE'
    });
    if (res.ok) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  const handleEdit = (product) => {
    setEditId(product.id);
    setEditNombre(product.nombre);
    setEditPrecio(product.precio);
  };

  const handleUpdate = async () => {
    const res = await fetch(`http://localhost:5000/productos/${editId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre: editNombre, precio: parseFloat(editPrecio) })
    });
    const data = await res.json();
    if (res.ok) {
      setProducts(products.map((p) => (p.id === editId ? data : p)));
      setEditId(null);
      setEditNombre('');
      setEditPrecio('');
    }
  };

  return (
    <div className="p-3 bg-light border rounded">
      <ul className="list-group mb-3">
        {products.map((product) => (
          <li key={product.id} className="list-group-item d-flex justify-content-between align-items-center">
            {editId === product.id ? (
              <div className="w-100">
                <input
                  type="text"
                  className="form-control mb-1"
                  value={editNombre}
                  onChange={(e) => setEditNombre(e.target.value)}
                />
                <input
                  type="number"
                  className="form-control mb-1"
                  value={editPrecio}
                  onChange={(e) => setEditPrecio(e.target.value)}
                />
                <button className="btn btn-sm btn-primary me-2" onClick={handleUpdate}>Guardar</button>
                <button className="btn btn-sm btn-secondary" onClick={() => setEditId(null)}>Cancelar</button>
              </div>
            ) : (
              <>
                <span>{product.nombre}</span>
                <span className="badge bg-secondary">${product.precio}</span>
                {canEdit && (
                  <div className="btn-group">
                    <button className="btn btn-sm btn-warning" onClick={() => handleEdit(product)}>Editar</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(product.id)}>Eliminar</button>
                  </div>
                )}
              </>
            )}
          </li>
        ))}
      </ul>

      {canEdit && (
        <>
          {!showForm ? (
            <button className="btn btn-success w-100" onClick={() => setShowForm(true)}>
              Agregar producto
            </button>
          ) : (
            <AddProductForm onAdd={handleAdd} onClose={() => setShowForm(false)} />
          )}
        </>
      )}
    </div>
  );
};

export default ProductList;