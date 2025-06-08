import { ConTipoMovimientoEnum } from "../../../enum/conTipoMovimientoEnum";
import { BanConciliacionDetGetAllInterface } from "./banConciliacionBancariaDet";

export interface BanConciliacionCabGetAllInterface {
    codEmpresa        : number;
    campoBusqueda     : string;
    codMaestroBancos  : number | string;
    fechaConciAnt     : string;
    estConciliacion   : string;
    fecCorte          : string;
    order             : string;
    orderBy           : string;
    limit             : number;
    offset            : number;
}

export interface BanConciliacionCabProcesoInterface {
    codEmpresa          : number;
    codMaestroBancos    : number;
    fecCorte            : string;
    saldoLibros         : number;
    saldoBancos         : number;
    fecEmision          : string;
    notas               : string;
    codCabConciliacion  : number; 
}

export interface BanConciliacionIngInterface {
    cabecera               : BanConciliacionCabProcesoInterface,
    arrObjIngDetMovCheck   : BanConciliacionDetGetAllInterface[]
}

export interface BanConciliacionActInterface {
    cabecera               : BanConciliacionCabProcesoInterface,
    arrObjIngDetMovCheck   : BanConciliacionDetGetAllInterface[],
    arrObjElimDetMovCheck  : number[]
}

export interface BanConciliacionClavesInterface {
    codEmpresa          : number;
    codCabConciliacion  : number;
}

export interface ChequeGiradoNoCobradoInterface {
    codEmpresa          : number;
    codBanco            : number;
    nroCuentaBancaria   : string;
    estCheque           : string;
    codTipoMov          : ConTipoMovimientoEnum.Cheque;
    estConciliacion     : string;
    fecMovimiento       : string;
}