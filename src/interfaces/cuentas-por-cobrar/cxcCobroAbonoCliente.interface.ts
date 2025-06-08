
export interface CxcCobroAbonoCabInterface {
    codSucursal       : number;
    codEmpresa        : number;
    codDepartamento   ?: number;
    codCliente        : number;
    descripcion       : string;
    codCobrador       ?: number;
    codCaja           ?: number;
    fecEmision        : Date;
    total             : number;
    codCabTransaccion : string;
    codCabFactura     : string; 
    serieFact         : string;
    numFactura        : string;
    codVendedor       : number;
}
