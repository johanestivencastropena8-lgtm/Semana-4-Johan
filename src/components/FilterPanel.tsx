import React from 'react';
import { Category } from '../types';

interface Props {
  category: Category | 'All';
  onlyAvailable: boolean;
  onCategoryChange: (cat: Category | 'All') => void;
  onToggleAvailable: () => void;
}

export const FilterPanel: React.FC<Props> = ({ 
  category, onlyAvailable, onCategoryChange, onToggleAvailable 
}) => (
  <aside className="filter-panel card">
    <h3>Filtros</h3>
    <div className="filter-group">
      <label>Estilo de Yoga</label>
      <select value={category} onChange={(e) => onCategoryChange(e.target.value as any)}>
        <option value="All">Todos los estilos</option>
        <option value="Hatha">Hatha</option>
        <option value="Vinyasa">Vinyasa</option>
        <option value="Yin">Yin</option>
        <option value="Meditación">Meditación</option>
      </select>
    </div>
    <div className="filter-group checkbox">
      <input type="checkbox" checked={onlyAvailable} onChange={onToggleAvailable} id="avail" />
      <label htmlFor="avail">Solo clases con cupo</label>
    </div>
  </aside>
);