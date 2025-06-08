import { ConAsientoPlantillaDetProcesoInterface } from "./conAsientoPlantillaDet.interface";

export interface ConAsientoPlantillaGetAllInterface {
    codEmpresa       : number;
    campoBusqueda    : string;
    estPlantilla     : string;
    order            : string;
    orderBy          : string;
    limit            : number;
    offset           : number;
}

export interface ConAsientoPlantillaGetAllSinPaginacionInterface {
    codEmpresa       : number;
    campoBusqueda    : string;
    estPlantilla     : string;
}

export interface ConAsientoPlantillaCabProcesoInterface {
    codEmpresa              : number;
    codTipoMov              : number;
    glosa                   : string;
    descripcionPantilla     : string;
    codMoneda               : number;
    codSucursal             : number;
    estMayorizacion     ?   : string;
    totMonedaLocalDebito    : number;
    totMonedaLocalCredito   : number;
    nomPlantilla            : string;
    estPlantilla            : string;    
    codUsuarioIng           : number;
    codCabPlantilla       ? : string;
}

export interface ConAsientoPlantillaIngresarInterface {
    datosInformativos       : ConAsientoPlantillaCabProcesoInterface;
    arrObjIngDetPlantilla   : ConAsientoPlantillaDetProcesoInterface[];
}

export interface ConAsientoPlantillaActualizarInterface {
    datosInformativos       : ConAsientoPlantillaCabProcesoInterface;
    arrObjIngDetPlantilla   : ConAsientoPlantillaDetProcesoInterface[];
    arrObjActDetPlantilla   : ConAsientoPlantillaDetProcesoInterface[];
    arrElimDetPlantilla     : number[];
}

export interface ConAsientoPlantillaCabClavesInterface {
    codEmpresa              : number;
    codCabPlantilla         : number;
}