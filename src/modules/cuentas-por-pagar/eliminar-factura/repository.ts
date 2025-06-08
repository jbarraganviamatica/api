import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class CxpEliminarFacturaRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                mov.cod_movimiento AS codMovimiento,
                sri_tipo_comprobante.nom_corto AS tipo,
                mov.num_movimiento AS numMovimiento,
                DATE_FORMAT(mov.fec_documento,'%Y-%m-%d') AS fecDocumento,
                IF(
                    persona.nombre_comercial = '' 
                    OR persona.nombre_comercial IS NULL,
                    IF(
                        persona.razon_social = '' 
                        OR persona.razon_social IS NULL,
                        CONCAT(persona.nombres,' ',persona.apellidos),
                        persona.razon_social
                        ),
                    persona.nombre_comercial
                ) as proveedor,
                mov.concepto,
                mov.valor_pagar AS valorPagar,
                DATE_FORMAT(mov.fec_vencimiento ,'%Y-%m-%d') AS fecVencimiento
            FROM 
                cxp_movimientos mov
            LEFT JOIN cxp_proveedores ON cxp_proveedores.cod_empresa = mov.cod_empresa
                AND cxp_proveedores.cod_proveedor = mov.cod_proveedor 
            LEFT JOIN persona ON persona.cod_persona = cxp_proveedores.cod_persona
            LEFT JOIN sri_tipo_comprobante ON sri_tipo_comprobante.cod_empresa = mov.cod_empresa
                AND sri_tipo_comprobante.cod_tipo_comprobante = mov.cod_tipo_comprobante
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(mov.cod_movimiento) AS cantidad
            FROM 
            cxp_movimientos mov
            LEFT JOIN cxp_proveedores ON cxp_proveedores.cod_empresa = mov.cod_empresa
                AND cxp_proveedores.cod_proveedor = mov.cod_proveedor 
            LEFT JOIN persona ON persona.cod_persona = cxp_proveedores.cod_persona
            LEFT JOIN sri_tipo_comprobante ON sri_tipo_comprobante.cod_empresa = mov.cod_empresa
                AND sri_tipo_comprobante.cod_tipo_comprobante = mov.cod_tipo_comprobante
            ${ condiciones }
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
                mov.cod_movimiento AS codMovimiento,
                mov.total,
                mov.serie1_mov AS serie1,
                mov.serie2_mov AS serie2,
                mov.num_movimiento AS numMovimiento,
                con_cab_transaccion.cod_cab_transaccion AS codCabTransaccion,
                con_cab_transaccion.sec_movimiento AS secMovimiento,
                con_cab_transaccion.cod_tipo_mov AS tipoAsiento,
                mov.cod_proveedor AS codProveedor,
                mov.est_tipo_factura AS estTipoFactura,
                mov.cod_tipo_comprobante AS codTipoComprobante,
                mov.cod_tipo_sustento AS codTipoSustento,
                mov.nro_ref_factura AS nroRefFactura,
                DATE_FORMAT(mov.fec_documento,'%Y-%m-%d') AS fecDocumento,
                DATE_FORMAT(mov.fec_ingreso  ,'%Y-%m-%d') AS fecIngreso,
                DATE_FORMAT(mov.fec_vencimiento ,'%Y-%m-%d') AS fecVencimiento,
                mov.cod_vale_por_liquidar AS codValePorLiquidar,
                mov.valor_pagar AS valorPagar,
                mov.concepto,
                mov.num_autorizacion AS numAutorizacion,
                DATE_FORMAT(cxp_autorizacion_proveedor.fec_caducidad ,'%Y-%m-%d') AS fecCaducidad,
                mov.cod_orden_compra AS codOrdenCompra,
                mov.cod_orden_pago  AS codOrdenPago,
                mov.cod_forma_pago AS codFormaPago
            FROM 
                cxp_movimientos mov
            LEFT JOIN cxp_proveedores ON  cxp_proveedores.cod_empresa = mov.cod_empresa
                AND cxp_proveedores.cod_proveedor = mov.cod_proveedor
            LEFT JOIN con_cab_transaccion ON con_cab_transaccion.cod_empresa = mov.cod_empresa
                and  con_cab_transaccion.cod_cab_transaccion = mov.cod_cab_transaccion
            LEFT JOIN cxp_autorizacion_proveedor ON  cxp_autorizacion_proveedor.cod_empresa = mov.cod_empresa 
                and cxp_autorizacion_proveedor.sec_autorizacion_prov = mov.num_autorizacion  
            WHERE 
                mov.cod_empresa = ${ codEmpresa }
            AND mov.cod_movimiento = ${ codMovimiento }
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