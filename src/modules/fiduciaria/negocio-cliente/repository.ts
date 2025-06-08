import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class FidNegocioClienteRepository implements RepositoryInterface {
    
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
                neg_cliente.cod_cliente as codCliente,
                neg_cliente.sec_relacion as secRelacion,
                CONCAT(persona.nombres , ' ', persona.apellidos) AS nombre, 
                persona.nombre_comercial as nombreComercial,
                persona.razon_social as razonSocial,
                persona.num_identificacion as numIdentificacion
            FROM
                fid_negocio_cliente neg_cliente
            left join vts_persona_cliente p_cliente on p_cliente.cod_empresa = neg_cliente.cod_empresa
                and p_cliente.cod_cliente = neg_cliente.cod_cliente
            LEFT join persona on persona.cod_persona = p_cliente.cod_persona
            WHERE
                neg_cliente.cod_negocio = ${ codNegocio }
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