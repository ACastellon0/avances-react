import React from 'react';
import storeInfo from '../data/storeInfo.json';

const InfoPanel = () => {
  return (
    <div className="p-2 bg-light border rounded">
  <h4 className="mb-3">🛍️ {storeInfo.name}</h4>
  <p className="small text-muted">{storeInfo.description}</p>
  <hr className="my-3" />
  <h6 className="text-uppercase text-secondary">Explora marcas</h6>
  <div className="d-grid gap-2 mt-2">
    {storeInfo.links.map((link, index) => (
      <a
        key={index}
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn btn-sm btn-${link.color} rounded-pill text-start`}
      >
        {link.icon} Ir a {link.label}
      </a>
    ))}
  </div>
</div>
  );
};

export default InfoPanel;