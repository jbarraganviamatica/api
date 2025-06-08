import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';

export default class CxpModificarRetencionRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                mov.cod_movimiento AS codMovimiento,
                ret_mov.cod_sec_retencion AS codSecRetencion,
                tipo_comp.nom_corto AS tipo,
                CONCAT(mov.serie1_mov,' ', mov.serie2_mov, ' ', mov.num_movimiento) as nroMovimiento,
                sri_tipo.abreviacion as tipoRetencion,
                ret_mov.nro_serie_retencion AS nroRetencion,
                IF(
                    proveedor.nombre_comercial = '' 
                    OR proveedor.nombre_comercial IS NULL,
                    IF(
                        proveedor.razon_social = '' 
                        OR proveedor.razon_social IS NULL,
                        CONCAT(proveedor.nombres,' ',proveedor.apellidos),
                        proveedor.razon_social
                    ),
                    proveedor.razon_social 
                ) AS proveedor,
                mov.concepto,
                ret_mov.valor,
                DATE_FORMAT(mov.fec_ingreso,'%Y-%m-%d') AS fecIngreso,
                (CASE 
                                WHEN mov.est_pago_documento  = 'P' THEN 'Parcial'
                                WHEN mov.est_pago_documento = 'T' THEN 'Total'
                                ELSE 'Pendiente'
                END) AS estado
            FROM
                cxp_movimientos mov
            LEFT JOIN cxp_proveedores ON  cxp_proveedores.cod_empresa = mov.cod_empresa
                AND cxp_proveedores.cod_proveedor = mov.cod_proveedor
            LEFT JOIN persona proveedor ON proveedor.cod_persona = cxp_proveedores.cod_persona
            LEFT JOIN sri_tipo_comprobante tipo_comp ON tipo_comp.cod_empresa = mov.cod_empresa
                AND tipo_comp.cod_tipo_comprobante = mov.cod_tipo_comprobante
            LEFT JOIN cxp_ret_movimientos ret_mov ON ret_mov.cod_empresa = mov.cod_empresa
                AND ret_mov.cod_movimiento =  mov.cod_movimiento
            LEFT JOIN sri_cuenta_retencion sri_cuenta ON sri_cuenta.cod_empresa = mov.cod_empresa
                AND sri_cuenta.cod_retencion = ret_mov.cod_retencion
            LEFT JOIN sri_tipo_retencion sri_tipo ON sri_tipo.cod_empresa = mov.cod_empresa
                AND sri_tipo.cod_tipo_retencion = sri_cuenta.cod_tipo_retencion
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(*) AS cantidad 
            from
                (   SELECT 
                        mov.cod_movimiento
                    FROM 
                    cxp_movimientos mov
                    LEFT JOIN cxp_proveedores ON  cxp_proveedores.cod_empresa = mov.cod_empresa
                        AND cxp_proveedores.cod_proveedor = mov.cod_proveedor
                    LEFT JOIN persona proveedor ON proveedor.cod_persona = cxp_proveedores.cod_persona
                    LEFT JOIN sri_tipo_comprobante tipo_comp ON tipo_comp.cod_empresa = mov.cod_empresa
                        AND tipo_comp.cod_tipo_comprobante = mov.cod_tipo_comprobante
                    LEFT JOIN cxp_ret_movimientos ret_mov ON ret_mov.cod_empresa = mov.cod_empresa
                        AND ret_mov.cod_movimiento =  mov.cod_movimiento
                    LEFT JOIN sri_cuenta_retencion sri_cuenta ON sri_cuenta.cod_empresa = mov.cod_empresa
                        AND sri_cuenta.cod_retencion = ret_mov.cod_retencion
                    LEFT JOIN sri_tipo_retencion sri_tipo ON sri_tipo.cod_empresa = mov.cod_empresa
                        AND sri_tipo.cod_tipo_retencion = sri_cuenta.cod_tipo_retencion   
                    ${ condiciones }
                ) as t
            `
        );
    }

    getByCodMovimientoAndCodSecRetencion(
        cnx: EntityManager,
        codEmpresa: number,
        codMovimiento: number,
        codSecRetencion: number,
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                mov.cod_movimiento AS codMovimiento,
                mov.cod_proveedor AS codProveedor,
                mov.concepto AS detalle,
                CONVERT(con_cab_transaccion.cod_cab_transaccion, CHAR) AS codCabTransaccion,
                CONCAT('RETENCIONES NUM ',ret_mov.nro_serie_retencion) AS glosa,
                ret_mov.nro_serie_retencion AS nroSerieRetencion,
                sri_cuenta_retencion.cod_cuenta as codCuenta,
                sri_cuenta_retencion.descripcion AS descripcionRetencion,
                sri_cuenta_retencion.porcentaje_ret AS porcentajeRet,
                ret_mov.cod_retencion AS codRetencion
            FROM
                cxp_movimientos mov
            LEFT JOIN cxp_ret_movimientos ret_mov ON ret_mov.cod_empresa = mov.cod_empresa
                AND ret_mov.cod_movimiento = mov.cod_movimiento
            LEFT JOIN con_cab_transaccion ON con_cab_transaccion.cod_empresa = mov.cod_empresa
                AND  con_cab_transaccion.cod_cab_transaccion = mov.cod_cab_transaccion
            LEFT JOIN sri_cuenta_retencion on sri_cuenta_retencion.cod_empresa = mov.cod_empresa
            	and sri_cuenta_retencion.cod_retencion = ret_mov.cod_retencion 
            WHERE
                mov.cod_empresa = ${codEmpresa}
                AND mov.cod_movimiento = ${codMovimiento}
                AND ret_mov.cod_sec_retencion  = ${codSecRetencion}
            `
        );
    }

    getByCodMovimientoAndNroSerieRetencion(
        cnx: EntityManager,
        codEmpresa: number,
        codMovimiento: number,
        nroSerieRetencion: string,
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_movimiento AS codMovimiento
            FROM
                cxp_ret_movimientos 
            WHERE
                cod_empresa = ${codEmpresa}
                AND cod_movimiento = ${codMovimiento}
                AND nro_serie_retencion  = '${nroSerieRetencion}'
            `
        );
    }

    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<UpdateResult> {
        throw new Error('Method not implemented.');
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<any> {
        throw new Error('Method not implemented.');
    }

}