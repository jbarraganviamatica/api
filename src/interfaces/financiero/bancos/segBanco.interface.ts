export interface SegBancoGetAllInterface {
    codEmpresa        : number;
    campoBusqueda     : string;
    estBanco          : string;
    order             : string;
    orderBy           : string;
    limit             : number;
    offset            : number;
}

export interface SegBancoProcesoInterface {
    codEmpresa       ?: number;
    codBanco         ?: number;
    nomBanco          : string;
    siglasBanco       : string;
    codFormatoCheque ?: number;
    estBanco          : string;
    codSuper         ?: number | string;
    rucBanco         ?: string;
}