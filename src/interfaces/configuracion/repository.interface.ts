import { EntityManager, UpdateResult } from 'typeorm';

export interface RepositoryInterface {

    getAll(cnx: EntityManager, condiciones: string): Promise<any[]>;
    
    insert(cnx: EntityManager, objModelo: any): Promise<any>;

    update(
        cnx: EntityManager, 
        codEmpresa: number,
        cod: number | string, 
        objModelo: any
    ): Promise<UpdateResult>;

    delete(
        cnx: EntityManager,
        codEmpresa: number,
        cod: number | string, 
        objModelo: any
    ): Promise<any>;

}