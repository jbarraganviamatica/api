import env from 'dotenv';
env.config({path:"../.env"});

export const MS_IP: string = process.env.MS_IP || 'localhost';
export const MS_PUERTO: number = Number(process.env.MS_PUERTO) || 5002;

export const BD_IP: string = process.env.BD_IP
export const BD_PUERTO: number = Number(process.env.BD_PUERTO) || 3306;
export const BD_TIPO: string = process.env.BD_TIPO;
export const BD_NOMBRE: string = process.env.BD_NOMBRE;
export const BD_USUARIO: string = process.env.BD_USUARIO;
export const BD_CONTRASENIA_USUARIO: string = process.env.BD_CONTRASENIA_USUARIO;

export const REDIS_IP: string = process.env.REDIS_IP;
export const REDIS_PUERTO: number = Number(process.env.REDIS_PUERTO);
export const REDIS_USUARIO: string = process.env.REDIS_USUARIO;
export const REDIS_CONTRASENIA: string = process.env.REDIS_CONTRASENIA;

export const JWT_PUBLIC_KEY: string = process.env.JWT_PUBLIC_KEY;
export const TIEMPO_VIDA_TOKEN:number = Number(process.env.TIEMPO_VIDA_TOKEN);

export const DESENCRIPTAR: boolean = process.env.DESENCRIPTAR === 'true';

export const URL_MS_SEGURIDAD: string = process.env.URL_MS_SEGURIDAD;
export const URL_MS_INVENTARIO: string = process.env.URL_MS_INVENTARIO;
export const URL_MS_ARCHIVO: string = process.env.URL_MS_ARCHIVO;
export const URL_MS_AUTORIZACION_DOCS: string = process.env.URL_MS_AUTORIZACION_DOCS;
export const URL_MS_NOMINA: string = process.env.URL_MS_NOMINA;

export const SIGNO_NRO_CUENTA_LARGA: string = process.env.SIGNO_NRO_CUENTA_LARGA; 

export const COD_TABLA_TIPO_PLAN_CUENTA: string = process.env.COD_TABLA_TIPO_PLAN_CUENTA;
export const COD_TABLA_TIPO_CUENTA_BANCARIA: number = Number(process.env.COD_TABLA_TIPO_CUENTA_BANCARIA);
export const COD_TABLA_TIPO_LETRA_REPORTES: number = Number(process.env.COD_TABLA_TIPO_LETRA_REPORTES);

export const GRABAR_LOG: boolean = (process.env.GRABAR_LOG === 'true') ? true :
 (process.env.GRABAR_LOG === 'false') ? false : true;

export const COD_MODULO_VENTAS: number = Number(process.env.COD_MODULO_VENTAS);
export const COD_MODULO_BANCOS: number = Number(process.env.COD_MODULO_BANCOS);
export const COD_MODULO_NOMINA: number = Number(process.env.COD_MODULO_NOMINA);

export const TIPO_ASIENTO_CONTABLE_MANUAL: string = process.env.TIPO_ASIENTO_CONTABLE_MANUAL;
export const GLOSA_ASIENTO_CONTABLE_MOVIMIENTO_BODEGA: string = process.env.GLOSA_ASIENTO_CONTABLE_MOVIMIENTO_BODEGA;

export const CXP_COD_FORMA_PAGO_CHEQUE: number = Number(process.env.CXP_COD_FORMA_PAGO_CHEQUE);
export const CXP_COD_FORMA_PAGO_CREDITO: number = Number(process.env.CXP_COD_FORMA_PAGO_CREDITO);
export const CXP_COD_FORMA_PAGO_TRANSF_BANCARIAS: number = Number(process.env.CXP_COD_FORMA_PAGO_TRANSF_BANCARIAS);

export const SRI_COD_TIPO_COMPROBANTE_N_C: number = Number(process.env.SRI_COD_TIPO_COMPROBANTE_N_C);
export const SRI_COD_TIPO_COMPROBANTE_FAC: number = Number(process.env.SRI_COD_TIPO_COMPROBANTE_FAC);
export const SRI_COD_TIPO_COMPROBANTE_N_D: number = Number(process.env.SRI_COD_TIPO_COMPROBANTE_N_D);
export const SRI_COD_TIPO_COMPROBANTE_MEMO: number = Number(process.env.SRI_COD_TIPO_COMPROBANTE_MEMO);

export const COD_TIPO_PERSONA_CLIENTE: number = Number(process.env.COD_TIPO_PERSONA_CLIENTE);
export const COD_TIPO_PERSONA_PROVEEDOR: number = Number(process.env.COD_TIPO_PERSONA_PROVEEDOR);
export const COD_TIPO_PERSONA_EMPLEADO: number = Number(process.env.COD_TIPO_PERSONA_EMPLEADO);

export const TIPO_BENEFICIARIO_PROVEEDOR: string = process.env.TIPO_BENEFICIARIO_PROVEEDOR;
export const TIPO_BENEFICIARIO_EMPLEADO: string = process.env.TIPO_BENEFICIARIO_EMPLEADO;

export const COD_MONEDA_DOLAR: number = Number(process.env.COD_MONEDA_DOLAR);

export const COD_TIPO_MOV_VENTAS: number = Number(process.env.COD_TIPO_MOV_VENTAS);

export const COD_TIPO_MOV_BANCARIO_ANTICIPO: number = Number(process.env.COD_TIPO_MOV_BANCARIO_ANTICIPO);
export const COD_RUBRO_BANCO_CANCELACION_PROV_CHEQ: number = Number(process.env.COD_RUBRO_BANCO_CANCELACION_PROV_CHEQ);

export const INV_COD_MOTIVO_MOV_COMPRA_PRODUCTOS: number = Number(process.env.INV_COD_MOTIVO_MOV_COMPRA_PRODUCTOS);

export const COD_TIPO_MOV_TRANSFERENCIA_BANCARIA: number = Number(process.env.COD_TIPO_MOV_TRANSFERENCIA_BANCARIA);
export const COD_RUBRO_BANCO_TRANSFERENCIA: number = Number(process.env.COD_RUBRO_BANCO_TRANSFERENCIA);
export const COD_TIPO_MOV_NOT_CREDITO_BCO: number = Number(process.env.COD_TIPO_MOV_NOT_CREDITO_BCO);
export const COD_TIPO_MOV_NOT_DEBITO_BCO: number = Number(process.env.COD_TIPO_MOV_NOT_DEBITO_BCO);
export const COD_TIPO_MOV_CHEQUE: number = Number(process.env.COD_TIPO_MOV_CHEQUE);

export const COD_TIPO_MOV_DEP_BANCARIOS: number = Number(process.env.COD_TIPO_MOV_DEP_BANCARIOS);
export const COD_TIPO_MOV_DEP_CHEQUES: number = Number(process.env.COD_TIPO_MOV_DEP_CHEQUES);
export const COD_TIPO_MOV_DEP_EFECTIVO: number = Number(process.env.COD_TIPO_MOV_DEP_EFECTIVO);

export const CXP_COD_FORMA_PAGO_EFECTIVO: number = Number(process.env.CXP_COD_FORMA_PAGO_EFECTIVO);

export const URL_MS_VENTAS: string = process.env.URL_MS_VENTAS;
export const COD_TIPO_MOV_CANCEL_CLIENTES: number = Number(process.env.COD_TIPO_MOV_CANCEL_CLIENTES);
export const COD_TIPO_MOV_NOT_CREDITO_CXC: number = Number(process.env.COD_TIPO_MOV_NOT_CREDITO_CXC);
export const CXC_COD_MOTIVO_MOV_ANTICIPO_CLIENTES: number = Number(process.env.CXC_COD_MOTIVO_MOV_ANTICIPO_CLIENTES);
export const CXC_COD_MOTIVO_MOV_FACTURA_VENTAS: number = Number(process.env.CXC_COD_MOTIVO_MOV_FACTURA_VENTAS);
export const COD_TIPO_MOV_CHEQUES: number = Number(process.env.COD_TIPO_MOV_CHEQUES);
export const COD_TIPO_PERSONA_OTROS: number = Number(process.env.COD_TIPO_PERSONA_OTROS);

export const COD_MODULO_CUENTAS_POR_PAGAR: number = Number(process.env.COD_MODULO_CUENTAS_POR_PAGAR);
export const COD_TIPO_RET_IMPUESTO_RENTA: number = Number(process.env.COD_TIPO_RET_IMPUESTO_RENTA);
export const SRI_COD_TIPO_COMPROBANTE_DIV: number = Number(process.env.SRI_COD_TIPO_COMPROBANTE_DIV);

export const SRI_COD_TIPO_COMPROBANTE_LC: number = Number(process.env.SRI_COD_TIPO_COMPROBANTE_LC);

export const SRI_TODOS_MENOS_NC: string = process.env.SRI_TODOS_MENOS_NC;
export const SRI_TODOS_MENOS_NC_COMPROBANTE_PAGO: string = process.env.SRI_TODOS_MENOS_NC_COMPROBANTE_PAGO;
export const SRI_COD_TIPO_COMPROBANTE_PROFORMA: number = Number(process.env.SRI_COD_TIPO_COMPROBANTE_PROFORMA);
export const COD_TIPO_PERSONA_FIDEICOMISO: number = Number(process.env.COD_TIPO_PERSONA_FIDEICOMISO);

export const COD_REPORTE_MATRIZ_CLIENTE: string = process.env.COD_REPORTE_MATRIZ_CLIENTE || '19000';
export const COD_REPORTE_MATRIZ_PROVEEDOR: string = process.env.COD_REPORTE_MATRIZ_PROVEEDOR || '19001';
export const COD_REPORTE_MATRIZ_EMPLEADO: string = process.env.COD_REPORTE_MATRIZ_EMPLEADO || '19002';
