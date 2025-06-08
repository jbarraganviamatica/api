
export interface AfiGrupoCaracteristicaIngresarInterface {
    codEmpresa            : number;
    codGrupo              : number;
    codCaracteristica     : number;
}

export interface AfiGrupoCaracteristicaActInterface {
    codGrupo              : number;
    codCaracteristica     : number;
}

export interface AfiGrupoCaracteristicaGetAllInterface {
    codEmpresa        : number;
    campoBusqueda     : string;
    codGrupo          : number | string;
    estado            : string;
    orderBy           : string;
    order             : string;
    limit             : number;
    offset            : number;
}