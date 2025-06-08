import { EntityManager, UpdateResult } from "typeorm";
import { CxpPeriodicidadPagoModel } from "../../../entities/cxpPeriodicidadPagoModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";

export default class ConPeriodicidadPagoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getCombo(
        cnx: EntityManager, 
        codEmpresa: number
    ): Promise<CxpPeriodicidadPagoModel[]> {
        return cnx.query(
            `
            SELECT 
                cod_periodicidad AS codigo,
                descripcion AS descripcion,
                dias AS dias
            FROM 
                cxp_periodicidad_pago
            WHERE
                cod_empresa = ${ codEmpresa }
            AND est_periodicidad = 'A'
            ORDER BY descripcion
            `
        );
    }

    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }
    
}