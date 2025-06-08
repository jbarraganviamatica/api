import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { DeleteResult, EntityManager, UpdateResult } from "typeorm";
import { AfiGrupoCaracteristicaModel } from "../../../entities/afiGrupoCaracteristicaModel";

export default class AfiGrupoCaracteristicaRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                afi_grupo_caracteristica.cod_grupo AS codGrupo,
                afi_caracteristicas_activo.cod_caracteristica AS codCaracteristica,
                afi_caracteristicas_activo.nom_caracteristica AS caracteristica,
                afi_caracteristicas_activo.tipo_dato as tipoDato
            FROM
                afi_grupo_caracteristica
                INNER JOIN afi_caracteristicas_activo ON afi_caracteristicas_activo.cod_empresa = afi_grupo_caracteristica.cod_empresa
                AND   afi_caracteristicas_activo.cod_caracteristica = afi_grupo_caracteristica.cod_caracteristica   
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(afi_grupo_caracteristica.cod_grupo) AS cantidad
            FROM 
                afi_grupo_caracteristica
                INNER JOIN afi_caracteristicas_activo ON afi_caracteristicas_activo.cod_empresa = afi_grupo_caracteristica.cod_empresa
                AND   afi_caracteristicas_activo.cod_caracteristica =   afi_grupo_caracteristica.cod_caracteristica      
            ${ condiciones }
            `
        );
    }
        
    insert(cnx: EntityManager, objModelo: AfiGrupoCaracteristicaModel): Promise<AfiGrupoCaracteristicaModel> {
        return cnx.save(AfiGrupoCaracteristicaModel, objModelo);
    }
    
    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }

    hardDelete(
        cnx: EntityManager,
        codEmpresa: number,
        codGrupo: number,
        codCaracteristica: number
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(AfiGrupoCaracteristicaModel)
            .where('codEmpresa = :codEmpresa', { codEmpresa })
            .andWhere('codGrupo = :codGrupo', { codGrupo })
            .andWhere('codCaracteristica = :codCaracteristica', { codCaracteristica })
            .execute();
    }
}