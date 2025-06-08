import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class SriTipoComprobanteRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getCombo(cnx: EntityManager, codEmpresa: number): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_tipo_comprobante AS codTipoComprobante,
                nom_largo AS nomLargo
            FROM
                sri_tipo_comprobante
            WHERE
                cod_empresa = ${ codEmpresa }
            ORDER BY nomLargo
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<any> {
        throw new Error("Method not implemented.");
    }

}