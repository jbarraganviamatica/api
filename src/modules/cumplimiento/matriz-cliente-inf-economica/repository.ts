import { CumMatrizClienteInfEconomicaModel } from "../../../entities/cumMatrizClienteInfEconomicaModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class CumMatrizClienteEconomicaRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getByCodMatriz(
        cnx: EntityManager,
        codMatriz: number,
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_matriz as codMatriz,
                periodo,
                ingreso_relacion_dependencia as ingresoRelacionDependencia,
                otros_ingresos as otrosIngresos,
                ingreso_relacion_dependencia_conyuge as ingresoRelacionDependenciaConyuge,
                otros_ingresos_conyuge as otrosIngresosConyuge,
                gastos as gastos,
                total_activos as totalActivos,
                total_pasivos as totalPasivos,
                ratio_solvencia as ratioSolvencia,
                capacidad_endeudamiento as capacidadEndeudamiento,
                ratio_endeudamiento as ratioEndeudamiento,
                otros_ingresos_mayor_a_ingresos as otrosIngresosMayorAIngresos,
                otros_ingresos_conyuge_mayor_a_ingresos as otrosIngresosConyugeMayorAIngresos,
                patrimonio_declarado_excede_proyectado as patrimonioDeclaradoExcedeProyectado,
                gastos_mayor_ingresos as gastosMayorIngresos
            FROM
                cum_matriz_cliente_inf_economica
            WHERE
                cod_matriz = ${codMatriz}
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CumMatrizClienteInfEconomicaModel): Promise<CumMatrizClienteInfEconomicaModel> {
        return cnx.save(CumMatrizClienteInfEconomicaModel, objModelo);
    }

    update(
        cnx: EntityManager,
        codMatriz: number,
        periodo: number,
        objModelo: CumMatrizClienteInfEconomicaModel
        ): Promise<UpdateResult> {
            return cnx.update(
                CumMatrizClienteInfEconomicaModel,
                {
                    codMatriz,
                    periodo
                },
                objModelo
            );
    }

    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: string | number, 
        objModelo: any
    ): Promise<any> {
        throw new Error("Method not implemented.");
    }

}