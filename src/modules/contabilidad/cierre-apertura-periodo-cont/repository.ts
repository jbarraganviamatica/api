import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { ConPeriodoContableModel } from "../../../entities/conPeriodoContableModel";

export default class ConPeriodoContableRepository implements RepositoryInterface {

    getAll(cnx: EntityManager, condiciones: string): Promise<ConPeriodoContableModel[]> {
        return cnx.query(
            `
            SELECT
                cod_sec_periodo AS codigo,
                YEAR(fec_ini_periodo) AS descripcion,
                DATE_FORMAT(fec_ini_periodo, '%Y-%m-%d') AS inicioPeriodo,
                DATE_FORMAT(fec_fin_periodo, '%Y-%m-%d') AS finPeriodo,
                (CASE
                    WHEN con_periodo_contable.est_periodo = 'A' THEN 'Abierto'
                    WHEN con_periodo_contable.est_periodo = 'C' THEN 'Cerrado'
                END) AS estado                
            FROM
                con_periodo_contable
            ${condiciones}
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
             COUNT(con_periodo_contable.cod_sec_periodo) AS cantidad
            FROM
                con_periodo_contable
            ${condiciones}
            `
        );
    }

    getByCod(
        cnx: EntityManager,
        codEmpresa: number,
        codSecPeriodo: number
    ): Promise <any[]> {
        return cnx.query(
            `
            SELECT
                cod_sec_periodo AS codigo,
                YEAR(fec_ini_periodo) AS descripcion,
                DATE_FORMAT(fec_ini_periodo, '%Y-%m-%d') AS inicioPeriodo,
                DATE_FORMAT(fec_fin_periodo, '%Y-%m-%d') AS finPeriodo,
                (CASE
                    WHEN con_periodo_contable.est_periodo = 'A' THEN 'Abierto'
                    WHEN con_periodo_contable.est_periodo = 'C' THEN 'Cerrado'
                END) AS estado                
            FROM
                con_periodo_contable
            WHERE con_periodo_contable.cod_empresa = ${codEmpresa} AND con_periodo_contable.cod_sec_periodo = ${codSecPeriodo}
            `
        );
    }

    getPeriodoActual(
        cnx: EntityManager,
        codEmpresa: number,
    ): Promise <ConPeriodoContableModel[]> {
        return cnx.query(
            `
            SELECT
                cod_sec_periodo AS codSecPeriodo,
                fec_ini_periodo AS fecIniPeriodo               
            FROM
                con_periodo_contable
            WHERE 
                cod_empresa = ${codEmpresa} 
                AND est_periodo = 'A'
            `
        );
    }

    getCombo(cnx: EntityManager, codEmpresa: number): Promise<any>{
        return cnx.query(
            `
            SELECT
                cod_sec_periodo AS codSecPeriodo,
                YEAR(fec_ini_periodo) AS code,
                DATE_FORMAT(fec_ini_periodo, '%Y-%m-%d') AS fecInicio,
                DATE_FORMAT(fec_fin_periodo, '%Y-%m-%d') AS fecFin
            FROM
                con_periodo_contable
            WHERE
                cod_empresa = ${ codEmpresa }
                AND est_periodo = 'A'
                ORDER BY cod_sec_periodo
            `
        );
    }

    getMaxPeriodo(
        cnx: EntityManager,
        codEmpresa: number,
    ): Promise <ConPeriodoContableModel[]> {
        return cnx.query(
            `
            SELECT
                max(year (fec_ini_periodo)) as periodo   
            FROM
                con_periodo_contable
            WHERE 
                cod_empresa = ${codEmpresa} 
                AND est_periodo = 'A'
            `
        );
    }

    getAllPeriodosByFecInicio(
        cnx: EntityManager,
        codEmpresa: number,
        fecInicio: string, 
    ): Promise <any[]> {
        return cnx.query(
            `
            SELECT
                est_periodo AS estPeriodo,
                YEAR(fec_ini_periodo) AS anio               
            FROM
                con_periodo_contable
            WHERE 
                cod_empresa = ${codEmpresa} 
                AND YEAR(fec_ini_periodo) < YEAR('${fecInicio}')
            `
        );
    }

    insert(cnx: EntityManager, objModelo: ConPeriodoContableModel): Promise<ConPeriodoContableModel> {
        return cnx.save(ConPeriodoContableModel, objModelo)
    }
    
    updateCerrar(
        cnx: EntityManager,
        codEmpresa: number,
        codSecPeriodo: number,
        objModelo: ConPeriodoContableModel
    ): Promise<UpdateResult> {
        return cnx.update(
            ConPeriodoContableModel,
            {
                codEmpresa,
                codSecPeriodo
            },
            objModelo
        );
    }

    update(
        cnx: EntityManager,
        codEmpresa: number,
        codSecPeriodo: number,
        objModelo: ConPeriodoContableModel
    ): Promise<UpdateResult> {
        return cnx.update(
            ConPeriodoContableModel,
            {
                codEmpresa,
                codSecPeriodo
            },
            objModelo
        );
    }

    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        codSecPeriodo: number,
        objModelo: any
    ): Promise<UpdateResult> {
        return cnx.update(
            ConPeriodoContableModel,
            {
                codEmpresa,
                codSecPeriodo
            },
            objModelo
        );
    }
}