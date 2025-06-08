import { InvMovimientoDetProcesoInterface } from "./invMovimientoDet.interface";

export interface LibMovBodegaIngresarInterface {
    payload                    : InvMovBodegaIngresarInterface;
    SegSucursalParametroModelMS: any,
    InvCabMovimientoModelMS    : any;
    InvDetMovimientoModelMS    : any;
    InvProdBodegaModelMS       : any;
    InvProductoLoteModelMS     : any;
    InvDetMovimientoLoteModelMS: any;
    InvProdUbicacionModelMS    : any;
}

export interface LibMovBodegaAnularInterface {
    payload                    : InvMovBodegaAnularInterface;
    SegSucursalParametroModelMS: any,
    InvCabMovimientoModelMS    : any;
    InvDetMovimientoModelMS    : any;
    InvProdBodegaModelMS       : any;
    InvProductoLoteModelMS     : any;
    InvDetMovimientoLoteModelMS: any;
    InvProdUbicacionModelMS    : any;
}

export interface InvMovBodegaIngresarInterface {
    movimientoCab         : InvMovimientoCabProcesoIngInterface;
    arrObjIngMovimientoDet: InvMovimientoDetProcesoInterface[];
}

export interface InvMovBodegaAnularInterface {
    codEmpresa      : number;
    codSucursal     : number | null;
    codCabMovimiento: string;
    codUsuario      : number;    
}

export interface InvMovimientoCabProcesoIngInterface {
    codEmpresa          : number;
    codCabTransaccion   : string | null;
    codBodega           : number;
    tipoMovimiento      : string;
    codTipoMovimiento   : number;
    fecha               : string;
    estado              : string;
    concepto            : string;
    total               : number;
    codUsuario          : number;
    codSucursal         : number;
    codDepartamento     : number;
    codMotivo           : number | null;
    codProveedor        : number | null;
    codReferencia       : string | null;
    numReferencia       : string | null; 
    descripcion         : string | null;
    notaMovimientoBodega: string | null;
    valorMovimiento     : number | null;
    valIce              : number | null;
    subtotal            : number | null;
    valIrbpnr           : number | null;
    valorIva            : number | null;
    codTipoIngreso      : number | null;
    tipoEgreso          : string | null;
    origen              : number | null;
    destino             : number | null;
    codCliente          : number | null;
    codCabDespacho      : string | null;
    tipoTransferencia   : string | null;
}

export interface InvMovCabDocProveedorTotalesInterface {
    valIce   : number;
    subtotal : number;
    valIrbpnr: number;
    valorIva : number;
    total    : number;
}

export interface LibMovBodegaValidsInterface {
    numInvocAntSecCabMov: number;
    numInvocAntSecCabAsiento: number;
    realizarTomaInventario: string;
}