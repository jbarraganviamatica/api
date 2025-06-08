
export interface SriTipoRetencionGetAllInterface {
    codEmpresa        : number;
    busqueda          : string;
    orderBy           : string;
    order             : string;
    limit             : number;
    offset            : number;
}

export interface SriTipoRetencionIngresarInterface {
    codEmpresa           : number;
    descripcionTipoRet   : string;
    abreviacion          : string;
    esRetencion          : string;
    codSriTipoRetencion  : number;
}

export interface SriTipoRetencionActualizarInterface {
    codEmpresa           : number;
    descripcionTipoRet   : string;
    abreviacion          : string;
    esRetencion          : string;
    codSriTipoRetencion  : number;
}