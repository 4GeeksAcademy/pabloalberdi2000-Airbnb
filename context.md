# Contexto del Proyecto: Clon de Airbnb (Next.js & React)

## 1. Descripción General del Producto
Este proyecto consiste en el desarrollo del frontend de una plataforma de alquiler vacacional inspirada en la interfaz de **Airbnb**. El objetivo principal es validar la arquitectura de componentes, la gestión del estado local (`useState`, `useEffect`) y la navegación fluida entre páginas mediante rutas dinámicas utilizando **Next.js 16 (App Router)**.

El diseño sigue una estrategia estricta de **Mobile-First**, optimizando la experiencia para un viewport inicial de **375px** y adaptándose progresivamente a pantallas de escritorio a partir de **768px** usando clases de utilidad de **Tailwind CSS**. No se emplearán librerías de componentes preconstruidas (como shadcn, MUI o Chakra) ni estilos inline.

---

## 2. Perfil del Usuario y Casos de Uso
El usuario final de esta plataforma es un **viajero** que busca encontrar y reservar un alojamiento vacacional de forma rápida e intuitiva desde cualquier dispositivo.

### Objetivos del Usuario:
* **Explorar y Filtrar:** Buscar alojamientos disponibles mediante palabras clave en tiempo real o navegando por categorías (playas, mansiones, etc.).
* **Evaluar Opciones:** Comparar precios, valoraciones por estrellas e imágenes de un vistazo en la lista de resultados.
* **Analizar Detalles:** Inspeccionar los servicios (amenities), fotos del carrusel, información del anfitrión y coste total detallado de un alojamiento antes de reservar.
* **Simular Reservas:** Ajustar el número de huéspedes de forma interactiva y calcular tarifas dinámicas.

---

## 3. Descripción de las Rutas y Vistas

La navegación entre las tres vistas se realiza de forma instantánea utilizando el componente `<Link>` de Next.js, evitando recargas completas del navegador.

### A. Página de Inicio (`/`)
Es la puerta de entrada principal a la plataforma. 
* **Navbar Superior:** Incluye el logotipo, un campo de búsqueda reactivo y los iconos del menú de usuario.
* **Filtro de Categorías:** Fila horizontal de botones deslizables (icono + etiqueta) para filtrar propiedades (Playa, Mansiones, Tendencias, etc.).
* **Grid de Alojamientos:** Cuadrícula responsive que muestra las tarjetas de alojamiento. En versión móvil se renderiza en una sola columna y se expande a varias columnas en pantallas de escritorio.
* **Simulación de Carga:** Se implementa un estado de carga inicial (`isLoading`) mediante un `useEffect` y un `setTimeout` de un segundo para mostrar un indicador visual (spinner o esqueleto) antes de renderizar los datos.

### B. Página de Catálogo (`/catalog`)
Muestra el listado de resultados de búsqueda avanzados.
* **Cabecera de Resultados:** Muestra el número de alojamientos encontrados y un control interactivo de ordenación (Ascendente / Descendente por precio).
* **Grid Reutilizable:** Emplea exactamente el mismo componente de tarjeta de alojamiento utilizado en la página de inicio.
* **Sección de Mapa:** En móviles, se renderiza un botón flotante o sección inferior con el texto "Mapa". En pantallas de escritorio, el diseño se divide en dos columnas: listado de tarjetas a la izquierda (60% de ancho) y un mapa a la derecha (40% de ancho) simulado con un recuadro gris con la etiqueta "Mapa".

### C. Vista de Detalle de Habitación (`/rooms/[id]`)
Muestra la ficha técnica detallada de una propiedad específica utilizando rutas dinámicas.
* **Simulación de Carga por ID:** Utiliza `useEffect` para leer el `id` de la URL y simular la carga asíncrona de los datos específicos del alojamiento tras un retraso controlado.
* **Galería de Fotos:** Carrusel superior interactivo con botones de "Anterior" y "Siguiente" para navegar entre las imágenes de la propiedad.
* **Información Detallada:** Presenta el título del alojamiento, valoración con estrellas, número de reseñas, ubicación, información del anfitrión (avatar, nombre y años de experiencia) y la cuadrícula de servicios (amenities).
* **Widget de Reserva:** Tarjeta lateral (escritorio) o flotante (móvil) con el precio por noche, un contador interactivo para sumar/restar huéspedes dentro de un límite mínimo y máximo, y un botón de llamada a la acción (CTA).

---

## 4. Arquitectura de Componentes y Responsabilidades

Todos los componentes del sistema se estructuran como componentes funcionales definidos mediante la sintaxis de asignación constante (`const`), limitando su tamaño a un **máximo de 80 líneas de código (JSX + lógica)** para garantizar la modularidad y el principio de responsabilidad única.

### Inventario de Componentes y Props:

| Componente | Carpeta / Archivo | Responsabilidad | Propiedades (Props) | Estado Local (`useState`) |
| :--- | :--- | :--- | :--- | :--- |
| **`Navbar`** | `/components/Navbar.tsx` | Barra de navegación global persistente. Contiene el input de búsqueda interactivo. | `onSearch: (query: string) => void` | `searchQuery: string` |
| **`FiltroCategorias`** | `/components/FiltroCategorias.tsx` | Lista horizontal de categorías de viaje con soporte para selección activa. | `activeCategory: string`, `onSelect: (category: string) => void` | Ninguno (Estado elevado a la página) |
| **`CardAlojamiento`** | `/components/CardAlojamiento.tsx` | Tarjeta visual reutilizable en Home y Catálogo para resumir los datos del alojamiento. | `id: string`, `title: string`, `price: number`, `rating: number`, `image: string` | Ninguno (UI pura) |
| **`GaleriaFotos`** | `/components/GaleriaFotos.tsx` | Carrusel interactivo que permite visualizar las imágenes del alojamiento en detalle. | `images: string[]` | `currentIndex: number` |
| **`TarjetaReserva`** | `/components/TarjetaReserva.tsx` | Widget interactivo para calcular costes y gestionar la cantidad de huéspedes. | `pricePerNight: number`, `maxGuests: number` | `guestCount: number` |

---

## 5. Modelos de Datos (Interfaces de TypeScript)

Para garantizar la solidez y el correcto tipado de la aplicación, se definen las siguientes interfaces en la carpeta `/types/index.ts`:

```typescript
export interface Alojamiento {
  id: string;
  title: string;
  price: number;
  rating: number;
  images: string[];
  category: string;
  location: string;
  hostName: string;
  hostAvatar: string;
  hostExperienceYears: number;
  amenities: string[];
}