import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class ConEstadoCtasContablesRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAllByCondiciones(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cab_transac.sec_movimiento AS secMovimiento,
                CONVERT(cab_transac.cod_cab_transaccion, CHAR) AS codCabTransaccion,
                cab_transac.glosa AS descripcion,
                DATE_FORMAT(cab_transac.fec_emision, '%Y-%m-%d') AS fecEmision,
                IFNULL(det_transac.val_moneda_local_debito, 0) AS totalDebito,
                IFNULL(det_transac.val_moneda_local_credito, 0) AS totalCredito,
                tipo_mov.abr_tipo_mov AS tipo
            FROM 
                con_cab_transaccion cab_transac
            INNER JOIN con_tipo_movimiento tipo_mov ON cab_transac.cod_empresa = tipo_mov.cod_empresa
                AND cab_transac.cod_tipo_mov = tipo_mov.cod_tipo_mov 
            INNER JOIN con_det_transaccion det_transac ON cab_transac.cod_empresa = det_transac.cod_empresa 
                AND cab_transac.cod_cab_transaccion = det_transac.cod_cab_transaccion 
            INNER JOIN con_plan_cuenta plan_cuenta ON det_transac.cod_empresa = plan_cuenta.cod_empresa 
                AND det_transac.cod_cuenta = plan_cuenta.cod_cuenta
            ${ condiciones }
            `
        );
    }

    getSaldoAnterior(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                SUM(IFNULL(det_transac.val_moneda_local_debito, 0)) - SUM(IFNULL(det_transac.val_moneda_local_credito, 0)) AS saldoAnterior
            FROM 
                con_cab_transaccion cab_transac
            INNER JOIN con_tipo_movimiento tipo_mov ON cab_transac.cod_empresa = tipo_mov.cod_empresa
                AND cab_transac.cod_tipo_mov = tipo_mov.cod_tipo_mov 
            INNER JOIN con_det_transaccion det_transac ON cab_transac.cod_empresa = det_transac.cod_empresa 
                AND cab_transac.cod_cab_transaccion = det_transac.cod_cab_transaccion 
            INNER JOIN con_plan_cuenta plan_cuenta ON det_transac.cod_empresa = plan_cuenta.cod_empresa 
                AND det_transac.cod_cuenta = plan_cuenta.cod_cuenta
            ${ condiciones }
            `
        );
    }

    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<any> {
        throw new Error("Method not implemented.");
    }  
      
}