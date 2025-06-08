export interface ConTipoMovGetAllInterface {
    codEmpresa          : number;
    campoBusqueda       : string;
    estTipoMovimiento   : string;
    tipMovimiento       : string; 
    order               : string;
    orderBy             : string;
    limit               : number;
    offset              : number;
}

export interface ConTipoMovProcesoInterface {
    codEmpresa          ?: number;
    nomTipoMov          : string;
    abrTipoMov          : string;
    tipMovimiento       : string;
    secuenciaMovimiento : number;
    anio                : number;
    estTipoMovimiento   : string;
}