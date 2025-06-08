import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { SriTipoImpuestoModel } from "../../../entities/sriTipoImpuestoModel";

export default class SriTipoImpuestoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_tipo_impuesto as codigo,
                descripcion_tipo_imp as descripcion,
                (CASE
                    WHEN est_impuesto  = 'A' THEN 'Activo'
                    WHEN est_impuesto = 'I' THEN 'Inactivo'
                END) AS estado
            FROM
                sri_tipo_impuesto   
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(cod_tipo_impuesto) AS cantidad
            FROM 
                sri_tipo_impuesto   
            ${ condiciones }
            `
        );
    }

    getMax(cnx: EntityManager, codEmpresa: number): Promise<any> {
        return cnx.query(
            `
            SELECT 
                MAX(cod_tipo_impuesto) AS codTipoImpuesto
            FROM
                sri_tipo_impuesto
            WHERE
                cod_empresa = ${codEmpresa}
            `
        );
    }

    getByCodTipoImpuesto(
        cnx: EntityManager,
        codEmpresa: number,
        codTipoImpuesto: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_tipo_impuesto as codigo,
                descripcion_tipo_imp as descripcion,
                est_impuesto AS estado
            FROM
                sri_tipo_impuesto  
            WHERE
                cod_empresa = ${ codEmpresa }
                AND	cod_tipo_impuesto = ${ codTipoImpuesto }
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
                cod_tipo_impuesto as codigo
            FROM
                sri_tipo_impuesto  
            WHERE
                cod_empresa = ${ codEmpresa }
                AND	descripcion_tipo_imp = '${ descripcion }'
                AND est_impuesto = 'A'
            `
        );
    }
    
    getCombo(cnx: EntityManager, codEmpresa: number): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_tipo_impuesto  as codTipoImpusto,
                descripcion_tipo_imp  as descripcion 
            FROM
                sri_tipo_impuesto
            WHERE
                cod_empresa = ${codEmpresa}
            AND est_impuesto = 'A'
            ORDER BY descripcion
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: SriTipoImpuestoModel): Promise<SriTipoImpuestoModel> {
        return cnx.save(SriTipoImpuestoModel, objModelo);
    }
    
    update(
        cnx: EntityManager,
        codEmpresa: number, 
        codTipoImpuesto: number,
        objModelo: SriTipoImpuestoModel
        ): Promise<UpdateResult> {
            return cnx.update(
                SriTipoImpuestoModel,
                {
                    codEmpresa,
                    codTipoImpuesto,
                },
                objModelo
            );
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        codTipoImpuesto: number,
        objModelo: SriTipoImpuestoModel
        ): Promise<UpdateResult> {
            return cnx.update(
                SriTipoImpuestoModel,
                {
                    codEmpresa,
                    codTipoImpuesto,
                },
                objModelo
            );
        }

}