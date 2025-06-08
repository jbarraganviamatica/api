
export interface AfiDepreciacionCabProcesoInterface {
    codEmpresa                ?: number;
    codCabTransaccion         ?: string;
    fechaDepreciacion          : Date;
    totalDepreciacion          : number;
    estado                     : string;
    fecAnulacion               : Date;
}

export interface AfiDepreciacionCabActInterface {
    estado                     : string;
    fecAnulacion               : Date;
}


export interface AfiDepreciacionCabGetAllInterface {
    codEmpresa          : number;
    campoBusqueda       : string;
    codGrupoActivo      : number | string;
    fecDesde            : string;
    fecHasta            : string;
    estado              : string;
    fecUltDepreciacion  : string;
    orderBy             : string;
    order               : string;
    limit               : number;
    offset              : number;
}