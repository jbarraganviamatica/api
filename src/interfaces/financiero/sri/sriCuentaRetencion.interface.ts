
export interface SriCuentaRetencionGetAllInterface {
    codEmpresa        : number;
    busqueda          : string;
    estado            : string;
    orderBy           : string;
    order             : string;
    limit             : number;
    offset            : number;
}

export interface SriCuentaRetencionAutocompleteTipoRetInterface {
    codEmpresa      : number;
    codTipoRetencion: number;
    campoBusqueda   : string;
}

export interface SriCuentaRetencionIngresarInterface {
    codEmpresa      : number;
    codigoSri       : string;
    porcentajeRet   : number;
    retUsoDividendo : string;
    permitePtoVenta : string;
    descripcion     : string;
    codTipoRetencion: number;
    estado          : string;
    codCuentaCxp    ?: number;
    codCuentaCxc    : number;
    retUsoRango     : string;
    rangoDesde      : number;
    rangoHasta      : number;
}