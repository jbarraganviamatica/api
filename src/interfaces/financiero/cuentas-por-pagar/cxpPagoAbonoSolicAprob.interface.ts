
export interface CxpPagoAbonoSolicAprobGetAllInterface {
    codEmpresa      : number;
    campoBusqueda   : string;
    tipoBeneficiario: number;
    codBeneficiario : number | string;
    codTipoComprobante : number | string;
    fecDesde        : string;
    fecHasta        : string;
    order           : string;
    orderBy         : string;
    limit           : number;
    offset          : number;
}

export interface CxpPagoAbonoSolicAprobDenegarInterface {
    codEmpresa      : number;
    arrObjPagoAbono : CxpPagoAbonoSolicAprobUpdateInterface [];
}

export interface CxpPagoAbonoSolicAprobUpdateInterface {
    codMovimiento    : number;
    secCuota         : number;
}