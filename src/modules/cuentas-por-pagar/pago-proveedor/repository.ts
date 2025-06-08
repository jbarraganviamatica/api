import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { CxpPagoProveedorQueryInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpPagoProveedor.interface';

export default class CxpPagoProveedorRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }
    
    getAllAvanzado(cnx: EntityManager, objQuery: CxpPagoProveedorQueryInterface): Promise<any[]> {
        return cnx.query(
            `
                SELECT 
                    cxp_mov.cod_movimiento AS codMovimiento,
                    cxp_mov.cod_tipo_comprobante AS codTipoComprobante,
                    sri_tipo_comp.nom_corto AS nomTipoComprobante,
                    CONCAT(cxp_mov.serie1_mov, '-', cxp_mov.serie2_mov, '-', cxp_mov.num_movimiento) AS numMovimiento,
                    DATE_FORMAT(cxp_mov.fec_ingreso, '%Y-%m-%d') AS fecIngreso,
                    DATE_FORMAT(cxp_mov.fec_documento, '%Y-%m-%d') AS fecDocumento,
                    cxp_cuota_mov.sec_cuota AS secCuota,
                    cxp_cuota_mov.valor_cuota AS valorCuota,
                    cxp_cuota_mov.abono,
                    cxp_cuota_mov.saldo,
                    DATE_FORMAT(cxp_mov.fec_vencimiento, '%Y-%m-%d') AS fecVencimiento,
                    cxp_mov.concepto AS comentario,
                    (CASE
                        WHEN cxp_mov.est_documento = 'A' THEN 'Activo'
                        WHEN cxp_mov.est_documento = 'I' THEN 'Inactivo'
                    END) AS estado,
                    cxp_mov.tipo_beneficiario AS tipoBeneficiario,
                    ${ objQuery.camposSelect }
                FROM
                    cxp_movimientos cxp_mov
                ${ objQuery.relacionesTabla }
                ${ objQuery.condiciones }
            `
        );
    }

    getAllAvanzadoCount(cnx: EntityManager, objQuery: CxpPagoProveedorQueryInterface): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(cxp_mov.cod_movimiento) AS cantidad
            FROM
                cxp_movimientos cxp_mov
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