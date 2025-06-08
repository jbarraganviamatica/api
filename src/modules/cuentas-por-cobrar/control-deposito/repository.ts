import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';
import { CxcControlDepositosModel } from '../../../entities/cxcControlDepositosModel';

export default class CxcControlDepositoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error('Method not implemented.');
    }
    
    insert(cnx: EntityManager, objModelo: CxcControlDepositosModel): Promise<CxcControlDepositosModel> {
        return cnx.save(CxcControlDepositosModel, objModelo);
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