import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { AfiHistoricoDepreciacionModel } from "../../../entities/afiHistoricoDepreciacionModel";

export default class AfiHistoricoDepreciacionRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }
    
    insert(cnx: EntityManager, objModelo: AfiHistoricoDepreciacionModel): Promise<AfiHistoricoDepreciacionModel> {
        return cnx.save(AfiHistoricoDepreciacionModel, objModelo);
    }
    
    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }
}