import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { CxpAnulacionPagoModel } from '../../../entities/cxpAnulacionPagoModel'
import { CxpAnulacionPagoCondicionesInterface } from "../../../interfaces/financiero/cuentas-por-pagar/cxpAnulacionPago.interface";

export default class CxpAnularPagosRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cxp_abono_cuota.cod_movimiento AS codMovimiento,
                cxp_abono_cuota.sec_cuota AS secCuota,
                cxp_abono_cuota.sec_abono AS secAbono,
                CONVERT(con_cab_transaccion.cod_cab_transaccion, CHAR) AS codCabTransaccion,
                cxp_movimientos.num_movimiento AS numMovimiento,
                IFNULL(SUM(IFNULL(cxp_abono_cuota.abono, 0)), 0) AS valorPago,
                con_cab_transaccion.glosa  AS descripcion,
                con_tipo_movimiento.nom_tipo_mov AS movimiento,
                con_cab_transaccion.sec_movimiento as numComprobante,
                DATE_FORMAT(cxp_movimientos.fec_documento , '%Y-%m-%d') AS fecDocumento,
                DATE_FORMAT(cxp_movimientos.fec_vencimiento  , '%Y-%m-%d') AS fecVencimiento
            FROM 
                cxp_abono_cuota
            LEFT JOIN cxp_movimientos ON cxp_movimientos.cod_empresa = cxp_abono_cuota.cod_empresa 
                AND cxp_abono_cuota.cod_movimiento = cxp_movimientos.cod_movimiento
            LEFT JOIN con_cab_transaccion ON con_cab_transaccion.cod_empresa  = cxp_abono_cuota.cod_empresa 
                AND cxp_abono_cuota.cod_cab_transaccion = con_cab_transaccion.cod_cab_transaccion
            LEFT JOIN con_tipo_movimiento ON con_tipo_movimiento.cod_empresa  = con_cab_transaccion.cod_empresa 
                AND con_tipo_movimiento.cod_tipo_mov = con_cab_transaccion.cod_tipo_mov
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(*) AS cantidad
            FROM (  
                    SELECT
                        cxp_abono_cuota.*
                    FROM 
                        cxp_abono_cuota
                    LEFT JOIN cxp_movimientos ON cxp_movimientos.cod_empresa = cxp_abono_cuota.cod_empresa 
                        AND cxp_abono_cuota.cod_movimiento = cxp_movimientos.cod_movimiento
                    LEFT JOIN con_cab_transaccion ON con_cab_transaccion.cod_empresa  = cxp_abono_cuota.cod_empresa 
                        AND cxp_abono_cuota.cod_cab_transaccion = con_cab_transaccion.cod_cab_transaccion
                    LEFT JOIN con_tipo_movimiento ON con_tipo_movimiento.cod_empresa  = con_cab_transaccion.cod_empresa 
                        AND con_tipo_movimiento.cod_tipo_mov = con_cab_transaccion.cod_tipo_mov
                    ${ condiciones }
                ) as t
            `
        );
    }

    getAllPagosAnulados(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cxp_anulacion_pago.cod_movimiento AS codMovimiento,
                cxp_movimientos.num_movimiento AS numMovimiento,
                cxp_anulacion_pago.valor_anulacion AS valorPago,
                con_cab_transaccion.glosa  AS descripcion,
                con_tipo_movimiento.nom_tipo_mov AS movimiento,
                con_cab_transaccion.sec_movimiento as numComprobante,
                DATE_FORMAT(cxp_movimientos.fec_documento , '%Y-%m-%d') AS fecDocumento,
                DATE_FORMAT(cxp_movimientos.fec_vencimiento  , '%Y-%m-%d') AS fecVencimiento
            FROM 
                cxp_anulacion_pago
            LEFT JOIN cxp_movimientos ON cxp_movimientos.cod_empresa = cxp_anulacion_pago.cod_empresa 
                AND cxp_anulacion_pago.cod_movimiento = cxp_movimientos.cod_movimiento
            LEFT JOIN con_cab_transaccion ON con_cab_transaccion.cod_empresa  = cxp_anulacion_pago.cod_empresa 
                AND cxp_anulacion_pago.cod_cab_transaccion = con_cab_transaccion.cod_cab_transaccion
            LEFT JOIN con_tipo_movimiento ON con_tipo_movimiento.cod_empresa  = con_cab_transaccion.cod_empresa 
                AND con_tipo_movimiento.cod_tipo_mov = con_cab_transaccion.cod_tipo_mov
            ${ condiciones }
            `
        );
    }

    getAllPagosAnuladosCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(*) AS cantidad
            FROM 
                cxp_anulacion_pago
            LEFT JOIN cxp_movimientos ON cxp_movimientos.cod_empresa = cxp_anulacion_pago.cod_empresa 
                AND cxp_anulacion_pago.cod_movimiento = cxp_movimientos.cod_movimiento
            LEFT JOIN con_cab_transaccion ON con_cab_transaccion.cod_empresa  = cxp_anulacion_pago.cod_empresa 
                AND cxp_anulacion_pago.cod_cab_transaccion = con_cab_transaccion.cod_cab_transaccion
            LEFT JOIN con_tipo_movimiento ON con_tipo_movimiento.cod_empresa  = con_cab_transaccion.cod_empresa 
                AND con_tipo_movimiento.cod_tipo_mov = con_cab_transaccion.cod_tipo_mov
            ${ condiciones }
            `
        );
    }

    anularPago(
        cnx: EntityManager,
        objCond:CxpAnulacionPagoCondicionesInterface
    ): Promise<any[]> {
        return cnx.query(
            `
                CALL SP_ANULAR_PAGO_CXP_V3 (
                    ${objCond.codEmpresa},
                    ${objCond.secCuota},
                    ${objCond.secAbono},
                    ${objCond.codMovimiento},
                    ${objCond.codCabTransaccion},
                    ${objCond.valorAbono},
                    ${objCond.codUsuario},
                    '${objCond.fecAsiento}'
                )
            `
        )
    }

    insert(
    	cnx: EntityManager, objModelo: CxpAnulacionPagoModel): Promise<CxpAnulacionPagoModel> {
    	return cnx.save(CxpAnulacionPagoModel, objModelo);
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