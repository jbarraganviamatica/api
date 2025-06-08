import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { CxpMovimientosModel } from '../../../entities/cxpMovimientosModel';
import { SRI_COD_TIPO_COMPROBANTE_FAC } from "../../../globals/configuracion/environment";
import { CxpMovimientoGetByCodProveedorAndDocInterface } from "../../../interfaces/financiero/cuentas-por-pagar/cxpMovimiento.interface";

export default class CxpMovimientoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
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
                DATE_FORMAT(cxp_mov.fec_documento,'%Y-%m-%d') AS fecDocumento,
                cxp_mov.cod_proveedor AS codProveedor,
                cxp_mov.cod_persona AS codPersona,
                cxp_mov.serie1_mov AS serie1Mov,
                cxp_mov.serie2_mov AS serie2Mov,
                cxp_mov.num_movimiento AS numMovimiento,
                con_cab_transac.sec_movimiento AS secMovimiento,
                CONVERT(con_cab_transac.cod_cab_transaccion, CHAR) AS codCabTransaccion,
                con_cab_transac.cod_modulo AS codModulo,
                cxp_mov.est_documento AS estDocumento,
                cxp_mov.cod_punto_venta_lc AS codPuntoVentaLc,
                cxp_mov.total,
                cxp_mov.valor_pagar AS valorPagar,
                cxp_mov.num_autorizacion AS numAutorizacion,
                cxp_mov.ruta_xml AS rutaXml,
                cxp_mov.ruta_reader AS rutaReader
            FROM 
                cxp_movimientos cxp_mov
            LEFT JOIN con_cab_transaccion con_cab_transac ON cxp_mov.cod_empresa = con_cab_transac.cod_empresa 
                AND cxp_mov.cod_cab_transaccion = con_cab_transac.cod_cab_transaccion 
            WHERE 
                cxp_mov.cod_empresa = ${ codEmpresa }
            AND cxp_mov.cod_movimiento = ${ codMovimiento }
            `
        );
    }

    getAutocomplete(
        cnx: EntityManager,
        codEmpresa: number,
        campoBusqueda: string
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cxp_mov.cod_proveedor as codProveedor,
                persona.nombre_comercial as nombreComercial,
                CONCAT(persona.nombres, ' ', persona.apellidos) as proveedor,
                tipo_comp.nom_corto as nomCorto,
                CONCAT(cxp_mov.serie1_mov,'-',cxp_mov.serie2_mov ,'-',cxp_mov.num_movimiento) as numFactura, 
                CONCAT(cxp_mov.serie1_mov,'-',cxp_mov.serie2_mov,'-',cxp_mov.num_movimiento, ' - ', persona.nombres, ' - ', 
                cxp_mov.cod_proveedor, ' - ',cxp_mov.total, ' - ', cxp_mov.cod_movimiento)  as cuentas            
            FROM
                cxp_movimientos cxp_mov
            LEFT JOIN cxp_proveedores ON cxp_proveedores.cod_empresa = cxp_mov.cod_empresa 
	            AND cxp_proveedores.cod_proveedor = cxp_mov.cod_proveedor
            LEFT JOIN persona on persona.cod_persona = cxp_proveedores.cod_persona
            LEFT JOIN sri_tipo_comprobante tipo_comp ON tipo_comp.cod_empresa = cxp_mov.cod_empresa
	            AND tipo_comp.cod_tipo_comprobante = cxp_mov.cod_tipo_comprobante
            WHERE
                cxp_mov.cod_empresa = ${codEmpresa}
                AND cxp_mov.est_documento = 'A'
	            AND cxp_mov.cod_tipo_comprobante ='${SRI_COD_TIPO_COMPROBANTE_FAC}'
                AND cxp_mov.num_movimiento like '%${campoBusqueda}%' OR 
	            cxp_mov.concepto  like '%${campoBusqueda}%' OR
                UCASE(CONCAT (persona.nombres,' ',persona.apellidos)) LIKE '%${campoBusqueda}%'
	            OR UCASE (CONCAT(cxp_mov.serie1_mov, '-',cxp_mov.serie2_mov,'-', cxp_mov.num_movimiento )) LIKE '%${campoBusqueda}%'
                
            `
        );
    }

    getAutocompleteNotaCredito(
        cnx: EntityManager,
        condiciones: string
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cxp_movimientos.cod_movimiento as codMovimiento,
                cuota_mov.sec_cuota as secCuota,
                cxp_movimientos.num_movimiento as numMovimiento,
                cxp_movimientos.concepto,
                CONCAT(cxp_movimientos.cod_movimiento,' ', cxp_movimientos.concepto, ' ', cuota_mov.saldo) as notaCredito        
            FROM
                cxp_movimientos
            inner join cxp_cuota_movimiento cuota_mov on cuota_mov.cod_empresa = cxp_movimientos.cod_empresa 
                AND cuota_mov.cod_movimiento = cxp_movimientos.cod_movimiento
            ${condiciones}
            `
        );
    }

    getMovByCodProveedorAndDoc(
        cnx: EntityManager, 
        condiciones: CxpMovimientoGetByCodProveedorAndDocInterface
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_movimiento AS codMovimiento,
                DATE_FORMAT(fec_documento, '%Y-%m-%d') AS fecDocumento
            FROM
                cxp_movimientos
            WHERE 
                cod_empresa = ${ condiciones.codEmpresa }
            AND cod_proveedor = ${ condiciones.codProveedor }
            AND num_autorizacion = '${ condiciones.numAutorizacion }'
            AND serie1_mov = '${ condiciones.serie1Mov }'
            AND serie2_mov = '${ condiciones.serie2Mov }'
            AND num_movimiento = '${ condiciones.numMovimiento }'
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CxpMovimientosModel): Promise<CxpMovimientosModel> {
        return cnx.save(CxpMovimientosModel, objModelo);
    }
    
    update(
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
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: string | number, 
        objModelo: any
    ): Promise<any> {
        throw new Error("Method not implemented.");
    }
    
}