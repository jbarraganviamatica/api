
export interface CxpAprobSolicPagoGetAllInterface {
    codEmpresa      : number;
    campoBusqueda   : string;
    tipoBeneficiario: number;
    codBeneficiario : number | string;
    codFormaPago    : number | string;
    tipoOrdenamiento   : string;
    fecDesde        : string;
    fecHasta        : string;
    order           : string;
    orderBy         : string;
    limit           : number;
    offset          : number;
}

export interface CxpAprobSolicPagoInterface {
    codEmpresa      : number;
    arrObjPago      : CxpAprobSolicPagoUpdateInterface [];
}

export interface CxpAprobSolicPagoUpdateInterface {
    codMovimiento    : number;
    secCuota         : number;
}

