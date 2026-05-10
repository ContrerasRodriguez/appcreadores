(function (global) {
  if (!global.REPERTORIO_ACTIVIDADES_BASE) {
    console.warn('No se encontraron actividades base para inicializar el repertorio.');
    return;
  }

  if (!global.RepertorioUI?.init) {
    console.warn('No se encontró el controlador de repertorio. Asegúrate de cargar repertorio.js antes de este archivo.');
    return;
  }

  global.RepertorioUI.init(global.REPERTORIO_ACTIVIDADES_BASE);
})(window);
