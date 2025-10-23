import { useEffect, useState } from 'react';

const CurrencyWidget = () => {
  const [rates, setRates] = useState(null);

  useEffect(() => {
    fetch('https://open.er-api.com/v6/latest/USD')
      .then(res => res.json())
      .then(data => setRates(data.rates));
  }, []);

  return (
    <div
     div className="bg-light border rounded shadow p-2 small">
  <h6 className="mb-2">💱 Cambio de moneda</h6>

      {rates ? (
        <ul className="list-unstyled small">
          <li>USD → EUR: {rates.EUR.toFixed(2)}</li>
          <li>USD → NIO: {rates.NIO?.toFixed(2) || 'N/D'}</li>
          <li>USD → MXN: {rates.MXN.toFixed(2)}</li>
        </ul>
      ) : (
        <p className="text-muted">Cargando tasas...</p>
      )}
    </div>
  );
};

export default CurrencyWidget;