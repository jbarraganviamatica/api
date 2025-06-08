export interface CxpPagoProveedorQueryInterface {
    camposSelect   : string;
    relacionesTabla: string;
    condiciones    : string;
}

export interface CxpPagoProveedorGetAllInterface {
    codEmpresa      : number;
    numMovimiento   : string;
    tipoBeneficiario: string;
    codProveedor    : string;
    codEmpleado     : string;
    tipoFecha       : string;
    fecDesde        : string;
    fecHasta        : string;
    order           : string;
    orderBy         : string;
    limit           : number;
    offset          : number;
}

export interface CxpPagoProveedorInsertInterface {
    cabecera: CxpPagoProveedorCabInterface;
    detalle : CxpPagoProveedorDetInterface[];
}

export interface CxpPagoProveedorCabInterface {
    codEmpresa              : number;
    codSucursal             : number;
    codDepartamento         : number;
    nroTentativo            : number;
    codBanco                : number;
    nroCuentaBancaria       : number;
    valorMovimiento         : number;
    codMoneda               : number;
    fecMovimiento           : string;
    codTipoMovAsiento       : number;
    tipoCheque              : string;
    tipoBeneficiario        : number;
    codBeneficiario         : number;
    codCuentaBeneficiario   : number;
    paguese                 : string;
    concepto                : string;
    tipoPago                : string;
    esDobleTributacion      : string;
    codPais                 : number;
    esPagoExtSujetoRetencion: string;
    codSriFormaPago         : number;
    codTipoComprobante      : number;
    codMaestroBancos        : number;
    nroActual               : number;
    codCabTransaccion       : string | null;
    codAsientoEfectividad   : string | null;
    numComprobanteEgreso    : string | null;
}

export interface CxpPagoProveedorDetInterface {
    codMovimiento: number;
    secCuota     : number;
    saldo        : number;
}