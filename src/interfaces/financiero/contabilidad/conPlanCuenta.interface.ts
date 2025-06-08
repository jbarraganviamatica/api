import { ConPlanCuentaModel } from '../../../entities/conPlanCuentaModel';
export interface ConPlanCuentaGetAllInterface {
    codEmpresa   : number; 
    campoBusqueda: string;
    estCuenta    : string;
}

export interface ConPlanCuentaInterface {
    codCuenta    : number;
    nomCuenta    : string;
}

export interface ConPlanCuentaProcesoInterface {
    codEmpresa       ?: number;
    codCuenta        ?: number;
    nomCuenta         : string;
    nroCuentaLarga    : string;
    tipCuenta        ?: string;
    tipNivel          : string;
    nivel             : number;
    padre             : number;
    naturalezaCuenta ?: string;
    tipDestinoCuenta ?: string;
    estCuenta        ?: string;
    estReportarSuper ?: string;

}

export interface ConNotaBalanceInterface {
    codEmpresa      ?: number;
    codUsuario      ?: number;
    nroCuentaLarga  : string;
    notaBalance     ?: string;
    saldo           ?: number; 
    fecDesdeBalance ?: string;
    fecHastaBalance ?: string;
}

export interface ConNotaBalanceActInterface {
    codEmpresa      : number;
    codUsuario      : number;
    nroCuentaLarga  : string;
    notaBalance     : string;
    saldo           : number; 
    fecDesdeBalance ?: string;
    fecHastaBalance ?: string;
}
export interface ConNotaCondicionesInterface {
    codEmpresa      : number;
    codUsuario      : number;
    nroCuentaLarga  ?: string;
    fecDesdeBalance ?: string;
    fecHastaBalance ?: string;
}

export interface ConNotasUpdateInterface {
    fecDesdeBalance : string;
    fecHastaBalance : string;
    arrObjIngNotas  : ConNotaBalanceActInterface[]
    arrObjActNotas  : ConNotaBalanceInterface[]
}