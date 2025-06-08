import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { CxpPagosAbonosQueryInterface } from "../../../interfaces/financiero/cuentas-por-pagar/cxpPagosAbonos.interface";
import { COD_MODULO_CUENTAS_POR_PAGAR } from "../../../globals/configuracion/environment";

export default class CxpAprobSolicPagoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }
    
    getAllAvanzado(cnx: EntityManager, objQuery: CxpPagosAbonosQueryInterface): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cxp_movimientos.cod_movimiento AS codMovimiento,
                tipo_comprobante.nom_corto as tipo,
                CONCAT(cxp_movimientos.serie1_mov, '-', cxp_movimientos.serie2_mov, '-', cxp_movimientos.num_movimiento) AS numero,
                DATE_FORMAT(cxp_movimientos.fec_ingreso, '%Y-%m-%d') AS fecIngreso,
                DATE_FORMAT(cxp_movimientos.fec_documento , '%Y-%m-%d') as fecDocumento,
                cxp_cuota_mov.sec_cuota as secCuota,
                cxp_cuota_mov.valor_cuota as valorCuota,
                cxp_cuota_mov.abono,
                cxp_cuota_mov.saldo,
                DATE_FORMAT(cxp_movimientos.fec_vencimiento  , '%Y-%m-%d') as fecVencimiento,
                cxp_movimientos.concepto,
                if(cxp_cuota_mov.est_aprobacion = 'A','Aprobado', 'No Aprobado')AS estado,
                "Vencida" AS vigencia,
                cxp_forma_pago.descripcion as formaPago,
                IFNULL(cxp_movimientos.cod_proveedor,cxp_movimientos.cod_beneficiario) as codBeneficiario,
                ${objQuery.camposSelect}
            FROM 
                cxp_movimientos
            LEFT JOIN sri_tipo_comprobante tipo_comprobante ON tipo_comprobante.cod_empresa = cxp_movimientos.cod_empresa
                AND tipo_comprobante.cod_tipo_comprobante = cxp_movimientos.cod_tipo_comprobante
            LEFT JOIN cxp_forma_pago ON cxp_forma_pago.cod_empresa = cxp_movimientos.cod_empresa 
                    AND cxp_forma_pago.cod_forma_pago = cxp_movimientos.cod_forma_pago 
                    AND cxp_forma_pago.cod_modulo = ${COD_MODULO_CUENTAS_POR_PAGAR}
            INNER JOIN cxp_cuota_movimiento cxp_cuota_mov ON cxp_movimientos.cod_empresa = cxp_cuota_mov.cod_empresa 
                 AND cxp_movimientos.cod_movimiento = cxp_cuota_mov.cod_movimiento 
                 AND (cxp_cuota_mov.tipo_cuota IS NULL OR cxp_cuota_mov.tipo_cuota != 'R')
                 AND (cxp_cuota_mov.est_pago_cuota IS NULL OR cxp_cuota_mov.est_pago_cuota != 'T')
                    AND (cxp_cuota_mov.est_aprobacion IS NULL OR cxp_cuota_mov.est_aprobacion != 'AP') 
            ${ objQuery.relacionesTabla }
            ${ objQuery.condiciones }
            `
        );
    }

    getAllAvanzadoCount(cnx: EntityManager, objQuery: CxpPagosAbonosQueryInterface): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(DISTINCT  cxp_movimientos.cod_movimiento) AS cantidad
            FROM 
                cxp_movimientos
            LEFT JOIN sri_tipo_comprobante tipo_comprobante ON tipo_comprobante.cod_empresa = cxp_movimientos.cod_empresa
                AND tipo_comprobante.cod_tipo_comprobante = cxp_movimientos.cod_tipo_comprobante
            LEFT JOIN cxp_forma_pago ON cxp_forma_pago.cod_empresa = cxp_movimientos.cod_empresa 
                    AND cxp_forma_pago.cod_forma_pago = cxp_movimientos.cod_forma_pago 
                    AND cxp_forma_pago.cod_modulo = ${COD_MODULO_CUENTAS_POR_PAGAR}
            INNER JOIN cxp_cuota_movimiento cxp_cuota_mov ON cxp_movimientos.cod_empresa = cxp_cuota_mov.cod_empresa 
                 AND cxp_movimientos.cod_movimiento = cxp_cuota_mov.cod_movimiento 
                 AND (cxp_cuota_mov.tipo_cuota IS NULL OR cxp_cuota_mov.tipo_cuota != 'R')
                 AND (cxp_cuota_mov.est_pago_cuota IS NULL OR cxp_cuota_mov.est_pago_cuota != 'T')
                    AND (cxp_cuota_mov.est_aprobacion IS NULL OR cxp_cuota_mov.est_aprobacion != 'AP') 
            ${ objQuery.relacionesTabla }
            ${ objQuery.condiciones }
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