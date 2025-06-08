export interface CxcControlDepositoProcesoInterface {
    codEmpresa       : number;
	codCabCancelacion: string;
	codDetCancelacion: number;
	codFormaPago     : number;
    codDocumento     : string | null;
    codBanco         : number | null;
	fecDocumento     : string;
	codCliente       : number;
	monto            : number;
	codCobrador      : number;
	estDeposito      : string;	
	estConfirmacion  : string; 
	codCuenta        : number;
	codCaja          : number;
}

export interface CxcControlDepositoDatosAdicInterface {
	codCliente : number;
	codCobrador: number;
	codCaja	   : number;
}

export interface CxcControlDepositoUpdateTarjetaCreditoInterface {
    codDocumento     : string | null;
    codBanco         : number | null;
}

export interface CxcControlDepositoClavesInterface {
	codEmpresa       : number;
	codCabCancelacion: string;
	codDetCancelacion: number;
}

export interface CxcControlDepositoDepGeneralInterface {
	codBancoDeposito: number;
	numeroDeposito  : string;
	fechaDeposito   : string;
	estDeposito	    : string;
	estConfirmacion : string;
}