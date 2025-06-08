export const DESCRIPCION_MOV_BANCARIO_ANTICIPO = (
    codProveedor: number,
    nomPoveedor: string,
    formaPago: string,  
) => `Anticipo con ${ formaPago }, Proveedor ${ codProveedor } ${ nomPoveedor }`;

export const GLOSA_ASIENTO_CONTABLE: string = 'POR ASIENTO CONTABLE';

export const GLOSA_ASIENTO_CONTABLE_TRANSF_INTERBANCARIA = (
    codTransferencia : number,
    concepto: string
 ) => `Transferencia. #${codTransferencia}: ${concepto}`;

export const NO_CONCILIA_BANCO : string = 'Tiene registros preliminares por conciliar';
export const NO_APERTURA_CONCILIACION: string = 'No es posible aperturar conciliaciones antiguas';

export const BANCO_NO_NUM_CTA_BANCARIA: string = 'El banco no tiene registrado número de cuenta bancaria';
export const BANCO_NO_SEC_NUM_CHEQUE: string = 'El banco no cuenta con secuencia de número de cheque. Actualice la secuencia en la opción Cuentas Bancarias';
export const NUM_CHEQUE_YA_USADO: string = 'El número de cheque se encuentra utilizado. Actualice la siguiente secuencia';
export const NO_CHEQUES_PARA_USAR: string = 'No hay más cheques para utilizar. Actualize el rango de la chequera que corresponda a la cuenta corriente';

export const DESCRIPCION_MOV_BANCARIO_PAGOS_ABONOS = (
    tipoBeneficario: string,
    nomBeneficiario: string, 
    descripcion: string,
    numDoc: string
) => `TRANSFERENCIA POR CANCELACION DE LOS DOC ${numDoc} AL ${tipoBeneficario} ${nomBeneficiario} P/R: ${descripcion}`;

export const DESCRIPCION_MOV_BANCARIO_FACTURA = (
    codCliente: number,
    nomCliente: string, 
    numFactura: string
) => `TRANSF BANCARIA CANCELACIÓN CLIENTE ${ codCliente } ${ nomCliente } A F # ${ numFactura }`;

export const DESCRIPCION_MOV_BANCARIO = (
    codCliente: number,
    nomCliente: string
) => `TRANSF BANCARIA CANCELACIÓN CLIENTE ${ codCliente } ${ nomCliente }`;

export const DEPOSITO_IDENTIFICADO: string = 'El Depósito ya ha sido Identificado';
export const EXISTE_UN_BANCO_CON_ESTE_RUC =(ruc:string) => `Ya existe un banco con este RUC ${ruc}`;

