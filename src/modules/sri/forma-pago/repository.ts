import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';

export default class SriFormaPagoRepository implements RepositoryInterface {

    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getCombo(cnx: EntityManager, codEmpresa: number): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_forma_pago AS codFormaPago,
                descripcion
            FROM
                sri_formas_pago
            WHERE
                cod_empresa = ${ codEmpresa }
            AND estado = 'A'
            ORDER BY descripcion            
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