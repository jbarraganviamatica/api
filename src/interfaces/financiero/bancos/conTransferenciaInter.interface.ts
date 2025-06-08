export interface ConTransferenciaInterGetAllInterface {
    codEmpresa              : number;
    campoBusqueda           : string;
    codBancoDeb             : number | string ;
    codBancoCre             : number | string ;
    fechaDesde              : string;
    fechaHasta              : string;
    order                   : string;
    orderBy                 : string;
    limit                   : number;
    offset                  : number;
}

export interface ConTransferenciaInterProcesoInterface {
    codEmpresa              : number;
    codDepartamento         : number;
    codBancoDeb             : number;
    nomBancoDeb             : string;
    codMaestroBancoDeb      : number;
    cuentaDeb               : string;
    codBancoCre             : number;
    nomBancoCre             : string;
    codMaestroBancoCre      : number;
    cuentaCre               : string;
    fechaTransferencia      : string;
    monto                   : number;
    descripcion             : string;
    codSucursal            ?: number;
    codCuenta              ?: number;
    codMovNd               ?: number;
    codMovNc               ?: number;
}

export interface ConAsientoContableTransferenciaInterInterface {
    tipoMovimiento      ?: string;
    codMotivoMov        ?: number;
    codDepartamento     : number;

}

export interface ConTransferenciaInterDatosAdicInterface {
    codCuenta            : string;
    codBanco             : number;
    nomBanco             : string;
    codMaestroBanco      : number;
    codTipoMov           : number;
    numComprobanteEgreso : number;
   
}