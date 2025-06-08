import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class FidNegocioRendicionCtaDocRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getByCodNegocio(
        cnx: EntityManager,
        codNegocio: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                rend_cta.cod_documento as codDocumento,
                date_format(rend_cta.fec_corte , '%Y-%m-%d') as fecCorte,
                rend_cta.descripcion_documentos as descripcion,
                rend_cta.nom_archivo as nomArchivo,
                replace(rend_cta.ruta_documento, '§','/') as rutaDocumento,
                date_format(rend_cta.fec_ingreso, '%Y-%m-%d') as fecIngreso,
                rend_cta.cod_usuario_ing as codUsuarioIng,
                CONCAT(persona.nombres , ' ', persona.apellidos) AS nombre
            FROM
                fid_negocio_rendicion_cta_documentos rend_cta
            left join seg_usuario on  seg_usuario.cod_usuario  = rend_cta.cod_usuario_ing
            LEFT join persona on persona.cod_persona = seg_usuario.cod_persona
            WHERE
                rend_cta.cod_negocio = ${ codNegocio }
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