export interface ConBalanceComprobSumSaldosGetAllInterface {
    codEmpresa        : number;
    fecHastaIni       : string;
    fecHastaFin       : string;
    codSucursal       : number | string;
    codCentroCosto    : number | string;
    nivel             : number | string;
    chkNoAsientoCierre: number; 
    codUsuario?       : number;
}