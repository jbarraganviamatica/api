import { CumMatrizEmpleadoDetalleModel } from "../../../entities/cumMatrizEmpleadoDetalleModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { DeleteResult, EntityManager, UpdateResult } from "typeorm";

export default class CumMatrizEmpleadoDetalleRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAllByCodMatriz(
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
                cum_matriz_empleado_detalle
            WHERE
                cod_matriz = ${codMatriz}
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CumMatrizEmpleadoDetalleModel): Promise<CumMatrizEmpleadoDetalleModel> {
        return cnx.save(CumMatrizEmpleadoDetalleModel, objModelo);
    }

    update(
        cnx: EntityManager,
        codMatriz: number,
        periodo: number,
        objModelo: CumMatrizEmpleadoDetalleModel
        ): Promise<UpdateResult> {
            return cnx.update(
                CumMatrizEmpleadoDetalleModel,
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

    hardDelete(
        cnx: EntityManager,
        codMatriz: number,
        periodo: number,
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(CumMatrizEmpleadoDetalleModel)
            .where('codMatriz = :codMatriz', { codMatriz })
            .andWhere('periodo = :periodo', { periodo })
            .execute();
    }
    
}