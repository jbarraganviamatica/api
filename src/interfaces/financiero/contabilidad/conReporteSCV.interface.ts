export interface ConReporteSCVCargaExcelInterface {
    codEmpresa    : number;
    secDetalle    : number;
    fecCorte      : string;
    nroCuentaLarga: string;
    saldo         : number;
    estado        : string;
}

export interface ConReporteSCVCondDatosContablesInterface {
    codEmpresa : number;
    fecCorte   : string;
    codUsuario?: number;
    fecActual ?: string;
}

export interface ConReporteSCVCondCasasValoresInterface {
    codEmpresa        : number;
    fecCorte          : string;
    codUsuario       ?: number;
    fecActual        ?: string;
    codMercadoValores?: number;    
}