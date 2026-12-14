export function validarCorreo(correo) {
  if (!correo || correo.trim() === '') {
    return 'El correo electrónico es obligatorio.';
  }
  const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!patronCorreo.test(correo.trim())) {
    return 'Ingresa un correo electrónico válido (ej: usuario@dominio.cl).';
  }
  return '';
}

export function validarClave(clave) {
  if (!clave || clave.trim() === '') {
    return 'La contraseña es obligatoria.';
  }
  if (clave.length < 6) {
    return 'La contraseña debe tener al menos 6 caracteres.';
  }
  return '';
}

export function validarRequerido(valor, nombreCampo = 'Este campo') {
  if (!valor || valor.trim() === '') {
    return `${nombreCampo} es obligatorio.`;
  }
  return '';
}

export function validarRut(rut) {
  if (!rut || rut.trim() === '') {
    return 'El RUT es obligatorio.';
  }
  const rutLimpio = rut.replace(/\./g, '').replace(/-/g, '').trim().toUpperCase();
  if (!/^\d{7,8}[0-9K]$/.test(rutLimpio)) {
    return 'El RUT debe tener entre 8 y 9 dígitos (ej: 12345678-9).';
  }
  const cuerpo = rutLimpio.slice(0, -1);
  const digito = rutLimpio.slice(-1);
  let suma = 0;
  let multiplicador = 2;
  for (let indice = cuerpo.length - 1; indice >= 0; indice -= 1) {
    suma += Number(cuerpo[indice]) * multiplicador;
    multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
  }
  const resto = 11 - (suma % 11);
  const esperado = resto === 11 ? '0' : resto === 10 ? 'K' : String(resto);
  if (digito !== esperado) return 'El dígito verificador del RUT no es válido.';
  return '';
}

export const validarEmail = validarCorreo;
