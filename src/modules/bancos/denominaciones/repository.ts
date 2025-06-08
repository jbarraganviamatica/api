import { EntityManager, UpdateResult } from "typeorm";
import { CajBankDenominacionModel } from '../../../entities/cajBankDenominacionModel';
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";

export default class CajBankDenominacionesRepository implements RepositoryInterface{
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
            throw new Error("Method not implemented.");
    }
    
    getAllDenominacionesByCodEmpresa(
        cnx: EntityManager,
        codEmpresa: number,
        condiciones:string
    ): Promise <CajBankDenominacionModel[]> {
        return cnx.query(
            `
            SELECT id,denominacion, tipo
            FROM(
            SELECT
                    cod_denominacion AS id,
                    descripcion AS denominacion,
                    'M' as tipo
            FROM
                    caj_bank_denominacion
            WHERE 
                    caj_bank_denominacion.cod_empresa = ${codEmpresa}

            UNION ALL
                                            
            SELECT
                    cod_deno_billetes AS id,
                    descripcion_billetes AS denominacion,
                    'B' as tipo
            FROM
                    caj_bank_denominacion_billetes
            WHERE 
                    caj_bank_denominacion_billetes.cod_empresa = ${codEmpresa}) denominaciones
            ${condiciones}
            `
        );
    }

    getAllDenominacionesByCodEmpresaCount(cnx: EntityManager,codEmpresa: number, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT COUNT(id) as cantidad
            FROM(
            SELECT
                    cod_denominacion AS id,
                    descripcion AS denominacion
            FROM
                    caj_bank_denominacion
            WHERE 
                    caj_bank_denominacion.cod_empresa = ${codEmpresa}

            UNION ALL
                                            
            SELECT
                    cod_deno_billetes AS id,
                    descripcion_billetes AS denominacion
            FROM
                    caj_bank_denominacion_billetes
            WHERE 
                    caj_bank_denominacion_billetes.cod_empresa = ${codEmpresa}) denominaciones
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
    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
            throw new Error("Method not implemented.");
    }
}