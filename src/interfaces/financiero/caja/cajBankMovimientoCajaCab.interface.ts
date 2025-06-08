export interface CajBankMovimientoCajaCabProcesoInterface {
    codEmpresa           : number;
    codCaja              : number;
    codRubro             : number;
	codTipoMov           : number;
    secMovimiento        : number;
    monto                : number;
	detalle              : string;		
	horaMovimiento       ?: string;
    recibiDe	         ?: string;
    beneficiario         : string;
	codBeneficiario      ?: number;
	codMoneda            : number;
	tipoBeneficiario     : number;
	codCabTransaccion    ?: string | null;
	estUsoMovCaja        : string;
	estTipoMov           : string;
    nroVale              ?: string;
    estVale              ?: string;
	codModulo            ?: number;
	codOpcion            ?: number | null;
	fechaApertura      	 ?: string;
}

export interface CajBankMovimientoCajaCabDatosAdicInterface {
	codEmpresa      : number;
	codCaja         : number;
    codRubro        : number;
	codProveedor    : number;
	observacion     : string;
	nroVale    		: string;
	codCabTransaccion  ?: string;
}

export interface CajBankMovimientoCajaCabAutocompleteInterface {
	codEmpresa      : number;
    codRubro        : number;
	campoBusqueda   :string
}

export interface CajBankMovimientoCajaHardDeleteInterface {
	codEmpresa			   : number;
	listaSecMovimientosCaja: string;
}

export interface CajBankMovimientoCajaActualizaInterface {
	estAnulado : string;
	codCabTransaccionAnulado : string;
}