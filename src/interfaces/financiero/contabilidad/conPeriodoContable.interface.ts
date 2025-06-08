import { ConCierreContableProcesoInterface } from "./conCierreContable.interface";

export interface ConPeriodoContableGetAllInterface {
    codEmpresa              : number;
    campoBusqueda           : string;
    order                   : string;
    orderBy                 : string;
    limit                   : number;
    offset                  : number;
}

export interface ConPeriodoContableProcesoInterface {
    codEmpresa               : number;
    fecIniPeriodo            : string;
    fecFinPeriodo            : string;
    estPeriodo               : string;
    anoCierre               ?: string;
    codSecPeriodo           ?: number;
}

export interface ConPeriodoContableIngInterface {
    cabecera                  : ConPeriodoContableProcesoInterface;
    arrIngDetMeses            : ConCierreContableProcesoInterface[];
}

export interface ConPeriodoCabClavesInterface {
    codEmpresa               : number;
    codSecPeriodo            : number;
}