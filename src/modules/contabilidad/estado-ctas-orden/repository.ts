import { RepositoryInterface } from '../../../interfaces/configuracion/repository.interface';
import { EntityManager, UpdateResult } from 'typeorm';
import { ConEstadoCtasOrdenGetAllInterface } from '../../../interfaces/financiero/contabilidad/conEstadoCtasOrden.interface';

export default class ConEstadoCtasOrdenRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error('Method not implemented.');
    }
    
    getAllByCondiciones(
        cnx: EntityManager, 
        objCondiciones: ConEstadoCtasOrdenGetAllInterface
    ): Promise<any[]> {
        return cnx.query(
            `
            CALL SP_CON_REPORTE_EST_FINANCIEROS_V3(
                ${ objCondiciones.codEmpresa },
                '${ objCondiciones.tipoEstFinanciero }',
                '${ objCondiciones.fecDesde }',
                '${ objCondiciones.fecHasta }',
                ${ objCondiciones.codUsuario },
                '${ objCondiciones.tipoBalance }'
            );
            `
        )
    }

    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error('Method not implemented.');
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<UpdateResult> {
        throw new Error('Method not implemented.');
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