import React, { useState } from 'react';
import Header from '../components/Header';
// import Footer from '../components/Footer';
import InfoPanel from '../components/InfoPanel';
import ProductList from '../components/ProductList';
import UserList from '../components/UserList';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';
import ActionLog from '../components/ActionLog';
import ExternalApis from '../components/ExternalApis'; // Asegúrate de tener este componente

const Lobby = () => {
  const [showRegister, setShowRegister] = useState(false);
  const [user, setUser] = useState(null);
  const [showInfoPanel, setShowInfoPanel] = useState(true);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleRegister = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setShowRegister(false);
  };

  return (
    <div>
      <Header title="TiendaDeRopa" />

      <div className="container-fluid mt-4">
        <div className="row">
          {/* Botón para mostrar/ocultar InfoPanel */}
<div className="col-md-2 bg-light p-3 border-end shadow-sm">
  <button
    className="btn btn-sm btn-outline-primary mb-3 w-100"
    onClick={() => setShowInfoPanel(!showInfoPanel)}
  >
    {showInfoPanel ? 'Ocultar información' : 'Mostrar información'}
  </button>

  <div className={`collapse ${showInfoPanel ? 'show' : ''}`}>
    <InfoPanel />
  </div>
</div>

          {/* Panel central: Productos + APIs */}
          <div className="col-md-6 p-3">
            <h4>Productos</h4>
            <ProductList user={user} />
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
                  <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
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
    </div>
  );
};

export default Lobby;