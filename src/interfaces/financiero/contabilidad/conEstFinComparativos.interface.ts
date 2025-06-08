export interface ConEstFinComparativosGetAllInterface {
    log                       : string;
    codEmpresa                : number;
    periodoDesde              : number;
    periodoHasta              : number;
    mesDesde                  : number;
    mesHasta                  : number;
    estFinanciero             : string;
    estMovimiento             : string;
    paramUsuario              : string;
    paramBalance              : string;
    paramChkMostrarCierre     : string;
    chkAcumulado              : string;
    codSucursal               : number;
    numNivel                  : number;
    tipoBalance               : string;
}

export interface CabeceraInterface {
    nomLibro    : string;
    nomEmpresa  : string;
    tipoEstado  : string;
    rango       : string;
    anio        : string;
}

export interface ConEstFinComparativosRequest {
    nro_cuenta_larga    : string;
    nom_cuenta          : string;
    saldo_ene           : number;
    saldo_feb           : number;
    saldo_mar           : number;
    saldo_abr           : number;
    saldo_may           : number;
    saldo_jun           : number;
    saldo_jul           : number;
    saldo_ago           : number;
    saldo_sep           : number;
    saldo_oct           : number;
    saldo_nov           : number;
    saldo_dic           : number;
    saldo2_ant          : number;
    saldo2_ene          : number;
    saldo2_feb          : number;
    saldo2_mar          : number;
    saldo2_abr          : number;
    saldo2_may          : number;
    saldo2_jun          : number;
    saldo2_jul          : number;
    saldo2_ago          : number;
    saldo2_sep          : number;
    saldo2_oct          : number;
    saldo2_nov          : number;
    saldo2_dic          : number;
}
export interface GenerateXlsKeys{
    title  :string,
    column :string,
    style  ?: StyleXLS
}

export interface GenerateXlsValues{
    value   : number | string,
    column  :string,
    style  ?: StyleXLS
}

export interface StyleXLS{
    alignment   : PositionI,
    font        : FontI,
    fill        : FillI
}
export interface PositionI{
    horizontal ?: "left" | "center"
}

export interface FontI{
    color      : string,
    size       : number,
    bold       : boolean,
    italics    : boolean,
    underline  : boolean
}

export interface FillI{
    type        : string,
    patternType : string,
    fgColor     : string
}