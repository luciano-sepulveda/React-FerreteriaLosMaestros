export function crearCategoriaRequestDto(datos = {}) {
  const padreId = datos.padreId === '' || datos.padreId == null
    ? null
    : Number(datos.padreId);
  return {
    nombre: String(datos.nombre || '').trim().replace(/\s+/g, ' '),
    descripcion: String(datos.descripcion || '').trim(),
    padreId: Number.isFinite(padreId) ? padreId : null
  };
}
