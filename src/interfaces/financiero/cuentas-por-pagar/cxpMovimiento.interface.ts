export interface CxpMovimientoProcesoInterface {
    codEmpresa       : number;
    codCabTransaccion: string;
    codProveedor     : number;
    concepto         : string;
    fecDocumento     : Date;
    fecVencimiento   : Date;
    subtotal0        : number;
    subtotal12       : number;
    total            : number;
    totImpuesto      : number;
    totRetencion     : number;
    valorPagar       : number;
    estDocumento     : string;
    codOrdenCompra   : number;
    iva              : number;
    codMovimientoInv : string;
}

export interface CxpMovimientoDocProveedorInsertInterface {
    codEmpresa        : number;
    codCabTransaccion : string;
    codTipoComprobante: number;
    rutaXml           : string;
    rutaReader        : string;
    tipoBeneficiario  : number;
    codProveedor      : number;
    codPersona        : number;
    numAutorizacion   : string;
    serie1Mov         : string;
    serie2Mov         : string;
    numMovimiento     : string;
    codMoneda         : number;
    codTipoSustento   : number;
    fecDocumento      : Date;
    fecIngreso        : Date;
    fecVencimiento    : Date;
    estEnvioSri       : string;
    codFormaPago      : number;
    codFormaPagoSri   : number;
    valorPagar        : number;
    fecPago           : string;
    concepto          : string;
    tipoFactura       : string;
    iva               : number;
    subtotal0         : number;
    subtotal12        : number;
    valIce            : number;
    total             : number;
    valIrbpnr         : number;
    totImpuesto       : number;
    totRetencion      : number;
    codSucursal       : number;
    codMovimientoInv  : string;
}

export interface CxpMovimientoLiqTarjCreditoInterface {
    codEmpresa        : number;
    codCabTransaccion : string;
    codTipoComprobante: number;
    secTipoMovimiento : number;
    codTipoSustento   : number;
    codProveedor      : number;
    serie1Mov         : string;
    serie2Mov         : string;
    numMovimiento     : string;  
    numAutorizacion   : string;  
    concepto          : string;
    fecDocumento      : Date;
    fecVencimiento    : Date;
    subtotal0         : number;
    subtotal12        : number;
    total             : number;
    totImpuesto       : number;
    totRetencion      : number;
    valorPagar        : number;
    estPagoDocumento  : string;
    codFormaPago      : number;
    numCuota          : number;
    codMoneda         : number;
    rutaXml           : string;
    rutaReader        : string;
    tipoBeneficiario  : number;
    fecPago           : string;
    codBeneficiario   : number;
    nomBeneficiario   : string;
    iva               : number;
    codFormaPagoSri   : number;
}

export interface CxpMovimientoDocProveedorUpdateInterface {
    codTipoSustento: number;
    codFormaPago   : number;
    codFormaPagoSri: number;
    concepto       : string;
}

export interface CxpMovimientoDocProveedorAnularInterface {
    estDocumento    : string;
    asientoAnulacion: string;
}

export interface CxpMovimientoNotaCreditoInterface {
	estPagoDocumento : string;
}

export interface CxpMovimientoAutocompleteInterface {
	codEmpresa : number;
    tipoBeneficiario  : number;
    codBeneficiario   : number;
    campoBusqueda     : string;
}

export interface CxpMovimientoAnulacionDocAnularInterface {
    codCabTransaccionPagoRet: string;
    asientoAnulacion        : string;
}

export interface CxpMovimientoGetByCodProveedorAndDocInterface {
    codEmpresa     : number;
    codProveedor   : number;
    numAutorizacion: string;
    serie1Mov      : string;
    serie2Mov      : string;
    numMovimiento  : string;
}