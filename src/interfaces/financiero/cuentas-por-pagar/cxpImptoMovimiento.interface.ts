export interface CxpImptoMovimientoProcesoInterface {
    codEmpresa     : number;
    codMovimiento  : number;
    codTipoImpuesto: number;
    codCuenta      : number;
    codImpuesto    : number;
    valorBase      : number;
    porcentaje     : number;
    valor          : number;
}

export interface CxpImptoMovimientoClavesInterface {
    codEmpresa   : number;
    codMovimiento: number;
    secImpFactura: number;
}

export interface CxpImptoMovDocProveedorInterface {
    codEmpresa     : number;
    codMovimiento  : number;
    secImpFactura  : number;
    codTipoImpuesto: number;
    codImpuesto    : number;
    codCuenta      : number;
    valorBase      : number;
    porcentaje     : number;
    valor          : number;
}