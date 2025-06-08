import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { AfiTipoActivoModel } from "../../../entities/afiTipoActivoModel";

export default class AfiTipoActivoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_tipo_activo AS codTipoActivo,
                nom_tipo_activo AS nomTipoActivo,
                (CASE
                    WHEN est_tipo_activo  = 'A' THEN 'Activo'
                    WHEN est_tipo_activo = 'I' THEN 'Inactivo'
                END) AS estado
            FROM
                afi_tipo_activo   
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(cod_tipo_activo) AS cantidad
            FROM 
                afi_tipo_activo   
            ${ condiciones }
            `
        );
    }

    getByCodTipoActivo(
        cnx: EntityManager,
        codEmpresa: number,
        codTipoActivo: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_tipo_activo AS codTipoActivo,
                nom_tipo_activo AS nomTipoActivo,
                est_tipo_activo AS estado
            FROM
                afi_tipo_activo  
            WHERE
                cod_empresa = ${ codEmpresa }
                AND	cod_tipo_activo = ${ codTipoActivo }
            `
        );
    }
    
    getCombo(cnx: EntityManager, codEmpresa: number): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_tipo_activo AS codTipoActivo,
                nom_tipo_activo AS nomTipoActivo,
                est_tipo_activo AS estado
            FROM
                afi_tipo_activo
            WHERE
                cod_empresa = ${codEmpresa}
            AND est_tipo_activo = 'A'
            ORDER BY nomTipoActivo
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: AfiTipoActivoModel): Promise<AfiTipoActivoModel> {
        return cnx.save(AfiTipoActivoModel, objModelo);
    }
    
    update(
        cnx: EntityManager,
        codEmpresa: number, 
        codTipoActivo: number,
        objModelo: AfiTipoActivoModel
        ): Promise<UpdateResult> {
            return cnx.update(
                AfiTipoActivoModel,
                {
                    codEmpresa,
                    codTipoActivo,
                },
                objModelo
            );
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        codTipoActivo: number,
        objModelo: AfiTipoActivoModel
        ): Promise<UpdateResult> {
            return cnx.update(
                AfiTipoActivoModel,
                {
                    codEmpresa,
                    codTipoActivo,
                },
                objModelo
            );
        }

}