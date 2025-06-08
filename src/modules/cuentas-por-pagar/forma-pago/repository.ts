import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';

export default class CxpFormaPagoRepository implements RepositoryInterface {

    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getCombo(
        cnx: EntityManager, 
        codEmpresa: number,
        codModulo: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_forma_pago AS codFormaPago,
                descripcion,
                tipo_forma_pago AS tipoFormaPago
            FROM
                cxp_forma_pago
            WHERE
                cod_empresa = ${ codEmpresa }
            AND cod_modulo = ${ codModulo }
            ORDER BY codFormaPago            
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