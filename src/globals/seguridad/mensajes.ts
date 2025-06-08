export const TRANSACCION_EXITOSA: string = 'Transacción exitosa';
export const SIN_DATOS: string = 'Sin datos';
export const TOKEN_NULL: string = 'Debe enviar un token';
export const TOKEN_INVALIDO: string = 'Token no válido';

export const NO_EXISTE_EMPRESA: string = 'No existe empresa';
export const NO_EXISTE_LISTADO_EMPRESAS_USUARIO: string = 'No existen empresas asignadas al usuario';
export const LOGIN_INVALIDO: string = 'Usuario o contraseña incorrectas';

export const NO_REGISTRADA_CONEXION_REDIS: string = 'No se registró la conexión';
export const NO_ENCONTRADA_CONEXION_REDIS: string = 'No se encontró la conexión';
export const NO_ENCONTRADA_KEY_REDIS: string = 'No se encontró keys';

export const NO_EXISTE_REGISTRO = (nomOpcion: string) => `No existe ${ nomOpcion }`;
export const NO_INGRESA_REGISTRO = (nomOpcion: string) => `No ingresó ${ nomOpcion }`;
export const NO_ACTUALIZA_REGISTRO = (nomOpcion: string) => `No actualizó ${ nomOpcion }`;
export const NO_ELIMINA_REGISTRO = (nomOpcion: string) => `No eliminó ${ nomOpcion }`;
export const REGISTRO_DUPLICADO_EN_TABLA = (nomCampo: string) => `El ${ nomCampo } ya existe`;
export const NO_TIENE_DETALLE = (nomDetalle: string) => `No tiene detalle ${ nomDetalle }`;
export const NO_EXISTE_LISTADO = (nomOpcion: string) => `No existen ${ nomOpcion }`;