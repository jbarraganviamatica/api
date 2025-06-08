
export interface AfiConceptosDebajaGetAllInterface {
    codEmpresa        : number;
    campoBusqueda     : string;
    estado            : string;
    orderBy           : string;
    order             : string;
    limit             : number;
    offset            : number;
}

export interface AfiConceptosDebajaIngresarInterface {
    codEmpresa               ?: number;
    nomConceptosDebaja       : string;
    estConceptosDebaja       : string;
    codCuentaGasto           : number;
}
