import api from './api';

export async function registrarUsuario(datos) {
  const respuesta = await api.post('/auth/registro', datos);
  return respuesta.data;
}

export async function iniciarSesionApi(datos) {
  const respuesta = await api.post('/auth/login', datos);
  return respuesta.data;
}

export async function obtenerPerfilApi() {
  const respuesta = await api.get('/auth/perfil');
  return respuesta.data;
}

export async function actualizarPerfil(datos) {
  const respuesta = await api.put('/auth/perfil', datos);
  return respuesta.data;
}
