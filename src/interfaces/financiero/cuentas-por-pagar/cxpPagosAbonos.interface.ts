
export interface CxpPagosAbonosGetAllInterface {
    codEmpresa      : number;
    campoBusqueda   : string;
    tipoBeneficiario: number;
    codBeneficiario : number | string;
    fecDesde        : string;
    fecHasta        : string;
    order           : string;
    orderBy         : string;
    limit           : number;
    offset          : number;
}

export interface CxpPagosAbonosQueryInterface {
    camposSelect   : string;
    relacionesTabla: string;
    condiciones    : string;
}

export interface CxpPagosAbonosProcesoInterface {
    cabPagosAbonos  : CxpPagosAbonosCabInterface
    arrObjFormasPago: CxpFormaPagoInterface []
}

export interface CxpPagosAbonosCabInterface {
    codEmpresa      : number;
    codSucursal     : number;
    codDepartamento : number;
    codBeneficiario : number;
    codTipoBeneficiario: number;
    fechaPago       : Date;
    codTipoAsiento  : number;
    estTipoPago     : string;
    codPaisPago     : number;
    codFormaPago    : number;
    dobleTributacion: string;	
    pagoSujRetencion: string;
    descripcion     : string;
    abonoTotal      : number;
    codCabTransaccion ?: string;
    arrObjActMovimiento  : CxpMovimientoActInterface[];
}

export interface CxpMovimientoActInterface {
    codMovimiento       : number;
    cuota               : number;
    numMovimiento       : string;
    abono               : number;
    saldo               : number;
}

export interface CxpFormaPagoInterface {
    secDetalle      : number;
    tipoFormaPago   : string;
    codFormaPago    : number;
    codCuenta       : number;
    codBanco        : number | null;
    codMaestroBancos: number | null;
    codDocumento    : string;
    numDocumento    : string;
    abono           : number;
}

export interface ConAsientoContableCxpPagosAbonosInterface {
    tipoMovimiento      : string;
    codMotivoMov        : number;
    codDepartamento     : number;
    realizaAsientoCostos: string;
}

export interface CxpPagosAbonosDatosAdicFormaPagoInterface {
    codEmpresa          : number;
    codSucursal         : number;
    codBeneficiario     : number;
    fecEmision          : Date;
    codTipoBeneficiario : number;
    descripcion         : string;
    numDocumentos       : string;
    codCabTransaccion  ?: string;
}