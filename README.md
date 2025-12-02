# Aplicación React con Rutas y Navegación
Este reto se centra en el desarrollo de una aplicación web utilizando React y React Router. El objetivo principal es consolidar el manejo de rutas, navegación entre páginas y renderizado dinámico de componentes basados en parámetros de URL.

# Reto Semana 18
Implementar una aplicación de películas que cumpla con los siguientes requisitos:

**Página Principal (Home.jsx)**
- Mostrar una lista de películas con su título e imagen.
- Cada película debe ser un enlace que lleve a su página de detalles.

**Página de Detalles (MovieDetail.jsx)**
- Mostrar información detallada de la película seleccionada (título, imagen y descripción).
- La ruta debe incluir un parámetro dinámico (/movie/:id).

**Página de Búsqueda (Search.jsx)**
- Incluir un campo de texto y un botón de búsqueda.
- Filtrar las películas por título y mostrar los resultados en una lista.
- Cada resultado debe enlazar a su página de detalles.

**Página NotFound (NotFound.jsx)**
- Mostrar un mensaje de error cuando se accede a una ruta inexistente.
- Incluir un enlace para volver al inicio.

**Navbar**
- Barra de navegación simple con enlaces a Inicio y Buscar.
- Presente en todas las páginas.

# Tecnologías utilizadas
- React (Librería principal para UI)
- JavaScript (ES6+)
- Vite (Herramienta de construcción y servidor de desarrollo)
- React Router (Manejo de rutas)
- Componentes Funcionales
- Props (Comunicación entre componentes)

# Estructura del Proyecto
```
retoSemana18/my-react-app/
├── node_modules/
├── public/
├── src/
│   ├── assets/
│   │   └── movies.js          ← Lista estática de películas
│   ├── components/
│   │   ├── MovieCard.jsx
│   │   └── Layout/
│   │       ├── Footer.jsx     ← Pie de página
│   │       ├── Header.jsx     ← Barra de navegación
│   │       └── Layout.jsx     ← Layout
│   ├── pages/
│   │   ├── Home/Home.jsx                ← Página principal con lista de películas
│   │   ├── Search/Search.jsx            ← Página de búsqueda
│   │   ├── MovieDetail/MovieDetail.jsx  ← Página de detalles
│   │   └── NotFound/NotFound.jsx        ← Página de error 404
│   ├── Routes.jsx             ← Configuración de rutas
│   ├── index.css              ← Estilos básicos
│   └── main.jsx               ← Punto de montaje de la aplicación
├── package.json
└── vite.config.js
```

# Cómo ejecutar
- Instala dependencias (si es un proyecto nuevo):
  ```npm install```

- Ejecuta el servidor de desarrollo de Vite:
  ```npm run dev```

- Abre la URL que te proporciona el terminal (generalmente http://localhost:5173/).

# Resultados y Funcionalidades

### Página Principal (Lista de Películas)
- La aplicación muestra una lista inicial de películas con título e imagen. (ejemplo: Inception, Interstellar, The Matrix, etc.)
<img width="1916" height="715" alt="image" src="https://github.com/user-attachments/assets/d6a8b1cd-84ca-413a-b409-ec5fccadafde" />


### Página de Detalles
- Al hacer clic en una película, se muestra su información detallada.
<img width="1917" height="346" alt="image" src="https://github.com/user-attachments/assets/3d303c71-a717-4036-9fae-41f5e8aef608" />


### Página de Búsqueda
- Permite buscar películas por título y muestra los resultados filtrados.
<img width="1917" height="319" alt="image" src="https://github.com/user-attachments/assets/f11c9de3-cfde-40de-93d7-584d8f19975f" />
<img width="1918" height="419" alt="image" src="https://github.com/user-attachments/assets/9959032d-b528-4370-af9c-a24bc24b99b4" />


### Página NotFound
- Si se accede a una ruta inexistente, aparece un mensaje 404 - Página no encontrada con un enlace para volver al inicio.
<img width="1915" height="375" alt="image" src="https://github.com/user-attachments/assets/5123f864-7612-4d73-8972-2f4c8e9d1820" />


### Navbar
- Una barra de navegación simple permite moverse entre Inicio y Buscar de manera rápida.
<img width="1912" height="111" alt="image" src="https://github.com/user-attachments/assets/eec59791-e694-4c51-8e47-469b765a1a4c" />
<img width="1917" height="108" alt="image" src="https://github.com/user-attachments/assets/42ddc6f6-34dd-4234-84fa-4f5d2ec92f2a" />
