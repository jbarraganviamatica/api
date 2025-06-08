import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult, DeleteResult } from 'typeorm';
import { CxpImpMovimientosModel } from "../../../entities/cxpImpMovimientosModel";
import { CxpImptoMovimientoClavesInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpImptoMovimiento.interface';

export default class CxpImptoMovimientoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAllDocProveedorByCodMovimiento(
        cnx: EntityManager,
        codEmpresa: number,
        codMovimiento: number
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT 
                cxp_imp_mov.sec_imp_factura AS item,
                cxp_imp_mov.cod_impuesto AS codImpuesto,
                cxp_imp_mov.cod_tipo_impuesto AS codTipoImpuesto,
                cxp_imp_mov.cod_cuenta AS codCuenta,
                con_plan_cuenta.nom_cuenta AS nomCuenta,
                sri_tipo_imp.descripcion_tipo_imp AS tipo,
                cxp_imp_mov.valor_base AS base,
                cxp_imp_mov.porcentaje,
                cxp_imp_mov.valor
            FROM 
                cxp_imp_movimientos cxp_imp_mov
            INNER JOIN sri_tipo_impuesto sri_tipo_imp ON cxp_imp_mov.cod_empresa = sri_tipo_imp.cod_empresa 
                AND cxp_imp_mov.cod_tipo_impuesto = sri_tipo_imp.cod_tipo_impuesto
            LEFT JOIN con_plan_cuenta ON con_plan_cuenta.cod_empresa = cxp_imp_mov.cod_empresa
                AND con_plan_cuenta.cod_cuenta = cxp_imp_mov.cod_cuenta
            WHERE 
                cxp_imp_mov.cod_empresa = ${codEmpresa}
            AND cxp_imp_mov.cod_movimiento = ${codMovimiento}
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
                sec_imp_factura AS secImpFactura,
                cod_tipo_impuesto AS codTipoImpuesto,
                cod_cuenta AS codCuenta
            FROM 
                cxp_imp_movimientos	
            WHERE
                cod_empresa = ${ codEmpresa }
            AND cod_movimiento = ${ codMovimiento }
            `
        );
    }

    getMaxSecImpFactura(
        cnx: EntityManager,
        codEmpresa: number,
        codMovimiento: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                MAX(sec_imp_factura) AS secImpFactura
            FROM
                cxp_imp_movimientos
            WHERE
                cod_empresa = ${ codEmpresa }
            AND cod_movimiento = ${ codMovimiento }
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CxpImpMovimientosModel): Promise<CxpImpMovimientosModel> {
        return cnx.save(CxpImpMovimientosModel, objModelo);
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: string | number, 
        objModelo: any
    ): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: string | number, 
        objModelo: any
    ): Promise<any> {
        throw new Error("Method not implemented.");
    }
    
    hardDelete(
        cnx: EntityManager,
        objCondiciones: CxpImptoMovimientoClavesInterface
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(CxpImpMovimientosModel)
            .where('codEmpresa = :codEmpresa', { codEmpresa: objCondiciones.codEmpresa })
            .andWhere('codMovimiento = :codMovimiento', { codMovimiento: objCondiciones.codMovimiento })
            .andWhere('secImpFactura = :secImpFactura', { secImpFactura: objCondiciones.secImpFactura })
            .execute();
    }
}