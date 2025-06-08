export interface CxcCuotaMovimientoProcesoInterface {
    codEmpresa    : number;
    codDocCobrar  : string;
    secCuota      : number;
    valorCuota    : number;
    fecVencimiento: Date;
    fecUltimoPago ?: Date | null;
    abono         : number;
    saldo         : number;
    estCuota      : string;
    estPago       : string;
}

export interface CxcCuotaMovimientoClavesInterface {
    codEmpresa  : number;
    codDocCobrar: string;
    secCuota    : number; 
}

export interface CxcCuotaMovimientoNotaCreditoInterface {
    abono   : number;
    saldo   : number;
    estPago?: string;
}