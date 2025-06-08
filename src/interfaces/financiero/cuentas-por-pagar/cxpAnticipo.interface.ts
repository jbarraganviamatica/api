
export interface CxpAnticipoGetAllInterface {
    codEmpresa        : number;
    campoBusqueda     : string;
    codProveedor      : number | string;
    codFormaPago      : number | string;
    estado            : string;
    fecDesde          : string;
    fecHasta          : string;
    order             : string;
    orderBy           : string;
    limit             : number;
    offset            : number;
}

export interface CxpAnticipoGetAllReporteInterface {
    codEmpresa        : number;
    codProveedor      : number | string;
    estado            : string;
    codFormaPago      : number | string;
    fecDesde          : string;
    fecHasta          : string;
    saldoCero         : number;
    order             : string;
    orderBy           : string;
    limit             : number;
    offset            : number;
}

export interface CxpAnticipoGetAllDetalladoDocumentoInterface {
    codEmpresa        : number;
    codProveedor      : number | string;
    fecDesde          : string;
    fecHasta          : string;
    order             : string;
    orderBy           : string;
    limit             : number;
    offset            : number;
}

export interface CxpAnticipoIngresarInterface {
    codEmpresa        : number;
    codProveedor      : number;
    codSucursal       : number;
    codRubro          : number;
    estAnticipo       : string;
    fecAnticipo       : Date;
    descripcionAnt    : string;
    valorAnticipo     : number;
    codFormaPago      : number;
    codMovCaja        : number;
    codBanco          : number;
    codCuenta         : number;
    codMaestroBancos  : number;
    costoTransferencia  : number;
    codDepartamento    : number;
    nroVale            : string;
    codCaja           : number;
}

export interface CxpAnticipoCabIngresarInterface {
    codSucursal       ?: number; 
    codEmpresa        : number;
    codProveedor      : number;
    estAnticipo       : string;
    fecAnticipo       : Date;
    descripcionAnt    : string;
    valorAnticipo     : number;
    codFormaPago      : number;
    codMovCaja        ?: number;
    codCabTransaccion  : string;
}

export interface CxpAnticipoFormaPagoInterface {
    formaPago       ?: string;
    codCuenta       : number;
    codBanco        ?: number | null;
    codMaestroBancos?: number | null;
    abono           : number;
}

export interface CxpAnticipoFormaPagoEfectivoInterface {
    codTipoPago     ?: string;
    valPago          : string;
    codBanco        ?: number | null;
}

export interface CxpAnticipoUpdateInterface {
    valorUsado      : number;
    estUsoAnticipo ?: string;
}

export interface CxpAnticipoAutocompleteInterface {
    codEmpresa      : number;
    codProveedor    : number;
    campoBusqueda   : string;
}

export interface CxpAnticipoDatosAdicInterface {
    codAnticipo      : number;
    codCabTransaccion: string;
    codCabTransaccionAnu: string;
}