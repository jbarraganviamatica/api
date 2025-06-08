import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class FidNegocioConstituyenteRepository implements RepositoryInterface {
    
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
                neg_constituyente.sec_constituyente  as secConstituyente,
                neg_constituyente.cod_persona as codPersona,
                persona.nombres as nombre, 
                persona.apellidos AS apellido, 
                persona.nombre_comercial as nombreComercial,
                persona.razon_social as razonSocial,
                persona.num_identificacion as numIdentificacion,
                (CASE 
                    WHEN neg_constituyente.cod_tipo_contituyente  = 1 THEN 'Inicial'
                    WHEN neg_constituyente.cod_tipo_contituyente = 2 THEN 'Adherente'
                END) AS tipoConstituyente,
                neg_constituyente.cod_nacionalidad as codNacionalidad,
                seg_pais.nom_pais as nacionalidad,
                date_format(neg_constituyente.fec_ingreso  , '%Y-%m-%d') as fecIngreso,
                neg_constituyente.cod_sector as codSector,
                (CASE 
                    WHEN neg_constituyente.cod_sector  = 1 THEN 'Privado'
                    WHEN neg_constituyente.cod_sector = 2 THEN 'Publico'
                END) AS sector,
                neg_constituyente.aporte_inicial as aporteInicial,
                date_format(neg_constituyente.fec_ingreso_mod,'%Y-%m-%d %T') as fecUltModificacion,
                (CASE 
                    WHEN neg_constituyente.est_constituyente  = 'A' THEN 'ACTIVO'
                    WHEN neg_constituyente.est_constituyente = 'I' THEN 'INACTIVO'
                END) AS estado
            FROM
                fid_negocio_constituyentes  neg_constituyente
            LEFT join persona on persona.cod_persona = neg_constituyente.cod_persona
            left join seg_pais on seg_pais.cod_pais = neg_constituyente.cod_nacionalidad 
            WHERE
                neg_constituyente.cod_negocio  = ${ codNegocio }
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