import { EntityManager, UpdateResult } from "typeorm";
import { CajBankTipoTarjetaModel } from "../../../entities/cajBankTipoTarjetaModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";

export default class CajBankTipoTarjetaRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                tipo_tarjeta.cod_tipo_tarjeta AS codTipoTarjeta,
                tipo_tarjeta.nom_tipo_tarjeta AS nomTipoTarjeta,
                tipo_tarjeta.cod_cuenta AS codCuenta,
                cpp.nom_cuenta AS nomCuenta,
                (CASE 
                    WHEN tipo_tarjeta.estado  = 'A' THEN 'ACTIVO'
                    WHEN tipo_tarjeta.estado = 'I' THEN 'INACTIVO'
                END) AS estado
            FROM
                caj_bank_tipo_tarjeta tipo_tarjeta
                INNER JOIN con_plan_cuenta cpp ON cpp.cod_empresa = tipo_tarjeta.cod_empresa
                 AND cpp.cod_cuenta = tipo_tarjeta.cod_cuenta   
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(tipo_tarjeta.cod_tipo_tarjeta) AS cantidad
            FROM 
                caj_bank_tipo_tarjeta tipo_tarjeta
                INNER JOIN con_plan_cuenta cpp ON cpp.cod_empresa = tipo_tarjeta.cod_empresa
                AND cpp.cod_cuenta = tipo_tarjeta.cod_cuenta   
            ${ condiciones }
            `
        );
    }

    insert(cnx: EntityManager, objModelo: CajBankTipoTarjetaModel): Promise<CajBankTipoTarjetaModel> {
        return cnx.save(CajBankTipoTarjetaModel, objModelo);
    }
    
    update(
        cnx: EntityManager,
        codEmpresa: number, 
        codTipoTarjeta: number,
        objModelo: CajBankTipoTarjetaModel
        ): Promise<UpdateResult> {
            return cnx.update(
                CajBankTipoTarjetaModel,
                {
                    codEmpresa,
                    codTipoTarjeta,
                },
                objModelo
            );
    }
    
    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }

    getAllByCodEmpresa(cnx: EntityManager, codEmpresa: number){
        return cnx.query(`
            SELECT 
                cod_tipo_tarjeta as codTipoTarjeta,
                nom_tipo_tarjeta as nomTipoTarjeta,
                cod_cuenta as codCuenta,
                estado as estado
            FROM caj_bank_tipo_tarjeta
            WHERE cod_empresa = ${codEmpresa}
            AND estado = 'A'
        `);
    }

    getByCodTipoTarjeta(
        cnx: EntityManager,
        codEmpresa: number,
        codTipoTarjeta: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                tipo_tarjeta.cod_tipo_tarjeta AS codTipoTarjeta,
                tipo_tarjeta.nom_tipo_tarjeta AS nomTipoTarjeta,
                tipo_tarjeta.cod_cuenta AS codCuenta,
                cpp.nom_cuenta AS nomCuenta,
                CONCAT('(', cpp.nro_cuenta_larga, ') ', cpp.nom_cuenta) AS nomCuentaLarga,
                tipo_tarjeta.estado
            FROM
                caj_bank_tipo_tarjeta tipo_tarjeta
                INNER JOIN con_plan_cuenta cpp ON cpp.cod_empresa = tipo_tarjeta.cod_empresa
                 AND cpp.cod_cuenta = tipo_tarjeta.cod_cuenta 
            WHERE
                tipo_tarjeta.cod_empresa = ${ codEmpresa }
                AND	tipo_tarjeta.cod_tipo_tarjeta = ${ codTipoTarjeta }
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
                tipo_tarjeta.cod_tipo_tarjeta AS codTipoTarjeta,
                tipo_tarjeta.nom_tipo_tarjeta AS nombre,
                tipo_tarjeta.cod_cuenta AS codCuenta,
                cpp.nom_cuenta AS nomCuenta,
                tipo_tarjeta.estado 
            FROM
                caj_bank_tipo_tarjeta tipo_tarjeta 
                INNER JOIN con_plan_cuenta cpp ON cpp.cod_empresa = tipo_tarjeta.cod_empresa
                AND cpp.cod_cuenta = tipo_tarjeta.cod_cuenta 
            WHERE
                tipo_tarjeta.cod_empresa = ${codEmpresa}
                AND (tipo_tarjeta.cod_tipo_tarjeta  LIKE '%${campoBusqueda}%' OR tipo_tarjeta.nom_tipo_tarjeta  LIKE UPPER('%${campoBusqueda}%'))
                AND tipo_tarjeta.estado = 'A'
            `
        );
    }

    getCombo(cnx: EntityManager, codEmpresa: number): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_tipo_tarjeta AS codTipoTarjeta,
                nom_tipo_tarjeta AS nomTipoTarjeta,
                cod_cuenta AS codCuenta
            FROM
                caj_bank_tipo_tarjeta 
            WHERE
                cod_empresa = ${ codEmpresa }
            AND estado = 'A'
            ORDER BY nom_tipo_tarjeta 
            `
        )
    }
    
}