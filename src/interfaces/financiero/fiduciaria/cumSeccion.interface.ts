export interface CumSeccionGetAllInterface {
    campoBusqueda     : string;
    tipoFicha         : string;
    estado            : string;
    order             : string;
    orderBy           : string;
    limit             : number;
    offset            : number;
}

export interface CumSeccionProcesoInterface {
    codSeccion             ?: number;
    nombre                  : string;
    estado                  : string;
}