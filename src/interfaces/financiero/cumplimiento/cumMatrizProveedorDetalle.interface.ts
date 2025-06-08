
export interface CumMatrizProveedorDetalleProcesoInterface {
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

export interface CumMatrizProveedorDetalleUpdateCondInterface {
    codMatriz  : number;
    codSeccion : number;
    secDetalle : number;
}