import { AfiGrupoCaracteristicaIngresarInterface } from "./afiGrupoCaracteristica.interface";

export interface AfiGrupoActivoGetAllInterface {
    codEmpresa        : number;
    busqueda          : string;
    orderBy           : string;
    order             : string;
    limit             : number;
    offset            : number;
}

export interface AfiGrupoActivoProcesoInterface {
    codEmpresa            ?: number;
    nomGrupoActivo        : string;
    codTipoActivo         : number;
    abreviacion           : string;
    codTipoDepreciacion   : number;
    codCuentaGasto        : number;
    codCuentaDepreciacion : number;
    codCuentaDadodebaja   : number;
    descripcion           : string;
    anioVidaUtil          : number;
    porcDepreciacion      : number;
    estGrupoActivo        : string;
}

export interface AfiGrupoActivoIngresarInterface {
    codEmpresa            : number;
    nomGrupoActivo        : string;
    codTipoActivo         : number;
    abreviacion           : string;
    codCuentaGasto        : number;
    codCuentaDepreciacion : number;
    codCuentaDadodebaja   : number;
    descripcion           : string;
    anioVidaUtil          : number;
    porcDepreciacion      : number;
    estGrupoActivo        : string;
    codTipoDepreciacion   : number;
    arrObjIngGrupoCaracteristica  ?: AfiGrupoCaracteristicaIngresarInterface[]
}

export interface AfiGrupoActivoActualizarInterface {
    codGrupoActivo        : number;
    nomGrupoActivo        : string;
    codTipoActivo         : number;
    abreviacion           : string;
    codCuentaGasto        : number;
    codCuentaDepreciacion : number;
    codCuentaDadodebaja   : number;
    descripcion           : string;
    codTipoDepreciacion   : number;
    anioVidaUtil          : number;
    porcDepreciacion      : number;
    estGrupoActivo        : string;
    arrObjIngGrupoCaracteristica  : AfiGrupoCaracteristicaIngresarInterface[]
    arrElimCodSecuenciaCont    : []
}