import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class FidNegocioBeneficiarioRepository implements RepositoryInterface {
    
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
                neg_beneficiario.sec_beneficiario as secBeneficiario,
                neg_beneficiario.cod_persona as codPersona,
                persona.nombres as nombre, 
                persona.apellidos AS apellido,
                persona.nombre_comercial as nombreComercial,
                persona.razon_social as razonSocial,
                persona.num_identificacion as numIdentificacion,
                (CASE 
                    WHEN neg_beneficiario.cod_tipo_beneficiario  = 1 THEN 'Inicial'
                    WHEN neg_beneficiario.cod_tipo_beneficiario = 2 THEN 'Cesion'
                END) AS beneficiarios,
                neg_beneficiario.cod_nacionalidad as codNacionalidad,
                seg_pais.nom_pais as nacionalidad,
                date_format(neg_beneficiario.fec_ingreso  , '%Y-%m-%d') as fecDesignacion,
                neg_beneficiario.cod_sector as codSector,
                (CASE 
                    WHEN neg_beneficiario.cod_sector  = 1 THEN 'Privado'
                    WHEN neg_beneficiario.cod_sector = 2 THEN 'Publico'
                END) AS sector,
                date_format(neg_beneficiario.fec_cesion, '%Y-%m-%d') as fecCesion,
                date_format(neg_beneficiario.fec_ingreso_mod, '%Y-%m-%d %T') as fecUltModificacion,
                (CASE 
                    WHEN neg_beneficiario.est_beneficiario  = 'A' THEN 'ACTIVO'
                    WHEN neg_beneficiario.est_beneficiario = 'I' THEN 'INACTIVO'
                END) AS estado
            FROM
                fid_negocio_beneficiario neg_beneficiario 
            LEFT join persona on persona.cod_persona = neg_beneficiario.cod_persona
            left join seg_pais on seg_pais.cod_pais = neg_beneficiario.cod_nacionalidad 
            WHERE
                neg_beneficiario.cod_negocio  = ${ codNegocio }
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