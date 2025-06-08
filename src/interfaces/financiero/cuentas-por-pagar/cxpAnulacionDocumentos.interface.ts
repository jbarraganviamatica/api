
export interface CxpAnulacionDocumentosGetAllInterface {
    codEmpresa      : number;
    campoBusqueda   : string;
    tipoBeneficiario: number;
    codBeneficiario : number | string;
    tipoComprobante:  number | string;
    tipoDocumento   : string;
    estadoMov       : string;
    chkRetencion    : number;
    fecDesde        : string;
    fecHasta        : string;
    order           : string;
    orderBy         : string;
    limit           : number;
    offset          : number;
}

export interface CxpAnulacionDocumentosQueryInterface {
    camposSelect   : string;
    relacionesTabla: string;
    condiciones    : string;
}

export interface CxpAnulacionDocumentosUpdateEstadoInterface {
    estado: string
}

