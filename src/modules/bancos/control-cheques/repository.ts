import { EntityManager, UpdateResult } from "typeorm";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { CajBankMovimientosBancosModel } from '../../../entities/cajBankMovimientosBancosModel';

export default class BanControlChequeRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<CajBankMovimientosBancosModel[]> {
        return cnx.query(
            `
            SELECT
                CONVERT(movimiento_bancos.cod_mov_bancos, CHAR) AS codigo,
                movimiento_bancos.nro_actual AS numCheque,
                seg_banco.nom_banco AS banco,
                tipo_persona.descripcion AS tipoBeneficiario,
                IF(persona.razon_social = '' , 
   					CONCAT(persona.nombres, ' ', persona.apellidos),
   					persona.razon_social) AS beneficiario,
                movimiento_bancos.valor_movimiento AS valor,
                DATE_FORMAT(movimiento_bancos.fec_movimiento, '%Y-%m-%d') AS fechaCheque,
                DATE_FORMAT(movimiento_bancos.fec_ingreso, '%Y-%m-%d') AS fechaEmision,
                movimiento_bancos.est_cheque AS estadoEntregado
            FROM
                caj_bank_movimientos_bancos movimiento_bancos
            LEFT JOIN seg_banco ON movimiento_bancos.cod_empresa = seg_banco.cod_empresa
                AND movimiento_bancos.cod_banco = seg_banco.cod_banco
            LEFT JOIN persona ON movimiento_bancos.cod_persona = persona.cod_persona
            LEFT JOIN tipo_persona ON movimiento_bancos.cod_empresa = tipo_persona.cod_empresa
                AND movimiento_bancos.tipo_beneficiario = tipo_persona.cod_tipo_persona 
            ${condiciones}
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                COUNT(movimiento_bancos.cod_mov_bancos) AS cantidad
            FROM
                caj_bank_movimientos_bancos movimiento_bancos
            ${condiciones}
            `
        );
    }

    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }

    updateEstado(
        cnx: EntityManager,
        codEmpresa: number,
        codMovBancos: string,
        objModelo: CajBankMovimientosBancosModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CajBankMovimientosBancosModel,
            {
                codEmpresa,
                codMovBancos
            },
            objModelo
        );
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }
}