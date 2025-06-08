export interface ConfReimpresionChequeGetAllInterface {
    codEmpresa       : number;
    codBanco         : string;
    nroCuentaBancaria: string;
    fecDesde         : string;
    fecHasta         : string;
    estado           : string;
    orderBy          : string;
    order            : string;
    limit            : number;
    offset           : number;
}

export interface ConfReimpresionChequeProcesoInterface {
    codEmpresa                 : number;
    codConfigReporte           : number;
    codBanco                   : number;
    nroCuentaBancaria          : number;
    codFont1                   : number;
    fontSizeNomBeneficiario    : number;
    fontSizeValorMovimiento    : number;
    fontSizeValorTexto         : number;
    fontSizeFecMovimiento      : number;
    estado                     : string;
    widthDoc                   : number;
    heightDoc                  : number;
    coordenadaXYNomBeneficiario: string;
    coordenadaXYValorMovimiento: string;
    coordenadaXYValorTexto     : string;
    coordenadaXYFecMovimiento  : string;
    fontSize                  ?: number;
}