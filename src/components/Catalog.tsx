import React, { useState, useMemo } from 'react';
import { YOGA_DATA } from '../data/items';
import { FilterState, SortOption } from '../types';
import { useDebounce } from '../hooks/useDebounce';
import { SearchBar } from './SearchBar';
import { FilterPanel } from './FilterPanel';
import { SortSelector } from './SortSelector';
import { ItemList } from './ItemList';
import { EmptyState } from './EmptyState';

export const Catalog: React.FC = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<any>('All');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sort, setSort] = useState<SortOption>('title-asc');

  const debouncedSearch = useDebounce(search, 300);

  // Lógica de Filtrado y Ordenamiento (sin mutar original)
  const filteredItems = useMemo(() => {
    let result = [...YOGA_DATA];

    // Búsqueda
    if (debouncedSearch) {
      result = result.filter(item => 
        item.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        item.instructor.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    // Filtro Categoría
    if (category !== 'All') {
      result = result.filter(item => item.category === category);
    }

    // Filtro Disponibilidad
    if (onlyAvailable) {
      result = result.filter(item => item.isAvailable);
    }

    // Ordenamiento
    result.sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'duration-desc') return b.duration - a.duration;
      return a.title.localeCompare(b.title);
    });

    return result;
  }, [debouncedSearch, category, onlyAvailable, sort]);

  const clearFilters = () => {
    setSearch('');
    setCategory('All');
    setOnlyAvailable(false);
  };

  return (
    <div className="catalog-layout">
      <header className="catalog-header">
        <SearchBar value={search} onChange={setSearch} />
        <SortSelector value={sort} onChange={setSort} />
      </header>
      
      <div className="catalog-body">
        <FilterPanel 
          category={category} 
          onlyAvailable={onlyAvailable}
          onCategoryChange={setCategory}
          onToggleAvailable={() => setOnlyAvailable(!onlyAvailable)}
        />
        
        <main className="catalog-content">
          <p className="results-count">Mostrando {filteredItems.length} sesiones</p>
          {filteredItems.length > 0 ? (
            <ItemList items={filteredItems} />
          ) : (
            <EmptyState onClear={clearFilters} />
          )}
        </main>
      </div>
    </div>
  );
};