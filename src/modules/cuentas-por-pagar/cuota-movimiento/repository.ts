import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { CxpCuotaMovimientoModel } from '../../../entities/cxpCuotaMovimientoModel';
import { CxpCuotaMovimientoClavesInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpCuotaMovimiento.interface';

export default class CxpCuotaMovimientoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getByCodMovimientoAndSecCuota(
        cnx: EntityManager, 
        codEmpresa: number, 
        codMovimiento: number,
        secCuota: number,
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_movimiento as codMovimiento,
                sec_cuota as secCuota,
                abono,
                saldo,
                est_cuota as estCuota,
                est_pago_cuota as estPagoCuota
            FROM 
                cxp_cuota_movimiento
            WHERE
                cod_empresa = ${ codEmpresa }
                AND cod_movimiento = ${ codMovimiento }
                AND sec_cuota = ${secCuota}
                AND est_cuota = 'A'
            `
        );
    }

    getMaxSecCuota(
        cnx: EntityManager,
        codEmpresa: number,
        codMovimiento: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                MAX(sec_cuota) AS secCuota
            FROM
                cxp_cuota_movimiento
            WHERE
                cod_empresa = ${ codEmpresa }
            AND cod_movimiento = ${ codMovimiento }
            `
        );
    }

    getSaldoByCodMovimiento(
        cnx: EntityManager,
        codEmpresa: number,
        codMovimiento: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                sec_cuota AS secCuota,
                SUM(saldo) AS saldoTotalCuotas
            FROM 
                cxp_cuota_movimiento
            WHERE
                cod_empresa = ${ codEmpresa }
            AND cod_movimiento = ${ codMovimiento }
            AND (tipo_cuota IS NULL OR tipo_cuota = '')
            AND est_cuota = 'A'
            AND (est_pago_cuota IS NULL OR est_pago_cuota = 'P')
            `
        );
    }

    getAllByCodCodMovimiento(
        cnx: EntityManager,
        codEmpresa: number,
        codMovimiento: number,
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_movimiento as codMovimiento,
                sec_cuota as secCuota,
                abono,
                saldo,
                est_cuota as estCuota,
                est_pago_cuota as estPagoCuota
            FROM 
                cxp_cuota_movimiento
            WHERE
                cod_empresa = ${ codEmpresa }
                AND cod_movimiento = ${ codMovimiento }
                AND est_cuota = 'A'
            `
        ); 
    } 
    
    insert(cnx: EntityManager, objModelo: CxpCuotaMovimientoModel): Promise<CxpCuotaMovimientoModel> {
        return cnx.save(CxpCuotaMovimientoModel, objModelo);
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        codMovimiento: number, 
        objModelo: CxpCuotaMovimientoModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CxpCuotaMovimientoModel, 
            {
                codEmpresa,
                codMovimiento
            },
            objModelo
        );
    }

    updateByCods(
        cnx: EntityManager,
        objCondiciones: CxpCuotaMovimientoClavesInterface,
        objModelo: CxpCuotaMovimientoModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CxpCuotaMovimientoModel,
            {
                codEmpresa   : objCondiciones.codEmpresa,
                codMovimiento: objCondiciones.codMovimiento,
                secCuota     : objCondiciones.secCuota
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
    
}