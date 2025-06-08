import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';

export default class CxpFondoChequeRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error('Method not implemented.');
    }
    
    getAllByReferencia(
        cnx: EntityManager,
        codEmpresa: number,
        referencia: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                sec_fondo AS secFondo,
                cod_fondo_garantia AS codFondoGarantia
            FROM
                cxp_fondo_cheque
            WHERE
                cod_empresa = ${ codEmpresa }
            AND referencia = '${ referencia }'
            AND cod_tipo_pago = 1
            AND est_pago != 'AN' OR ISNULL(est_pago) OR est_pago = ''
            `
        )
    }

    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<UpdateResult> {
        throw new Error('Method not implemented.');
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<any> {
        throw new Error('Method not implemented.');
    }

}