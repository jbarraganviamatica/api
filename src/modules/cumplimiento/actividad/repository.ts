import { CumActividadModel } from "../../../entities/cumActividadModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class CumActividadRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_actividad as codActividad,
                codigo,
                descripcion,
                descripcion_combinacion AS descripcionCombinacion,
                valor,
                (CASE 
                    WHEN estado = 'A' THEN 'ACTIVO'
                    WHEN estado = 'I' THEN 'INACTIVO'
                END) AS estado
            FROM
	            cum_actividad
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
                cum_actividad    
            ${condiciones}
            `
        );
    }

    getByCodActividad(
        cnx: EntityManager,
        codActividad: number
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_actividad as codActividad,
                codigo,
                descripcion,
                descripcion_combinacion AS descripcionCombinacion,
                valor,
                estado
            FROM
                cum_actividad
            WHERE
                cod_actividad = ${codActividad}
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CumActividadModel): Promise<CumActividadModel> {
        return cnx.save(CumActividadModel, objModelo);
    }

    update(cnx: EntityManager, codEmpresa: number, cod: number | string, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
    
    updateByCodActividad(
        cnx: EntityManager,
        codActividad: number,
        objModelo: CumActividadModel
        ): Promise<UpdateResult> {
            return cnx.update(
                CumActividadModel,
                {
                    codActividad,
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