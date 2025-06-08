
export interface CxpAbonoCuotaProcesoInterface {
    codEmpresa        : number;
    secAbono          : number;
    secCuota          : number;
    codMovimiento     : number;
    valorCuota        : number;
    abono             : number;
    saldo             : number;
    codCabTransaccion : string | null;
    estTipoPago       : string;
    codPaisPago       : number;
    codFormaPago       : number;
    dobleTributacion   : string;
    pagoSujRetencion   : string;
    secMovPago         : number;
    fecPago            : string;

}

export interface CxpAbonoCuotaCondicionesInterface {
    codEmpresa        : number;
    secAbono          : number;
    secCuota          : number;
    codMovimiento     : number;
}
