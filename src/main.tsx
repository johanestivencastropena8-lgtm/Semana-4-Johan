import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx'; // Agrega el .tsx explícitamente
//@ts-ignore
import './App.css'; 

const rootElement = document.getElementById('root');

if (!rootElement) {
  console.error("CRÍTICO: No se encontró el div con id 'root' en el index.html");
} else {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}