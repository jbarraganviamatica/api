import { CumPaisModel } from "../../../entities/cumPaisModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { DeleteResult, EntityManager, UpdateResult } from "typeorm";

export default class CumPaisRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getCombo(
        cnx: EntityManager,
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_pais as codPais,
                nombre as nombre,
                abr_pais as abrPais,
                abr_nacionalidad as abrNacionalidad,
                valor_riesgo as valorRiesgo,
                cod_pais_erp as codPaisErp
            FROM
                cum_pais
            `
        );
    } 
    
    insert(cnx: EntityManager, objModelo: CumPaisModel): Promise<CumPaisModel> {
        return cnx.save(CumPaisModel, objModelo);
    }

    update(cnx: EntityManager, codEmpresa: number, cod: number | string, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }

    updateByCodPais(
        cnx: EntityManager,
        codPais: number,
        objModelo: CumPaisModel
        ): Promise<UpdateResult> {
            return cnx.update(
                CumPaisModel,
                {
                    codPais,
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
        codPais: number,
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(CumPaisModel)
            .where('codPais = :codPais', {codPais})
            .execute();
    }
    
}