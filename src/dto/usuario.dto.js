export function crearUsuarioRequestDto(formulario) {
  return {
    nombre: formulario.nombreCompleto || formulario.nombre,
    correo: formulario.correo,
    clave: formulario.clave || undefined,
    rolId: Number(formulario.rolId),
    activo: formulario.activo !== false
  };
}
