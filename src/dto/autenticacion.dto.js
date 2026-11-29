export function crearRegistroRequestDto(formulario) {
  return {
    nombre: formulario.nombreCompleto,
    correo: formulario.correo,
    clave: formulario.clave
  };
}

export function crearLoginRequestDto(formulario) {
  return {
    correo: formulario.correo,
    clave: formulario.clave
  };
}
