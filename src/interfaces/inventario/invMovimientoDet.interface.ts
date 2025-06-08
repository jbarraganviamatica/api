export interface InvMovimientoDetProcesoInterface {
    codEmpresa      ?: number;
    codCabMovimiento?: string;
    codDetMovimiento?: number;
    secFila          : number;
    codProducto      : number;
    codBodega       ?: number;
    llegaHoy         : number;
    costoProd        : number;
    codCentroCosto   : number | null;
    estDeducible     : number | null;
    aplicaLote       : string;
    codLote          : number | null;
    numLote          : string;
    fecCaducidad     : string | null;
    codUbicacion     : number; 
    cantSolicitada   : number | null;
    cantLlegada      : number | null;
    cantPendiente    : number | null;
    estIva           : string | null;
    ice              : number | null;
    irbpnr           : number | null;
    porcDescuento    : number | null;
    valDescuento     : number | null;
    stockActualBodega: number | null;
    estUbiProducto   : string | null;
    cantUbicada      : number | null;
}

export interface InvMovDetDocProveedorProductoInterface {
    codProducto    : number;
    cantSolicitada : number;
    costoProd      : number;
    ice            : number;
    irbpnr         : number;
    porcDescuento  : number;
    valDescuento   : number;
    estIva         : string;
    aplicaLote     : string;
    numLote        : string;
    fecCaducidad   : string;
    codUbicacion   : number;
}