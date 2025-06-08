import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { CajBankRubroBancoModel } from "../../../entities/cajBankRubroBancoModel";

export default class ConRubroBancoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<CajBankRubroBancoModel[]> {
        return cnx.query(
            `
            SELECT
                cbrb.cod_rubro_banco AS codigo,
                cbrb.nom_rubro_banco AS nomRubro,
                cpc.nom_cuenta AS cuentaContable,
                (CASE
                    WHEN cbrb.tipo_rubro_banco = 'I' THEN 'Ingreso'
                    WHEN cbrb.tipo_rubro_banco = 'E' THEN 'Egreso'
                END) AS tipoRubro,
                (CASE
                    WHEN cbrb.estado = 'A' THEN 'Activo'
                    WHEN cbrb.estado = 'I' THEN 'Inactivo'
                END) AS estado
            FROM
                caj_bank_rubro_banco cbrb
            LEFT JOIN con_plan_cuenta cpc ON cbrb.cod_empresa = cpc.cod_empresa
                AND cbrb.cod_cuenta = cpc.cod_cuenta
            ${condiciones}
            `
        );
    }        

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                COUNT(cbrb.cod_rubro_banco) AS cantidad
            FROM
                caj_bank_rubro_banco cbrb
            ${condiciones}
            `
        );
    }

    getByCodRubroBanco(
        cnx: EntityManager,
        codEmpresa: number,
        codRubroBanco: number
    ): Promise <CajBankRubroBancoModel[]> {
        return cnx.query(
            `
            SELECT
                cbrb.cod_rubro_banco AS codigo,
                cbrb.nom_rubro_banco AS nomRubro,
                cbrb.cod_cuenta AS codCuenta,
                cbrb.tipo_rubro_banco AS tipoRubro,
                cpc.nro_cuenta_larga AS nroCuentaLarga,
                cpc.nom_cuenta AS descripcion,
                cbrb.estado AS estado
            FROM
                caj_bank_rubro_banco cbrb
            LEFT JOIN con_plan_cuenta cpc ON cbrb.cod_empresa = cpc.cod_empresa
                AND cbrb.cod_cuenta = cpc.cod_cuenta
            WHERE 
                cbrb.cod_empresa = ${ codEmpresa } 
            AND cbrb.cod_rubro_banco   = ${ codRubroBanco }
            `
        );
    }
    
    getAutocomplete(
        cnx: EntityManager,
        codEmpresa: number,
        campoBusqueda: string
    ): Promise<CajBankRubroBancoModel[]> {
        return cnx.query(
            `
            SELECT
                cod_rubro_banco AS codRubroBanco,
                caj_bank_rubro_banco.nom_rubro_banco AS nomRubroBanco,
                CONCAT('(', caj_bank_rubro_banco.cod_rubro_banco, ') ', caj_bank_rubro_banco.nom_rubro_banco) AS rubroBanco
            FROM
                caj_bank_rubro_banco
            WHERE
                cod_empresa = ${ codEmpresa }
                AND (cod_rubro_banco LIKE UPPER('%${ campoBusqueda }%') OR UPPER(nom_rubro_banco) LIKE UPPER('%${ campoBusqueda }%'))
                AND estado = 'A'
            `
        );
    }

    insert(cnx: EntityManager, objModelo: CajBankRubroBancoModel): Promise<CajBankRubroBancoModel> {
        return cnx.save(CajBankRubroBancoModel, objModelo)
    }

    update(
        cnx: EntityManager,
        codEmpresa: number,
        codRubroBanco: number,
        objModelo: CajBankRubroBancoModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CajBankRubroBancoModel,
            {
                codEmpresa,
                codRubroBanco
            },
            objModelo
        );
    }

    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        codRubroBanco: number,
        objModelo: CajBankRubroBancoModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CajBankRubroBancoModel,
            {
                codEmpresa,
                codRubroBanco
            },
            objModelo
        );
    }
    
}