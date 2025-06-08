
import { CumSeccionModel } from "../../../entities/cumSeccionModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class CumSeccionRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_seccion as codSeccion,
                tipo_ficha as tipoFicha,
                (CASE 
                    WHEN tipo_ficha = 'C' THEN 'Cliente'
                    WHEN tipo_ficha = 'P' THEN 'Proveedor'
                    WHEN tipo_ficha = 'E' THEN 'Emleado'
                END) AS descTipoFicha,
                nombre,
                (CASE 
                    WHEN estado = 'A' THEN 'ACTIVO'
                    WHEN estado = 'I' THEN 'INACTIVO'
                END) AS estado
            FROM
	            cum_seccion
            ${condiciones}
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
          `
            SELECT 
                COUNT(*) AS cantidad
            FROM 
                cum_seccion    
            ${condiciones}
            `
        );
    }

    getByCodSeccion(
        cnx: EntityManager,
        codSeccion: number
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_seccion as codSeccion,
                tipo_ficha as tipoFicha,
                nombre,
                estado
            FROM
                cum_seccion
            WHERE
                cod_seccion = ${codSeccion}
            `
        );
    }

    getAllByTipoFicha(
        cnx: EntityManager,
        tipoFicha: string
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_seccion as codSeccion,
                nombre,
                estado
            FROM
                cum_seccion
            WHERE
                tipo_ficha = '${tipoFicha}'
                and estado = 'A'
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CumSeccionModel): Promise<CumSeccionModel> {
        return cnx.save(CumSeccionModel, objModelo);
    }

    update(cnx: EntityManager, codEmpresa: number, cod: number | string, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: string | number, 
        objModelo: any
    ): Promise<any> {
        throw new Error("Method not implemented.");
    }
    
}