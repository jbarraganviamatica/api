
export interface SriCuentaImpuestoGetAllInterface {
    codEmpresa        : number;
    campoBusqueda     : string;
    orderBy           : string;
    order             : string;
    limit             : number;
    offset            : number;
}

export interface SriCuentaImpuestoIngresarInterface {
    codEmpresa      : number;
    codImpuesto     : number;
    descripcion     : string;
    porcentaje      : string;
    codTipoImpuesto : number;
    codCuenta       : number;
    tipoImpuesto    : string;
    ajusteTemporal  : string;
    codTipoImpuestoRelacionado: number;
}

export interface SriCuentaImpuestoAjusteTempInterface {
    porcentajeIva   : number;
    fechaDesde      : string;
    fechaHasta      : string;
}