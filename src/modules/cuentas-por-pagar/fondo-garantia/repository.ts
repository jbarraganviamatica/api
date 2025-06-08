import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class CxpFondoGarantiaRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getByCodMovimiento(
        cnx: EntityManager,
        codEmpresa: number,
        codMovimiento: number,
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_fondo_garantia AS codFondoGarantia
            FROM
            cxp_fondo_garantia
            WHERE
                cod_empresa = ${codEmpresa}
                AND nro_movimiento_factura = ${codMovimiento}
            `
        )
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