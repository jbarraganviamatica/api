import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { SriTipoRetencionModel } from "../../../entities/sriTipoRetencionModel";

export default class SriTipoRetencionRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_tipo_retencion as codigo,
                descripcion_tipo_ret as descripcion,
                abreviacion as abreviacion,
                (CASE
                    WHEN est_retencion  = 'A' THEN 'Activo'
                    WHEN est_retencion = 'I' THEN 'Inactivo'
                END) AS estado
            FROM
                sri_tipo_retencion   
            ${ condiciones }
            `
        );
    }

   
    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(cod_tipo_retencion) AS cantidad
            FROM 
                sri_tipo_retencion   
            ${ condiciones }
            `
        );
    }

    getMax(cnx: EntityManager, codEmpresa: number): Promise<any> {
        return cnx.query(
            `
            SELECT 
                MAX(cod_tipo_retencion) AS codTipoRetencion
            FROM
                sri_tipo_retencion
            WHERE
                cod_empresa = ${codEmpresa}
            `
        );
    }

    getByCodTipoRetencion(
        cnx: EntityManager,
        codEmpresa: number,
        codTipoRetencion: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_tipo_retencion as codigo,
                descripcion_tipo_ret as descripcion,
                abreviacion as abreviacion,
                cod_sri_tipo_retencion as codSriTipoRetencion,
                est_retencion AS estado
            FROM
                sri_tipo_retencion  
            WHERE
                cod_empresa = ${ codEmpresa }
            AND	cod_tipo_retencion = ${ codTipoRetencion }
            `
        );
    }

    getByDescripcion(
        cnx: EntityManager,
        codEmpresa: number,
        descripcion: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_tipo_retencion as codigo
            FROM
                sri_tipo_retencion  
            WHERE
                cod_empresa = ${ codEmpresa }
            AND	descripcion_tipo_ret = '${ descripcion }'
            AND est_retencion = 'A'
            `
        );
    }

    getByAbreviacion(
        cnx: EntityManager,
        codEmpresa: number,
        abreviacion: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_tipo_retencion as codigo
            FROM
                sri_tipo_retencion  
            WHERE
                cod_empresa = ${ codEmpresa }
            AND	abreviacion = '${ abreviacion }'
            AND est_retencion = 'A'
            `
        );
    }

    getCombo(
        cnx: EntityManager,
        codEmpresa: number
      ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_tipo_retencion as codTipoRetencion,
                descripcion_tipo_ret  as descripcion 
            FROM
                sri_tipo_retencion
            WHERE
                cod_empresa = ${codEmpresa}
                AND est_retencion = 'A'
                ORDER BY descripcion
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: SriTipoRetencionModel): Promise<SriTipoRetencionModel> {
        return cnx.save(SriTipoRetencionModel, objModelo);
    }
    
    update(
        cnx: EntityManager,
        codEmpresa: number, 
        codTipoRetencion: number,
        objModelo: SriTipoRetencionModel
        ): Promise<UpdateResult> {
            return cnx.update(
                SriTipoRetencionModel,
                {
                    codEmpresa,
                    codTipoRetencion,
                },
                objModelo
            );
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        codTipoRetencion: number,
        objModelo: SriTipoRetencionModel
        ): Promise<UpdateResult> {
            return cnx.update(
                SriTipoRetencionModel,
                {
                    codEmpresa,
                    codTipoRetencion,
                },
                objModelo
            );
        }

}