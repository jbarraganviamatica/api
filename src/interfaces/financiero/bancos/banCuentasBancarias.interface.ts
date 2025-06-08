import { BanChequeraProcesoInterface } from "./banChequera.interface";

export interface BanCtasBancariasGetAllInterface {
    codEmpresa              : number;
    campoBusqueda           : string;
    codBanco                : number | string;
    tipoCuenta              : string;
    estadoMaestroBan       ?: string;
    order                   : string;
    orderBy                 : string;
    limit                   : number;
    offset                  : number;
}

export interface BanCtasBancariasProcesoInterface {
    codEmpresa             ?: number;
    codMaestroBancos       ?: number;
    codChequera            ?: number;
    codBanco                : number;
    localidadCuenta         : string;
    tipoCuenta              : string;
    codCuenta               : number;
    nroCuentaBancaria       : number;
    fecApertura             : string;
    nroSerieInicial         : number;
    nroSerieFinal           : number;
    nroActual               : number;
    estadoCheque            : string; 
}

export interface BanCtasBancariasPagoProveedorInterface {
    saldoNotaCredito: number;
    cantNotaCredito : number;
    saldoNotaDebito : number;
    cantNotaDebito  : number;
    saldoDeposito   : number;
    cantDeposito    : number;
}

export interface BanCtasBancariasIngresarInterface {
    cabecera                : BanCtasBancariasProcesoInterface;
    chequera                : BanChequeraProcesoInterface;
}

export interface BanCtasBancariasActualizarInterface {
    cabecera                : BanCtasBancariasProcesoInterface;
    chequera             : BanChequeraProcesoInterface;
}
export interface BanCtasBancariasClavesInterface {
    codEmpresa              : number;
    codMaestroBancos        : number;
}

export interface BanDetalleChequeraProcesoInterface {
    codEmpresa              ?: number;
    codMaestroBancos        ?: number;
}