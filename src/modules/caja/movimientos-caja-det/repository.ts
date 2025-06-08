import { EntityManager, UpdateResult } from "typeorm";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { CajBankMovimientoCajaDetalleModel } from '../../../entities/cajBankMovimientoCajaDetalleModel';

export default class CajBankMovimientoCajaDetRepository implements RepositoryInterface {

    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }
    insert(cnx: EntityManager, objModelo: CajBankMovimientoCajaDetalleModel): Promise<CajBankMovimientoCajaDetalleModel> {
        return cnx.save(CajBankMovimientoCajaDetalleModel, objModelo);
    }
   
    
}