import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';
import { ConCabTransaccionModel } from '../../../entities/conCabTransaccionModel';

export default class ConAsientoContableCabRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                CONVERT(cab_transaccion.cod_cab_transaccion, CHAR) AS codAsiento,
                cab_transaccion.sec_movimiento AS numMovimiento,
                tipo_movimiento.nom_tipo_mov AS tipo,
                DATE_FORMAT(cab_transaccion.fec_emision, '%Y-%m-%d') AS fecEmision,
                cab_transaccion.tot_moneda_local_debito AS total,
                cab_transaccion.glosa AS descripcion
            FROM
                con_cab_transaccion cab_transaccion
            INNER JOIN con_tipo_movimiento tipo_movimiento ON cab_transaccion.cod_empresa = tipo_movimiento.cod_empresa 
                AND cab_transaccion.cod_tipo_mov = tipo_movimiento.cod_tipo_mov 
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(CONVERT(cab_transaccion.cod_cab_transaccion, CHAR)) AS cantidad
            FROM
                con_cab_transaccion cab_transaccion
            INNER JOIN con_tipo_movimiento tipo_movimiento ON cab_transaccion.cod_empresa = tipo_movimiento.cod_empresa 
                AND cab_transaccion.cod_tipo_mov = tipo_movimiento.cod_tipo_mov 
            ${ condiciones }
            `
        );
    }

    getAllByCodTurnoPtv(
        cnx: EntityManager,
        codEmpresa: number,
        codTurnoPtv: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                CONVERT(cod_cab_transaccion, CHAR) AS codCabTransaccion
            FROM 
                con_cab_transaccion
            WHERE
                cod_empresa = ${ codEmpresa }
            AND cod_turno_ptv = ${ codTurnoPtv }
            `
        );
    }
    
    getByCodCabTransaccion(
        cnx: EntityManager,
        codEmpresa: number,
        codCabTransaccion: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                CONVERT(con_cab_transaccion.cod_cab_transaccion, CHAR) AS codCabTransaccion,
                con_cab_transaccion.cod_tipo_mov AS codTipoMov,
                con_cab_transaccion.sec_movimiento AS secMovimiento,
                con_cab_transaccion.est_mayorizacion AS estMayorizacion,
                con_cab_transaccion.cod_modulo AS codModulo,
                seg_modulo.nom_modulo AS nomModulo,
                con_cab_transaccion.tipo_asiento_contable AS tipoAsientoContable,
                con_cab_transaccion.cod_moneda AS codMoneda,
                con_cab_transaccion.cod_sucursal AS codSucursal,
                con_cab_transaccion.cod_departamento AS codDepartamento,
                DATE_FORMAT(con_cab_transaccion.fec_emision, '%Y-%m-%d') AS fecEmision,
                con_cab_transaccion.glosa,
                con_cab_transaccion.cod_usuario_ing AS codUsuarioIng,
                CONCAT(persona.nombres, ' ', persona.apellidos) AS nomUsuario,
                con_cab_transaccion.est_grabado_completo AS estGrabadoCompleto
            FROM
                con_cab_transaccion
            LEFT JOIN seg_modulo ON con_cab_transaccion.cod_modulo = seg_modulo.cod_modulo
            INNER JOIN seg_usuario ON con_cab_transaccion.cod_usuario_ing = seg_usuario.cod_usuario 
            INNER JOIN persona ON seg_usuario.cod_persona = persona.cod_persona
            WHERE
                cod_empresa = ${ codEmpresa }
            AND cod_cab_transaccion = '${ codCabTransaccion }'
            `
        ); 
    } 

    getTotalMayorizados(
        cnx: EntityManager,
        codEmpresa: number,
        fecDesde: string,
        fecHasta: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                count(*) AS total
            FROM
                con_cab_transaccion
            WHERE
                cod_empresa = ${ codEmpresa }
            AND est_mayorizacion = 'Si'
            AND cod_tipo_mov != 4
            AND fec_emision BETWEEN '${fecDesde}' AND '${fecHasta}'
            `
        ); 
    } 

    getTotalAsientos(
        cnx: EntityManager,
        codEmpresa: number,
        fecDesde: string,
        fecHasta: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                count(*) AS total
            FROM
                view_con_cab_transaccion
            WHERE
                cod_empresa = ${ codEmpresa }
            AND cod_tipo_mov != 4
            AND fec_emision BETWEEN '${fecDesde}' AND '${fecHasta}'
            `
        ); 
    } 

    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        codCabTransaccion: string, 
        objModelo: ConCabTransaccionModel
    ): Promise<UpdateResult> {
        return cnx.update(
            ConCabTransaccionModel,
            {
                codEmpresa,
                codCabTransaccion
            },
            objModelo
        );
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<any> {
        throw new Error('Method not implemented.');
    }
    
}