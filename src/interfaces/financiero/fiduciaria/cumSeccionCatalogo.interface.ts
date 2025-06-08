export interface CumSeccionCatalogoProcesoInterface {
    codSeccion          : number;
    tipoCatalogo        : string;
    codCatalogo         : number;
    orden               : number;
    ponderacion         : number;
    estado              : string;
    etiqueta            : string;
}

export interface CumSeccionCatalogoInsertInterface {
    codSeccion              : number;
    arrObjIngSeccionCatalogo   : CumSeccionCatalogoProcesoInterface []
}

export interface CumSeccionCatalogoUpdateInterface {
    arrObjIngSeccionCatalogo   : CumSeccionCatalogoProcesoInterface [];
    arrObjActSeccionCatalogo   : CumSeccionCatalogoArrUpdateInterface [];
    arrObjEliSeccionCatalogo   : number [];
}

export type CumSeccionCatalogoArrUpdateInterface = CumSeccionCatalogoProcesoInterface & { secSeccionCatalogo: number}

