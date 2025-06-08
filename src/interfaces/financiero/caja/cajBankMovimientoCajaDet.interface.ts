
export interface CajBankMoviminetoCajaDetProcesoInterface {
    codEmpresa         : number;
    secMovimientosCaja : number;
    secMovimientoCaja  : number;
    codTipoPago        : number;
	valPago            : string;
    codBanco           : number;
    nroCheque          ?: string;		
	nroCuentaBancaria  ?: string;
    estMovimiento	   ?: string;
	codMovBancos       ?: string;		
}