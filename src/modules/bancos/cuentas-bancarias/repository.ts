import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { CajBankMaestroBancosModel } from '../../../entities/cajBankMaestroBancoModel';
import { COD_TABLA_TIPO_CUENTA_BANCARIA } from "../../../globals/configuracion/environment";

export default class BanCuentasBancariasRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<CajBankMaestroBancosModel[]> {
        return cnx.query(
            `
            SELECT
                cbmb.cod_maestro_bancos AS codigo,
                seg_banco.nom_banco AS banco,
                cbmb.nro_cuenta_bancaria AS cuenta,
                cbc.nro_serie_inicial AS numInicioCheque,
                cbc.nro_serie_final AS numFinalCheque,
                cbc.nro_actual AS numActual
            FROM
                caj_bank_maestro_bancos cbmb
            LEFT JOIN seg_banco ON cbmb.cod_empresa = seg_banco.cod_empresa
                AND cbmb.cod_banco = seg_banco.cod_banco
            LEFT JOIN caj_bank_chequera cbc ON cbmb.cod_empresa = cbc.cod_empresa
                AND cbmb.cod_maestro_bancos = cbc.cod_maestro_bancos
            LEFT JOIN tablas_varias ON cbmb.tipo_cuenta = tablas_varias.cod_tipo
                AND tablas_varias.cod_tabla = ${COD_TABLA_TIPO_CUENTA_BANCARIA}
            ${condiciones}
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                COUNT(cbmb.cod_maestro_bancos) AS cantidad
            FROM
                caj_bank_maestro_bancos cbmb
            LEFT JOIN seg_banco ON cbmb.cod_empresa = seg_banco.cod_empresa
                AND cbmb.cod_banco = seg_banco.cod_banco
            LEFT JOIN caj_bank_chequera cbc ON cbmb.cod_empresa = cbc.cod_empresa
                AND cbmb.cod_maestro_bancos = cbc.cod_maestro_bancos
            LEFT JOIN tablas_varias ON cbmb.tipo_cuenta = tablas_varias.cod_tipo
                AND tablas_varias.cod_tabla = ${COD_TABLA_TIPO_CUENTA_BANCARIA}
            ${condiciones}
            `
        );
    }

    getByCodMaestroBancos(
        cnx: EntityManager,
        codEmpresa: number,
        codMaestroBancos: number
    ): Promise <any[]> {
        return cnx.query(
            `
            SELECT
                cbmb.cod_maestro_bancos AS codigo,
                cbc.cod_chequera AS codChequera,
                cbmb.cod_banco AS codBanco,
                seg_banco.nom_banco AS banco,
                cbmb.localidad_cuenta AS localidadCuenta,
                cbmb.tipo_cuenta AS tipoCuenta,
                cbc.nro_actual AS numActual,
                cbmb.cod_cuenta AS cuentaContable,
                cbmb.nro_cuenta_bancaria AS cuentaBancaria,
                con_plan_cuenta.nom_cuenta AS nomCuentaContable,
                con_plan_cuenta.nro_cuenta_larga AS nroCuentaLarga,
                DATE_FORMAT(cbmb.fec_apertura, '%Y-%m-%d') AS fechaApertura,
                cbc.estado_cheque AS estadoCheque,
                cbc.nro_serie_inicial AS rangoDesde,
                cbc.nro_serie_final AS rangoHasta
            FROM
                caj_bank_maestro_bancos cbmb
            LEFT JOIN seg_banco ON cbmb.cod_empresa = seg_banco.cod_empresa
                AND cbmb.cod_banco = seg_banco.cod_banco
            LEFT JOIN caj_bank_chequera cbc ON cbmb.cod_empresa = cbc.cod_empresa
                AND cbmb.cod_maestro_bancos = cbc.cod_maestro_bancos
            LEFT JOIN con_plan_cuenta ON cbmb.cod_empresa = con_plan_cuenta.cod_empresa
                AND cbmb.cod_cuenta = con_plan_cuenta.cod_cuenta
            WHERE
                cbmb.cod_empresa = ${ codEmpresa }
                AND cbmb.cod_maestro_bancos = ${ codMaestroBancos }
            `
        );
    }

    getAutocomplete(
        cnx: EntityManager,
        codEmpresa: number,
        campoBusqueda: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                caj_bank_maestro_bancos.cod_maestro_bancos AS codigo,
                caj_bank_maestro_bancos.cod_banco AS codBanco,
                caj_bank_maestro_bancos.cod_cuenta AS codCuenta,
                seg_banco.nom_banco AS nomBanco,
                caj_bank_maestro_bancos.nro_cuenta_bancaria AS nroCuenta,
                con_plan_cuenta.nro_cuenta_larga AS nroCuentaLarga,
                con_plan_cuenta.nom_cuenta AS nomCuenta,
                CONCAT(caj_bank_maestro_bancos.nro_cuenta_bancaria, ' - ', seg_banco.nom_banco) AS cuenta,
                CONCAT(seg_banco.cod_banco, ' ' , seg_banco.nom_banco, ' | ', caj_bank_maestro_bancos.nro_cuenta_bancaria) AS nomCtaBancaria
            FROM
                caj_bank_maestro_bancos
            LEFT JOIN seg_banco ON caj_bank_maestro_bancos.cod_empresa = seg_banco.cod_empresa
                AND caj_bank_maestro_bancos.cod_banco = seg_banco.cod_banco
            LEFT JOIN con_plan_cuenta ON caj_bank_maestro_bancos.cod_empresa = con_plan_cuenta.cod_empresa
                AND caj_bank_maestro_bancos.cod_cuenta = con_plan_cuenta.cod_cuenta
            WHERE
                caj_bank_maestro_bancos.cod_empresa = ${ codEmpresa }
                AND (caj_bank_maestro_bancos.cod_maestro_bancos LIKE '%${ campoBusqueda }%' 
                    OR caj_bank_maestro_bancos.nro_cuenta_bancaria LIKE '%${ campoBusqueda }%'
                    OR seg_banco.nom_banco LIKE '%${ campoBusqueda }%')
            `
        );
    }

    getAutocompleteTipoCtaCorriente(
        cnx: EntityManager,
        codEmpresa: number,
        campoBusqueda: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                caj_bank_maestro_bancos.cod_maestro_bancos AS codigo,
                caj_bank_maestro_bancos.cod_cuenta AS codCuenta,
                con_plan_cuenta.nro_cuenta_larga AS nroCuentaLarga,
                con_plan_cuenta.nom_cuenta AS nomCuenta,
                CONCAT(caj_bank_maestro_bancos.nro_cuenta_bancaria, ' - ', seg_banco.nom_banco) AS cuenta,
                caj_bank_chequera.nro_actual AS nroCheque  
            FROM
                caj_bank_maestro_bancos
            LEFT JOIN seg_banco ON caj_bank_maestro_bancos.cod_empresa = seg_banco.cod_empresa
                AND caj_bank_maestro_bancos.cod_banco = seg_banco.cod_banco
            LEFT JOIN caj_bank_chequera ON caj_bank_maestro_bancos.cod_empresa = caj_bank_chequera.cod_empresa
                AND caj_bank_maestro_bancos.cod_maestro_bancos = caj_bank_chequera.cod_maestro_bancos
            LEFT JOIN con_plan_cuenta ON caj_bank_maestro_bancos.cod_empresa = con_plan_cuenta.cod_empresa
                AND caj_bank_maestro_bancos.cod_cuenta = con_plan_cuenta.cod_cuenta
            WHERE
                caj_bank_maestro_bancos.cod_empresa = ${ codEmpresa }
                AND (caj_bank_maestro_bancos.cod_maestro_bancos LIKE '%${ campoBusqueda }%' 
                    OR caj_bank_maestro_bancos.nro_cuenta_bancaria LIKE '%${ campoBusqueda }%'
                    OR seg_banco.nom_banco LIKE '%${ campoBusqueda }%')
                AND caj_bank_maestro_bancos.tipo_cuenta = 'C'
            `
        );
    }

    getComboTipoCuenta(cnx: EntityManager, codTabla: number): Promise<CajBankMaestroBancosModel>{
        return cnx.query(
            `
            SELECT
                cod_tipo AS codTipo,
                descripcion AS descripcion,
                codigo_adicional1 AS codigoAdicional1
            FROM
                tablas_varias
            WHERE
                cod_tabla = ${ codTabla }
                AND cod_tipo > 0
                AND estado = 'A'
                ORDER BY descripcion
            `
        );
    }

    getByCodBancoAndNroCtaBancaria(
        cnx: EntityManager,
        codEmpresa: number,
        codBanco: number,
        nroCuentaBancaria: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                maestro_bancos.cod_maestro_bancos AS codMaestroBancos,
                maestro_bancos.cod_cuenta AS codCuenta,
                maestro_bancos.saldo_nota_debito AS saldoNotaDebito,
                maestro_bancos.saldo_nota_credito AS saldoNotaCredito,
                maestro_bancos.saldo_cheque AS saldoCheque,
                maestro_bancos.saldo_deposito AS saldoDeposito,
                maestro_bancos.cant_nota_debito AS cantNotaDebito,
                maestro_bancos.cant_nota_credito AS cantNotaCredito,
                maestro_bancos.cant_cheque AS cantCheque,
                maestro_bancos.cant_deposito AS cantDeposito,
                chequera.cod_chequera AS codChequera,
                chequera.nro_actual AS nroActual,
                chequera.nro_serie_final AS nroSerieFinal
            FROM 
                caj_bank_maestro_bancos maestro_bancos
            LEFT JOIN caj_bank_chequera chequera ON maestro_bancos.cod_empresa = chequera.cod_empresa 
                AND maestro_bancos.cod_maestro_bancos = chequera.cod_maestro_bancos 
            WHERE
                maestro_bancos.cod_empresa = ${ codEmpresa }
            AND maestro_bancos.cod_banco = ${ codBanco }
            AND maestro_bancos.nro_cuenta_bancaria = ${ nroCuentaBancaria }
            AND maestro_bancos.estado_maestro_ban = 'A'
            `
        );
    }

    insert(cnx: EntityManager, objModelo: CajBankMaestroBancosModel): Promise<CajBankMaestroBancosModel> {
        return cnx.save(CajBankMaestroBancosModel, objModelo)
    }

    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        codMaestroBancos: number, 
        objModelo: CajBankMaestroBancosModel
    ): Promise<UpdateResult> {        
        return cnx.update(
            CajBankMaestroBancosModel,
            {
                codEmpresa,
                codMaestroBancos
            },
            objModelo
        );
    }
    
    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }
}