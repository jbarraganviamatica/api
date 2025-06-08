export interface CumAlertaRangoGetAllInterface {
    campoBusqueda     : string;
    estado            : string;
    order             : string;
    orderBy           : string;
    limit             : number;
    offset            : number;
}

export interface CumAlertaRangoProcesoInterface {
    codAlerta               ?: number;
    codTipoAlerta           : number;
    nombre                  : string;
    texto                   : string;
    color                   : string;
    rangoDesde              : number;
    rangoHasta              : number;
    estado                  : string;    
}