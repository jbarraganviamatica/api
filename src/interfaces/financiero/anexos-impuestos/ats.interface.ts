export interface AneImpAtsQueryInterface {
    relacionesTabla : string;
    condiciones     : string;
}
export interface AneImpAtsComprasGetAllInterface {
    codEmpresa      : number;
    campoBusqueda   : string;
    fecDesde        : string;
    fecHasta        : string;
    order           : string;
    orderBy         : string;
    limit           : number;
    offset          : number;
}

export interface AneImpAtsComprasUpdateProcesoInterface {
    numAutorizacion         : string;
    serie1Mov               : string;
    serie2Mov               : string;
    numMovimiento           : string;
    codTipoSustento         : number;
    fecDocumento            : string;
    fecVencimiento          : string;
    codTipoComprobante      : number;
    concepto                : string;
}

export interface CabeceraStyleAtsInterface {
    nomLibro        : string;
    empresaCab      : string;
    nomEmpresa      : string;
    moduloCab       : string;
    nomModulo       : string;
    opcionCab       : string;
    nomOpcion       : string;
}

export interface BodyReporteComprasAtsInterface {
    codMov              : number;
    ciRuc               : number;
    tipoComprobante     : string;
    fecRegistro         : string;
    establecimiento     : string;
    puntoEmision        : string;
    secuencial          : string;
    fecEmision          : string;
    autorizacion        : string;
    baseNoGraIva        : number;
    baseImponible       : number;
    montoIva            : number;
    montoIce            : number;
    valorRetBienes      : number;
    valorRetServicios   : number;
    valRetServ100       : number;
}