import { actividadesMatematica } from './actividades/matematica.js';
import { actividadesLengua } from './actividades/lengua.js';
import { actividadesCiencias } from './actividades/ciencias.js';

export const todasLasActividades = [
  ...actividadesMatematica,
  ...actividadesLengua,
  ...actividadesCiencias
];
