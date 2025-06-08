import { AfiModifMasivaActivosFijosCaracteristicaDatoInterface } from "./afiModifMasivaActivosFijos.interface";

export interface AfiActivoFijoGetAllInterface {
    codEmpresa        : number;
    campoBusqueda     : string;
    codTipoActivoFijo : number | string;
    codGrupoActivo    : number | string;
    valorResidual     : string;
    estado            : string;
    orderBy           : string;
    order             : string;
    limit             : number;
    offset            : number;
}

export interface AfiActivoFijoProcesoInterface {
    codEmpresa                ?: number;
    codigo                    : string;
    fechaAdq                  : Date;
    fechaUltDepreciacion      : Date;
    codGrupoActivo            : number;
    factura                   : string;
    codCuentaDepreciacion     : number;
    codCuentaGasto            : number;
    valorActivo               : number;
    valorResidual             : number;
    valorDepRev               : number;
    valorDepMensual           : number;
    valorDepMensualAdq        ?: number;
    cantActivos               : number;
    anioVidaUtil              : number;
    porcDepreciacion          : number;
    codProveedor              : number;
    codMarca                  : number;
    serie                     : string;
    codDepartamento           : number;
    estActivoFijo             : string
    codSucursal              : number;
    codModelo                 : number;
    codResponsable            : number;
    codUsoActivo              : number;
    descripcion               : string;
    valorDebaja               ?: number;
    codUsuarioPermiso         ?: number;
    codArea                   ?: number;
    codDetFactura            ?: number;
    arrObjIngCaracteristicaDato ?: AfiModifMasivaActivosFijosCaracteristicaDatoInterface[];
}

export interface AfiActivoFijoDardebajaInterface {
    arrObjIngActivoFijo : number[];
}

export interface AfiActivoFijoCabDepreciacionInterface {
    codEmpresa           ?: number;
    fechaAdq              : Date;
    totalDepreciacion     : number;
}

export interface AfiActivoFijoUpdateInterface {
    codigo                    : string;
    codMarca                  : number;
    serie                     : string;
    codDepartamento           : number;
    estActivoFijo             : string
    codSucursal              : number;
    codModelo                 : number;
    codResponsable            : number;
    codUsoActivo              : number;
    descripcion               : string;
    arrActCaracteristicaDato ?: AfiModifMasivaActivosFijosCaracteristicaDatoInterface[];
}