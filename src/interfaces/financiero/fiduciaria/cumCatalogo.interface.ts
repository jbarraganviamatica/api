export interface CumCatalogoGetAllInterface {
    campoBusqueda     : string;
    estado            : string;
    codCatalogo       : number | string;
    codTipoCatalogo   : number | string;
    order             : string;
    orderBy           : string;
    limit             : number;
    offset            : number;
}

export interface CumCatalogoProcesoInterface {
    codCatalogo       ?: number;
    codTipoCatalogo   : number;
    descripcion       : string;
    estado            : string;
    valoracion        : number;
    codAdicional      : string;
}