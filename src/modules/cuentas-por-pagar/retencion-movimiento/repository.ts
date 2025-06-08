import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';
import { CxpRetMovimientosModel } from '../../../entities/CxpRetMovimientosModel';
import { CxpRetMovCondicionesInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpRetMovimientos.interface';

export default class CxpRetencionMovimientoRepository implements RepositoryInterface {
    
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
                cxp_ret_mov.cod_sec_retencion AS item,
                cxp_ret_mov.num_autorizacion_ret AS autorizacionReten,
                cxp_ret_mov.nro_serie_retencion AS numRetencion,
                sri_tipo_ret.cod_tipo_retencion AS codTipoRetencion,
                sri_tipo_ret.descripcion_tipo_ret AS tipo,
                cxp_ret_mov.cod_retencion AS codRetencion,
                sri_cta_ret.descripcion AS retencion,
                ROUND(cxp_ret_mov.valor_base, 2) AS base,
                ROUND(cxp_ret_mov.porcentaje, 2) AS porcentaje,
                ROUND(cxp_ret_mov.valor, 2) AS valor
            FROM 
                cxp_ret_movimientos cxp_ret_mov
            INNER JOIN sri_cuenta_retencion sri_cta_ret ON cxp_ret_mov.cod_empresa = sri_cta_ret.cod_empresa 
                AND cxp_ret_mov.cod_retencion = sri_cta_ret.cod_retencion 
            INNER JOIN sri_tipo_retencion sri_tipo_ret ON sri_cta_ret.cod_empresa = sri_tipo_ret.cod_empresa 
                AND sri_cta_ret.cod_tipo_retencion = sri_tipo_ret.cod_tipo_retencion
            WHERE 
                cxp_ret_mov.cod_empresa = ${ codEmpresa }
            AND cxp_ret_mov.cod_movimiento = ${ codMovimiento }
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CxpRetMovimientosModel): Promise<CxpRetMovimientosModel> {
        return cnx.save(CxpRetMovimientosModel, objModelo);
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        codMovimiento: number, 
        objModelo: CxpRetMovimientosModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CxpRetMovimientosModel,
            {
                codEmpresa,
                codMovimiento
            },
            objModelo
        );
    }

    updateCodRetencion(
        cnx: EntityManager, 
        objCond: CxpRetMovCondicionesInterface,
        objModelo: CxpRetMovimientosModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CxpRetMovimientosModel,
            {
                codEmpresa: objCond.codEmpresa,
                codMovimiento: objCond.codMovimiento,
                codSecRetencion: objCond.codSecRetencion
            },
            objModelo
        );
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