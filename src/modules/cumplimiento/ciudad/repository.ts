import { CumCiudadModel } from "../../../entities/cumCiudadModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class CumCiudadRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_ciudad as codCiudad,
                nombre,
                motivo,
                valor_riesgo AS valorRiesgo,
                cod_pais_erp as codPaisErp,
                cod_provincia_erp as codProvinciaErp,
                cod_ciudad_erp as codCiudadErp,
                codigo as codigo,
                (CASE 
                    WHEN estado = 'A' THEN 'ACTIVO'
                    WHEN estado = 'I' THEN 'INACTIVO'
                END) AS estado
            FROM
	            cum_ciudad
            ${condiciones}
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
          `
            SELECT 
                COUNT(*) AS cantidad
            FROM 
                cum_ciudad    
            ${condiciones}
            `
        );
    }

    getByCodCiudad(
        cnx: EntityManager,
        codCiudad: number
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_ciudad as codCiudad,
                nombre,
                motivo,
                valor_riesgo AS valorRiesgo,
                cod_pais_erp as codPaisErp,
                cod_provincia_erp as codProvinciaErp,
                cod_ciudad_erp as codCiudadErp,
                codigo as codigo,
                estado
            FROM
                cum_ciudad
            WHERE
                cod_ciudad = ${codCiudad}
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CumCiudadModel): Promise<CumCiudadModel> {
        return cnx.save(CumCiudadModel, objModelo);
    }

    update(cnx: EntityManager, codCiudad: number | string, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
    
    updateByCodCiudad(
        cnx: EntityManager,
        codCiudad: number,
        objModelo: CumCiudadModel
        ): Promise<UpdateResult> {
            return cnx.update(
                CumCiudadModel,
                {
                    codCiudad,
                },
                objModelo
            );
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: string | number, 
        objModelo: any
    ): Promise<any> {
        throw new Error("Method not implemented.");
    }
    
}