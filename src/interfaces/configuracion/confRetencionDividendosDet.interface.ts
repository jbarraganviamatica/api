export interface ConfDetRetenionDividendosProcesoInterface {
    codEmpresa                ?: number;
    codFraccionRetDividendo   : number;
    codDetFraccionRetDividendo: number;
    valorDesde                : number;
    valorHasta                : number;
    impFracBasico             : number;
    impFracExcedente          : number;
}

export interface ConfDetRetencionDividendosClavesInterface {
    codEmpresa                : number;
    codFraccionRetDividendo   : number;
    codDetFraccionRetDividendo: number;
}