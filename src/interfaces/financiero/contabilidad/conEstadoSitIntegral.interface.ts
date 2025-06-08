export interface ConEstadoSitIntegralGetAllInterface {
    codEmpresa    : number;
    fecDesde      : string;
    fecHasta      : string;
    codSucursal   : number;
    codCentroCosto: number;
    nivel         : string;
    estDeducible  : string;
    muestraCierre : number;
    esAcumulado   : number;
    codUsuario    : number;
    tipoBalance  ?: string;
    paramBalance ?: string;
    log          ?: string;    
}