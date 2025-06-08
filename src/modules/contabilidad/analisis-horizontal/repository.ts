import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { ConAnalisisHorizontalGetAllInterface } from "../../../interfaces/financiero/contabilidad/conAnalisisHorizontal.interface";

export default class ConAnalisisHorizontalRepository implements RepositoryInterface {

    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }
    
    getAllByCondiciones(cnx: EntityManager, condiciones: ConAnalisisHorizontalGetAllInterface): Promise<any[]> {
        return cnx.query(
            `
            CALL SP_CON_BALANCE_COMPARACION_V3(
                ${ condiciones.codEmpresa },
                ${ condiciones.codUsuario },
                '${ condiciones.estFinanciero }',
                '${ condiciones.fecDesdeIni }',
                '${ condiciones.fecHastaIni }',
                '${ condiciones.fecDesdeFin }',
                '${ condiciones.fecHastaFin }'
            ); 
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