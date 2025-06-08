
export interface AfiTipoActivoGetAllInterface {
    codEmpresa        : number;
    busqueda          : string;
    orderBy           : string;
    order             : string;
    limit             : number;
    offset            : number;
}

export interface AfiTipoActivoIngresarInterface {
    codEmpresa            : number;
    nomTipoActivo         : string;
    estTipoActivo         : string;
}