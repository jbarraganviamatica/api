import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class FidNegocioPatrimonioRepository implements RepositoryInterface {
    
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
                neg_patrimonio.cod_patrimonio as codPatrimonio,
                neg_patrimonio.tipo_persona as tipoPersona,
                (CASE 
                    WHEN neg_patrimonio.tipo_persona  = 'C' THEN 'Constituyente'
                    WHEN neg_patrimonio.tipo_persona = 'B' THEN 'Beneficiario'
                END) AS tipoPersona,
                if(persona.nombres != '',persona.nombres ,persona.nombre_comercial) as beneficiarioConstituyente,
                neg_patrimonio.cod_det_activo as codDetActivo,
                (CASE 
                    WHEN neg_patrimonio.cod_det_activo  = 1 THEN 'ACTIVOS FINANCIEROS'
                    WHEN neg_patrimonio.cod_det_activo = 2 THEN 'ACTIVOS NO FINANCIEROS'
                    WHEN neg_patrimonio.cod_det_activo = 3 THEN 'PASIVOS FINANCIEROS'
                    WHEN neg_patrimonio.cod_det_activo = 4 THEN 'PASIVOS NO FINANCIEROS'
                END) AS detalleActivo,
                date_format(neg_patrimonio.fec_valoracion  , '%Y-%m-%d') as fecValoracion,
                neg_patrimonio.valor_patrimonio as valor,
                neg_patrimonio.descripcion_patrimonio as descripcionPatrimonio,
                neg_patrimonio.cod_usuario_mod as usuarioMod,
                seg_usuario.usr_name as username,
                date_format(neg_patrimonio.fec_modificacion, '%Y-%m-%d %h:%m:%s') as fecIngresoMod
                FROM
                    fid_negocio_patrimonio neg_patrimonio
                left join seg_usuario on seg_usuario.cod_usuario = neg_patrimonio.cod_usuario_mod 
                left join persona on persona.cod_persona = neg_patrimonio.cod_const_bene
                WHERE
                    neg_patrimonio.cod_negocio  = ${codNegocio}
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