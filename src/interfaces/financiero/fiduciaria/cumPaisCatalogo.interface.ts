export interface CumPaisCatalogoProcesoInterface {
    codPais         : number;
    codCatalogo         : number;
    valorRiesgo         : number;
}


export interface CumPaisCatalogoInsertInterface {
    arrObjPaisCatalogo   : ArrObjPaisCatalogoInterface[];
    arrObjEliPaisCatalogo: ArrObjEliPaisCatalogoInterface[]
}

export interface ArrObjPaisCatalogoInterface {
    codPais             : number;
    nombrePais          : string;
    codPaisErp          : number;
    codCatalogo         : number;
    nombreCatalogo      : string;
    codAdicional        : string;
    valorRiesgo         : number;
    abrPais             : string;
    abrNacionalidad     : string;
    estado              : string;
}

export interface ArrObjEliPaisCatalogoInterface {
    codPais             : number;
    codCatalogo         : number;
}

export interface ArrObjAgruparPaisInterface {
    codPais             : number;
    nombrePais          : string;
    abrPais             : string;
    abrNacionalidad     : string;
    valorRiesgo         : number;
    datos               : ArrObjPaisCatalogoInterface[];
}
export interface ArrObjAgruparCatalogoInterface {
    codCatalogo         : number;
    nombreCatalogo      : string;
    datos               : ArrObjPaisCatalogoInterface[];
}

export interface UpdateSegPaisUafInterface {
    nomPais: string;
    codPaisUaf: string;
    codNacionalidadUaf: string;
}