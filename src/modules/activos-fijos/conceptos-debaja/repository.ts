import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { AfiConceptosDebajaModel } from "../../../entities/afiConceptosDebajaModel";

export default class AfiConceptosDebajaRepository implements RepositoryInterface {

    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                conceptos_debaja.cod_conceptos_debaja AS codConceptosDebaja,
                conceptos_debaja.nom_conceptos_debaja AS nombre,
                con_plan_cuenta.cod_cuenta AS codCuenta,
                con_plan_cuenta.nom_cuenta AS nomCuenta,
                (CASE 
                    WHEN conceptos_debaja.est_conceptos_debaja  = 'A' THEN 'ACTIVO'
                    WHEN conceptos_debaja.est_conceptos_debaja = 'I' THEN 'INACTIVO'
                END) AS estado
            FROM
                afi_conceptos_debaja conceptos_debaja
                INNER JOIN con_plan_cuenta ON con_plan_cuenta.cod_empresa = conceptos_debaja.cod_empresa
                AND con_plan_cuenta.cod_cuenta = conceptos_debaja.cod_cuenta_gasto    
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(conceptos_debaja.cod_conceptos_debaja) AS cantidad
            FROM 
                afi_conceptos_debaja conceptos_debaja
                INNER JOIN con_plan_cuenta ON con_plan_cuenta.cod_empresa = conceptos_debaja.cod_empresa
                AND con_plan_cuenta.cod_cuenta = conceptos_debaja.cod_cuenta_gasto      
            ${ condiciones }
            `
        );
    }

    getByCodConceptosDebaja(
        cnx: EntityManager,
        codEmpresa: number,
        codConceptosDebaja: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                conceptos_debaja.cod_conceptos_debaja AS codConceptosDebaja,
                conceptos_debaja.nom_conceptos_debaja AS nomConceptosDebaja,
                con_plan_cuenta.cod_cuenta AS codCuenta,
                con_plan_cuenta.nom_cuenta AS nomCuenta,
                conceptos_debaja.est_conceptos_debaja AS estado   
            FROM 
                afi_conceptos_debaja conceptos_debaja
                INNER JOIN con_plan_cuenta ON con_plan_cuenta.cod_empresa = conceptos_debaja.cod_empresa
                AND con_plan_cuenta.cod_cuenta = conceptos_debaja.cod_cuenta_gasto 
            WHERE
                conceptos_debaja.cod_empresa = ${codEmpresa}
            AND	conceptos_debaja.cod_conceptos_debaja = ${codConceptosDebaja}

            `
        );
    }

    getCombo(cnx: EntityManager, codEmpresa: number): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_conceptos_debaja AS codConceptosDebaja,
                nom_conceptos_debaja AS nomConceptosDebaja,
                est_conceptos_debaja AS estado
            FROM
                afi_conceptos_debaja
            WHERE
                cod_empresa = ${codEmpresa}
                AND est_conceptos_debaja = 'A'
                ORDER BY nom_conceptos_debaja
            `
        );
    }

    insert(cnx: EntityManager, objModelo: AfiConceptosDebajaModel): Promise<AfiConceptosDebajaModel> {
        return cnx.save(AfiConceptosDebajaModel, objModelo);
    }

    update(
        cnx: EntityManager,
        codEmpresa: number, 
        codConceptosDebaja: number,
        objModelo: AfiConceptosDebajaModel
        ): Promise<UpdateResult> {
            return cnx.update(
                AfiConceptosDebajaModel,
                {
                    codEmpresa,
                    codConceptosDebaja,
                },
                objModelo
            );
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }

}