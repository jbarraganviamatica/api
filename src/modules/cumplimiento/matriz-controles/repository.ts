import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { DeleteResult, EntityManager, UpdateResult } from "typeorm";
import { CumMatrizControlesModel } from "../../../entities/cumMatrizControlesModel";

export default class CumMatrizControlesRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAllByCodMatriz(
        cnx: EntityManager,
        codMatriz: number,
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_matriz as codMatriz,
                cod_control as codControl,
                valoracion,
                adjunto
            FROM
                cum_matriz_controles
            WHERE
                cod_matriz = ${codMatriz}
            `
        );
    }

    getByCodMatrizAndCodControl(
        cnx: EntityManager,
        codMatriz: number,
        codControl: number
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_matriz as codMatriz,
                cod_control as codControl,
                valoracion,
                adjunto
            FROM
                cum_matriz_controles
            WHERE
                cod_matriz = ${codMatriz}
                and cod_control = ${codControl}
            `
        );
    }

    insert(cnx: EntityManager, objModelo: CumMatrizControlesModel): Promise<CumMatrizControlesModel> {
        return cnx.save(CumMatrizControlesModel, objModelo);
    }

    update(
        cnx: EntityManager,
        codMatriz: number,
        codControl: number,
        objModelo: CumMatrizControlesModel
        ): Promise<UpdateResult> {
            return cnx.update(
                CumMatrizControlesModel,
                {
                    codMatriz,
                    codControl
                },
                objModelo
            );
    }

    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: string | number, 
        objModelo: any
    ): Promise<any> {
        throw new Error("Method not implemented.");
    }

    hardDelete(
        cnx: EntityManager,
        codMatriz: number,
        codControl: number,
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(CumMatrizControlesModel)
            .where('codMatriz = :codMatriz', { codMatriz})
            .andWhere('codControl = :codControl', { codControl })
            .execute();
    }
    
}