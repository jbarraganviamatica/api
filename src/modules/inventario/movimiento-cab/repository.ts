import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';
import { InvCabMovimientoModel } from '../../../entities/invCabMovimientoModel';

export default class InvCabMovimientoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error('Method not implemented.');
    }
    
    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        codCabMovimiento: string, 
        objModelo: InvCabMovimientoModel
    ): Promise<UpdateResult> {
        return cnx.update(
            InvCabMovimientoModel,
            {
                codEmpresa,
                codCabMovimiento
            },
            objModelo
        );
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