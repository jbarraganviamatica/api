
export interface CxcDocCobrarProcesoInterface {
    codEmpresa             : number;
	codTipoMov             : number; 
    codCabFactura          : string | null;
	codCliente             : number;
	observacion            : string;
	codVendedor            : number | null;
	valorIni               : number;			
	valorIva               : number;
	total                  : number;
	abono                  : number;
	saldo                  : number;
    numIngreso             : string | null;
	motivo                 : number;
    fecDocumento           : string;
	estDocCobrar           : string;
	codCabTransaccion      : string | null;
	estPago 		       : string;
	fecVencimiento         : string | null;
	codSucursal            : number;
	estIva 				   : string;
	porcIva 			   : number;
	puntoEmision           : string | null;
	puntoVenta 		       : string | null;
	numSecuencia           : string | null;
	codCabTransaccionAnu  ?: string;
	codCabTransaccionAnuNd?: string;
	secMovimientoBancario ?: number;
}

export interface CxcDocCobrarChequeInterface {
	codEmpresa       	 : number;
	codTipoMov       	 : number;
	secMovimientoBancario: number;
    codCliente       	 : number;
	observacion      	 : string;
	codVendedor      	 : number | null;
	valorIni         	 : number;			
	total            	 : number;
	abono            	 : number;
	saldo            	 : number;
    numIngreso       	 : string;
	motivo           	 : number;
    fecDocumento     	 : string;
	estDocCobrar     	 : string;
	codBanco 		 	 : number;
	numDocumento     	 : string;
	codCabTransaccion	 : string | null;
	estPago       	     : string;
	fecVencimiento   	 : string | null;
	codSucursal      	 : number;
}

export interface CxcDocCobrarNotaCreditoInterface {
	abono		 : number;
	saldo		 : number;
	estDocCobrar?: string;
	estPago     ?: string;
}
