import { CxpCuotaMovimientoClavesInterface } from "./cxpCuotaMovimiento.interface";

export interface CxpPagoProveedorAprobadoDenegarInterface {
    codEmpresa : number;
    movimientos: CxpCuotaMovimientoClavesInterface[];
}