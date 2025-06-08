import { EntityManager, UpdateResult } from 'typeorm';
import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { CajBankDetMovimientosBancosModel } from '../../../entities/cajBankDetMovimientosBancosModel';

export default class BanMovBancarioDetRepository implements RepositoryInterface {

    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                caj_bank_det_movimientos_bancos.sec_detalle_bancos AS codigo,
                caj_bank_det_movimientos_bancos.cod_cuenta AS codCuenta,
                con_plan_cuenta.nom_cuenta AS nomCuenta,
                con_plan_cuenta.nro_cuenta_larga AS nroCuentaLarga,
                caj_bank_det_movimientos_bancos.cod_centro_costo AS codCentroCosto,
                con_centro_costo.descripcion AS nomCentroCosto,
                caj_bank_det_movimientos_bancos.monto AS debe,
                caj_bank_det_movimientos_bancos.montoh AS haber
            FROM
                caj_bank_det_movimientos_bancos
            LEFT JOIN con_plan_cuenta ON caj_bank_det_movimientos_bancos.cod_empresa = con_plan_cuenta.cod_empresa
                AND caj_bank_det_movimientos_bancos.cod_cuenta = con_plan_cuenta.cod_cuenta
            LEFT JOIN con_centro_costo ON caj_bank_det_movimientos_bancos.cod_empresa = con_centro_costo.cod_empresa
                AND caj_bank_det_movimientos_bancos.cod_centro_costo = con_centro_costo.cod_centro_costo
            ${condiciones}
            `
        )
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(sec_detalle_bancos) AS cantidad
            FROM 
                caj_bank_det_movimientos_bancos
            LEFT JOIN con_plan_cuenta ON caj_bank_det_movimientos_bancos.cod_empresa = con_plan_cuenta.cod_empresa
                AND caj_bank_det_movimientos_bancos.cod_cuenta = con_plan_cuenta.cod_cuenta
            ${ condiciones }
            `
        );
    }

    getMaxCodByCodMovBancos(
        cnx: EntityManager,
        codEmpresa: number,
        codMovBancos: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                MAX(sec_detalle_bancos) AS secDetalleBancos
            FROM
                caj_bank_det_movimientos_bancos
            WHERE
                cod_empresa = ${codEmpresa}
            AND cod_mov_bancos = ${codMovBancos}
            `
        );
    }

    async getByCodMovDet(
        cnx: EntityManager,
        codEmpresa: number,
        codMovBancos: number
    ) {
        return cnx.query(
            `
            SELECT
                cod_cuenta AS codCuenta
            FROM
                caj_bank_det_movimientos_bancos
            WHERE
                caj_bank_det_movimientos_bancos  = ${codEmpresa}
            AND caj_bank_det_movimientos_bancos = ${codMovBancos}
            `
        );
    }

    insert(cnx: EntityManager, objModelo: CajBankDetMovimientosBancosModel): Promise<CajBankDetMovimientosBancosModel> {
        return cnx.save(CajBankDetMovimientosBancosModel, objModelo);
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error('Method not implemented.');
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }

}