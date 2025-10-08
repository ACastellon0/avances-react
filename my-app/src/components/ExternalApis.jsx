import React, { useState } from 'react';

const ExternalApis = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleConnect = async (plataforma) => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/externos/${plataforma}`);
      const data = await res.json();
      setProductos(data);
    } catch (error) {
      console.error('Error al conectar con la API externa:', error);
      setProductos([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4 border-top pt-3">
      <h5>🌐 Explora más productos</h5>
      <p className="small text-muted">
        Conecta con plataformas externas como Amazon, Shein y Zara para mostrar ropa en tiempo real.
      </p>

      <div className="d-flex gap-2 flex-wrap mb-3">
        <button className="btn btn-outline-dark btn-sm" onClick={() => handleConnect('amazon')}>
          Conectar con Amazon
        </button>
        <button className="btn btn-outline-secondary btn-sm" onClick={() => handleConnect('shein')}>
          Conectar con Shein
        </button>
        <button className="btn btn-outline-info btn-sm" onClick={() => handleConnect('zara')}>
          Conectar con Zara
        </button>
      </div>

      {loading && <p>Cargando productos...</p>}

      <div className="row">
        {productos.map((p, index) => (
          <div key={index} className="col-md-6 mb-3">
            <div className="card h-100 shadow-sm">
  <img
  src={p.imagen}
  alt={p.nombre}
  className="card-img-top rounded"
  style={{ height: '200px', objectFit: 'cover' }}
  onError={(e) => {
    e.target.src = 'https://via.placeholder.com/200x200?text=Imagen+no+disponible';
  }}
/> 
  <div className="card-body">
    <h6 className="card-title">{p.nombre}</h6>
    <p className="card-text text-muted">{p.precio}</p>
    <button className="btn btn-sm btn-outline-success">Importar</button>
  </div>
</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExternalApis;