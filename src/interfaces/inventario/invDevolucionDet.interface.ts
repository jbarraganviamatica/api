export interface InvDetDevolucionProcesoInterface {
    codEmpresa         : number;
    codCabDevolucion   : string;
    codDetDevolucion   : number;
    codCabMovimiento   : string;
    codBodega          : number; 
    codProducto        : number; 
    stockActualBodega  : number;
    cantSolicitada     : number;
    cantLlegada        : number;
    cantDevuelta       : number;
    costoProd          : number;
    ice                : number;
    irbpnr             : number;
    porcDescuentos     : number;
    estIva             : string;
    codMovimientoEgreso: string;
}