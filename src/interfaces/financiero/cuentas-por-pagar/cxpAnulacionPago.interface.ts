
export interface CxpAnulacionPagoGetAllInterface {
    codEmpresa          : number;
    campoBusqueda       : string;
    tipoBeneficiario    : number | string;
    codBeneficiario     : number | string;
    tipoFecha           : string;
    fecDesde            : string;
    fecHasta            : string;
    order               : string;
    orderBy             : string;
    limit               : number;
    offset              : number;
}

export interface CxpAnulacionPagoGetAllAnuladosInterface {
    codEmpresa          : number;
    tipoBeneficiario    : number | string;
    codBeneficiario     : number | string;
    fecDesde            : string;
    fecHasta            : string;
    order               : string;
    orderBy             : string;
    limit               : number;
    offset              : number;
}

export interface CxpAnulacionPagoCondicionesInterface {
    codEmpresa          : number;
    secCuota            : number;
    secAbono            : number;
    codMovimiento       : number;
    codCabTransaccion   : string;
    valorAbono          : number;
    codUsuario          : number;
    fecAsiento          : string;
}

export interface CxpAnulacionPagoProcesoInterface {
    codEmpresa      : number
    codMovimiento   : number
    secCuota        : number
    secAbono        : number
    codCabTransaccion: string
    valorAbono      : number
}