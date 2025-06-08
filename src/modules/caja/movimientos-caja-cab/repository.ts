import { DeleteResult, EntityManager, UpdateResult } from "typeorm";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { CajBankMovimientoCajaModel } from '../../../entities/cajBankMovimientoCajaModel';
import { CajBankMovimientoCajaCabAutocompleteInterface } from "../../../interfaces/financiero/caja/cajBankMovimientoCajaCab.interface";

export default class CajBankMovimientoCajaCabRepository implements RepositoryInterface {

    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAutocompleteValesPorLiquidar(
        cnx: EntityManager,
        condiciones: CajBankMovimientoCajaCabAutocompleteInterface
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                mov_caja.cod_rubro as codRubro,
                mov_caja.cod_caja as codCaja,
                CONCAT(
                    'Mov. Caja# ',mov_caja.sec_movimientos_caja,' - ','# Vale ',mov_caja.nro_vale,' - ',
                    'Monto $ ', mov_caja.monto, ' - ',mov_caja.recibi_de, ' - ',mov_caja.detalle
                ) as movCaja,
                mov_caja.sec_movimientos_caja as secMovimientoCaja,
                mov_caja.monto 
            FROM
                caj_bank_movimiento_caja mov_caja
            LEFT JOIN caj_bank_caja bank_caja ON bank_caja.cod_empresa = mov_caja.cod_empresa
                AND bank_caja.cod_caja  = mov_caja.cod_caja 
            WHERE
                mov_caja.cod_empresa = ${condiciones.codEmpresa}
                AND mov_caja.cod_rubro = ${condiciones.codRubro}
                AND bank_caja.tipo_caja = 'CHC'
                AND (mov_caja.est_anulado != 'S' OR ISNULL(mov_caja.est_anulado))
                AND IFNULL(mov_caja.est_cruce_vale , '') <> 'S'
                AND NOT EXISTS(
                    SELECT cxp_movimientos.cod_vale_por_liquidar 
                    FROM cxp_movimientos 
                    WHERE cxp_movimientos.cod_empresa = mov_caja.cod_empresa 
                    AND cxp_movimientos.cod_vale_por_liquidar = mov_caja.sec_movimientos_caja
                )
                AND (mov_caja.est_anulado <> 'S' OR ISNULL(mov_caja.est_anulado))
                AND (mov_caja.sec_movimientos_caja  like LOWER('%${condiciones.campoBusqueda}%') OR
                    mov_caja.detalle  like LOWER('%${condiciones.campoBusqueda}%')  OR
                    mov_caja.nro_vale like LOWER('%${condiciones.campoBusqueda}%') OR
                    mov_caja.recibi_de like LOWER('%${condiciones.campoBusqueda}%'))
            `
        );
    }

    getBySecMovimientoCaja(
        cnx: EntityManager,
        codEmpresa: number,
        secMovimientoCaja: number
    ): Promise <any[]> {
        return cnx.query(
            `
            SELECT
                est_cruce_vale AS estCruceVale,
                monto,
                cod_caja AS codCaja 
            FROM
                caj_bank_movimiento_caja 
            WHERE 
                cod_empresa = ${codEmpresa}
                AND sec_movimientos_caja  = ${secMovimientoCaja}
            `
        );
    }

    getByNroVale(
        cnx: EntityManager,
        codEmpresa: number,
        codCaja: number,
        nroVale: string,
    ): Promise <any[]> {

        return cnx.query(
            `
            SELECT
                cod_caja AS codCaja 
            FROM
                caj_bank_movimiento_caja 
            WHERE 
                cod_empresa = ${codEmpresa}
                AND nro_vale  = '${nroVale}'
                AND cod_caja = ${codCaja}
                AND (est_anulado <> 'S' OR ISNULL (est_anulado))
            `
        );
    }

    insert(cnx: EntityManager, objModelo: CajBankMovimientoCajaModel): Promise<CajBankMovimientoCajaModel> {
        return cnx.save(CajBankMovimientoCajaModel, objModelo);
    }

    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        secMovimientosCaja: number, 
        objModelo: CajBankMovimientoCajaModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CajBankMovimientoCajaModel,
            {
                codEmpresa,
                secMovimientosCaja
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

    hardDelete(
        cnx: EntityManager,
        codEmpresa: number,
        secMovimientosCaja: number
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(CajBankMovimientoCajaModel)
            .where('codEmpresa = :codEmpresa', { codEmpresa })
            .andWhere('secMovimientosCaja = :secMovimientosCaja', { secMovimientosCaja })
            .execute();
    }
    
}