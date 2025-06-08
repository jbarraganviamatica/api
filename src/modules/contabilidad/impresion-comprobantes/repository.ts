import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';

export default class ConImpComprobanteRepository implements RepositoryInterface {

    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                CONVERT(cab_transaccion.cod_cab_transaccion, CHAR) AS codAsiento,
                cab_transaccion.sec_movimiento AS secuencia,
                tipo_movimiento.nom_tipo_mov AS tipoMov,
                DATE_FORMAT(cab_transaccion.fec_emision, '%Y-%m-%d') AS fecEmision,
                cab_transaccion.cod_departamento AS codDepartamento,
                seg_departamento.nom_departamento AS departamento, 
                cab_transaccion.tot_moneda_local_debito AS total,
                cab_transaccion.glosa AS descripcion
            FROM
                con_cab_transaccion cab_transaccion
            INNER JOIN con_tipo_movimiento tipo_movimiento ON cab_transaccion.cod_empresa = tipo_movimiento.cod_empresa 
                AND cab_transaccion.cod_tipo_mov = tipo_movimiento.cod_tipo_mov
            INNER JOIN seg_departamento ON cab_transaccion.cod_empresa = seg_departamento.cod_empresa
                AND cab_transaccion.cod_departamento = seg_departamento.cod_departamento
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

    getByCod(
        cnx: EntityManager,
        codEmpresa: number,
        codCabTransaccion: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                CONVERT(cod_cab_transaccion, CHAR) AS codCabTransaccion,
                cod_tipo_mov AS codTipoMov,
                sec_movimiento AS secMovimiento,
                cod_modulo AS codModulo,
                tipo_asiento_contable AS tipoAsientoContable,
                cod_moneda AS codMoneda,
                cod_sucursal AS codSucursal,
                cod_departamento AS codDepartamento,
                DATE_FORMAT(fec_emision, '%Y-%m-%d') AS fecEmision,
                glosa,
                cod_usuario_ing AS codUsuarioIng
            FROM
                con_cab_transaccion
            WHERE
                cod_empresa = ${ codEmpresa }
            AND cod_cab_transaccion = '${ codCabTransaccion }'
            `
        );
    }

    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }
    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error('Method not implemented.');
    }
    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }
    
}