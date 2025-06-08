import { ConAsientoContableDetProcesoInterface } from './conAsientoContableDet.interface';

export interface ConAsientoContableGetAllInterface {
    codEmpresa       : number;
    campoBusqueda    : string;
    codTipoMov       : number;
    fecEmisionDesde  : string;
    fecEmisionHasta  : string;
    codCabTransaccion: string;
    order            : string;
    orderBy          : string;
    limit            : number;
    offset           : number;
}

export interface ConAsientoContableIngresarInterface {
    cabecera        : ConAsientoContableCabProcesoInterface;
    arrObjIngDetalle: ConAsientoContableDetProcesoInterface[];
}

export interface ConAsientoContableActualizarInterface {
    cabecera                : ConAsientoContableCabProcesoInterface;
    arrObjIngDetalle        : ConAsientoContableDetProcesoInterface[];
    arrObjActDetalle        : ConAsientoContableDetProcesoInterface[];
    arrElimSecDetTransaccion: number[];
}

export interface ConAsientoContableCabProcesoInterface {
    codEmpresa           : number;
    codTipoMov           : number;
    codModulo            : number;
    tipoAsientoContable  : string;
    estGrabadoCompleto   : string;
    codMoneda            : number;
    totMonedaLocalDebito : number;
    totMonedaLocalCredito: number;
    codSucursal          : number;
    codDepartamento      : number;
    fecEmision           : string;
    glosa                : string;
    codOpcion            : number;
    codCabTransaccion    : string | null;
    beneficiario         : string | null;
    codUsuarioIng       ?: number;
    codUsuarioAct       ?: number;
    codUsuarioAnu       ?: number;
    estMayorizacion     ?: string;
    secMovimiento       ?: number;
}

export interface ConAsientoContableAnularInterface {
    codEmpresa       : number;
    codCabTransaccion: string;
    codUsuarioAnu    : number;
}

export interface LibAsientoContableIngresarInterface {
    payload                    : ConAsientoContableIngresarInterface;
    SegSucursalParametroModelMS: any;
    ConCabTransaccionModelMS   : any;
    ConDetTransaccionModelMS   : any;
    ConTipoMovimientoModelMS   : any;
}

export interface LibAsientoContableActualizarInterface {
    payload                 : ConAsientoContableActualizarInterface;
    ConCabTransaccionModelMS: any;
    ConDetTransaccionModelMS: any;
}

export interface LibAsientoContableAnularInterface {
    payload                    : ConAsientoContableAnularInterface;
    SegSucursalParametroModelMS: any;
    ConCabTransaccionModelMS   : any;
    ConDetTransaccionModelMS   : any;
    ConTipoMovimientoModelMS   : any;
}

export interface LibAsientoContableMovBodegaInterface {
    realizaAsiento          : boolean;
    codModulo               : number | null;
    codOpcion               : number | null;
    codTipoMov              : number | null;
    codMoneda               : number | null;
    glosa                   : string | null;
    ConCabTransaccionModelMS: any | null;   
    ConDetTransaccionModelMS: any | null;   
    ConTipoMovimientoModelMS: any | null;   
}

export interface ConAsientoContableCabTipoMovInterface {
    codTipoMov: number;
    glosa     : string; 
}

export interface ConAsientoContableCxpAnticipoInterface {
    tipoMovimiento      ?: string;
    codMotivoMov        ?: number;
    codDepartamento     : number;
    realizaAsientoCostos?: string;
}

export interface ConAsientoContableDocProveedorInterface {
    codTipoMov     : number;
    codSucursal    : number;
    codDepartamento: number;   
}