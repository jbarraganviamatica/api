import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { DeleteResult, EntityManager, UpdateResult } from "typeorm";
import { CxpProvAccionistaModel } from "../../../entities/cxpProvAccionistaModel";

export default class CxpProvAccionistaRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    insert(cnx: EntityManager,objModelo: CxpProvAccionistaModel): Promise<CxpProvAccionistaModel> {
        return cnx.save(CxpProvAccionistaModel, objModelo);
    }
    
    update(
        cnx: EntityManager,
        codEmpresa: number,
        codProvAccionista: number,
        objModelo: CxpProvAccionistaModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CxpProvAccionistaModel,
            {
                codEmpresa,
                codProvAccionista,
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
        throw new Error("Method not implemented.");
    }

    hardDelete(
        cnx: EntityManager,
        codEmpresa: number,
        codProvAccionista: number,
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(CxpProvAccionistaModel)
            .where('codEmpresa = :codEmpresa', { codEmpresa })
            .where('codProvAccionista = :codProvAccionista', { codProvAccionista })
            .execute();
    }
    
}