import { BanMovBancariaProcesoDetInterface } from "./banMovBancariosDet.interface";

export interface BanMovBancariasGetAllAvanzadaInterface {
    codEmpresa              : number;
    codMovBancos            : number | string;
    tipMovimiento           : string;
    codTipoMov              : number | string;
    codMaestroBancos        : number | string;
    fechaDesde              : string;
    fechaHasta              : string;
    codPersona              : number | string;
    estMovimiento           : string;
    nroActual               : number | string;
    numDocumento            : string;
    descripcionMovimiento   : string;
    codCabTransaccion       : number | string;
    codCentroCosto          : number | string;
    order                   : string;
    orderBy                 : string;
    limit                   : number;
    offset                  : number;
}

export interface BanMovBancariasGetAllDepAsiganrInterface {
    codEmpresa              : number;
    campoBusqueda           : string;
    codTipoMov              : number | string;
    codBanco                : number | string;
    tipoBusqueda            : string;
    fecDesde              : string;
    fecHasta              : string;
    order                   : string;
    orderBy                 : string;
    limit                   : number;
    offset                  : number;
}

export interface BanMovBancariaProcesoInterface {
    codEmpresa              : number;
    codMovBancos           ?: string;
    codCabTransaccion       : string | null;
    codTipoMov              : number;
    fecMovimiento           : string;
    codMaestroBancos        : number;
    codRubroBanco           : number;
    codPersona              : number | null;
    codSucursal             : number;
    estMovimiento           : string;
    estConciliacion         : string;
    numPapeletaDeposito     : string | null;
    numComprobanteEgreso    : string | null;
    valorMovimiento         : number;
    descripcionMovimiento   : string;
    codDepartamento        ?: number;
    codCabTransaccionAnu    : string | null;
    secDetalleBancos       ?: number;
    codCuenta               : number | null;
    nomBeneficiario         : string | null;
    fechaEntregaCheque      : string | null;
    codAnticipo             : number | null;
    nroCuentaBancaria       : string | null;
    codBanco                : number | null;
    codBeneficiario         : number | null;
    codMoneda               : number | null;
    tipoBeneficiario        : number | null;
    estVerificado           : string | null;
    estChequeDia            : string | null;
    tipoCheque              : string | null;
    estEfectividad          : string | null;
    estCheque               : string | null;
    nomOtros                : string | null;
    numNota                 : string | null;
    codModulo               : number | null;
    codOpcion               : number | null;
    nroActual               : number | null;
    codAsientoEfectividad   : string | null;
    monto                  ?: number;
    montoh                 ?: number;
}

export interface BanMovBancariaActualizaInterface {
    codMovBancos            ?: string;
    codMaestroBancos        : number;
    codTipoMov              : number;
    nroCuentaBancaria       : string;
    codBanco                : number;
    estBeneficiario         : string;
    codBeneficiario         : number;
    nomBeneficiario         : string;
    codMoneda               : number;
    tipoBeneficiario        : number;
    valorMovimiento         : number;
    descripcionMovimiento   : string;
    estVerificado           : string;
    estChequeDia            : string;
    codRubroBanco           : number;
    codSucursal             : number;
    estMovimiento           : string;
    asientoAsignacionAnu    : string;
}

export interface BanMovBancariasIngresarInterface {
    cabeceraMov             : BanMovBancariaProcesoInterface
    arrObjIngDetMovBan      : BanMovBancariaProcesoDetInterface[]
}

export interface BanMovBancariasClavesCabInterface {
    codEmpresa      : number;
    codMovBancos    : string;
}

export interface BanMovBancariasAnularInterface {
    codEmpresa              : number;
    codCabTransaccion       : string;
    codUsuarioAnu           : number;
}

export interface BanMovBancarioCabDatosAdicInterface {
	codEmpresa : number;
	codProveedor : number;
    codAnticipo  : number;
	fecEmision : Date;
	codSucursal: number;	
}

export interface BanMovBancariosEstadoCuentaInterface {
    codEmpresa               : number;
    codBanco                 : number | string;
    nroCuenta                : string;
    codTipoMov               : number | string;
    fecDesde                 : string;
    fecHasta                 : string;
}

export interface BanMovBancarioCabCondicionesInterface {
    codEmpresa               : number;
    codBanco                 : number;
    nroCuenta                : string;
    tipoMov                  : string;
    fecha                    : string;
} 

export interface BanMovBancarioCabIdentificarInterface {
   codSucursal        : number;
   codDepartamento    : number;
   codCobrador        : number;
   codCaja            : number;
   tipoBeneficiario   : number;
   fecAsignacion      : string;
   concepto           : string;
   codBeneficiario    : number;
   nombreBeneficiario : string;
   codCuentaOtros  : number;
   generarAnticipo : number;
   valorMovimiento : number;
} 

export interface BanMovBancarioCabAsientoDepositoInterface {
    codEmpresa       : number;
    codSucursal      : number;
    valorMovimiento  : number;
    codTipoMov       : number;
    codDepartamento  : number;
    fecAsignacion    : string;
    glosa            : string;
    codCuenta        : number;
    beneficiario     : string;
}

export interface BanMovBancarioCabAsientoDepositoDetInterface {
    codCuenta      : number;
    codCentroCosto : number;
    estDeducible   : number;
    monto          : number;
    montoh         : number;
} 

export interface BanMovBancarioCabFormaPagoInterface {
    codCuenta           : number;
    codBanco            : number;
    codMaestroBancos    : number;
    numPapeletaDeposito : string;
} 

export interface BanMovBancarioCabProcesoAnticipoInterface {
    codEmpresa           : number;
	codMaestroBancos     : number;
	codTipoMov           : number;	
	fecMovimiento        : string;	
	nroCuentaBancaria    : string;
	codBanco             : number;
	codBeneficiario      : number;
	codMoneda            : number;
	tipoBeneficiario     : number;
	valorMovimiento      : number;
	descripcionMovimiento: string;
	codCabTransaccion    : string | null;
	estVerificado        : string;
	codRubroBanco        : number;
	estChequeDia         : string;
	codSucursal          : number;
	estMovimiento        : string;
	numComprobanteEgreso : string | null;
	tipoCheque           : string;
	estEfectividad       : string;
	estConciliacion      : string;
	estCheque            : string;
	numNota              : string;	
	codModulo            : number;
	codOpcion            : number | null;
}

export interface BanMovBancarioCabDatosAdicAnticipoInterface {
	codEmpresa : number;
	codCabTransaccion : number  | string;
    codSucursal: number;
    codCliente : number;
    codVendedor: number;
    fecEmision : string;
    serieFact  : string;
    numFactura : string;	
}