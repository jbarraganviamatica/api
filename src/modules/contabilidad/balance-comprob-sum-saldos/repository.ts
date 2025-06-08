import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { ConBalanceComprobSumSaldosGetAllInterface } from '../../../interfaces/financiero/contabilidad/conBalanceComprobSumSaldos.interface';

export default class ConBalanceComprobSumSaldosRepository implements RepositoryInterface {

    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAllByCondiciones(cnx: EntityManager, condiciones: ConBalanceComprobSumSaldosGetAllInterface): Promise<any[]> {
        return cnx.query(
            `
            CALL SP_CON_BALANCE_COMPROBACION_V3(
                ${ condiciones.codEmpresa },
                '${ condiciones.codUsuario }',
                '9999-12-31',
                '${ condiciones.fecHastaIni }',
                '${ condiciones.fecHastaFin }',
                ${ condiciones.codSucursal },
                ${ condiciones.codCentroCosto },
                ${ condiciones.nivel },
                0,
                ${ condiciones.chkNoAsientoCierre }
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