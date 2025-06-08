export interface CumCiudadGetAllInterface {
    campoBusqueda     : string;
    estado            : string;
    order             : string;
    orderBy           : string;
    limit             : number;
    offset            : number;
}

export interface CumCiudadProcesoInterface {
    codCiudad               ?: number;
    nombre                  : string;
    motivo                  : string;
    valorRiesgo             : number;
    codPaisErp              : number;
    codProvinciaErp         : number;
    codigo                  : string;
    estado                  : string;    
}