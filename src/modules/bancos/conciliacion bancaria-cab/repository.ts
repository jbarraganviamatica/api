import { EntityManager, UpdateResult } from "typeorm";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { CajBankCabConciliacionModel } from "../../../entities/cajBankCabConciliacionModel";

export default class BanConciliacionCabRepository implements RepositoryInterface {

    getAll(cnx: EntityManager, condiciones: string): Promise <any[]> {
        return cnx.query(
            `
            SELECT
                cab_conciliacion.cod_cab_conciliacion AS codigo,
                DATE_FORMAT(cab_conciliacion.fec_corte, '%Y-%m-%d') AS fechaCorte,
                seg_banco.nom_banco AS banco,
                maestro_bancos.nro_cuenta_bancaria AS nroCuentaBancaria,
                cab_conciliacion.saldo_bancos AS saldoConciliacion,
                cab_conciliacion.saldo_libros AS saldoLibros,
                cab_conciliacion.diferencia AS diferencia,
                (CASE
                    WHEN cab_conciliacion.est_conciliacion = 'A' THEN 'Preliminar'
                    WHEN cab_conciliacion.est_conciliacion = 'C' THEN 'Conciliado'
                END) AS estado   
            FROM
                caj_bank_cab_conciliacion cab_conciliacion
            LEFT JOIN caj_bank_maestro_bancos maestro_bancos ON cab_conciliacion.cod_empresa = maestro_bancos.cod_empresa
                AND cab_conciliacion.cod_maestro_bancos = maestro_bancos.cod_maestro_bancos
            LEFT JOIN seg_banco ON maestro_bancos.cod_empresa = seg_banco.cod_empresa
                AND maestro_bancos.cod_banco = seg_banco.cod_banco
            ${condiciones}
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string) {
        return cnx.query(
            `
            SELECT
                COUNT(cab_conciliacion.cod_cab_conciliacion) AS cantidad
            FROM
                caj_bank_cab_conciliacion cab_conciliacion
            LEFT JOIN caj_bank_maestro_bancos maestro_bancos ON cab_conciliacion.cod_empresa = maestro_bancos.cod_empresa
                AND cab_conciliacion.cod_maestro_bancos = maestro_bancos.cod_maestro_bancos
            LEFT JOIN seg_banco ON maestro_bancos.cod_empresa = seg_banco.cod_empresa
                AND maestro_bancos.cod_banco = seg_banco.cod_banco
            ${condiciones}
            `
        );
    }

    getByCod(
        cnx: EntityManager, 
        codEmpresa: number, 
        codCabConciliacion: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cab_conciliacion.cod_cab_conciliacion AS codigo,
                cab_conciliacion.cod_maestro_bancos AS codMaestroBanco,
                CONCAT(maestro_bancos.nro_cuenta_bancaria, ' - ', seg_banco.nom_banco) AS nomCuenta,
                seg_banco.cod_banco AS codBanco,
                seg_banco.nom_banco AS banco,
                maestro_bancos.cod_maestro_bancos AS codCuentaBancaria,
                maestro_bancos.nro_cuenta_bancaria AS nroCuentaBancaria,
                cab_conciliacion.saldo_libros AS balanceActualLibros,
                DATE_FORMAT(cab_conciliacion.fecha_conci_ant, '%Y-%m-%d') AS fechaConciAnt,
                DATE_FORMAT(cab_conciliacion.fec_corte, '%Y-%m-%d') AS fechaCorte,
                cab_conciliacion.saldo_bancos AS balanceActualBancos,
                DATE_FORMAT(cab_conciliacion.fec_emision, '%Y-%m-%d') AS fechaEmision,
                cab_conciliacion.est_conciliacion AS estConciliacion,
                cab_conciliacion.notas AS notas
            FROM
                caj_bank_cab_conciliacion cab_conciliacion
            LEFT JOIN caj_bank_maestro_bancos maestro_bancos ON cab_conciliacion.cod_empresa = maestro_bancos.cod_empresa
                AND cab_conciliacion.cod_maestro_bancos = maestro_bancos.cod_maestro_bancos
            LEFT JOIN seg_banco ON maestro_bancos.cod_empresa = seg_banco.cod_empresa
                AND maestro_bancos.cod_banco = seg_banco.cod_banco
            WHERE
                cab_conciliacion.cod_empresa = ${codEmpresa}
            AND cab_conciliacion.cod_cab_conciliacion = ${codCabConciliacion}
            `
        );
    }

    getChequesGiradoNoCobrado(cnx: EntityManager, condiciones: string) {
        return cnx.query(`
            SELECT
                COUNT(*) AS cantChequeGiradosNoCobrados,
                IFNULL(SUM(valor_movimiento), 0) AS totalChequeGiradosNoCobrados
            FROM
                caj_bank_movimientos_bancos movimientos_bancos
            ${condiciones}
            `
        );
    }

    getFechaCorteAnt(
        cnx: EntityManager,
        codEmpresa: number,
        codMaestroBancos: number
    ){
        return cnx.query(
            `
            SELECT
                MAX(DATE_FORMAT(cab_conciliacion.fec_corte, '%Y-%m-%d')) AS fecCorte
            FROM
                caj_bank_cab_conciliacion cab_conciliacion
            WHERE
                cod_empresa = ${codEmpresa}
            AND cod_maestro_bancos = ${codMaestroBancos}
            `
        );
    }

    getSaldoUltConciliacion(
        cnx: EntityManager,
        codEmpresa: number,
        codMaestroBancos: number
    ){
        return cnx.query(
            `
            SELECT
                cab_conciliacion.saldo_bancos AS saldoUltConciliacion
            FROM
                caj_bank_cab_conciliacion cab_conciliacion
            WHERE
                cod_empresa = ${codEmpresa}
            AND cod_maestro_bancos = ${codMaestroBancos}
            ORDER BY cod_cab_conciliacion
            DESC
            LIMIT 1
            `
        );
    }

    getConciliacionPreliminar(cnx: EntityManager, codEmpresa: number, codCabConciliacion: number) {
        return cnx.query(
            `
            SELECT
            cab_conciliacion.cod_cab_conciliacion AS codigo,
            cab_conciliacion.est_conciliacion AS estado      
            FROM
                caj_bank_cab_conciliacion cab_conciliacion
            WHERE
                cod_empresa = ${codEmpresa}
            AND NOT cod_cab_conciliacion = ${codCabConciliacion}
            `
        )
    }

    getUltimoRegistro(cnx: EntityManager, codEmpresa: number) {
        return cnx.query(
            `
            SELECT
                cod_cab_conciliacion AS codigo       
            FROM
                caj_bank_cab_conciliacion cab_conciliacion
            WHERE
                cod_empresa = ${codEmpresa}
            ORDER BY cod_cab_conciliacion
            DESC
            LIMIT 1
            `
        )
    }

    insert(cnx: EntityManager, objModelo: CajBankCabConciliacionModel): Promise<CajBankCabConciliacionModel> {
        return cnx.save(CajBankCabConciliacionModel, objModelo)
    }

    finalizarConciliacion(
        cnx: EntityManager, 
        codEmpresa: number, 
        codCabConciliacion: number, 
        objModelo: CajBankCabConciliacionModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CajBankCabConciliacionModel,
            {
                codEmpresa,
                codCabConciliacion
            },
            objModelo
        );
    } 

    aperturarConciliacion(
        cnx: EntityManager, 
        codEmpresa: number, 
        codCabConciliacion: number, 
        objModelo: CajBankCabConciliacionModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CajBankCabConciliacionModel,
            {
                codEmpresa,
                codCabConciliacion
            },
            objModelo
        );
    }

    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        codCabConciliacion: string | number, 
        objModelo: CajBankCabConciliacionModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CajBankCabConciliacionModel,
            {
                codEmpresa,
                codCabConciliacion
            },
            objModelo
        );
    }
    
    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
}
