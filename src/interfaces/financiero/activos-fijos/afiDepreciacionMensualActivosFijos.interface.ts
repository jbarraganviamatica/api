export interface AfiDepreciacionMensualActivosFijosGetAllInterface {
    codEmpresa           : number;
    codGrupoActivo       : number | string;
    fecDesde             : string;
    fecHasta             : string;
    depreciacionPosterior: string
    estado               : string;
    orderBy              : string;
    order                : string;
    limit                : number;
    offset               : number;
}

export interface AfiDepreciacionMensualActivosFijosInterface {
    codEmpresa                : number;
    arrObjActivoFijo          : AfiDepreciacionMensualActivosFijosObjInterface[];
}

export interface AfiDepreciacionMensualActivosFijosObjInterface {
    codActivoFijo           : number;
    depAcumuladaPosterior   : number;
    valorResidualPosterior   : number;
}

export interface AfiDepreciacionMensualGetCalculoInterface {
    codEmpresa           : number;
    valorActivo          : number,
    fecAdquisicion       : string;
    fecUltimaDepreciacion: string;
    porcDepreciacion     : number;
}