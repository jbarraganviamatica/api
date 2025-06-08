import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { ConEstadoSitFinancieroGetAllInterface } from "../../../interfaces/financiero/contabilidad/conEstadoSitFinanciero.interface";

export default class ConEstadoSitFinancieroRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAllByCondiciones(
        cnx: EntityManager, 
        nomStored: string,
        condiciones: ConEstadoSitFinancieroGetAllInterface
    ): Promise<any[]> {
        return cnx.query(
            `
            CALL ${ nomStored }(
                ${ condiciones.codEmpresa },
                '${ condiciones.fecDesde }',
                '${ condiciones.fecHasta }',
                ${ condiciones.codSucursal },
                0,
                '${ condiciones.nivel }',
                '',
                '${ condiciones.muestraCierre }',
                '${ condiciones.esAcumulado }',
                ${ condiciones.codUsuario },       
                '${ condiciones.tipoBalance }',
                '${ condiciones.paramBalance }',
                '${ condiciones.log }'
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