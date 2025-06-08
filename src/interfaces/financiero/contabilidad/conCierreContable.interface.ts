export interface ConCierreContableProcesoInterface {
    codEmpresa             ?: number;
    codSecPeriodo          ?: number;
    codCierreContable      ?: number;
    mesCierre               : string;
    anoCierre               : string;
    estado                  : string;
}  

export interface ConCierreContableUpdateByCodsInterface {
    codEmpresa             : number;
    codCierreContable      : number;
    codSecPeriodo          : number;
}
