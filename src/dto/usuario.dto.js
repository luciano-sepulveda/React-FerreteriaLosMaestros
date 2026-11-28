export function crearUsuarioRequestDto(formulario) {
  return {
    nombreCompleto: formulario.nombreCompleto,
    rut: formulario.rut,
    correo: formulario.correo,
    telefono: formulario.telefono,
    rol: formulario.rol,
    razonSocial: formulario.razonSocial
  };
}
