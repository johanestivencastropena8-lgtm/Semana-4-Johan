import { useState, useEffect } from 'react';

/**
 * Qué: Hook para retrasar la actualización de un valor.
 * Para: Optimizar la búsqueda en tiempo real (evitar re-renders excesivos).
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}