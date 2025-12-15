# appcreadores

Pequeño catálogo web para filtrar actividades pedagógicas por nivel, área, recursos y eje experiencial.

## Cómo implementar los archivos en otro proyecto

1. **Copia la estructura de carpetas** tal cual está (`index.html`, `css/`, `js/` y sus subcarpetas). Asegúrate de mantener las rutas relativas porque los scripts se cargan como módulos ES.
2. **Incluye la hoja de estilos** en el `<head>` de tu HTML principal:
   ```html
   <link rel="stylesheet" href="css/styles.css" />
   ```
3. **Carga el script principal como módulo** justo antes de cerrar el `<body>`:
   ```html
   <script type="module" src="js/app.js"></script>
   ```
   Este archivo importa los datos desde `js/datosActividades.js`, que a su vez reúne las actividades definidas en `js/actividades/*.js`.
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
