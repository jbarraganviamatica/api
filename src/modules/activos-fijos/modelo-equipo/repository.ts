import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { DeleteResult, EntityManager, UpdateResult } from "typeorm";
import { AfiModeloEquipoModel } from "../../../entities/afiModeloEquipoModel";

export default class AfiModeloEquipoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                modelo_equipo.cod_modelo_equipo as codModeloEquipo,
                modelo_equipo.descripcion as modelo,
                clase.nom_corto as marca,
                (CASE 
                        WHEN modelo_equipo.est_modelo_equipo  = 'A' THEN 'ACTIVO'
                        WHEN modelo_equipo.est_modelo_equipo = 'I' THEN 'INACTIVO'
                    END) AS estado
            FROM
                afi_modelo_equipo modelo_equipo 
                LEFT JOIN inv_clases clase ON modelo_equipo.cod_empresa = clase.cod_empresa 
                AND clase.cod_clase  = modelo_equipo.cod_clase   
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(cod_modelo_equipo) AS cantidad
            FROM 
                afi_modelo_equipo modelo_equipo 
                LEFT JOIN inv_clases clase ON modelo_equipo.cod_empresa = clase.cod_empresa 
                AND clase.cod_clase  = modelo_equipo.cod_clase   
            ${ condiciones }
            `
        );
    }

    getByCodModeloEquipo(
        cnx: EntityManager,
        codEmpresa: number,
        codModeloEquipo: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                modelo_equipo.cod_modelo_equipo as codModeloEquipo,
                clase.cod_clase as codClase,
                modelo_equipo.descripcion,
                modelo_equipo.est_modelo_equipo as estModeloEquipo
            FROM
                afi_modelo_equipo modelo_equipo 
                LEFT JOIN inv_clases clase ON modelo_equipo.cod_empresa = clase.cod_empresa 
                AND clase.cod_clase  = modelo_equipo.cod_clase  
            WHERE
            modelo_equipo.cod_empresa = ${ codEmpresa }
                AND	modelo_equipo.cod_modelo_equipo = ${ codModeloEquipo }
            `
        );
    }
    
    
    insert(cnx: EntityManager, objModelo: AfiModeloEquipoModel): Promise<AfiModeloEquipoModel> {
        return cnx.save(AfiModeloEquipoModel, objModelo);
    }
    
    update(
        cnx: EntityManager,
        codEmpresa: number, 
        codModeloEquipo: number,
        objModelo: AfiModeloEquipoModel
        ): Promise<UpdateResult> {
            return cnx.update(
                AfiModeloEquipoModel,
                {
                    codEmpresa,
                    codModeloEquipo,
                },
                objModelo
            );
    }
    
    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }

    hardDelete(
        cnx: EntityManager,
        codEmpresa: number,
        codModeloEquipo: number,
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(AfiModeloEquipoModel)
            .where('codEmpresa = :codEmpresa', { codEmpresa })
            .where('codModeloEquipo = :codModeloEquipo', { codModeloEquipo })
            .execute();
    }

}