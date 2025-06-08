import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { CajBankTransferenciasInterbancariasModel } from "../../../entities/cajBankTransferenciaInterbancariasModel";

export default class ConTransferenciasInterRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<CajBankTransferenciasInterbancariasModel[]> {
        return cnx.query(
            `
            SELECT
                cbti.cod_transferencia AS numTransferencia,
                cbti.cod_banco_deb AS bancoDebito,
                bancd.nom_banco AS nomBancoDebito,
                cbti.cuenta_deb AS cuentaDebito,
                cbti.cod_banco_cre AS bancoCredito,
                bancc.nom_banco AS nomBancoCredito,
                cbti.cuenta_cre AS cuentaCredito,
                DATE_FORMAT(cbti.fecha_transferencia, '%Y-%m-%d') AS fechaTransferencia,
                cbti.monto AS monto,
                cbti.descripcion AS concepto
            FROM
                caj_bank_transferencias_interbancarias cbti
                INNER JOIN seg_banco bancd ON bancd.cod_empresa = cbti.cod_empresa
                AND bancd.cod_banco = cbti.cod_banco_deb
                INNER JOIN seg_banco bancc ON bancc.cod_empresa = cbti.cod_empresa
                AND bancc.cod_banco = cbti.cod_banco_cre 
            ${condiciones}
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                COUNT(cbti.cod_transferencia) AS cantidad
            FROM
                caj_bank_transferencias_interbancarias cbti
            ${condiciones}
            `
        );
    }

    getByCodTransferenciaInter(
        cnx: EntityManager,
        codEmpresa: number,
        codTransferencia: number
    ): Promise <CajBankTransferenciasInterbancariasModel[]> {
        return cnx.query(
            `
            SELECT
                cbti.cod_transferencia AS numTransferencia,
                CONVERT(mov_bancos.cod_cab_transaccion, CHAR) AS codCabTransaccion,
                cbti.cod_banco_deb AS bancoDebito,
                bancd.nom_banco AS nomBancoDebito,
                cbti.cuenta_deb AS cuentaDebito,
                cbti.cod_banco_cre AS bancoCredito,
                bancc.nom_banco AS nomBancoCredito,
                cbti.cuenta_cre AS cuentaCredito,
                DATE_FORMAT(cbti.fecha_transferencia, '%Y-%m-%d') AS fechaTransferencia,
                CONVERT(cbti.cod_mov_nd, CHAR) AS codMovNd,
                CONVERT(cbti.cod_mov_nc, CHAR) AS codMovNc,
                cbti.monto AS monto,
                cbti.descripcion AS concepto
            FROM
                caj_bank_transferencias_interbancarias cbti
            INNER JOIN seg_banco bancd ON bancd.cod_empresa = cbti.cod_empresa
                AND bancd.cod_banco = cbti.cod_banco_deb
            INNER JOIN seg_banco bancc ON bancc.cod_empresa = cbti.cod_empresa
                AND bancc.cod_banco = cbti.cod_banco_cre 
            LEFT JOIN caj_bank_movimientos_bancos mov_bancos ON mov_bancos.cod_empresa = cbti.cod_empresa 
            	AND mov_bancos.cod_mov_bancos = cbti.cod_mov_nd 
            WHERE 
                cbti.cod_empresa = ${ codEmpresa } 
            AND cbti.cod_transferencia   = ${ codTransferencia }
            `
        );
    }

    insert(cnx: EntityManager, objModelo: CajBankTransferenciasInterbancariasModel): Promise<CajBankTransferenciasInterbancariasModel> {
        return cnx.save(CajBankTransferenciasInterbancariasModel, objModelo)
    }

    update(
        cnx: EntityManager,
        codEmpresa: number,
        codTransferencia: number,
        objModelo: CajBankTransferenciasInterbancariasModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CajBankTransferenciasInterbancariasModel,
            {
                codEmpresa,
                codTransferencia
            },
            objModelo
        );
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }
    
}