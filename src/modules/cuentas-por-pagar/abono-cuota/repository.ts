import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { CxpAbonoCuotaModel } from "../../../entities/cxpAbonoCuotaModel";
import { CxpAbonoCuotaCondicionesInterface } from "../../../interfaces/financiero/cuentas-por-pagar/cxpAbonoCuota.interface";

export default class CxpAbonoCuotaRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getMaxSecAbonoByCodMovimiento(
        cnx: EntityManager,
        codEmpresa: number,
        codMovimiento: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                MAX(sec_abono) AS secAbono
            FROM
                cxp_abono_cuota
            WHERE
                cod_empresa = ${ codEmpresa }
            AND cod_movimiento = ${ codMovimiento }
            `
        )
    }

    getBySecMovPago(
        cnx: EntityManager,
        codEmpresa: number,
        secMovPago: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                est_tipo_pago AS estTipoPago,
                cod_movimiento AS codMovimiento,
                sec_cuota AS secCuota,
                sec_abono AS secAbono,
                CONVERT(cod_cab_transaccion, CHAR) AS codCabTransaccion,
                abono 
            FROM
                cxp_abono_cuota
            WHERE
                cod_empresa = ${ codEmpresa }
            AND sec_mov_pago = ${ secMovPago }
            `
        )
    }

    getAllByCodMovimiento(
        cnx: EntityManager,
        codEmpresa: number,
        codMovimiento: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                est_tipo_pago AS estTipoPago,
                sec_cuota AS secCuota,
                sec_abono AS secAbono,
                CONVERT(cod_cab_transaccion, CHAR) AS codCabTransaccion,
                abono 
            FROM
                cxp_abono_cuota
            WHERE
                cod_empresa = ${ codEmpresa }
            AND cod_movimiento = ${ codMovimiento }
            AND (est_tipo_pago != "AN" OR ISNULL(est_tipo_pago))
            `
        )
    }

    getTipoPagoByCondiciones(
        cnx: EntityManager,
        objCond: CxpAbonoCuotaCondicionesInterface,
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                est_tipo_pago AS estTipoPago
            FROM
                cxp_abono_cuota
            WHERE
                cod_empresa = ${ objCond.codEmpresa }
            AND cod_movimiento = ${ objCond.codMovimiento }
            AND sec_cuota = ${ objCond.secCuota }
            AND sec_abono = ${ objCond.secAbono }
            `
        )
    }
    
    insert(cnx: EntityManager,objModelo: CxpAbonoCuotaModel): Promise<CxpAbonoCuotaModel> {
        return cnx.save(CxpAbonoCuotaModel, objModelo);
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