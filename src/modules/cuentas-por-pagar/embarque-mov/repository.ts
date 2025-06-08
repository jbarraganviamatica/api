import { InvEmbarqueMovCxpModel } from "../../../entities/invEmbarqueMovCxpModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class CxpImpEmbarqueMovRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        codEmbarque: number, 
        objModelo: InvEmbarqueMovCxpModel
    ): Promise<UpdateResult> {
        return cnx.update(
            InvEmbarqueMovCxpModel, 
            {
                codEmpresa,
                codEmbarque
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
    
}