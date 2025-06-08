import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { SegBancoModel } from "../../../entities/segBancoModel";

export default class SegBancoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<SegBancoModel[]> {
        return cnx.query(
            `
            SELECT
                cod_banco AS codBanco,
                nom_banco AS nomBanco
            FROM
                seg_banco
            ${condiciones}
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
             COUNT(seg_banco.cod_banco) AS cantidad
            FROM
                seg_banco
            ${condiciones}
            `
        );
    }

    getByCodBanco(
        cnx: EntityManager,
        codEmpresa: number,
        codBanco: number
    ): Promise <SegBancoModel[]> {
        return cnx.query(
            `
            SELECT
                cod_banco AS codBanco,
                nom_banco AS nomBanco,
                siglas_banco AS siglas,
                ruc_banco AS rucBanco,
                cod_super AS codSuperCia,
                est_banco AS estado
            FROM
                seg_banco
            WHERE 
                seg_banco.cod_empresa = ${codEmpresa} 
            AND seg_banco.cod_banco   = ${codBanco}
            `
        );
    }

    getByRuc(
        cnx: EntityManager,
        codEmpresa: number,
        rucBanco: string
    ): Promise <SegBancoModel[]> {
        return cnx.query(
            `
            SELECT
                cod_banco AS codBanco,
                nom_banco AS nomBanco
            FROM
                seg_banco
            WHERE 
                cod_empresa = ${codEmpresa} 
            AND ruc_banco   = '${rucBanco}'
            `
        );
    }

    getAutocomplete(
        cnx: EntityManager,
        codEmpresa: number,
        campoBusqueda: string
    ): Promise<SegBancoModel[]> {
        return cnx.query(
            `
            SELECT
                cod_banco AS codBanco,
                CONCAT('(', seg_banco.cod_banco, ') ', seg_banco.nom_banco) AS nomBanco,
                seg_banco.nom_banco AS banco
            FROM
                seg_banco
            WHERE
                cod_empresa = ${ codEmpresa }
                AND (cod_banco LIKE '%${ campoBusqueda }%' OR nom_banco LIKE '%${ campoBusqueda }%')
                AND est_banco = 'A'
            `
        );
    }

    getAutocompleteCtasBancariasNumCheque(
        cnx: EntityManager,
        codEmpresa: number,
        campoBusqueda: string
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT 
                ban.cod_banco AS codBanco,
                maestro_ban.cod_maestro_bancos AS codMaestroBancos,
                ban.nom_banco AS nomBanco,
                maestro_ban.nro_cuenta_bancaria AS nroCuentaBancaria,
                maestro_ban.cod_cuenta AS codCuenta,
                cheq.nro_actual AS nroTentativo
            FROM
                seg_banco ban
            INNER JOIN caj_bank_maestro_bancos maestro_ban ON ban.cod_empresa = maestro_ban.cod_empresa 
                AND ban.cod_banco = maestro_ban.cod_banco 
            INNER JOIN caj_bank_chequera cheq ON maestro_ban.cod_empresa = cheq.cod_empresa 
                AND maestro_ban.cod_maestro_bancos = cheq.cod_maestro_bancos 
                AND maestro_ban.nro_cuenta_bancaria = cheq.nro_cuenta_bancaria 
            WHERE
                ban.cod_empresa = ${codEmpresa}
            AND ban.est_banco = 'A'
            AND maestro_ban.tipo_cuenta = 'C'
            AND cheq.estado_cheque = 'A'
            AND (ban.cod_banco LIKE '%${campoBusqueda}%' OR ban.nom_banco LIKE '%${campoBusqueda}%')
            ORDER BY nomBanco  
            `
        );
    }

    getAutocompleteMaestroBancos(
        cnx: EntityManager,
        codEmpresa: number,
        campoBusqueda: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                ban.cod_banco AS codBanco,
                maestro_ban.cod_maestro_bancos AS codMaestroBancos,
                ban.nom_banco AS nomBanco,
                maestro_ban.nro_cuenta_bancaria AS nroCuentaBancaria,
                CONCAT(ban.cod_banco, ' ' , ban.nom_banco, ' #cta bco ', maestro_ban.nro_cuenta_bancaria) AS descripcion
            FROM
                seg_banco ban
            INNER JOIN caj_bank_maestro_bancos maestro_ban ON ban.cod_empresa = maestro_ban.cod_empresa 
                AND ban.cod_banco = maestro_ban.cod_banco 
            WHERE
                ban.cod_empresa = ${ codEmpresa }
            AND ban.est_banco = 'A'
            AND (ban.cod_banco LIKE '%${ campoBusqueda }%' OR ban.nom_banco LIKE '%${ campoBusqueda }%')
            ORDER BY nomBanco  
            `
        )
    }

    getAutocompleteTiposCuenta(
        cnx: EntityManager,
        codEmpresa: number,
        campoBusqueda: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                banco.cod_banco AS codBanco,
                CONCAT(banco.cod_banco, ' ', banco.nom_banco) AS nomBanco,
                maestro_banco.cod_maestro_bancos AS codMaestroBancos,
                maestro_banco.cod_cuenta AS codCuenta,
                maestro_banco.nro_cuenta_bancaria AS nroCuentaBancaria,
                maestro_banco.tipo_cuenta AS tipoCuenta,
                maestro_banco.localidad_cuenta AS localidadCuenta
            FROM
                seg_banco AS banco
            INNER JOIN caj_bank_maestro_bancos maestro_banco ON banco.cod_empresa = maestro_banco.cod_empresa
                AND banco.cod_banco = maestro_banco.cod_banco
            WHERE
                banco.cod_empresa = ${ codEmpresa }
            AND (banco.cod_banco LIKE '%${ campoBusqueda }%' OR banco.nom_banco LIKE '%${ campoBusqueda }%')
            AND maestro_banco.tipo_cuenta IN ('A', 'C')
            ORDER BY nomBanco
            `
        );
    }

    insert(cnx: EntityManager, objModelo: SegBancoModel): Promise<SegBancoModel> {
        return cnx.save(SegBancoModel, objModelo)
    }

    update(
        cnx: EntityManager,
        codEmpresa: number,
        codBanco: number,
        objModelo: SegBancoModel
    ): Promise<UpdateResult> {
        return cnx.update(
            SegBancoModel,
            {
                codEmpresa,
                codBanco
            },
            objModelo
        );
    }

    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        codBanco: number,
        objModelo: SegBancoModel
    ): Promise<UpdateResult> {
        return cnx.update(
            SegBancoModel,
            {
                codEmpresa,
                codBanco
            },
            objModelo
        );
    }
}