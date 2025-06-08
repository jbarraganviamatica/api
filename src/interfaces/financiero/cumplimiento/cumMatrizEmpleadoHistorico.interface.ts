
export interface CumMatrizEmpleadoHistoricoProcesoInterface {
    codMatriz  : number;
    secHistorico : number;
    rutaArchivo: string;
    estado: string;
}

export interface CumMatrizEmpleadoHistoricoGetAllInterface {
    campoBusqueda     : string;
    codPersona        : number | string;
    estado            : string;
    order             : string;
    orderBy           : string;
    limit             : number;
    offset            : number;
}


