export interface FidConsBeneDatosEconomicosProcesoInterface {
    codEmpresa          : number;
    codPersona          : number;
    tipoDatoEconomico   : string;
    sueldoFijo          : number;
    otrosIngresos       : number;
    ingMesConyuge       : number;
    totalActivos        : number;
    totalPasivos        : number;
    patrimonio          : number;
    gastosFamiliares    : number;
}

export interface FidConsBeneDatosEconomicosGetByCodsInterface {
    codEmpresa          : number;
    codPersona          : number;
    tipoDatoEconomico   : string;
}