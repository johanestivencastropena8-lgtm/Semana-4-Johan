import React from 'react';
import { YogaSession } from '../types';

interface Props { item: YogaSession; }

export const ItemCard: React.FC<Props> = ({ item }) => {
  return (
    <div className="item-card card">
      <div className="card-image" style={{ backgroundImage: `url(${item.image})` }}>
        <span className={`badge ${item.isAvailable ? 'available' : 'full'}`}>
          {item.isAvailable ? 'Disponible' : 'Agotado'}
        </span>
      </div>
      <div className="card-content">
        <h4>{item.title}</h4>
        <p className="instructor">Prof. {item.instructor}</p>
        <div className="card-footer">
          <span className="price">${item.price}</span>
          <span className="duration">{item.duration} min</span>
        </div>
        <button className="btn-book" disabled={!item.isAvailable}>
          {item.isAvailable ? 'Reservar' : 'Lista de espera'}
        </button>
      </div>
    </div>
  );
};