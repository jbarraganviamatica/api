
export interface CumMatrizClienteInfEconomicaProcesoInterface {
    codMatriz: number;
    periodo: number;
    ingresoRelacionDependencia: number;
    otrosIngresos: number;
    ingresoRelacionDependenciaConyuge: number;
    otrosIngresosConyuge: number;
    gastos: number;
    totalActivos: number;
    totalPasivos: number;
    ratioSolvencia: number;
    capacidadEndeudamiento: number;
    ratioEndeudamiento: number;
    otrosIngresosMayorAIngresos: string;
    otrosIngresosConyugeMayorAIngresos: string;
    patrimonioDeclaradoExcedeProyectado: string;
    gastosMayorIngresos: string;
}