export interface CxpCuotaMovimientoProcesoInterface {
    codEmpresa    : number;
    codMovimiento : number;
    secCuota     ?: number;
    valorCuota    : number;
    abono         : number;
    saldo         : number;
    fecVencimiento: Date | null;
    estCuota      : string;
    estPagoCuota  : string;
    codCuenta     : number;
    tipoCuota     : string;
    porcentaje    : number;
    estAprobacion : string;   
}

export interface CxpCuotaMovimientoClavesInterface {
    codEmpresa   : number;
    codMovimiento: number;
    secCuota     : number;
}

export interface CxpCuotaMovimientoValoresCuotaInterface {
    abono   : number;
    saldo   : number;
    estPagoCuota?: string;
}

export interface CxpCuotaMovimientoAnulacionDocInterface {
    estCuota      : string;
    estPagoCuota  : string;
}