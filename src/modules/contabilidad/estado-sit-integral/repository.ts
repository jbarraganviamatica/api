import { EntityManager, UpdateResult } from 'typeorm';
import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { ConEstadoSitIntegralGetAllInterface } from '../../../interfaces/financiero/contabilidad/conEstadoSitIntegral.interface';

export default class ConEstadoSitIntegralRepository implements RepositoryInterface {

    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAllByCondiciones(
        cnx: EntityManager, 
        nomStored: string,
        condiciones: ConEstadoSitIntegralGetAllInterface
    ): Promise<any[]> {
        return cnx.query(
            `
            CALL SP_CON_BALANCE_V3(
                ${ condiciones.codEmpresa },
                '${ condiciones.fecDesde }',
                '${ condiciones.fecHasta }',
                ${ condiciones.codSucursal },
                ${ condiciones.codCentroCosto },
                '${ condiciones.nivel }',
                '${ condiciones.estDeducible }',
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