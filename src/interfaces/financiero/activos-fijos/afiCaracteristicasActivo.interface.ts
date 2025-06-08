
export interface AfiCaracteristicasActivoGetAllInterface {
    codEmpresa        : number;
    campoBusqueda          : string;
    orderBy           : string;
    order             : string;
    limit             : number;
    offset            : number;
}

export interface AfiCaracteristicasActivoIngresarInterface {
    codEmpresa            : number;
    nomCaracteristica     : string;
    desCaracteristica     : string;
    tipoDato              : string;
    longCampo             : number;
    estCaracteristica      : string;
}

export interface AfiCaracteristicasActivoActualizarInterface {
    codEmpresa            : number;
    codCaracteristica     : number;
    nomCaracteristica     : string;
    desCaracteristica     : string;
    tipoDato              : string;
    longCampo             : number;
    estCaracteristica      : string;
}