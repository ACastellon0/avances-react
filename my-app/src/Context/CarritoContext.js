import { createContext, useState, useContext, useEffect } from 'react';

const CarritoContext = createContext();
export const useCarrito = () => useContext(CarritoContext);

export const CarritoProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);
  const usuarioId = localStorage.getItem('usuarioId');

  useEffect(() => {
    if (usuarioId) {
      fetch(`http://localhost:5000/carrito/${usuarioId}`)
        .then(res => res.json())
        .then(data => setCarrito(data));
    }
  }, [usuarioId]);

  const agregarProducto = async (producto) => {
  const usuarioId = localStorage.getItem('usuarioId');
  if (!usuarioId) return;

  const res = await fetch('http://localhost:5000/carrito', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      usuarioId,
      productoId: producto.id, // 👈 este campo es obligatorio
      nombre: producto.nombre,
      precio: producto.precio
    })
  });

  const nuevo = await res.json();
  setCarrito(prev => [...prev, nuevo]);
};

  const quitarProducto = async (id) => {
    await fetch(`http://localhost:5000/carrito/${id}`, { method: 'DELETE' });
    setCarrito(prev => prev.filter(p => p.id !== id));
  };

  const total = carrito.reduce((sum, p) => sum + parseFloat(p.precio), 0);

  return (
    <CarritoContext.Provider value={{ carrito, agregarProducto, quitarProducto, total }}>
      {children}
    </CarritoContext.Provider>
  );
};