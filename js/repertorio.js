(function (global) {
  const lista = document.getElementById('lista-actividades');
  const template = document.getElementById('actividad-template');
  const estado = document.getElementById('estado');
  const filtroForm = document.getElementById('filtro-form');
  const limpiarBtn = document.getElementById('limpiar');

  let baseActividades = [];

  const renderActividad = (actividad) => {
    const nodo = template.content.cloneNode(true);
    nodo.querySelector('.actividad__nivel').textContent = actividad.nivel;
    nodo.querySelector('.actividad__area').textContent = actividad.area;
    nodo.querySelector('.actividad__eje').textContent = actividad.eje;
    nodo.querySelector('.actividad__titulo').textContent = actividad.titulo;
    nodo.querySelector('.actividad__descripcion').textContent = actividad.descripcion;

    const recursosLista = nodo.querySelector('.actividad__recursos');
    actividad.recursos.forEach((recurso) => {
      const li = document.createElement('li');
      li.textContent = recurso;
      recursosLista.appendChild(li);
    });

    return nodo;
  };

  const renderLista = (actividades) => {
    lista.innerHTML = '';
    if (!actividades.length) {
      estado.textContent = 'No hay actividades que coincidan con los filtros seleccionados.';
      return;
    }
    estado.textContent = `${actividades.length} actividad(es) encontrada(s)`;
    actividades.forEach((actividad) => lista.appendChild(renderActividad(actividad)));
  };

  const aplicaFiltros = () => {
    const datos = new FormData(filtroForm);
    const nivel = datos.get('nivel');
    const area = datos.get('area');
    const recurso = datos.get('recurso');
    const eje = datos.get('eje');

    const filtradas = baseActividades.filter((actividad) => {
      const coincideNivel = nivel ? actividad.nivel === nivel : true;
      const coincideArea = area ? actividad.area === area : true;
      const coincideRecurso = recurso ? actividad.recursos.includes(recurso) : true;
      const coincideEje = eje ? actividad.eje === eje : true;
      return coincideNivel && coincideArea && coincideRecurso && coincideEje;
    });

    renderLista(filtradas);
  };

  const inicializar = (actividades) => {
    baseActividades = Array.isArray(actividades) ? actividades : [];

    filtroForm?.addEventListener('submit', (evento) => {
      evento.preventDefault();
      aplicaFiltros();
    });

    limpiarBtn?.addEventListener('click', () => {
      filtroForm.reset();
      renderLista(baseActividades);
    });

    renderLista(baseActividades);
  };

  global.RepertorioUI = { init: inicializar };
})(window);
