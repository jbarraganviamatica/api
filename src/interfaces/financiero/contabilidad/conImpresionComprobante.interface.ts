export interface ConImpresionComprobanteGetAllInterface {
    codEmpresa       : number;
    campoBusqueda    : string;
    codTipoMov       : number | string;
    codDepartamento  : number | string;
    codSucursal       : number | string;
    fecEmisionDesde  : string;
    fecEmisionHasta  : string;
    order            : string;
    orderBy          : string;
    limit            : number;
    offset           : number;
}