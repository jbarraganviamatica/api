
export interface AfiCaracteristicaDatoIngresarInterface {
    codEmpresa            : number;
    codActivoFijo         : number;
    codCaracteristica     : number;
    dato                  : string;
}

export interface AfiCaracteristicaDatoGetAllInterface {
    codEmpresa            : number;
    listaParams           : string;
}

export interface AfiCaracteristicaDatoCondicionesInterface {
    codEmpresa            : number;
    codActivoFijo         : number;
    codCaracteristica     : number;
}
