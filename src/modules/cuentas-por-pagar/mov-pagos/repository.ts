import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { CxpMovPagosModel } from "../../../entities/cxpMovPagosModel";

export default class CxpMovPagosRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAllByCodCabTransaccion(
        cnx: EntityManager,
        codEmpresa: number,
        codCabTransaccion: string,
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_forma_pago AS codFormaPago
            FROM
                cxp_mov_pagos
            WHERE
                cod_empresa = ${codEmpresa}
                AND FIND_IN_SET(
                    cxp_mov_pagos.sec_mov_pago,
                    (
                        SELECT 
                            GROUP_CONCAT(cxp_abono_cuota.sec_mov_pago) AS sec_mov_pagos 
                        FROM
                            cxp_abono_cuota 
                        WHERE cxp_abono_cuota.cod_empresa = ${codEmpresa}
                            AND cxp_abono_cuota.cod_cab_transaccion = '${codCabTransaccion}' 
                        AND (
                            cxp_abono_cuota.est_tipo_pago <> 'AN' 
                            OR cxp_abono_cuota.est_tipo_pago IS NULL
                        )
                    )
                )
            `
        )
    }

    insert(cnx: EntityManager,objModelo: CxpMovPagosModel): Promise<CxpMovPagosModel> {
        return cnx.save(CxpMovPagosModel, objModelo);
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