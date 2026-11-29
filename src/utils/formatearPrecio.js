export const formatearPrecio = (valor) => {
  const numero = typeof valor === 'string' ? Number(valor.trim().replace(',', '.')) : Number(valor);
  return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(
    Number.isFinite(numero) ? numero : 0
  );
};