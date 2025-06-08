export interface ConPlanCuentaNiffGetAllInterface {
    codEmpresa              : number;
    codTipoTablaVarias      : number;
    order            		: string;
    orderBy          		: string;
    limit            		: number;
    offset           		: number;
}

export interface ConPlanCuentaNiffProcesoInterface {
    codEmpresa              : number;
    nroCuentaLargaNiff      : string;
    nomCuentaNiff           : string;
    tipCuentaNiff           : string;
    tipNivelNiff            : string;
    naturalezaCuenta        : string;
    nivelNiff               : number;
    fecApertura             : string;
    estReportarSuper        : string;
}