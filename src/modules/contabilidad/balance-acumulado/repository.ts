import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { ConBalanceAcumuladoGetAllInterface } from "../../../interfaces/financiero/contabilidad/conBalanceAcumulado.interface";

export default class ConBalanceAcumuladoRepository implements RepositoryInterface {

    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAllByCondiciones(cnx: EntityManager, condiciones: ConBalanceAcumuladoGetAllInterface): Promise<any[]> {
        return cnx.query(
            `
            CALL SP_CON_RESULTADO_ACUMULADO_V3(
                ${ condiciones.codEmpresa },
                ${ condiciones.codUsuario },
                '${ condiciones.estFinanciero }',
                ${ condiciones.periodo },
                ${ condiciones.mes }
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