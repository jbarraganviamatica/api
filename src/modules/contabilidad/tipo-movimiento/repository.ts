import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { ConTipoMovimientoModel } from '../../../entities/conTipoMovimientoModel';

export default class ConTipoMovimientoRepository implements RepositoryInterface {

    getAll(cnx: EntityManager, condiciones: string): Promise<ConTipoMovimientoModel[]> {
        return cnx.query(
            `
            SELECT
                cod_tipo_mov AS codigo,
                abr_tipo_mov AS nombreCorto,
                nom_tipo_mov AS nombre,
                anio AS anio,
                (CASE
                    WHEN con_tipo_movimiento.tip_movimiento = 'I' THEN 'Ingreso'
                    WHEN con_tipo_movimiento.tip_movimiento = 'E' THEN 'Egreso'
                END) AS tipo
            FROM
                con_tipo_movimiento
            ${condiciones}
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
             COUNT(con_tipo_movimiento.cod_tipo_mov) AS cantidad
            FROM
                con_tipo_movimiento
            ${condiciones}
            `
        );
    }

    getByCodTipoMovimiento(
        cnx: EntityManager,
        codEmpresa: number,
        codTipoMov: number
    ): Promise <ConTipoMovimientoModel[]> {
        return cnx.query(
            `
            SELECT
                cod_tipo_mov AS codTipoMov,
                nom_tipo_mov AS nomTipoMov,
                abr_tipo_mov AS abrTipoMov,
                tip_movimiento AS tipMovimiento,
                secuencia_movimiento AS secuenciaMovimiento,
                anio,
                est_tipo_movimiento AS estTipoMovimiento
            FROM
                con_tipo_movimiento
            WHERE 
                con_tipo_movimiento.cod_empresa = ${codEmpresa} 
            AND con_tipo_movimiento.cod_tipo_mov = ${codTipoMov}
            `
        );
    }

    getByNombre(
        cnx: EntityManager,
        codEmpresa: number,
        nombre: string
    ): Promise <ConTipoMovimientoModel[]> {
        return cnx.query(
          `
            SELECT
                cod_tipo_mov AS codTipoMov
            FROM
                con_tipo_movimiento
            WHERE 
                con_tipo_movimiento.cod_empresa = ${codEmpresa} 
            AND UPPER(con_tipo_movimiento.nom_tipo_mov) = UPPER('${nombre}')
            `
        );
    }

    getByAbreviatura(
        cnx: EntityManager,
        codEmpresa: number,
        abreviatura: string
    ): Promise <ConTipoMovimientoModel[]> {
        return cnx.query(
          `
            SELECT
                cod_tipo_mov AS codTipoMov
            FROM
                con_tipo_movimiento
            WHERE 
                con_tipo_movimiento.cod_empresa = ${codEmpresa} 
            AND UPPER(con_tipo_movimiento.abr_tipo_mov) = UPPER('${abreviatura}')
            `
        );
    }

    getCombo(
        cnx: EntityManager, 
        codEmpresa: number
    ): Promise<ConTipoMovimientoModel[]> {
        return cnx.query(
            `
            SELECT 
                cod_tipo_mov AS codigo,
                nom_tipo_mov AS nombre,
                CONCAT(con_tipo_movimiento.nom_tipo_mov , '(', con_tipo_movimiento.abr_tipo_mov, ')') AS nomTipoMov
            FROM 
                con_tipo_movimiento
            WHERE
                cod_empresa = ${ codEmpresa }
            AND est_tipo_movimiento = 'A'
            ORDER BY abr_tipo_mov
            `
        );
    }

    getComboModBancosByTipoMov(
        cnx: EntityManager, 
        condiciones: string
    ): Promise<ConTipoMovimientoModel[]> {
        return cnx.query(
            `
            SELECT 
                cod_tipo_mov AS codigo,
                nom_tipo_mov AS nombre,
                CONCAT(con_tipo_movimiento.nom_tipo_mov , '(', con_tipo_movimiento.abr_tipo_mov, ')') AS nomTipoMov
            FROM 
                con_tipo_movimiento
            ${condiciones}
            `
        );
    }

    insert(cnx: EntityManager, objModelo: ConTipoMovimientoModel): Promise<ConTipoMovimientoModel> {
        return cnx.save(ConTipoMovimientoModel, objModelo)
    }
    
    update(
        cnx: EntityManager,
        codEmpresa: number,
        codTipoMov: number,
        objModelo: ConTipoMovimientoModel
    ): Promise<UpdateResult> {
        return cnx.update(
            ConTipoMovimientoModel,
            {
                codEmpresa,
                codTipoMov
            },
            objModelo
        );
    }

    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        codTipoMov: number,
        objModelo: ConTipoMovimientoModel
    ): Promise<UpdateResult> {
        return cnx.update(
            ConTipoMovimientoModel,
            {
                codEmpresa,
                codTipoMov
            },
            objModelo
        );
    }
} 