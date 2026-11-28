export function crearRegistroRequestDto(formulario) {
  return {
    nombreCompleto: formulario.nombreCompleto,
    rut: formulario.rut,
    correo: formulario.correo,
    telefono: formulario.telefono,
    clave: formulario.clave,
    tipoCliente: formulario.tipoCliente,
    razonSocial: formulario.razonSocial
  };
}

export function crearLoginRequestDto(formulario) {
  return {
    correo: formulario.correo,
    clave: formulario.clave
  };
}
