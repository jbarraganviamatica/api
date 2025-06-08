export interface BanConciliacionDetGetAllInterface {
    codEmpresa          ?: number;
    codCabConciliacion  ?: number;
    codDetConciliacion  ?: number;
    codMovBancos         : number;
}

export interface BanConciliacionDetClavesInterface {
    codEmpresa				: number;
    codCabConciliacion      : number;   
    codDetConciliacion      : number;
}

export interface BanConciliacionDetalleInterface {
    codEmpresa				: number;
    codCabConciliacion      : number;
    codMaestroBancos        : number;
    fecCorte                : string;
    codMovBancos            : number | string;
    codTipoMov              : number | string;
    descripcion             : string;
    order                   : string;
    orderBy                 : string;
    limit                   : number;
    offset                  : number;
}
export interface BanConciliacionDetMovimientosInterface {
    codEmpresa				: number;
    codMaestroBancos        : number;
    fecCorte                : string;
    codMovBancos            : number | string;
    codTipoMov              : number | string;
    descripcion             : string;
    order                   : string;
    orderBy                 : string;
    limit                   : number;
    offset                  : number;
}

export interface BanConciliacionDetQueryInterface {
    camposSelect            : string;
    relacionesTabla         : string;
    condiciones             : string;
}