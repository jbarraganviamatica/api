import { DeleteResult, EntityManager, UpdateResult } from 'typeorm';
import { CajBankDetConciliacionModel } from '../../../entities/cajBankDetConciliacionModel';
import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { BanConciliacionDetClavesInterface, BanConciliacionDetQueryInterface } from '../../../interfaces/financiero/bancos/banConciliacionBancariaDet';

export default class BanConciliacionDetRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error('Method not implemented.');
    }
    
    getAllDetMovimientos(cnx: EntityManager, objQuery: BanConciliacionDetQueryInterface): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                DISTINCT CONVERT(caj_bank_movimientos_bancos.cod_mov_bancos, CHAR) AS codigo,
                caj_bank_det_conciliacion.cod_det_conciliacion AS codDetConciliacion,
                DATE_FORMAT(caj_bank_movimientos_bancos.fec_movimiento, '%Y-%m-%d') AS fecMovimiento,
                caj_bank_movimientos_bancos.cod_tipo_mov AS codTipoMov,
                con_tipo_movimiento.abr_tipo_mov AS tipoDocumento,
                ${objQuery.camposSelect},
                IF(persona.razon_social = '' ,
                CONCAT(persona.nombres, ' ', persona.apellidos),
                persona.razon_social) AS beneficiario,
                caj_bank_movimientos_bancos.descripcion_movimiento AS descripcion,
                caj_bank_det_movimientos_bancos.monto AS debito,
                caj_bank_det_movimientos_bancos.montoh AS credito,
                caj_bank_cab_conciliacion.saldo_libros AS saldoLibros,
                con_tipo_movimiento.tip_movimiento AS tipoMovimiento
            FROM
                caj_bank_movimientos_bancos
            ${objQuery.relacionesTabla}
            ${objQuery.condiciones}
            `
        );
    }

    getAllCount(cnx: EntityManager, objQuery: BanConciliacionDetQueryInterface):Promise<any[]> {
        return cnx.query(
            `
            SELECT
                COUNT(DISTINCT CONVERT(caj_bank_movimientos_bancos.cod_mov_bancos, CHAR)) AS cantidad
            FROM
                caj_bank_movimientos_bancos
            ${objQuery.relacionesTabla}
            ${objQuery.condiciones}
            `
        );
    }

    getAllDetRegistrosSeleccionados(cnx: EntityManager, objQuery: BanConciliacionDetQueryInterface): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                DISTINCT CONVERT(caj_bank_movimientos_bancos.cod_mov_bancos, CHAR) AS codigo,
                caj_bank_det_conciliacion.cod_det_conciliacion AS codDetConciliacion,
                DATE_FORMAT(caj_bank_movimientos_bancos.fec_movimiento, '%Y-%m-%d') AS fecMovimiento,
                caj_bank_movimientos_bancos.cod_tipo_mov AS codTipoMov,
                con_tipo_movimiento.tip_movimiento AS tipoMovimiento,
                con_tipo_movimiento.abr_tipo_mov AS tipoDocumento,
                ${objQuery.camposSelect},
                IF(persona.razon_social = '' ,
                CONCAT(persona.nombres, ' ', persona.apellidos),
                persona.razon_social) AS beneficiario,
                caj_bank_movimientos_bancos.descripcion_movimiento AS descripcion,
                caj_bank_det_movimientos_bancos.monto AS debito,
                caj_bank_det_movimientos_bancos.montoh AS credito,
                caj_bank_cab_conciliacion.saldo_libros AS saldoLibros
            FROM
                caj_bank_movimientos_bancos
            ${objQuery.relacionesTabla}
            ${objQuery.condiciones}
            `
        );
    }

    getMaxCodCabConciliacion(
        cnx: EntityManager,
        codEmpresa: number,
        codCabConciliacion: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                MAX(cod_det_conciliacion) AS codDetConciliacion
            FROM
                caj_bank_det_conciliacion
            WHERE
                cod_empresa = ${codEmpresa}
            AND cod_cab_conciliacion = ${codCabConciliacion}
            `
        )
    }

    insert(cnx: EntityManager, objModelo: CajBankDetConciliacionModel): Promise<CajBankDetConciliacionModel> {
        return cnx.save(CajBankDetConciliacionModel, objModelo)
    }

    hardDelete(
        cnx: EntityManager,
        objCondiciones: BanConciliacionDetClavesInterface
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(CajBankDetConciliacionModel)
            .where('codEmpresa = :codEmpresa', { codEmpresa: objCondiciones.codEmpresa})
            .andWhere('codCabConciliacion = :codCabConciliacion', { codCabConciliacion: objCondiciones.codCabConciliacion})
            .andWhere('codDetConciliacion = :codDetConciliacion', { codDetConciliacion: objCondiciones.codDetConciliacion})
            .execute();
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error('Method not implemented.');
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }
    
}