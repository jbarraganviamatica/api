import { CxpMovimientoDocProveedorInsertInterface } from './cxpMovimiento.interface';
import { InvMovDetDocProveedorProductoInterface } from '../../inventario/invMovimientoDet.interface';
import { InvMovCabDocProveedorTotalesInterface } from '../../inventario/invMovimientoCab.interface';
import { CxpProvisionMovDocProveedorCuentaInterface } from './cxpProvisionMovimiento.interface';
import { CxpImptoMovDocProveedorInterface } from './cxpImptoMovimiento.interface';
import { CxpRetMovDocProveedorInterface } from './cxpRetMovimientos.interface';
import { ConAsientoContableDocProveedorInterface } from '../contabilidad/conAsientoContableCab.interface';

export interface CxpDocProveedorGetAllInterface {
    codEmpresa        : number;
    campoBusqueda     : string;
    tipoBeneficiario  : number | string;
    codBeneficiario   : number | string;
    codTipoComprobante: number | string;
    tipoFecha         : string;
    fecDesde          : string;
    fecHasta          : string;
    estDocumento      : string;
    codSucursal       : number | string;
    codBodega         : number | string;
    codFabrica        : string;
    nomProducto       : string;
    codCentroCosto    : number | string;
    asientoContable   : string;
    concepto          : string;
    order             : string;
    orderBy           : string;
    limit             : number;
    offset            : number;
}

export interface CxpSaldoDocProveedorGetAllInterface {
    codEmpresa        : number;
    busqueda          : string;
    tipoBeneficiario: number | string;
    codBeneficiario    : number | string;
    codTipoComprobante: number | string;
    estadoPagoDocumento: string;
    estadoMovimiento  : string;
    fecDesde          : string;
    fecHasta          : string;
    order             : string;
    orderBy           : string;
    limit             : number;
    offset            : number;
}

export interface CxpDocProveedorInsertInterface {
    docProveedor   : CxpMovimientoDocProveedorInsertInterface;
    archivosB64    : CxpDocProveedorArchivoB64;
    asientoContable: ConAsientoContableDocProveedorInterface,
    codBodega      : number | null;
    productos      : CxpDocProveedorProductoInterface;
    cuentas        : CxpDocProveedorCuentaInterface;
    impuestos      : CxpDocProveedorImpuestoInterface;
    retenciones    : CxpDocProveedorRetencionInterface;
}

export interface CxpDocProveedorArchivoB64 {
    factura: string;
    ride   : string;
}

export interface CxpDocProveedorProductoInterface {
    detalle: InvMovDetDocProveedorProductoInterface[];
    totales: InvMovCabDocProveedorTotalesInterface;
}

export interface CxpDocProveedorCuentaInterface {
    detalle: CxpProvisionMovDocProveedorCuentaInterface[];
    totales: CxpDocProveedorTotalesCuentaInterface;
}

export interface CxpDocProveedorTotalesCuentaInterface {
    iva       : number;
    subtotal0 : number;
    subtotal12: number;
    valIce    : number;
    total     : number;
    valIrbpnr : number;
}

export interface CxpDocProveedorImpuestoInterface {
    detalle    : CxpImptoMovDocProveedorInterface[];
    totImpuesto: number;
}

export interface CxpDocProveedorRetencionInterface {
    detalle     : CxpRetMovDocProveedorInterface[];
    totRetencion: number;
}

export interface CxpDocProveedorClavesInterface {
    codEmpresa   : number;
    codMovimiento: number;   
}

export interface CxpDocProveedorFirmaRetencionInterface {
    codEmpresa: number;
    serie     : string;
    numero    : string;
}