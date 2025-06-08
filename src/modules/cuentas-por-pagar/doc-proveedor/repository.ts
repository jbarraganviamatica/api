import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { CxpSaldoDocProveedorGetAllInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpDocProveedor.interface';

export default class CxpDocProveedorRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT DISTINCT
                cxp_mov.cod_movimiento AS codigo,
                sri_tipo_comp.nom_corto AS tipo,
                CONCAT(cxp_mov.serie1_mov, '-', cxp_mov.serie2_mov, '-', cxp_mov.num_movimiento) AS numDocumento, 
                DATE_FORMAT(cxp_mov.fec_documento, '%Y-%m-%d') AS fecDocumento,
                DATE_FORMAT(cxp_mov.fec_pago, '%Y-%m-%d') AS fecPago,
                IF(persona.razon_social = '', CONCAT(persona.nombres, ' ', persona.apellidos), persona.razon_social) AS beneficiario,
                cxp_mov.concepto, 
                cxp_mov.subtotal0,
                cxp_mov.subtotal12,
                cxp_mov.tot_impuesto AS totImpuesto,
                cxp_mov.tot_retencion AS totRetencion,
                cxp_mov.valor_pagar AS valorPagar,
                cxp_mov.est_documento AS estDocumento
            FROM 
                cxp_movimientos cxp_mov
            INNER JOIN sri_tipo_comprobante sri_tipo_comp ON cxp_mov.cod_empresa = sri_tipo_comp.cod_empresa 
                AND cxp_mov.cod_tipo_comprobante = sri_tipo_comp.cod_tipo_comprobante 
            INNER JOIN persona ON cxp_mov.cod_persona = persona.cod_persona 
            LEFT JOIN inv_cab_movimiento inv_cab_mov ON cxp_mov.cod_empresa = inv_cab_mov.cod_empresa 
                AND cxp_mov.cod_movimiento_inv = inv_cab_mov.cod_cab_movimiento
            LEFT JOIN inv_det_movimiento inv_det_mov ON inv_cab_mov.cod_empresa = inv_det_mov.cod_empresa 
                AND inv_cab_mov.cod_cab_movimiento = inv_det_mov.cod_cab_movimiento 
            LEFT JOIN inv_producto ON inv_det_mov.cod_empresa = inv_producto.cod_empresa
                AND inv_det_mov.cod_producto = inv_producto.cod_producto 
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(DISTINCT cxp_mov.cod_movimiento) AS cantidad
            FROM 
                cxp_movimientos cxp_mov
            INNER JOIN sri_tipo_comprobante sri_tipo_comp ON cxp_mov.cod_empresa = sri_tipo_comp.cod_empresa 
                AND cxp_mov.cod_tipo_comprobante = sri_tipo_comp.cod_tipo_comprobante 
            INNER JOIN persona ON cxp_mov.cod_persona = persona.cod_persona 
            LEFT JOIN inv_cab_movimiento inv_cab_mov ON cxp_mov.cod_empresa = inv_cab_mov.cod_empresa 
                AND cxp_mov.cod_movimiento_inv = inv_cab_mov.cod_cab_movimiento
            LEFT JOIN inv_det_movimiento inv_det_mov ON inv_cab_mov.cod_empresa = inv_det_mov.cod_empresa 
                AND inv_cab_mov.cod_cab_movimiento = inv_det_mov.cod_cab_movimiento 
            LEFT JOIN inv_producto ON inv_det_mov.cod_empresa = inv_producto.cod_empresa
                AND inv_det_mov.cod_producto = inv_producto.cod_producto 
            ${ condiciones }
            `
        );
    }

    getAllSaldo(cnx: EntityManager, condiciones: CxpSaldoDocProveedorGetAllInterface): Promise<any[]> {
        return cnx.query(
            `
            call SP_CXP_DOCUMENTOS_PROVEEDOR_V3(
                ${condiciones.codEmpresa},
                '${condiciones.busqueda}',
                '${condiciones.codTipoComprobante}',
                '${condiciones.fecDesde}',
                '${condiciones.fecHasta}',
                '${condiciones.estadoMovimiento}',
                '${condiciones.estadoPagoDocumento}',
                ${condiciones.tipoBeneficiario},
                ${condiciones.codBeneficiario},
                ${condiciones.limit},
                ${condiciones.offset},
                'N');
            `
        );
    }

    getAllCountSaldo(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                COUNT(*) AS cantidad
            FROM tmp_saldos_documentos_proveedor
            ${condiciones}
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
                cxp_mov.cod_movimiento AS codMovimiento,
                cxp_mov.cod_tipo_comprobante AS codTipoComprobante,
                cxp_mov.ruta_xml AS rutaXml,
                cxp_mov.ruta_reader AS rutaReader,
                cxp_mov.tipo_beneficiario AS tipoBeneficiario,
                cxp_mov.cod_proveedor AS codProveedor,
                cxp_mov.cod_persona AS codPersona,
                cxp_mov.num_autorizacion AS numAutorizacion,
                cxp_mov.serie1_mov AS serie1Mov,
                cxp_mov.serie2_mov AS serie2Mov,
                cxp_mov.num_movimiento AS numMovimiento,
                con_cab_transac.sec_movimiento AS secMovimiento,
                CONVERT(con_cab_transac.cod_cab_transaccion, CHAR) AS codCabTransaccion,
                cxp_mov.cod_moneda AS codMoneda,
                con_cab_transac.cod_tipo_mov AS codTipoMov,
                cxp_mov.cod_tipo_sustento AS codTipoSustento,
                DATE_FORMAT(cxp_mov.fec_documento, '%Y-%m-%d') AS fecDocumento,
                DATE_FORMAT(cxp_mov.fec_ingreso, '%Y-%m-%d') AS fecIngreso,
                DATE_FORMAT(cxp_mov.fec_vencimiento, '%Y-%m-%d') AS fecVencimiento,
                cxp_mov.est_envio_sri AS estEnvioSri,
                cxp_mov.cod_forma_pago AS codFormaPago,
                cxp_mov.cod_forma_pago_sri AS codFormaPagoSri,
                cxp_mov.valor_pagar AS valorPagar,
                DATE_FORMAT(cxp_mov.fec_pago, '%Y-%m-%d') AS fecPago,
                cxp_mov.concepto AS concepto,
                cxp_mov.tipo_factura AS tipoFactura,
                cxp_mov.cod_sucursal AS codSucursal,
                inv_cab_mov.cod_bodega AS codBodega,
                cxp_mov.iva,
                cxp_mov.subtotal0,
                cxp_mov.subtotal12,
                cxp_mov.val_ICE AS valIce,
                cxp_mov.val_IRBPNR AS valIrbpnr,
                cxp_mov.total,
                cxp_mov.tot_impuesto AS totImpuesto,
                cxp_mov.tot_retencion AS totRetencion,
                CONVERT(cxp_mov.cod_movimiento_inv, CHAR) AS codMovimientoInv,
                cxp_mov.est_documento AS estDocumento
            FROM 
                cxp_movimientos cxp_mov
            INNER JOIN con_cab_transaccion con_cab_transac ON cxp_mov.cod_empresa = con_cab_transac.cod_empresa 
                AND cxp_mov.cod_cab_transaccion = con_cab_transac.cod_cab_transaccion 
            LEFT JOIN inv_cab_movimiento inv_cab_mov ON cxp_mov.cod_empresa = inv_cab_mov.cod_empresa 
                AND cxp_mov.cod_movimiento_inv = inv_cab_mov.cod_cab_movimiento 
            WHERE 
                cxp_mov.cod_empresa = ${ codEmpresa }
            AND cxp_mov.cod_movimiento = ${ codMovimiento }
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