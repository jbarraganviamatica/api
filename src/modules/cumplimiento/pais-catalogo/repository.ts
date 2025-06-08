import { CumPaisCatalogoModel } from "../../../entities/cumPaisCatalogoModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { DeleteResult, EntityManager, UpdateResult } from "typeorm";

export default class CumPaisCatalogoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAllSinPaginacion(
        cnx: EntityManager,
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cum_pais_catalogo.cod_pais as codPais,
                cum_pais.cod_pais_erp as codPaisErp,
                cum_pais.nombre as nombrePais,
                cum_pais.abr_pais as abrPais,
                cum_pais.abr_nacionalidad as abrNacionalidad,
                cum_pais.valor_riesgo as valorRiesgoPais,
                cum_catalogo.cod_catalogo as codCatalogo,
                cum_catalogo.descripcion as descripcionCatalogo,
                cum_pais_catalogo.valor_riesgo AS valorRiesgo
            FROM
                cum_pais_catalogo
            LEFT JOIN cum_pais ON cum_pais.cod_pais = cum_pais_catalogo.cod_pais
            LEFT JOIN cum_catalogo ON cum_catalogo.cod_catalogo = cum_pais_catalogo.cod_catalogo 
            `
        );
    } 
    
    insert(cnx: EntityManager, objModelo: CumPaisCatalogoModel): Promise<CumPaisCatalogoModel> {
        return cnx.save(CumPaisCatalogoModel, objModelo);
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

    hardDelete(
        cnx: EntityManager,
        codPais: number,
        codCatalogo: number
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(CumPaisCatalogoModel)
            .where('codPais = :codPais', {codPais})
            .andWhere('codCatalogo = :codCatalogo', {codCatalogo})
            .execute();
    }
    
}