
export interface SriImpuestoRentaGetAllInterface {
    periodo           : number | string;
    orderBy           : string;
    order             : string;
    limit             : number;
    offset            : number;
}

export interface SriImpuestoRentaIngresarInterface {
    periodo                 ?: number;
    fraccionDesde           : string;
    fraccionHasta           : string;
    retencionFraccionBasica : string;
    retencionExcedente      : number;
}
