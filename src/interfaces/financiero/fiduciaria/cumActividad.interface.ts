export interface CumActividadGetAllInterface {
    campoBusqueda     : string;
    estado            : string;
    order             : string;
    orderBy           : string;
    limit             : number;
    offset            : number;
}

export interface CumActividadProcesoInterface {
    codActividad            ?: number;
    codigo                  : string;
    descripcion             : string;
    descripcionCombinacion  : string;
    estado                  : string;
    valor                   : number;
}