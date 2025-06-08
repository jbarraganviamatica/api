
export interface CxpModificarRetencionGetAllInterface {
    codEmpresa         : number;
    campoBusqueda      : string;
    codTipoComprobante : number | string;
    fecDesde           : string;
    fecHasta           : string;
    codTipoImpuesto    :  number | string;
    order             : string;
    orderBy           : string;
    limit             : number;
    offset            : number;
}

export interface CxpModificarRetencionGeByCodInterface {
    codEmpresa         : number;
    codMovimiento      : number;
    codSecRetencion    : number;
}

export interface CxpModificarRetencionProcesoInterface {
    codEmpresa        : number;
    codMovimiento     : number;
    codCabTransaccion : string;
    nroSerieRetencion : string;
    codSecRetencion   : number;
    glosa             : string;
    codRetencion      : number;
    codCuenta         : number;
}

export interface CxpModificarRetencionPtoEmisionInterface {
    serie       : string;
    ptoFact     : string;
    secSiguiente: string;
    codPtoVenta : number;
}

export interface CxpModificarRetencionActualInterface {
    nroSerieRetencion     : string;
    codRetencion          : number;
    secSiguiente          : string;
    codCuenta             : number;
}

export interface VtsPuntoEmisionUpdateSecSiguienteInterface {
	serie                   : string;
	ptoFact                 : string;
	secSiguiente            : string;
}