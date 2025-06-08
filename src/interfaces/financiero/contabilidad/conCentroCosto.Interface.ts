export interface ConCentroCostoInterface {
    codEmpresa     : number;
    abrCentroCosto : string;
    descripcion    : string;
    estado         : string;
}


export interface ConCentroCostoGetAllInterface {
    codEmpresa        : number;
    busqueda          : string;
    orderBy           : string;
    order             : string;
    limit             : number;
    offset            : number;
}