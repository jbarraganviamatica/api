import { EntityManager, UpdateResult } from 'typeorm';
import { CxpMovimientosModel } from '../../../entities/cxpMovimientosModel';
import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { AneImpAtsQueryInterface } from '../../../interfaces/financiero/anexos-impuestos/ats.interface';
import { 
    ConCuentaRetencionEnum, 
    ConTipoComprobanteEnum, 
    ConTipoImpuestoEnum, 
    SriTipoRetencionEnum 
} from '../../../enum/atsEnum';

export default class AneImpAtsRepository implements RepositoryInterface {

    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error('Method not implemented.');
    }

    getAllCompras(cnx: EntityManager, objQuery: AneImpAtsQueryInterface): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cxp_movimientos.cod_movimiento AS codMov,
                view_persona_proveedor.num_identificacion AS ciRuc,
                sri_tipo_comprobante.nom_corto AS tipoComprobante,
                DATE_FORMAT(cxp_movimientos.fec_ingreso, '%Y-%m-%d') AS fecRegistro,
                cxp_movimientos.serie1_mov AS establecimiento,
                cxp_movimientos.serie2_mov AS puntoEmision,
                cxp_movimientos.num_movimiento AS secuencial,
                DATE_FORMAT(cxp_movimientos.fec_documento, '%Y-%m-%d') AS fecEmision,
                cxp_movimientos.num_autorizacion AS autorizacion,
                cxp_movimientos.subtotal0 AS baseNoGraIva,
                cxp_movimientos.subtotal12 AS baseImponible,
                SUM(IFNULL(movimiento_iva.valor,0)) AS montoIva,
				SUM(IFNULL(movimientos_ice.valor,0)) AS montoIce,
                SUM(IFNULL(ret_bienes.valor,0)) AS valorRetBienes30,
                SUM(IFNULL(ret_servicios.valor,0)) AS valorRetServicios70,
                SUM(IFNULL(ret_serv_cien.valor,0)) AS valRetServ100,
                ROUND((SUM(IFNULL(ret_bienes.valor,0)) + SUM(IFNULL(ret_servicios.valor,0)) + SUM(IFNULL(ret_serv_cien.valor,0))), 2) AS totalRetIva,
                cxp_ret_movimientos.cod_retencion AS codRetencion
            FROM
                cxp_movimientos
            ${objQuery.relacionesTabla}
            ${objQuery.condiciones}
            GROUP BY cxp_movimientos.cod_movimiento
            `
        );
    }

    getAllCountCompras(cnx: EntityManager, objQuery: AneImpAtsQueryInterface): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(cxp_movimientos.cod_movimiento) AS cantCompras,
                SUM(cxp_movimientos.subtotal12) AS totalBaseImponible,
                SUM(cxp_movimientos.subtotal0) AS totalBaseNoGrabaIva
            FROM
                cxp_movimientos
            ${objQuery.relacionesTabla}
            ${objQuery.condiciones}
            AND sri_tipo_comprobante.nom_corto != 'N/C'
            `
        );
    }

    getAllCountNotasCredCompras(cnx: EntityManager, objQuery: AneImpAtsQueryInterface): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(cxp_movimientos.cod_movimiento) AS cantNotasCredito,
                SUM(cxp_movimientos.subtotal12) AS totalBaseImponibleNotasCredito,
                SUM(cxp_movimientos.subtotal0) AS totalBaseNoGrabaIvaNotasCredito,
                SUM(movimiento_iva.valor) AS totalMontoIvaNotasCredito
            FROM
                cxp_movimientos
            ${objQuery.relacionesTabla}
            ${objQuery.condiciones}
            AND sri_tipo_comprobante.nom_corto = 'N/C'
            `
        );
    }

    getByCodCompras(
        cnx: EntityManager,
        codEmpresa: number,
        codMovimiento: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cxp_movimientos.cod_movimiento AS codMov,
                cxp_movimientos.cod_proveedor AS codProveedor,
                cxp_movimientos.num_autorizacion AS numAutorizacion,
                cxp_movimientos.serie1_mov AS serie1Mov,
                cxp_movimientos.serie2_mov AS serie2Mov,
                cxp_movimientos.num_movimiento AS numMovimiento,
                cxp_movimientos.cod_tipo_sustento AS codTipoSustento,
                sri_tipo_sustento.descripcion AS tipoSustento,
                DATE_FORMAT(cxp_movimientos.fec_documento, '%Y-%m-%d') AS fecDocumento,
                DATE_FORMAT(cxp_movimientos.fec_vencimiento , '%Y-%m-%d') AS fecVencimiento,
                cxp_movimientos.cod_tipo_comprobante AS codTipoComprobante,
                sri_tipo_comprobante.nom_largo AS tipoComprobante,
                cxp_movimientos.concepto AS detalle
            FROM
                cxp_movimientos
            INNER JOIN sri_tipo_comprobante ON cxp_movimientos.cod_empresa = sri_tipo_comprobante.cod_empresa
                AND cxp_movimientos.cod_tipo_comprobante = sri_tipo_comprobante.cod_tipo_comprobante
                AND sri_tipo_comprobante.cod_tipo_comprobante != '${ConTipoComprobanteEnum.Memo}'
            INNER JOIN view_persona_proveedor ON cxp_movimientos.cod_empresa = view_persona_proveedor.cod_empresa
                AND cxp_movimientos.cod_proveedor = view_persona_proveedor.cod_proveedor
            INNER JOIN sri_tipo_sustento ON cxp_movimientos.cod_empresa = sri_tipo_sustento.cod_empresa
                AND cxp_movimientos.cod_tipo_sustento = sri_tipo_sustento.cod_tipo_sustento
            LEFT JOIN cxp_imp_movimientos AS movimiento_iva ON cxp_movimientos.cod_empresa = movimiento_iva.cod_empresa
                AND cxp_movimientos.cod_movimiento = movimiento_iva.cod_movimiento
                AND movimiento_iva.cod_tipo_impuesto = ${ConTipoImpuestoEnum.Iva}
            LEFT JOIN cxp_imp_movimientos AS movimientos_ice ON cxp_movimientos.cod_empresa = movimientos_ice.cod_empresa
                AND cxp_movimientos.cod_movimiento = movimientos_ice.cod_movimiento
                AND movimiento_iva.cod_tipo_impuesto = ${ConTipoImpuestoEnum.Ice}
            LEFT JOIN cxp_ret_movimientos ret_bienes ON cxp_movimientos.cod_empresa = ret_bienes.cod_empresa
                AND cxp_movimientos.cod_movimiento = ret_bienes.cod_movimiento
                AND ret_bienes.cod_retencion = ${ConCuentaRetencionEnum.RetencionIva30}
            LEFT JOIN cxp_ret_movimientos ret_servicios ON cxp_movimientos.cod_empresa = ret_servicios.cod_empresa
                AND cxp_movimientos.cod_movimiento = ret_servicios.cod_movimiento
                AND ret_servicios.cod_retencion = ${ConCuentaRetencionEnum.RetencionIva70}
            LEFT JOIN cxp_ret_movimientos ret_serv_cien ON cxp_movimientos.cod_empresa = ret_serv_cien.cod_empresa
                AND cxp_movimientos.cod_movimiento = ret_serv_cien.cod_movimiento
                AND ret_serv_cien.cod_retencion = ${ConCuentaRetencionEnum.RetencionIva100}        
            WHERE cxp_movimientos.cod_empresa = ${codEmpresa}
                AND cxp_movimientos.cod_movimiento = ${codMovimiento}
            `
        );
    }

    getSumMontoIvaCompras(cnx: EntityManager, objQuery: AneImpAtsQueryInterface): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                SUM(movimiento_iva.valor) AS totalMontoIva
            FROM
                cxp_movimientos
            LEFT JOIN cxp_imp_movimientos AS movimiento_iva ON cxp_movimientos.cod_empresa = movimiento_iva.cod_empresa
                AND cxp_movimientos.cod_movimiento = movimiento_iva.cod_movimiento
                AND movimiento_iva.cod_tipo_impuesto = ${ConTipoImpuestoEnum.Iva}
            INNER JOIN sri_tipo_comprobante ON cxp_movimientos.cod_empresa = sri_tipo_comprobante.cod_empresa
                AND cxp_movimientos.cod_tipo_comprobante = sri_tipo_comprobante.cod_tipo_comprobante
                AND sri_tipo_comprobante.cod_tipo_comprobante != ${ConTipoComprobanteEnum.Memo}
                AND sri_tipo_comprobante.nom_corto != 'N/C'
            ${objQuery.condiciones}
            `
        )
    }

    getRowNumber(cnx: EntityManager): Promise<any>{
        return cnx.query(
            `
            SET @row_number = 0; 
            `
        );
    }

    getRetencionesIvaFte(cnx: EntityManager, objQuery: AneImpAtsQueryInterface): Promise<any[]> {
        return cnx.query(
            `
            SELECT DISTINCT
                (@row_number:=@row_number + 1) AS numReg, 
                sri_cuenta_retencion.cod_retencion AS codRetencion,
                sri_cuenta_retencion.descripcion,
                sri_cuenta_retencion.porcentaje_ret AS porcentajeRet
            FROM
                sri_cuenta_retencion
            LEFT JOIN cxp_ret_movimientos on sri_cuenta_retencion.cod_empresa = cxp_ret_movimientos.cod_empresa 
                AND sri_cuenta_retencion.cod_retencion = cxp_ret_movimientos.cod_retencion 
            LEFT JOIN cxp_movimientos ON cxp_ret_movimientos.cod_empresa = cxp_movimientos.cod_empresa
                AND cxp_ret_movimientos.cod_movimiento = cxp_movimientos.cod_movimiento
            ${objQuery.condiciones}
            AND sri_cuenta_retencion.estado_reporte = 'A'
            AND sri_cuenta_retencion.cod_retencion not in (10,11,12)
            `
        );
    }

    getAllVentas(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                (CASE
                    WHEN persona.tipo_identificacion = 'CI' THEN '05'
                    WHEN persona.tipo_identificacion = 'R' THEN '04'
                    WHEN persona.tipo_identificacion = 'PA' THEN '06'
                END) AS tipoIdentificacion,      
                persona.num_identificacion AS cliente,
                18 AS tipoCombrobante,
                COUNT(persona.num_identificacion) AS numeroComprobantes,
                0 AS baseNoGraIva,
                SUM(vts_cab_factura.subtotal_sin_iva_c) AS baseImponible,
                SUM(vts_cab_factura.subtotal_con_iva_c) AS baseImpGrav,
                SUM(vts_cab_factura.valor_iva) AS montoIva
            FROM
                vts_cab_factura
            LEFT JOIN vts_persona_cliente ON vts_cab_factura.cod_empresa = vts_persona_cliente.cod_empresa
                AND vts_cab_factura.cod_cliente = vts_persona_cliente.cod_cliente
            LEFT JOIN persona ON vts_persona_cliente.cod_persona = persona.cod_persona
            ${condiciones}
            GROUP BY vts_cab_factura.cod_cab_factura 
            `
        );
    }

    getAllCountVentas(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(vts_cab_factura.cod_cab_factura) AS cantVentas,
                SUM(vts_cab_factura.subtotal_sin_iva_c) AS totalBaseImponible,
                0 AS totalBaseNoGrabaIva,
                SUM(vts_cab_factura.valor_iva) AS totalMontoIva
            FROM
                vts_cab_factura
            LEFT JOIN vts_persona_cliente ON vts_cab_factura.cod_empresa = vts_persona_cliente.cod_empresa
                AND vts_cab_factura.cod_cliente = vts_persona_cliente.cod_cliente
            LEFT JOIN persona ON vts_persona_cliente.cod_persona = persona.cod_persona
            ${condiciones}
            `
        );
    }

    getAllRetenciones(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                (CASE
                    WHEN view_persona_proveedor.tipo_identificacion = 'CI' THEN '05'
                    WHEN view_persona_proveedor.tipo_identificacion = 'R' THEN '04'
                    WHEN view_persona_proveedor.tipo_identificacion = 'PA' THEN '06'
                END) AS tipoIdentificacion,
                view_persona_proveedor.num_identificacion AS cliente,
                DATE_FORMAT(cxc_cab_deposito.fec_deposito, '%Y-%m-%d')AS fecDeposito,
                18 AS tipoComprobante,
                cxc_det_liquidacion_tarjeta.num_comprobante AS numComprobante,
                cxc_det_liquidacion_tarjeta.referencia,
                cxc_det_liquidacion_tarjeta.num_autorizacion AS autorizacion,
                SUM(IF(sri_cuenta_retencion.cod_tipo_retencion = ${SriTipoRetencionEnum.ImpuestoIva},valor,0)) AS valorRetIva,
                SUM(IF(sri_cuenta_retencion.cod_tipo_retencion = ${SriTipoRetencionEnum.ImpuestoRenta},valor,0)) AS valorRetRenta
            FROM
                cxc_cab_deposito
            INNER JOIN view_persona_proveedor ON cxc_cab_deposito.cod_empresa = view_persona_proveedor.cod_empresa
                AND cxc_cab_deposito.cod_proveedor = view_persona_proveedor.cod_proveedor
            LEFT JOIN cxc_det_liquidacion_tarjeta ON cxc_cab_deposito.cod_empresa = cxc_det_liquidacion_tarjeta.cod_empresa
                AND cxc_cab_deposito.nro_deposito = cxc_det_liquidacion_tarjeta.nro_deposito
            INNER JOIN cxc_rubro_tarjeta ON cxc_det_liquidacion_tarjeta.cod_empresa = cxc_rubro_tarjeta.cod_empresa
                AND cxc_det_liquidacion_tarjeta.cod_rubro = cxc_rubro_tarjeta.cod_rubro
            INNER JOIN sri_cuenta_retencion ON cxc_rubro_tarjeta.cod_empresa = sri_cuenta_retencion.cod_empresa
                AND cxc_rubro_tarjeta.cod_retencion = sri_cuenta_retencion.cod_retencion
            ${condiciones}
            GROUP BY cxc_cab_deposito.nro_deposito
            AND cxc_det_liquidacion_tarjeta.num_comprobante
            `
        );
    }

    getAllAnulaciones(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_tipo_comprobante AS tipoComprobante,
                serie1_mov AS establecimiento,
                serie2_mov AS puntoEmision,
                num_movimiento AS secuencial,
                num_autorizacion AS autorizacion
            FROM
                cxp_movimientos
            INNER JOIN persona ON cxp_movimientos.cod_persona = persona.cod_persona
            ${condiciones}
            `
        );
    }

    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error('Method not implemented.');
    }

    updateCompras(
        cnx: EntityManager,
        codEmpresa: number,
        codMovimiento: number,
        objModelo: CxpMovimientosModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CxpMovimientosModel,
            {
                codEmpresa,
                codMovimiento
            },
            objModelo
        );
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }

}