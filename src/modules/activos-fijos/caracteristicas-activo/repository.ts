import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { AfiCaracteristicasActivoModel } from "../../../entities/afiCaracteristicasActivoModel";

export default class AfiCaracteristicasActivoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_caracteristica AS codCaracteristica,
                nom_caracteristica AS caracteristica,
                des_caracteristica AS descripcion,
                (CASE
                    WHEN tipo_dato  = 'T' THEN 'Texto'
                    WHEN tipo_dato = 'A' THEN 'Alfanumerico'
                    WHEN tipo_dato = 'N' THEN 'Numerico'
                END) AS tipoDato,
                long_campo AS longCampo,
                (CASE
                     WHEN est_caracteristica  = 'A' THEN 'Activo'
                     WHEN est_caracteristica = 'I' THEN 'Inactivo'
                 END) AS estado
            FROM
                afi_caracteristicas_activo   
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(cod_caracteristica) AS cantidad
            FROM 
                afi_caracteristicas_activo   
            ${ condiciones }
            `
        );
    }

    getByCodCaracteristica(
        cnx: EntityManager,
        codEmpresa: number,
        codCaracteristica: number   
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_caracteristica AS codCaracteristica,
                nom_caracteristica AS nomCaracteristica,
                des_caracteristica AS descripcion,
                tipo_dato  AS tipoDato,
                long_campo AS longCampo,
                est_caracteristica AS estado
            FROM
                afi_caracteristicas_activo  
            WHERE
                cod_empresa = ${ codEmpresa }
                AND	cod_caracteristica = ${ codCaracteristica }
            `
        );
    }

    getAutocompleteByCodGrupoActivo(
        cnx: EntityManager,
        codEmpresa: number,
        codGrupoActivo: number,
        campoBusqueda: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                caract_activo.cod_caracteristica  AS codCaracteristica,
                caract_activo.nom_caracteristica as nomCaracteristica,
                caract_activo.tipo_dato as tipoDato
            FROM
                afi_caracteristicas_activo caract_activo
            LEFT JOIN afi_grupo_caracteristica grupo_caract on grupo_caract.cod_empresa = caract_activo.cod_empresa
            	AND grupo_caract.cod_caracteristica = caract_activo.cod_caracteristica
            WHERE
                caract_activo.cod_empresa = ${codEmpresa}
                AND (caract_activo.cod_caracteristica  LIKE '%${campoBusqueda}%' OR caract_activo.nom_caracteristica  LIKE '%${campoBusqueda}%')
                AND caract_activo.est_caracteristica  = 'A' 
                AND grupo_caract.cod_grupo = ${codGrupoActivo}
            `
        );
    }

    insert(cnx: EntityManager, objModelo: AfiCaracteristicasActivoModel): Promise<AfiCaracteristicasActivoModel> {
        return cnx.save(AfiCaracteristicasActivoModel, objModelo);
    }
    
    update(
        cnx: EntityManager,
        codEmpresa: number, 
        codCaracteristica: number,
        objModelo: AfiCaracteristicasActivoModel
        ): Promise<UpdateResult> {
            return cnx.update(
                AfiCaracteristicasActivoModel,
                {
                    codEmpresa,
                    codCaracteristica,
                },
                objModelo
            );
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        codCaracteristica: number,
        objModelo: AfiCaracteristicasActivoModel
        ): Promise<UpdateResult> {
            return cnx.update(
                AfiCaracteristicasActivoModel,
                {
                    codEmpresa,
                    codCaracteristica,
                },
                objModelo
            );
        }

}