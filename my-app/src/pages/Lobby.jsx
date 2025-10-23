import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import InfoPanel from '../components/InfoPanel';
import ProductList from '../components/ProductList';
import UserList from '../components/UserList';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';
import ActionLog from '../components/ActionLog';
import ExternalApis from '../components/ExternalApis';
import Carrito from '../components/Carrito';
import CurrencyWidget from '../components/CurrencyWidget';
import { useCarrito } from '../Context/CarritoContext';
import AddProductForm from '../components/AddProductForm';

const Lobby = () => {
  const [showRegister, setShowRegister] = useState(false);
  const [user, setUser] = useState(null);
  const [showInfoPanel, setShowInfoPanel] = useState(true);
  const [productos, setProductos] = useState([]);
  const { agregarProducto } = useCarrito();
  const [showAddForm, setShowAddForm] = useState(false);
  const [productoEditando, setProductoEditando] = useState(null);

  // Cargar productos reales desde el backend
  useEffect(() => {
    fetch('http://localhost:5000/productos')
      .then(res => res.json())
      .then(data => setProductos(data))
      .catch(err => console.error('Error al cargar productos:', err));
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('usuarioId', userData.id);
  };

  const handleRegister = (userData) => {  
    setUser(userData);
    localStorage.setItem('usuarioId', userData.id);
  };

  const handleLogout = () => {
    localStorage.removeItem('usuarioId');
    setUser(null);
    setShowRegister(false);
  };

  return (
  <div>
    <Header title="TiendaDeRopa" />

    <div className="container-fluid mt-4">
      <div className="row">
        {/* Panel izquierdo: InfoPanel */}
        <div className="col-md-2 bg-light p-3 border-end shadow-sm">
          <button
            className="btn btn-sm btn-outline-primary mb-3 w-100"
            onClick={() => setShowInfoPanel(!showInfoPanel)}
          >
            {showInfoPanel ? 'Ocultar información' : 'Mostrar información'}
          </button>
          <div className={`collapse ${showInfoPanel ? 'show' : ''}`}>
            <div className="position-sticky" style={{ top: '20px' }}>
              <InfoPanel />
              <CurrencyWidget />
            </div>
          </div>
        </div>

        {/* Panel central: Productos + APIs */}
        <div className="col-md-6 p-3">
          <h4>Productos</h4>
{(user?.rol === 'admin' || user?.rol === 'trabajador') && (
  <div className="mb-3">
    <button
      className="btn btn-primary"
      onClick={() => setShowAddForm(true)}
    >
      Agregar nuevo producto
    </button>
  </div>
)}
          <div className="row">
            {productos.map((p, i) => (
              <div key={i} className="col-md-6 mb-3">
                <div className="card">
                  <div className="card-body">
                    <h5>{p.nombre}</h5>
                    <p>Precio: C${p.precio}</p>

                    {/* Cliente: Agregar al carrito */}
                    {user?.rol === 'cliente' && (
                      <button
                        onClick={() => agregarProducto(p)}
                        className="btn btn-success btn-sm me-2"
                      >
                        Agregar al carrito
                      </button>
                    )}

                    {/* Admin o trabajador: Editar producto */}
                    {(user?.rol === 'admin' || user?.rol === 'trabajador') && (
                      <button
                       onClick={() => setProductoEditando(p)}
                        className="btn btn-warning btn-sm"
                      >
                        Editar
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
{productoEditando && (
  <AddProductForm
    producto={productoEditando}
    onProductoActualizado={(actualizado) => {
      setProductos(prev =>
        prev.map(p => (p.id === actualizado.id ? actualizado : p))
      );
      setProductoEditando(null);
    }}
    onClose={() => setProductoEditando(null)}
  />
)}
          <ExternalApis />
        </div>

        {/* Panel derecho: Sesión + Integrantes + Historial */}
        <div className="col-md-4 p-3 bg-white border-start shadow-sm">
          <div className="d-flex justify-content-between align-items-center mb-3">
            {!user ? (
              <>
                {showRegister ? (
                  <RegisterForm onRegister={handleRegister} />
                ) : (
                  <LoginForm onLogin={handleLogin} />
                )}
                <button
                  className="btn btn-link mt-2"
                  onClick={() => setShowRegister(!showRegister)}
                >
                  {showRegister
                    ? '¿Ya tienes cuenta? Inicia sesión'
                    : '¿No tienes cuenta? Regístrate'}
                </button>
              </>
            ) : (
              <>
                <h5>Bienvenido, {user.nombre}</h5>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={handleLogout}
                >
                  Cerrar sesión
                </button>
              </>
            )}
          </div>

          {user?.rol === 'admin' || user?.rol === 'trabajador' ? (
            <>
              <h4>Integrantes</h4>
              <UserList user={user} />
              {user?.rol === 'admin' && (
                <>
                  <h5 className="mt-4">Historial de acciones</h5>
                  <ActionLog user={user} />
                </>
              )}
            </>
          ) : (
            <p>No tienes acceso a este apartado</p>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center mt-4 text-muted">
        © {new Date().getFullYear()} TiendaDeRopa. Todos los derechos reservados.
      </footer>
    </div>

    {/* Mostrar carrito solo si el usuario es cliente */}
    {user?.rol === 'cliente' && <Carrito />}
  </div>
);
}
;

export default Lobby;