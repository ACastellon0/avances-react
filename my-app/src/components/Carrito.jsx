import { useCarrito } from '../Context/CarritoContext';

const Carrito = () => {
  const { carrito, total, quitarProducto } = useCarrito();

  return (
    <div className="card position-fixed bottom-0 start-0 m-3 shadow" style={{ width: '300px', zIndex: 1000 }}>
      <div className="card-header bg-dark text-white">🛒 Carrito</div>
      <ul className="list-group list-group-flush">
  {carrito.map((p, i) => (
    <li key={p.id || i} className="list-group-item
 d-flex justify-content-between align-items-center">
            <div>
              <span>{p.nombre}</span> <span className="text-muted">C${p.precio}</span>
            </div>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => quitarProducto(i)}
              title="Quitar del carrito"
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
      <div className="card-footer fw-bold">Total: C${total.toFixed(2)}</div>
    </div>
  );
};

export default Carrito;
