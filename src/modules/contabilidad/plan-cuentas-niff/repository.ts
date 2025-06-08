import { EntityManager, UpdateResult } from "typeorm";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { ConPlanCuentaNiffModel } from '../../../entities/conPlanCuentaNiffModel';
import { COD_TABLA_TIPO_PLAN_CUENTA } from "../../../globals/configuracion/environment";
export default class ConPlanCuentaNiffRepository implements RepositoryInterface {

    getAll(
        cnx: EntityManager,
        condiciones: string
    ): Promise<ConPlanCuentaNiffModel[]> {
        return cnx.query(
            `
            SELECT
                nro_cuenta_larga_niff AS cuenta,
                nom_cuenta_niff AS nomCuentaNiff,
                nivel_niff AS nivel
            FROM
                con_plan_cuenta_niff
            ${condiciones}
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(con_plan_cuenta_niff.cod_cuenta_niff) AS cantidad
            FROM
                con_plan_cuenta_niff
            ${ condiciones }
            `
        );
    }

    getCombo(
        cnx: EntityManager,
    ): Promise<ConPlanCuentaNiffModel[]> {
        return cnx.query(
            `
            SELECT
                cod_tabla AS codTabla,
                cod_tipo AS codTipo,
                descripcion
            FROM
                tablas_varias
            WHERE cod_tabla = ${COD_TABLA_TIPO_PLAN_CUENTA} 
            ORDER BY codTipo
            `
        );
    }

    getAutocompleteCuentaGrupoNiff(
        cnx: EntityManager,
        codEmpresa: number,
        campoBusqueda: string
    ): Promise<ConPlanCuentaNiffModel[]> {
        return cnx.query(
            `
            SELECT
                CONCAT('(', con_plan_cuenta_niff.nro_cuenta_larga_niff, ') ', con_plan_cuenta_niff.nom_cuenta_niff) AS nomCuentaNiff,
                nro_cuenta_larga_niff AS nroCuentaLargaNiff,
                cod_cuenta_niff AS codCuentaNiff
            FROM
                con_plan_cuenta_niff
            WHERE
                cod_empresa = ${ codEmpresa }
                AND tip_nivel_niff = 'G'
                AND (nro_cuenta_larga_niff LIKE '%${campoBusqueda }%' OR nom_cuenta_niff LIKE '%${campoBusqueda }%')
                AND est_cuenta_niff = 'A'
            `
        );
    }

    insert(cnx: EntityManager, objModelo: ConPlanCuentaNiffModel): Promise<ConPlanCuentaNiffModel> {
        return cnx.save (ConPlanCuentaNiffModel, objModelo)
    }

    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        codCuentaNiff: number, 
        objModelo: ConPlanCuentaNiffModel
    ): Promise<UpdateResult> {
        return cnx.update(
            ConPlanCuentaNiffModel,
            {
                codEmpresa,
                codCuentaNiff
            },
            objModelo
        );
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        codCuentaNiff: number, 
        objModelo: any
    ): Promise<any> {
        return cnx.update(
            ConPlanCuentaNiffModel,
            {
                codEmpresa,
                codCuentaNiff
            },
            objModelo
        );
    }
    
}