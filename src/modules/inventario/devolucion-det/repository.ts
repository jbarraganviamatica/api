import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';
import { InvDetDevolucionModel } from '../../../entities/invDetDevolucionModel';

export default class InvDetDevolucionRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error('Method not implemented.');
    }
    
    insert(cnx: EntityManager, objModelo: InvDetDevolucionModel): Promise<InvDetDevolucionModel> {
        return cnx.save(InvDetDevolucionModel, objModelo);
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