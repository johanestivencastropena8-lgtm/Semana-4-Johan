import React from 'react';

interface Props {
  value: string;
  onChange: (val: string) => void;
}

export const SearchBar: React.FC<Props> = ({ value, onChange }) => (
  <div className="search-bar">
    <input
      type="text"
      placeholder="Busca clases, estilos o instructores..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
    {value && <button onClick={() => onChange('')} className="clear-search">×</button>}
  </div>
);