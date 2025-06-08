export interface ConEstadoSitFinancieroGetAllInterface {
    codEmpresa    : number;
    fecDesde      : string;
    fecHasta      : string;
    codSucursal   : number;
    nivel         : string;
    muestraCierre : number;
    esAcumulado   : number;
    codUsuario    : number;
    tipoBalance  ?: string;
    paramBalance ?: string;
    log          ?: string;    
}