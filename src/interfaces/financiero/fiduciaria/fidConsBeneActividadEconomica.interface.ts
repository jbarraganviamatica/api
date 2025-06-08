export interface FidConsBeneAtividadEconomicaProcesoInterface {
    codEmpresa          : number;
    codPersona          : number;
    tipoActividadEconomica : string;
    situacionLaboral    : string,
    actEconomicaEmpresa : string;
    actEconomicaNegocio : string;
    codigoActividadUaf  : string;
}

export interface FidConsBeneAtividadEconomicaGetByCodsInterface {
    codEmpresa          : number;
    codPersona          : number;
    tipoActividadEconomica : string;
}