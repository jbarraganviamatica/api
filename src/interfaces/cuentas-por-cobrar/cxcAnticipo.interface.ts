export interface CxcAnticipoProcesoInterface {
    codEmpresa     : number;
    codSucursal    : number;
    codDepartamento: number;
    codCliente     : number;
    nomCliente     : string;
    codCobrador    : number;
    codCaja        : number;
    total          : number;
    fecha          : string;
    descripcion    : string;
    arrFormasPago  : CxcAnticipoFormaPagoInterface[];
}

export interface CxcAnticipoFormaPagoInterface {
    secDetalle      : number;
    tipoFormaPago   : string;
    codFormaPago    : number;
    codCuenta       : number;
    codBanco        : number | null;
    codMaestroBancos: number | null;
    codDocumento    : string;
    numDocumento    : string;
    abono           : number;
    baseImpuesto    : number;
    tipoPagoTarjeta : string;
}

export interface CxcAnticipoCancelacionInterface {
    codEmpresa        : number;
    codSucursal       : number;
    codCliente        : number;
    total             : number;
    fecEmision        : string;
    codCabTransaccion?: string;
    codVendedor      ?: number;
    serieFact        ?: string;
    numFactura       ?: string;   
}

