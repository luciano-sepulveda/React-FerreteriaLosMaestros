export function crearRegistroRequestDto(datos = {}) {
  return {
    nombre: String(datos.nombreCompleto || datos.nombre || '').trim(),
    correo: String(datos.correo || '').trim(),
    clave: String(datos.clave || ''),
    rut: String(datos.rut || '').trim(),
    telefono: String(datos.telefono || '').trim(),
    tipoCliente: String(datos.tipoCliente || 'PARTICULAR').toUpperCase()
  };
}

export function crearLoginRequestDto(datos = {}) {
  return {
    correo: String(datos.correo || '').trim(),
    clave: String(datos.clave || '')
  };
}
