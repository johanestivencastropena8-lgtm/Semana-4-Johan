import React from 'react';
import { Catalog } from './components/Catalog';

/**
 * Qué: Componente Principal de la Semana 4.
 * Para: Renderizar el Catálogo Interactivo con búsqueda y filtros.
 */
function App() {
  return (
    <div className="min-h-screen">
      {/* Navegación Simple */}
      <nav style={{ 
        background: '#166534', 
        color: 'white', 
        padding: '1rem', 
        marginBottom: '2rem',
        textAlign: 'center' 
      }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>🧘 ZenFlow Studio | Catálogo</h1>
      </nav>

      {/* Contenedor del Catálogo */}
      <div className="container">
        <Catalog />
      </div>

      {/* Footer con requisitos de la entrega */}
      <footer style={{ 
        marginTop: '4rem', 
        padding: '2rem', 
        textAlign: 'center', 
        borderTop: '1px solid #e2e8f0',
        color: '#64748b'
      }}>
        <p>Proyecto Semana 4 - React & TypeScript</p>
        <small>Filtros • Búsqueda • Ordenamiento</small>
      </footer>
    </div>
  );
}

export default App;