
export interface CumMatrizDetalleProcesoInterface {
    codMatriz       : number;
    codSeccion      : number;
    secDetalle      : number;
    codSeccionCatalogo      : number;
    tipoCatalogo    : string;
    codCatalogo     : number;
    codPais         : number;
    codCiudad       : number;
    codActividad    : number;
    valoracion      : number;
    puntaje         : number;
    ponderacion     : number;
}

export interface CumMatrizDetalleUpdateCondInterface {
    codMatriz  : number;
    codSeccion : number;
    secDetalle : number;
}