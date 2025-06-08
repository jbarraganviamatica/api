import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';
import { CxpProvicionMovimientosModel } from '../../../entities/CxpProvicionMovimientosModel';

export default class CxpProvisionMovimientoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error('Method not implemented.');
    }

    getAllDocProveedorByCodMovimiento(
        cnx: EntityManager,
        codEmpresa: number,
        codMovimiento: number
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT 
                cxp_prov_mov.cod_cuenta AS codCuenta,
                plan_cta.nro_cuenta_larga AS numCuenta,
                plan_cta.nom_cuenta AS ctaContable,
                cxp_prov_mov.estado_graba_iva AS grabaIva,
                cxp_prov_mov.monto,
                cxp_prov_mov.ICE AS ice,
                cxp_prov_mov.IRBPNR AS irbpnr,
                cxp_prov_mov.cod_tipo_sustento AS credTributario,
                cxp_prov_mov.cod_declaracion AS declaracion,
                cxp_prov_mov.cod_retencion_fte AS retFte,
                sri_cta_ret_fte.porcentaje_ret AS porcRetFte,
                cxp_prov_mov.cod_retencion_iva AS retIva,
                sri_cta_ret_iva.porcentaje_ret AS porcRetIva,
                cxp_prov_mov.tipo_pago AS tipoPago,
                (CASE
                    WHEN cxp_prov_mov.tipo_pago = 'B' THEN 'BIEN'
                    WHEN cxp_prov_mov.tipo_pago = 'S' THEN 'SERVICIO'
                END) AS nomTipoPago,
                cxp_prov_mov.cod_centro_costo AS codCentroCosto,
                con_centro_costo.descripcion AS nomCentroCosto,
                cxp_prov_mov.cod_impuesto AS codImpuesto
            FROM 
                cxp_provicion_movimientos cxp_prov_mov
            INNER JOIN con_plan_cuenta plan_cta ON cxp_prov_mov.cod_empresa = plan_cta.cod_empresa 
                AND cxp_prov_mov.cod_cuenta = plan_cta.cod_cuenta
            LEFT JOIN con_centro_costo ON cxp_prov_mov.cod_empresa = con_centro_costo.cod_empresa 
                AND cxp_prov_mov.cod_centro_costo = con_centro_costo.cod_centro_costo 
            LEFT JOIN sri_cuenta_retencion sri_cta_ret_fte ON cxp_prov_mov.cod_empresa = sri_cta_ret_fte.cod_empresa
            	AND cxp_prov_mov.cod_retencion_fte = sri_cta_ret_fte.cod_retencion
            LEFT JOIN sri_cuenta_retencion sri_cta_ret_iva ON cxp_prov_mov.cod_empresa = sri_cta_ret_iva.cod_empresa
            	AND cxp_prov_mov.cod_retencion_iva = sri_cta_ret_iva.cod_retencion
            WHERE 
                cxp_prov_mov.cod_empresa = ${codEmpresa}
            AND cxp_prov_mov.cod_movimiento = ${codMovimiento}  
            `
        );
    }

    getAllByCodMovimiento(
        cnx: EntityManager,
        codEmpresa: number,
        codMovimiento: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_movimiento AS codMovimiento
            FROM 
                cxp_provicion_movimientos
            WHERE 
                cod_empresa = ${ codEmpresa }
            AND cod_movimiento = ${ codMovimiento }  
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CxpProvicionMovimientosModel): Promise<CxpProvicionMovimientosModel> {
        return cnx.save(CxpProvicionMovimientosModel, objModelo);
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