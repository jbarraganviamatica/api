export interface CxcCancelacionCabProcesoInterface {
    codEmpresa       : number;
    codCliente       : number;
    codDocCobrar     : string;
    codCobrador      : number;
    cancelo          : number;
    valorEfectivo    : number;
    valorPagar       : number;
    fecCancelacion   : Date;
    estCabCancelacion: string;
    codCabTransaccion: string;
    codSucursal      : number;
    codCaja          : number;
    codRuta         ?: number;
    descripcion     ?: string; 
    codNccSaldofavor?:string;
}

export interface CxcCancelacionCabDatosAdicInterface {
    codSucursal      : number;
    codDocCobrar     : string;
    codCobrador      : number;
    codCaja          : number;
    codNccSaldofavor?:string;
    descripcion ?: string;
}

export interface CxcCancelacionDetDatosAdicInterface {
    codEmpresa       : number;
    codCabCancelacion: string;
    fecDocumento     : string;
    codDocCobrar     : string | null;
    codCabFactura   ?: string;
    total            : number;
}