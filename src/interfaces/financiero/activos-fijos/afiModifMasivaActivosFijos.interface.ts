export interface AfiModifMasivaActivosFijosGetAllInterface {
    codEmpresa           : number;
    codActivoFijo        : number | string;
    codGrupoActivo       : number | string;
    descripcion          : string;
    numFactura           : string
    codTipoActivo        : number | string;
    fechaAdquisicion     : string;
    orderBy              : string;
    order                : string;
    limit                : number;
    offset               : number;
}

export interface AfiModifMasivaActivosFijosActMasivaInterface {
    codEmpresa                  : number;
    serie                       : string;
    codigoAlterno               : string;
    estado                      : string;
    arrObjActivoFijo            : number[];
    arrObjIngCaracteristicaDato : AfiModifMasivaActivosFijosCaracteristicaDatoInterface[];
    arrObjElimCaracteristicaDato: number[];
}

export interface AfiModifMasivaActivosFijosActResponsableInterface {
    codEmpresa          : number;
    codArea             : number;
    codDepartamento     : number;
    codUsuario          : number;
    arrObjActActivoFijo : number[];
}

export interface AfiModifMasivaActivosFijosCaracteristicaDatoInterface {
    codCaracteristica : number;
    dato              : string;
}