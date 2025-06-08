export interface BanChequeraProcesoInterface {
    codEmpresa              ?: number;
    codMaestroBancos        ?: number;
    codChequera             ?: number;
    nroSerieInicial          : number;
    nroSerieFinal            : number;
    nroActual                : number;
    estadoCheque             : string;
}

export interface BanChequeraClavesInterface {
    codEmpresa               : number;
    codMaestroBancos         : number;
    codChequera              : number;
} 

export interface BanChequeraClavesCtaBancInterface {
    codEmpresa       : number;
    codMaestroBancos : number;
    codChequera      : number;
    nroCuentaBancaria: number;
}