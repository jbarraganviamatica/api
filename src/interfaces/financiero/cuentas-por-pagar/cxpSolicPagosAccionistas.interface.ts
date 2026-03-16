import { CxpProvisionMovDocProveedorCuentaInterface } from './cxpProvisionMovimiento.interface';
import { CxpImptoMovDocProveedorInterface } from './cxpImptoMovimiento.interface';
import { CxpRetMovDocProveedorInterface } from './cxpRetMovimientos.interface';
import { ConAsientoContableDetProcesoInterface } from '../../financiero/contabilidad/conAsientoContableDet.interface';

export interface CxpSolicPagosAccionistasInsertInterface {
    solicitud       : CxpSolicPagosAccionistasSolicitudInterface;
    asientoContable : CxpSolicPagosAccionistasAsientoInterface;
    provisiones     : CxpProvisionMovDocProveedorCuentaInterface[];
    impuestos       : CxpImptoMovDocProveedorInterface[];
    retenciones     : CxpRetMovDocProveedorInterface[];
    cuotas          : CxpSolicPagosAccionistasCuotaDetInterface[];
}

export interface CxpSolicPagosAccionistasSolicitudInterface {
    codEmpresa          : number;
    codTipoComprobante  : number;
    codTipoSustento     : number;
    codProveedor        : number;
    serie1Mov           : string;
    serie2Mov           : string;
    numMovimiento       : string;
    numAutorizacion     : string;
    concepto            : string;
    fecIngreso          : string;
    fecDocumento        : string;
    fecVencimiento      : string;
    subtotal0           : number;
    subtotal12          : number;
    total               : number;
    totImpuesto         : number;
    totRetencion        : number;
    valorPagar          : number;
    codValePorLiquidar  : number;
    codFormaPago        : number;
    estTipoFactura      : string;
    numCuota            : number;
    codPeriodicidadPago : number;
    codGastosLiq        : number;
    codMoneda           : number;
    nroRefFactura       : string;
    cirucProveedor      : string;
    fechaAutorizacion   : string;
    rutaXml             : string;
    rutaReader          : string;
    tipoBeneficiario    : string;
    fecPago             : string;
    codFormaPagoSri     : number;
    valor               : number;
    valIce              : number;
    valIrbpnr           : number;
    codPuntoVenta       : number;
    codPtoVentaLc       : number;
    hdCuentaProveedor   : number;
    hdCuentaAntProveedor: number;
    hdCodEmpleado       : number;
    hdCuentaEmpleado    : number;
    codCajero           : number;
    codCaja             : number;
    codSucursal         : number;
}

export interface CxpSolicPagosAccionistasAsientoInterface {
    codTipoMov     : number;
    codSucursal    : number;
    codDepartamento: number;
    detalle        : ConAsientoContableDetProcesoInterface[];
}

export interface CxpSolicPagosAccionistasCuotaDetInterface {
    secCuota      : number;
    porcentaje    : number;
    valorCuota    : number;
    abono         : number;
    saldo         : number;
    fecVencimiento: string;
    estCuota      : string;
    estPagoCuota  : string;
    codCuenta     : number;
    tipoCuota     : string;
}

export interface CxpSolicPagosAccionistasMovimientoInsertInterface {
    codEmpresa          : number;
    codCabTransaccion   : string;
    codTipoComprobante  : number;
    codTipoSustento     : number;
    codProveedor        : number;
    serie1Mov           : string;
    serie2Mov           : string;
    numMovimiento       : string;
    numAutorizacion     : string;
    concepto            : string;
    fecIngreso          : Date;
    fecDocumento        : Date;
    fecVencimiento      : Date;
    subtotal0           : number;
    subtotal12          : number;
    total               : number;
    totImpuesto         : number;
    totRetencion        : number;
    valorPagar          : number;
    codValePorLiquidar  : number;
    codFormaPago        : number;
    estTipoFactura      : string;
    numCuota            : number;
    codPeriodicidadPago : number;
    codGastosLiq        : number;
    codMoneda           : number;
    nroRefFactura       : string;
    cirucProveedor      : string;
    fechaAutorizacion   : string;
    rutaXml             : string;
    rutaReader          : string;
    tipoBeneficiario    : string;
    fecPago             : string;
    estPagoDocumento    : string;
    codFormaPagoSri     : number;
    valIce              : number;
    valIrbpnr           : number;
    codBeneficiario     : number;
    nomBeneficiario     : string;
    codPuntoVenta       : number;
    codPtoVentaLc       : number;
    codSucursal         : number;
}
