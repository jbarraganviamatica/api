export interface CxcCancelacionDetProcesoInterface {
    codEmpresa       : number;
    codCabCancelacion: string;
    codDetCancelacion: number;
    codFormaPago     : string;
    codBanco         : number | null; 
    abono            : number;
    numDocumento     : string;
    codDocCobrar     : string | null;
    fecDocumento     : string;
    numDocRelacionado: string | null;
    baseImpuesto     : number;
    tipoPagoTarjeta  : string;
}

export interface CxcCancelacionDetTarjetaCreditoInterface {
    codBanco         : number; 
    numDocumento     : string;
}

export interface CxcCancelacionDetCondicionInterface {
    codCabCancelacion     : string; 
    codDetCancelacion     : Number;
}