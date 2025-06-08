import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class FidNegocioDocumentacionRepository implements RepositoryInterface {
    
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
                neg_doc.cod_documento as codDocumento,
                date_format(neg_doc.fec_ocurrencia  , '%Y-%m-%d') as fecOcurrencia,
                neg_doc.descripcion_documentos as descripcion,
                neg_doc.nom_archivo as nomArchivo,
                replace(neg_doc.ruta_documento, '§','/') as rutaDocumento,
                date_format(neg_doc.fec_ingreso, '%Y-%m-%d') as fecIngreso
            FROM
                fid_negocio_documentacion neg_doc
            WHERE
                neg_doc.cod_negocio = ${ codNegocio }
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