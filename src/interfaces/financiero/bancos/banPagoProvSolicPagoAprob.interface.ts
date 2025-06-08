
export interface BanPagoProvSolicPagoAprobGetAllInterface {
    codEmpresa      : number;
    numMovimiento   : string;
    tipoBeneficiario: string;
    codBeneficiario : number | string;
    fecDesde        : string;
    fecHasta        : string;
    tipoFecha       : string;
    tipoOrden       : string;
    limit           : number;
    offset          : number;
}

export interface BanPagoProvSolicPagoAprobQueryInterface {
    camposSelect   : string;
    relacionesTabla: string;
    condiciones    : string;
}