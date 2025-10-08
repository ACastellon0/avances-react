import React, { useEffect, useState } from 'react';

const ActionLog = ({ user }) => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/historial')
      .then((res) => res.json())
      .then((data) => setLogs(data))
      .catch((err) => console.error('Error al cargar historial:', err));
  }, []);

  if (user?.rol !== 'admin') return null;

  return (
    <div className="p-3 bg-white border rounded mt-4">
      <h5>Historial de acciones</h5>
      <ul className="list-group">
        {logs.map((log) => (
          <li key={log.id} className="list-group-item">
            <strong>{log.usuario}</strong>: {log.accion}
            <br />
            <small className="text-muted">{log.fecha}</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ActionLog;