import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class SriTipoSustentoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getCombo(cnx: EntityManager, codEmpresa: number): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_tipo_sustento AS codTipoSustento,
                CONCAT(cod_tipo_sustento, ' ', descripcion) AS descripcion
            FROM
                sri_tipo_sustento
            WHERE
                cod_empresa = ${ codEmpresa }
            ORDER BY codTipoSustento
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