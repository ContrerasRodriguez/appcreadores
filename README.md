# appcreadores

Pequeño catálogo web para filtrar actividades pedagógicas por nivel, área, recursos y eje experiencial.

## Cómo implementar los archivos en otro proyecto

1. **Copia la estructura de carpetas** tal cual está (`index.html`, `css/`, `js/` y sus subcarpetas). Asegúrate de mantener las rutas relativas porque los scripts se cargan como módulos ES.
2. **Incluye la hoja de estilos** en el `<head>` de tu HTML principal:
   ```html
   <link rel="stylesheet" href="css/styles.css" />
   ```
3. **Carga los scripts en orden (data primero, luego lógica)** justo antes de cerrar el `<body>`:
   ```html
   <!-- Data primero, luego lógica -->
   <script src="js/sgp-data.js"></script>
   <script src="js/repertorio.js"></script>
   <script src="js/sgp-repertorio.js"></script>
   ```
   `sgp-data.js` define `window.REPERTORIO_ACTIVIDADES_BASE` con protección contra redeclaraciones (evita el error `Identifier "REPERTORIO_ACTIVIDADES_BASE" has already been declared` si el archivo se carga más de una vez). `repertorio.js` aporta la lógica de filtrado/render y `sgp-repertorio.js` inicializa el catálogo usando los IDs existentes del formulario y la lista.
4. **Usa el `template` y los IDs existentes** si quieres colocar el filtro en otra página. El formulario (`#filtro-form`), el contenedor de resultados (`#lista-actividades`), el estado (`#estado`) y el `<template id="actividad-template">` deben conservarse para que el JavaScript pueda tomar y renderizar los datos.
5. **Agrega o modifica actividades** editando los archivos en `js/actividades/`. Cada elemento sigue la forma:
   ```js
   {
     id: 'mat-04',
     titulo: 'Nombre de la actividad',
     descripcion: 'Breve descripción.',
     nivel: 'Inicial' | 'Primaria' | 'Secundaria',
     area: 'Matemática' | 'Lengua' | 'Ciencias',
     eje: 'Naturaleza Viva' | 'Luz, Materia y Transformación' | 'Cuerpo, Movimiento y Emociones' | 'Lenguajes Expresivos' | 'Tecnología, Herramientas y Construcción' | 'Vida Cotidiana y Comunidad',
     recursos: ['Impreso', 'Digital', 'Manipulativo']
   }
   ```
   Luego, el arreglo se exporta y `js/datosActividades.js` los combina para que el filtro funcione sin cambios.
6. **Publica o abre `index.html` en el navegador.** No necesita servidor ni dependencias adicionales; es una página estática con JavaScript moderno.

Con estos pasos el conjunto de archivos queda integrado y listo para usarse o ampliarse.
