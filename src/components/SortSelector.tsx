import React from 'react';
import { SortOption } from '../types';

interface Props {
  value: SortOption;
  onChange: (val: SortOption) => void;
}

export const SortSelector: React.FC<Props> = ({ value, onChange }) => (
  <div className="sort-selector">
    <label>Ordenar por: </label>
    <select value={value} onChange={(e) => onChange(e.target.value as SortOption)}>
      <option value="title-asc">Nombre (A-Z)</option>
      <option value="price-asc">Precio: Menor a Mayor</option>
      <option value="price-desc">Precio: Mayor a Menor</option>
      <option value="duration-desc">Duración: Más largas</option>
    </select>
  </div>
);