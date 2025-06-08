import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { ConCierreContableModel } from "../../../entities/conCierreContableModel";
import { ConCierreContableUpdateByCodsInterface } from "../../../interfaces/financiero/contabilidad/conCierreContable.interface";

export default class ConCierreContableRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAllCierreAperturaMensual(
        cnx: EntityManager,
        codEmpresa: number,
        codSecPeriodo: number
    ): Promise<ConCierreContableModel[]> {
        return cnx.query(
            `
            SELECT
                con_cierre_contable.cod_cierre_contable AS codigo,
                con_cierre_contable.ano_cierre AS anio,
                (CASE
                    WHEN con_cierre_contable.mes_cierre = 1 THEN 'Enero'
                    WHEN con_cierre_contable.mes_cierre = 2 THEN 'Febrero'
                    WHEN con_cierre_contable.mes_cierre = 3 THEN 'Marzo'
                    WHEN con_cierre_contable.mes_cierre = 4 THEN 'Abril'
                    WHEN con_cierre_contable.mes_cierre = 5 THEN 'Mayo'
                    WHEN con_cierre_contable.mes_cierre = 6 THEN 'Junio'
                    WHEN con_cierre_contable.mes_cierre = 7 THEN 'Julio'
                    WHEN con_cierre_contable.mes_cierre = 8 THEN 'Agosto'
                    WHEN con_cierre_contable.mes_cierre = 9 THEN 'Septiembre'
                    WHEN con_cierre_contable.mes_cierre = 10 THEN 'Octubre'
                    WHEN con_cierre_contable.mes_cierre = 11 THEN 'Noviembre'
                    WHEN con_cierre_contable.mes_cierre = 12 THEN 'Diciembre'
                END) AS mes,
                (CASE
                    WHEN con_cierre_contable.estado = 'A' THEN 'Abierto'
                    WHEN con_cierre_contable.estado = 'C' THEN 'Cerrado'
                END) AS estado                
            FROM
                con_cierre_contable
            INNER JOIN con_periodo_contable ON con_cierre_contable.cod_empresa = con_periodo_contable.cod_empresa
                    AND con_cierre_contable.cod_sec_periodo = con_periodo_contable.cod_sec_periodo
            WHERE con_cierre_contable.cod_empresa = ${codEmpresa}
                AND con_periodo_contable.cod_sec_periodo = ${codSecPeriodo}
            `
        );
    }

    getByCod(
        cnx: EntityManager,
        codEmpresa: number,
        codCierreContable: number
    ): Promise <ConCierreContableModel[]> {
        return cnx.query(
            `
            SELECT
                con_cierre_contable.cod_cierre_contable AS codigo,
                con_cierre_contable.mes_cierre AS mesCierre,
                con_cierre_contable.ano_cierre AS anoCierre,
                (CASE
                    WHEN con_cierre_contable.mes_cierre = 1 THEN 'Enero'
                    WHEN con_cierre_contable.mes_cierre = 2 THEN 'Febrero'
                    WHEN con_cierre_contable.mes_cierre = 3 THEN 'Marzo'
                    WHEN con_cierre_contable.mes_cierre = 4 THEN 'Abril'
                    WHEN con_cierre_contable.mes_cierre = 5 THEN 'Mayo'
                    WHEN con_cierre_contable.mes_cierre = 6 THEN 'Junio'
                    WHEN con_cierre_contable.mes_cierre = 7 THEN 'Julio'
                    WHEN con_cierre_contable.mes_cierre = 8 THEN 'Agosto'
                    WHEN con_cierre_contable.mes_cierre = 9 THEN 'Septiembre'
                    WHEN con_cierre_contable.mes_cierre = 10 THEN 'Octubre'
                    WHEN con_cierre_contable.mes_cierre = 11 THEN 'Noviembre'
                    WHEN con_cierre_contable.mes_cierre = 12 THEN 'Diciembre'
                END) AS mes,
                (CASE
                    WHEN con_cierre_contable.estado = 'A' THEN 'Abierto'
                    WHEN con_cierre_contable.estado = 'C' THEN 'Cerrado'
                END) AS estado                
            FROM
                con_cierre_contable
            WHERE con_cierre_contable.cod_empresa = ${codEmpresa}
                AND con_cierre_contable.cod_cierre_contable = ${codCierreContable}
            `
        );
    }

    getMaxCodByCodSecPeriodo(
        cnx: EntityManager,
        codEmpresa: number,
        codSecPeriodo: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                MAX(cod_cierre_contable) AS codCierreContable
            FROM
                con_cierre_contable
            WHERE
                cod_empresa = ${codEmpresa}
            AND cod_sec_periodo = ${codSecPeriodo}
            `
        )
    }

    getByAnioAndMes(
        cnx: EntityManager,
        codEmpresa: number,
        anio: number,
        mes: number
    ): Promise <any[]> {
        return cnx.query(
            `
            SELECT
                estado
            FROM
                con_cierre_contable
            WHERE 
                cod_empresa = ${codEmpresa}
                AND ano_cierre = ${anio}
                AND mes_cierre = ${mes}
            `
        );
    }

    insert(cnx: EntityManager, objModelo: ConCierreContableModel): Promise<ConCierreContableModel> {
        return cnx.save(ConCierreContableModel, objModelo);
    }
    
    update(
        cnx: EntityManager,
        codEmpresa: number,
        codCierreContable: number,
        objModelo: ConCierreContableModel
    ): Promise<UpdateResult> {
        return cnx.update(
            ConCierreContableModel,
            {
                codEmpresa,
                codCierreContable
            },
            objModelo
        );
    }

    updateByCods(
        cnx: EntityManager,
        objCond: ConCierreContableUpdateByCodsInterface,
        objModelo: ConCierreContableModel
    ): Promise<UpdateResult> {
        return cnx.update(
            ConCierreContableModel,
            {
                codEmpresa: objCond.codEmpresa,
                codCierreContable: objCond.codCierreContable,
                codSecPeriodo: objCond.codSecPeriodo,
            },
            objModelo
        );
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }
}