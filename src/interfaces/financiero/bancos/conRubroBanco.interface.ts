export interface ConRubroBancoGetAllInterface {
    codEmpresa              : number;
    campoBusqueda           : string;
    estado                  : string;
    order                   : string;
    orderBy                 : string;
    limit                   : number;
    offset                  : number;
}

export interface ConRubroBancoProcesoInterface {
    codEmpresa             ?: number;
    codRubroBanco          ?: number;
    nomRubroBanco           : string;
    tipoRubroBanco          : string;
    codCuenta               : number;
    estado                  : string;
}