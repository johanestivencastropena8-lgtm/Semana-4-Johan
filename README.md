# 🧘 ZenFlow Studio - Catálogo Interactivo (Semana 04)

¡Bienvenido al Catálogo Interactivo de ZenFlow Studio! Este proyecto es una aplicación web moderna desarrollada con **React 18**, **TypeScript** y **Vite**, diseñada para ofrecer una experiencia fluida al buscar y filtrar sesiones de Yoga y Meditación.

## 🏛️ Dominio: Yoga & Bienestar
He adaptado el proyecto al dominio de un estudio de Yoga, gestionando entidades de "Clases" con propiedades específicas como instructor, nivel de dificultad, categoría y disponibilidad en tiempo real.

## 🚀 Requisitos Funcionales Implementados

### 1. Renderizado Condicional
- **Loading State:** Indicador visual mientras se procesan los datos.
- **Empty State:** Componente especializado que aparece cuando no hay resultados en la búsqueda o filtros, con opción de limpieza rápida.
- **Badges Dinámicos:** Etiquetas de "Disponible" o "Agotado" según el estado de la clase.

### 2. Gestión de Listas y Componentes
- Uso de `.map()` con **Keys únicas** (IDs) para un renderizado eficiente.
- Arquitectura modular: Separación de responsabilidades en componentes como `ItemCard`, `ItemList` y `FilterPanel`.

### 3. Filtrado Avanzado
- **Por Categoría:** Filtra entre Hatha, Vinyasa, Yin o Meditación.
- **Por Disponibilidad:** Toggle para mostrar solo clases con cupos disponibles.

### 4. Búsqueda y Ordenamiento
- **Búsqueda en Tiempo Real:** Filtra por título de clase o nombre del instructor.
- **Debounce Hook:** Optimización de rendimiento para evitar re-renders excesivos al escribir.
- **Ordenamiento:** Opciones para ordenar por precio (asc/desc), nombre y duración, sin mutar el array original.

## 📂 Estructura del Proyecto

```text
src/
├── components/       # Componentes atomizados (Card, List, SearchBar, etc.)
├── data/             # Datos mock de las sesiones de Yoga
├── hooks/            # Custom Hook useDebounce para optimizar búsqueda
├── types/            # Interfaces y tipos de TypeScript
├── App.tsx           # Contenedor principal
└── main.tsx          # Punto de entrada