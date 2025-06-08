export interface ConAsientoContableDetGetAllInterface {
	codEmpresa       : number;
    codCabTransaccion: string;
    order            : string;
    orderBy          : string;
    limit            : number;
    offset           : number;
}

export interface ConAsientoContableDetProcesoInterface {
    codEmpresa	        ?: number;
	codCabTransaccion   ?: string;
	secDetTransaccion   ?: number;
	codCuenta            : number;
	valMonedaLocalDebito : number;
	valMonedaLocalCredito: number;
	txtDetalle           : string | null;
	codCentroCosto       : number | null;
	estDeducible         : number | null;
}

export interface ConAsientoContableDetUpdateTxtDetalleInterface {
	codEmpresa	        : number;
	codCabTransaccion   : string,
	txtDetalleAnt       : string,
	txtDetalle          : string
}

export interface ConAsientoContableDetCuentaCondInterface {
	codEmpresa	        : number;
	codCabTransaccion   : string,
	codCuenta            : number,
}