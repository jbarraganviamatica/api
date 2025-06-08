
export interface AfiModeloEquipoGetAllInterface {
    codEmpresa        : number;
    campoBusqueda     : string;
    codClase          : number | string;
    estado            : string;
    orderBy           : string;
    order             : string;
    limit             : number;
    offset            : number;
}

export interface AfiModeloEquipoProcesoInterface {
    codEmpresa                ?: number;
    descripcion               : string;
    codClase                  : number;
    estModeloEquipo           : string;
}