export interface CajBankCajaGetAllInterface {
    codEmpresa        : number;
    campoBusqueda     : string;
    tipoCaja          : string;
    estado            : string;
    orderBy           : string;
    order             : string;
    limit             : number;
    offset            : number;
}

export interface CajBankCajaGetAutocompleteTiposInterface {
    codEmpresa: number;
    tipoCaja  : string;
    tipUsuario: string;
    codUsuario: string;
    nomCaja   : string;
}

export interface CajBankCajaProcesoInterface {
    codEmpresa        ?: number;
    codCaja           ?: number;
    nomCaja           : string;
    tipoCaja          : string;
    minVale           : number;
    maxVale           : number;
    codUsuario        : number;
    valorInicial      : number;
    maxCaja           : number;
    codMoneda         : number;
    codCuenta         : number;
    estCaja           : string;
}