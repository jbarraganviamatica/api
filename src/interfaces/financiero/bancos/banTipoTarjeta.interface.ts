export interface BanTipoTarjetaGetAllInterface {
    codEmpresa        : number;
    busqueda          : string;
    estado            : string;
    orderBy           : string;
    order             : string;
    limit             : number;
    offset            : number;
}

export interface BanTipoTarjetaIngresarInterface {
    codEmpresa      : number;
    codTipoTarjeta  : number;
    nomTipoTarjeta  : string;
    codCuenta       : number;
    estado          : string;
}