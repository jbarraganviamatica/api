import { EntityManager, UpdateResult } from "typeorm";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { ConPlanCuentaModel } from '../../../entities/conPlanCuentaModel';
import { ConNotasBalancesModel } from '../../../entities/conNotasBalanceModel';
import { ConNotaCondicionesInterface } from "../../../interfaces/financiero/contabilidad/conPlanCuenta.interface";

export default class ConPlanCuentaRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAllCuentas(
        cnx: EntityManager,
        condiciones: string
    ): Promise<any[]> { 
        return cnx.query(
            `
            SELECT
                cod_cuenta AS codCuenta,
                nro_cuenta_larga AS codigo,
                nom_cuenta AS descripcion,
                (CASE
                    WHEN con_plan_cuenta.tip_cuenta = 'D' THEN 'Deudora'
                    WHEN con_plan_cuenta.tip_cuenta = 'A' THEN 'Acreedora'
                END) AS tipCuenta,
                (CASE
                    WHEN con_plan_cuenta.tip_nivel = 'G' THEN 'Grupo'
                    WHEN con_plan_cuenta.tip_nivel = 'M' THEN 'Movimiento'
                END) AS tipNivel,
                padre
            FROM
                con_plan_cuenta
            ${ condiciones }
            ORDER BY con_plan_cuenta.nro_cuenta_larga
            `
        );
    }

    getAllCountCuentas(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT  
                COUNT(con_plan_cuenta.cod_cuenta) AS cantidad
            FROM
                con_plan_cuenta
            ${ condiciones }
            `
        );
    }

    getByCodCuenta(
        cnx: EntityManager,
        codEmpresa: number,
        codCuenta: number,
    ): Promise<any[]> {
        return cnx.query(
            ` 
            SELECT
                cod_cuenta AS codCuenta,
                nom_cuenta AS nomCuenta,
                nro_cuenta_larga AS nroCuentaLarga,
                tip_cuenta AS tipCuenta,
                tip_nivel AS tipNivel,
                tip_destino_cuenta AS tipDestinoCuenta,
                nivel AS nivel,
                naturaleza_cuenta AS naturalezaCuenta,
                fec_apertura AS fecApertura,
                est_cuenta AS estCuenta,
                est_reportar_super AS estReportarSuper,
                est_centro_costo AS estCentroCosto
            FROM
                con_plan_cuenta
            WHERE 
                con_plan_cuenta.cod_empresa = ${codEmpresa} AND con_plan_cuenta.cod_cuenta = ${codCuenta}
            `
        );
    }

    getAutocomplete(
        cnx: EntityManager,
        codEmpresa: number,
        campoBusqueda: string
    ): Promise<ConPlanCuentaModel[]> {
        return cnx.query(
            `
            SELECT
                cod_cuenta AS codCuenta,
                CONCAT('(', con_plan_cuenta.cod_cuenta, ') ', con_plan_cuenta.nom_cuenta) AS nomCuenta,
                CONCAT('(', con_plan_cuenta.nro_cuenta_larga, ') ', con_plan_cuenta.nom_cuenta) AS nomCuentaLarga,
                con_plan_cuenta.nro_cuenta_larga AS nroCuentaLarga,
                nom_cuenta AS nombre
            FROM
                con_plan_cuenta
            WHERE
                cod_empresa = ${ codEmpresa }
                AND (cod_cuenta LIKE '%${campoBusqueda }%' OR nom_cuenta LIKE '%${campoBusqueda }%' 
                    OR nro_cuenta_larga LIKE '%${campoBusqueda}%')
                AND tip_nivel = 'M'
                AND est_cuenta = 'A'
            `
        );
    }

    getAutocompleteCuentaGrupo(
        cnx: EntityManager,
        codEmpresa: number,
        campoBusqueda: string
    ): Promise<ConPlanCuentaModel[]> {
        return cnx.query(
            `
            SELECT
                CONCAT('(', con_plan_cuenta.nro_cuenta_larga, ') ', con_plan_cuenta.nom_cuenta) AS nomCuenta,
                nro_cuenta_larga AS nroCuentaLarga,
                cod_cuenta AS codCuenta
            FROM
                con_plan_cuenta
            WHERE
                cod_empresa = ${ codEmpresa }
                AND tip_nivel = 'G'
                AND est_cuenta = 'A'
            ${campoBusqueda}
            `
        );
    }

    getAutocompleteMovimiento(
        cnx: EntityManager,
        codEmpresa: number,
        campoBusqueda: string
    ): Promise<ConPlanCuentaModel[]> {
        return cnx.query(
            `
            SELECT
                cod_cuenta AS codCuenta,
                CONCAT('(', nro_cuenta_larga, ') ', nom_cuenta) AS nomCuenta,
                nro_cuenta_larga AS nroCuentaLarga,
                nom_cuenta AS cuenta,
                IFNULL(est_centro_costo,0) as estCentroCosto
            FROM
                con_plan_cuenta
            WHERE
                cod_empresa = ${ codEmpresa }
                AND tip_nivel = 'M'
                AND est_cuenta = 'A'
            ${campoBusqueda}
            `
        );
    }

    getComboCuentaMovimiento(
        cnx: EntityManager,
        codEmpresa: number
    ): Promise<ConPlanCuentaModel[]> {
        return cnx.query(
            `
            SELECT
                CONCAT('(', con_plan_cuenta.nro_cuenta_larga, ') ', con_plan_cuenta.nom_cuenta) AS nomCuenta,
                nro_cuenta_larga AS nroCuentaLarga,
                cod_cuenta AS codCuenta
            FROM
                con_plan_cuenta
            WHERE
                cod_empresa = ${ codEmpresa }
            AND tip_nivel = 'M'
            AND est_cuenta = 'A'
            ORDER BY nomCuenta
            `
        );
    }

    getMaxNroCuentaLargaByPadre(
        cnx: EntityManager,
        condiciones: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT MAX(con_plan_cuenta.nro_cuenta_larga) AS nroCuentaLarga
            FROM con_plan_cuenta
            ${ condiciones }
            `
        );
    }

    getByNroCuentaLarga(
        cnx: EntityManager,
        codEmpresa: number,
        nroCuentaLarga: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_cuenta AS codCuenta
            FROM 
              con_plan_cuenta
            WHERE 
                cod_empresa = ${codEmpresa}
            AND nro_cuenta_larga = '${nroCuentaLarga}'
            `
        );
    }

    getComboNivel(cnx: EntityManager, codEmpresa: number): Promise<any[]>{
        return cnx.query(
            `
            SELECT
               nivel
            FROM
                con_plan_cuenta
            WHERE cod_empresa = ${ codEmpresa }
            AND est_cuenta = 'A'
            GROUP BY nivel
            ORDER BY nivel
            `
        );
    }

    getByNroCuentaLargaNota(
        cnx: EntityManager,
        codEmpresa: number,
        nroCuentaLarga: string,
    ): Promise<any[]> {
        return cnx.query(
            ` 
            SELECT
                nota_balance as notaBalance,
                balance,
                saldo
            FROM
                con_notas_balances
            WHERE 
                cod_empresa = ${codEmpresa} 
                AND nro_cuenta_larga = ${nroCuentaLarga}
            `
        );
    }

    insert(cnx: EntityManager, objModelo: ConPlanCuentaModel): Promise<ConPlanCuentaModel> {
        return cnx.save(ConPlanCuentaModel, objModelo);
    }

    insertNota(cnx: EntityManager, objModelo: ConNotasBalancesModel): Promise<ConNotasBalancesModel> {
        return cnx.save(ConNotasBalancesModel, objModelo);
    }

    update(
        cnx: EntityManager,
        codEmpresa: number,
        codCuenta: number,
        objModelo: ConPlanCuentaModel
    ): Promise<UpdateResult> {
        return cnx.update(
            ConPlanCuentaModel,
            {
                codEmpresa,
                codCuenta
            },
            objModelo
        );
    }

    updateNota(
        cnx: EntityManager,
        objCondiciones: ConNotaCondicionesInterface,
        objModelo: ConNotasBalancesModel
    ): Promise<UpdateResult> {
        return cnx.update(
            ConNotasBalancesModel,
            {
                codEmpresa: objCondiciones.codEmpresa,
                codUsuario: objCondiciones.codUsuario,
                nroCuentaLarga: objCondiciones.nroCuentaLarga
            },
            objModelo
        );
    }
    
    delete(
        cnx: EntityManager,
        codEmpresa: number,
        codCuenta: number,
        objModelo: any
    ):Promise<any> {
        return cnx.update(
            ConPlanCuentaModel,
            {
                codEmpresa,
                codCuenta
            },
            objModelo
        );
    }  
}
