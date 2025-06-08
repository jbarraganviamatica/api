export interface CxpAuxiliarProveedoresGetAllInterface {
    codEmpresa        : number;
    codProveedor      : number | string;
    fecDesde          : string;
    fecHasta          : string;
    porFecha          : string;
    order             : string;
    orderBy           : string;
    limit             : number;
    offset            : number;
}
