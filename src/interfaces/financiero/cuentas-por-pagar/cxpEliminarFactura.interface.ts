
export interface CxpEliminarFacturaGetAllInterface {
    codEmpresa         : number;
    campoBusqueda      : string;
    codProveedor       : number;
    codTipoComprobante : number | string;
    fecDesde           : string;
    fecHasta           : string;
    order             : string;
    orderBy           : string;
    limit             : number;
    offset            : number;
}

export interface CxpEliminarFacturaObjRetencionInterface {
    codEmpresa         : number;
    codMovimiento      : number;
    codPuntoVenta      : number;
    numMovimiento      : string;
    codTipoComprobante : number;
}