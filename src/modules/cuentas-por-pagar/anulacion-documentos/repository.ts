import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { CxpAnulacionDocumentosQueryInterface } from "../../../interfaces/financiero/cuentas-por-pagar/cxpAnulacionDocumentos.interface";
import { COD_TIPO_PERSONA_PROVEEDOR } from "../../../globals/configuracion/environment";

export default class CxpAnulacionDocumentosRepository implements RepositoryInterface {
   
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAllAvanzado(cnx: EntityManager, objQuery: CxpAnulacionDocumentosQueryInterface): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cxp_movimientos.cod_movimiento AS codMovimiento,
                sri_tipo_comprobante.nom_corto AS tipoComprobante,
                CONCAT(cxp_movimientos.serie1_mov, '-',cxp_movimientos.serie2_mov  ,'-', cxp_movimientos.num_movimiento ) AS numMovimiento,
                DATE_FORMAT(cxp_movimientos.fec_documento,'%Y-%m-%d')  AS fecDocumento,
                cxp_movimientos.concepto,
                cxp_movimientos.valor_pagar AS valorPagar,
                DATE_FORMAT(cxp_movimientos.fec_vencimiento ,'%Y-%m-%d') AS validoPagar,
                ${objQuery.camposSelect}
            FROM 
                cxp_movimientos
            LEFT JOIN sri_tipo_comprobante ON sri_tipo_comprobante.cod_empresa = cxp_movimientos.cod_empresa
                AND sri_tipo_comprobante.cod_tipo_comprobante = cxp_movimientos.cod_tipo_comprobante
            LEFT JOIN cxp_abono_cuota ON cxp_abono_cuota.cod_empresa = cxp_movimientos.cod_empresa
                AND cxp_abono_cuota.cod_movimiento = cxp_movimientos.cod_movimiento 
                AND (ISNULL(cxp_abono_cuota.est_tipo_pago) OR cxp_abono_cuota.est_tipo_pago <> "AN")
            ${ objQuery.relacionesTabla }
            ${ objQuery.condiciones }
            `
        );
    }

    getAllAvanzadoCount(cnx: EntityManager, objQuery: CxpAnulacionDocumentosQueryInterface): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                COUNT(*) AS cantidad
            FROM(
                SELECT 
                    cxp_movimientos.cod_movimiento
                FROM 
                cxp_movimientos
                LEFT JOIN sri_tipo_comprobante ON sri_tipo_comprobante.cod_empresa = cxp_movimientos.cod_empresa
                    AND sri_tipo_comprobante.cod_tipo_comprobante = cxp_movimientos.cod_tipo_comprobante
                LEFT JOIN cxp_abono_cuota ON cxp_abono_cuota.cod_empresa = cxp_movimientos.cod_empresa
                    AND cxp_abono_cuota.cod_movimiento = cxp_movimientos.cod_movimiento 
                    AND (ISNULL(cxp_abono_cuota.est_tipo_pago) OR cxp_abono_cuota.est_tipo_pago <> "AN")
                ${ objQuery.relacionesTabla }
                ${ objQuery.condiciones }
            )as t
            `
        );
    }

    getByCodMovimiento(
        cnx: EntityManager,
        codEmpresa: number,
        codMovimiento: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cxp_movimientos.cod_movimiento AS codMovimiento,
                IF(
                    cxp_movimientos.tipo_beneficiario = ${COD_TIPO_PERSONA_PROVEEDOR},
                    cxp_movimientos.cod_proveedor,cxp_movimientos.cod_beneficiario 
                ) AS codBeneficiario,
                cxp_movimientos.tipo_beneficiario AS tipoBeneficiario,
                cxp_movimientos.cod_tipo_comprobante AS codTipoComprobante,
                cxp_movimientos.serie1_mov  AS serie1,
                cxp_movimientos.serie2_mov  AS serie2,
                cxp_movimientos.num_movimiento AS numMovimiento,
                cxp_movimientos.num_autorizacion AS numAutorizacion,
                IF(
                    cxp_movimientos.tipo_beneficiario = ${COD_TIPO_PERSONA_PROVEEDOR},
                    persona_proveedor.num_identificacion,persona_empleado.num_identificacion 
                ) AS numIdentificacion,
                cxp_proveedores.prov_local_exterior AS  provLocalExterior,
                CONVERT(con_cab_transaccion.cod_cab_transaccion, CHAR) AS codCabTransaccion,
                CONVERT(cxp_movimientos.cod_cab_transaccion_pago_ret, CHAR) AS codCabTransaccionPagoRet,
                con_cab_transaccion.sec_movimiento AS secMovimiento,
                cxp_movimientos.total,
                cxp_movimientos.valor_pagar AS valorPagar,
                cxp_movimientos.subtotal12 AS subtotal12,
                cxp_movimientos.subtotal0 AS subtotal0,
                cxp_movimientos.val_ICE AS valIce,
                cxp_movimientos.val_IRBPNR AS valIrbpnr,
                cxp_movimientos.cod_moneda AS codMoneda,
                con_cab_transaccion.cod_tipo_mov AS codTipoAsiento,
                cxp_movimientos.cod_tipo_sustento AS codTipoSustento,
                cxp_movimientos.nivel_aprobacion AS nivelAprobacion,
                DATE_FORMAT(cxp_movimientos.fec_documento ,'%Y-%m-%d') AS fecDocumento,
                DATE_FORMAT(cxp_movimientos.fec_retencion  ,'%Y-%m-%d') AS fecRetencion,
                DATE_FORMAT(cxp_movimientos.fec_ingreso,'%Y-%m-%d') AS fecIngreso,
                DATE_FORMAT(cxp_movimientos.fec_vencimiento ,'%Y-%m-%d') AS fecVencimiento,
                cxp_movimientos.est_tipo_factura AS codTipoDocumento,
                cxp_movimientos.cod_forma_pago AS codFormaPago,
                cxp_movimientos.cod_vale_por_liquidar AS codValePorLiquidar,
                caj_bank_movimiento_caja.monto,
                cxp_movimientos.cod_forma_pago_sri AS codFormaPagoSri,
                cxp_movimientos.concepto,
                con_cab_transaccion.cod_sucursal AS codSucursal,
                imp_embarque_mov_cxp.cod_embarque AS codEmbarque,
                cxp_movimientos.iva
            FROM
                cxp_movimientos
            LEFT JOIN cxp_autorizacion_proveedor ON cxp_autorizacion_proveedor.cod_empresa = cxp_movimientos.cod_empresa
                AND cxp_autorizacion_proveedor.cod_proveedor = cxp_movimientos.cod_proveedor
            LEFT JOIN con_cab_transaccion ON con_cab_transaccion.cod_empresa = cxp_movimientos.cod_empresa
                AND con_cab_transaccion.cod_cab_transaccion = cxp_movimientos.cod_cab_transaccion
            LEFT JOIN cxp_proveedores ON cxp_proveedores.cod_empresa = cxp_movimientos.cod_empresa
                AND cxp_proveedores.cod_proveedor = cxp_movimientos.cod_proveedor
            LEFT JOIN persona persona_proveedor ON persona_proveedor.cod_persona = cxp_proveedores.cod_persona
            LEFT JOIN rol_empleado ON rol_empleado.cod_empresa = cxp_movimientos.cod_empresa
                AND rol_empleado.cod_empleado = cxp_movimientos.cod_beneficiario
            LEFT JOIN persona persona_empleado ON persona_empleado.cod_persona = rol_empleado.cod_persona
            LEFT JOIN caj_bank_movimiento_caja ON caj_bank_movimiento_caja.cod_empresa = cxp_movimientos.cod_empresa
                AND caj_bank_movimiento_caja.sec_movimientos_caja =  cxp_movimientos.cod_vale_por_liquidar
            LEFT JOIN imp_embarque_mov_cxp ON imp_embarque_mov_cxp.cod_empresa = cxp_movimientos.cod_empresa
                AND imp_embarque_mov_cxp.cod_movimiento = cxp_movimientos.cod_movimiento
            WHERE
                cxp_movimientos.cod_empresa = ${ codEmpresa }
                AND cxp_movimientos.cod_movimiento = ${ codMovimiento }
            `
        )
    }

    getTotalAbonado(
        cnx: EntityManager,
        codEmpresa: number,
        codMovimiento: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                SUM(IFNULL(cxp_cuota_movimiento.abono, 0)) AS abonado
            FROM
                cxp_movimientos
            LEFT JOIN cxp_cuota_movimiento ON cxp_cuota_movimiento.cod_empresa = cxp_movimientos.cod_empresa
                AND  cxp_cuota_movimiento.cod_movimiento = cxp_movimientos.cod_movimiento
            WHERE
                cxp_movimientos.cod_empresa = ${codEmpresa }
                AND cxp_movimientos.cod_movimiento = ${codMovimiento }
                AND cxp_cuota_movimiento.est_cuota='A'
            GROUP BY cxp_movimientos.cod_movimiento
            `
        )
    }

    getCountPrestamo(
        cnx: EntityManager,
        codEmpresa: number,
        codMovimiento: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                Count(*) AS cantidad
            FROM
                rol_cab_prestamo
            WHERE
                cod_empresa = ${codEmpresa }
                AND cod_movimiento_cxp = ${codMovimiento }
            `
        )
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