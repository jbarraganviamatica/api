export const MOV_CUOTA_CANCELADA: string = 'Movimiento(s) con cuota(s) cancelada(s)';

export const MOV_CON_IMPTO_GENERADO = (codMovimiento: number) => `El movimiento ${ codMovimiento } tiene impuestos generados`;

export const NO_ANULAR_ANTICIPO_USADO: string = 'No se puede anular el anticipo ya fue usado';
export const NO_ANULAR_ANTICIPO_CONCILIADO: string = 'No se puede anular un anticipo ya conciliado';

export const ASIGNAR_PUNTO_VENTA_PARA_MODIFICACION: string = 'Debe tener asignado un punto de venta para poder realizar la modificación';
export const NO_EXISTE_PERIODO_CONTABLE: string = 'No existe un periodo contable abierto';
export const PERIODO_CONTABLE_CERRADO: string = 'Periodo contable cerrado';
export const MOVIMIENTO_MAYORIZADO: string = 'El movimiento se encuentra mayorizado';
export const NUMERO_RETENCION_EN_USO: string = 'Número de retención ya se encuentra en uso';
export const NO_PUEDE_ANULAR_PAGOS_REALIZADOS: string = 'No puede anular un documento que tiene pagos realizados.';
export const EXISTE_DISTRIBUCION_ANIO: string = 'Ya existe una distribución de ese año';
export const PAGO_ANULADO: string = 'El pago ya se encuentra anulado';
export const PAGO_CONCILIADO: string = 'El pago se encuentra conciliado';
export const NO_SE_PUEDE_ANULAR_MES_CERRADO: string = 'El mes ya se encuentra cerrado, no se puede anular';
export const ASIENTO_MAYORIZADO_NO_POSEE_PERMISO: string = 'El asiento esta mayorizado y no posee el permiso para anular asientos mayorizados';
export const DOCUMENTO_TIENE_ABONOS: string = 'El documento tiene abonos';
export const DOCUMENTO_ESTA_ASOCIADO_FONDO_GARANTIA: string = 'Este documento esta asociado a un fondo de garantía';
export const DOCUMENTO_ESTA_ASOCIADO_PRESTAMO_EMPLEADO: string = 'Este documento esta asociado a un préstamo de empleado';
export const USUARIO_NO_POSEE_PERMISOS_DE_CAJA: string = 'El usuario no puede realizar un anticipo en efectivo no posee permisos a ninguna caja';

export const VERIFICAR_NRO_VALE_UTILIZADO: string = 'Verificar el numero de vale utilizado';
export const VALIDAR_NRO_VALE_EXISTA: string = 'Valida que sec_nro_vale tenga lleno con el nro_actual de la caja';
export const VALOR_ANTICIPO_NO_EXCEDA_EL_MAXIMO_PERMITIDO: string = 'El valor del anticipo no puede exceder el maximo permitido por la caja';
export const VALOR_ANTICIPO_NO_PUEDE_SER_MENOR_PERMITIDO: string = 'El valor del anticipo no puede exceder el maximo permitido por la caja';