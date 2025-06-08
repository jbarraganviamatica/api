
export interface SriTipoImpuestoGetAllInterface {
    codEmpresa        : number;
    busqueda          : string;
    orderBy           : string;
    order             : string;
    limit             : number;
    offset            : number;
}

export interface SriTipoImpuestoIngresarInterface {
    codEmpresa            : number;
    descripcionTipoImp    : string;
    estImpuesto           : string;
}

export interface SriTipoImpuestoActualizarInterface {
    codEmpresa        : number;
    codTipoImpuesto   : number;
    descripcionTipoImp   : string;
    estImpuesto   : string;
}