import { CumCatalogoModel } from "../../../entities/cumCatalogoModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { DeleteResult, EntityManager, UpdateResult } from "typeorm";

export default class CumCatalogoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_catalogo as codCatalogo,
                descripcion,
                valoracion,
                cod_adicional as codAdicional,
                (CASE 
                    WHEN estado = 'A' THEN 'ACTIVO'
                    WHEN estado = 'I' THEN 'INACTIVO'
                END) AS estado
            FROM
	            cum_catalogo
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
                cum_catalogo    
            ${condiciones}
            `
        );
    }

    getByCodCatalogo(
        cnx: EntityManager,
        codCatalogo: number
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_tipo_catalogo as codTipoCatalogo,
                cod_catalogo as codCatalogo,
                descripcion,
                valoracion,
                cod_adicional as codAdicional,
                estado
            FROM
                cum_catalogo
            WHERE
                cod_catalogo = ${codCatalogo}
            `
        );
    }

    getComboByTipo(
        cnx: EntityManager,
        condiciones: string
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_catalogo as codCatalogo,
                descripcion,
                valoracion,
                cod_adicional as codAdicional,
                estado
            FROM
                cum_catalogo
            WHERE
                ${condiciones}
            `
        );
    }

    getCatalogoByCodTipoAndDescripcion(
        cnx: EntityManager,
        codTipoCatalogo: number,
        descripcion: string
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_catalogo as codCatalogo,
                descripcion,
                valoracion,
                cod_adicional as codAdicional,
                estado
            FROM
                cum_catalogo
            WHERE
                cod_tipo_catalogo = ${codTipoCatalogo}
                and UPPER(descripcion) = UPPER('${descripcion}')
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CumCatalogoModel): Promise<CumCatalogoModel> {
        return cnx.save(CumCatalogoModel, objModelo);
    }

    update(cnx: EntityManager, codEmpresa: number, cod: number | string, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
    
    updateByCodCatalogo(
        cnx: EntityManager,
        codCatalogo: number,
        objModelo: CumCatalogoModel
        ): Promise<UpdateResult> {
            return cnx.update(
                CumCatalogoModel,
                {
                    codCatalogo,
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
        codCatalogo: number,
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(CumCatalogoModel)
            .where('codCatalogo = :codCatalogo', {codCatalogo})
            .execute();
    }
    
}