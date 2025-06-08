export interface ConEstCuentasContablesGetAllInterface {
    codEmpresa               : number;
    estadoMayorizacion       : string;
    desde                    : string; 
    hasta                    : string; 
    ctaDesde                 : string;
    ctaHasta                 : string;
    codUsuario               : number;
    flagAnulados             : string;
}

export interface ConEstCuentasClavesInterface {
    codEmpresa               : number;
    codUsuario               : number;
    secDetTransaccion        : number;
}
