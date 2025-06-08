import { InvDetDevolucionProcesoInterface } from './invDevolucionDet.interface';

export interface InvCabDevolucionProcesoInterface {
    codEmpresa       : number; 
    codCabTransaccion: string; 
    codProveedor     : number; 
    codDocSustento   : string | null; 
    fecDevolucion    : Date; 
    valorMovimiento  : number;
    numDocSustento   : string;
    descripcion      : string; 
    estado           : string;
    codDocNc         : string | null; 
    codSucursal     ?: number;
}

export interface InvCabDevolucionClavesInterface {
    codEmpresa      : number; 
    codCabDevolucion: string;
}