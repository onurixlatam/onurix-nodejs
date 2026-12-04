// Reemplaza axios por una versión simulada para ejecutar los ejemplos en CI
// sin hacer llamadas reales a la API de Onurix.
const Module = require('module');

const respuesta = () => Promise.resolve({ status: 200, data: { simulado: true } });
const axios = Object.assign(() => respuesta(), {
  get: respuesta,
  post: respuesta,
  put: respuesta,
  patch: respuesta,
  delete: respuesta,
  request: respuesta,
});
axios.default = axios;

const cargarOriginal = Module._load;
Module._load = function (request, ...resto) {
  if (request === 'axios') return axios;
  return cargarOriginal.call(this, request, ...resto);
};
