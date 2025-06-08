export interface CxpRetMovDocProveedorInterface {
    codEmpresa        : number;
    codMovimiento     : number;
    codSecRetencion   : number;
    numAutorizacionRet: string;
    nroSerieRetencion : string;
    codRetencion      : number;
    valorBase         : number;
    porcentaje        : number;
    valor             : number;    
}

export interface CxpRetMovCondicionesInterface {
    codEmpresa        : number;
    codMovimiento     : number;
    codSecRetencion   : number;
}