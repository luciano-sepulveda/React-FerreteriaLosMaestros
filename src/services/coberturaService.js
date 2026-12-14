import api from './api';

export async function obtenerCobertura() {
  const respuesta = await api.get('/cobertura');
  return respuesta.data;
}

export async function verificarCobertura(latitud, longitud) {
  const respuesta = await api.get('/cobertura/verificar', {
    params: { latitud, longitud }
  });
  return respuesta.data;
}
