export interface ConEstadoCtasContablesGetAllInterface {
    codEmpresa             : number;
    codCuenta              : number | string;
    fecDesde               : string;
    fecHasta               : string;
    codTipoMov             : number | string;
    codSucursal            : number | string;
    mostrarAsientosManuales: number;
}