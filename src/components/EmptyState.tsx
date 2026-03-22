import React from 'react';

interface Props { onClear: () => void; }

export const EmptyState: React.FC<Props> = ({ onClear }) => (
  <div className="empty-state card">
    <h3>🧘 No encontramos sesiones con esos filtros</h3>
    <p>Intenta ajustar tu búsqueda o limpiar los filtros.</p>
    <button onClick={onClear} className="btn-clear">Limpiar todo</button>
  </div>
);