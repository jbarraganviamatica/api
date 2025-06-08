import { ConfDetRetenionDividendosProcesoInterface } from "./confRetencionDividendosDet.interface";

export interface ConfRetencionDividendosGetAllInterface {
    codEmpresa        : number;
    campoBusqueda     : string;
    orderBy           : string;
    order             : string;
    limit             : number;
    offset            : number;
}

export interface ConfRetencionDividendosInsertInterface {
    codEmpresa      : number;
    anio            : number;
    arrIngDividendos: ConfDetRetenionDividendosProcesoInterface[];
}

export interface ConfRetencionDividendosUpdateInterface {
    anio                             : number;
    arrIngDividendos                 : ConfDetRetenionDividendosProcesoInterface[];
    arrActDividendos                 : ConfDetRetenionDividendosProcesoInterface[];
    arrElimCodDetFraccionRetDividendo: number[];
}

export interface ConfCabRetencionDividendosProcesoInterface {
    codEmpresa: number;
    anio      : number;
}