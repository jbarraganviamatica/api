import { CumSeccionCatalogoModel } from "../../../entities/cumSeccionCatalogoModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { DeleteResult, EntityManager, UpdateResult } from "typeorm";

export default class CumSeccionCatalogoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }
    
    getAllByCodSeccion(
        cnx: EntityManager,
        codSeccion: number
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cum_seccion_catalogo.sec_seccion_catalogo as secSeccionCatalogo,
                cum_seccion_catalogo.tipo_catalogo as tipoCatalogo,
                cum_seccion_catalogo.etiqueta,
                (CASE 
                    WHEN cum_seccion_catalogo.tipo_catalogo = 'C' THEN 'Catálogo'
                    WHEN cum_seccion_catalogo.tipo_catalogo = 'P' THEN 'Pais'
                    WHEN cum_seccion_catalogo.tipo_catalogo = 'U' THEN 'Ciudad'
                    WHEN cum_seccion_catalogo.tipo_catalogo = 'A' THEN 'Actividad'
                END) AS descTipoCatalogo,
                cum_seccion_catalogo.cod_catalogo as codCatalogo,
                cum_catalogo.descripcion as descCatalogo,
                cum_seccion_catalogo.orden,
                cum_seccion_catalogo.ponderacion,
                cum_seccion_catalogo.estado
            FROM
                cum_seccion_catalogo
            LEFT JOIN cum_catalogo ON cum_catalogo.cod_catalogo = cum_seccion_catalogo.cod_catalogo
            WHERE
                cum_seccion_catalogo.cod_seccion = ${codSeccion}
                and cum_seccion_catalogo.estado = 'A'
                order by orden ASC
            `
        );
    }

    getBySecSeccionCatalogo(
        cnx: EntityManager,
        secSeccionCatalogo: number
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                tipo_catalogo,
                cod_catalogo as codCatalogo
            FROM
                cum_seccion_catalogo
            WHERE
                sec_seccion_catalogo = ${secSeccionCatalogo}
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CumSeccionCatalogoModel): Promise<CumSeccionCatalogoModel> {
        return cnx.save(CumSeccionCatalogoModel, objModelo);
    }

    update(cnx: EntityManager, codEmpresa: number, cod: number | string, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
    
    updateBySeccionCatalogo(
        cnx: EntityManager,
        secSeccionCatalogo: number,
        objModelo: CumSeccionCatalogoModel
        ): Promise<UpdateResult> {
            return cnx.update(
                CumSeccionCatalogoModel,
                {
                    secSeccionCatalogo,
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
        secSeccionCatalogo: number,
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(CumSeccionCatalogoModel)
            .where('secSeccionCatalogo = :secSeccionCatalogo', {secSeccionCatalogo})
            .execute();
    }
    
}