import { CumMatrizDetalleModel } from "../../../entities/cumMatrizDetalleModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { DeleteResult, EntityManager, UpdateResult } from "typeorm";
import { CumMatrizDetalleUpdateCondInterface } from "../../../interfaces/financiero/cumplimiento/cumMatrizDetalle.interface";

export default class CumMatrizDetalleRepository implements RepositoryInterface {
    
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
                cod_seccion as codSeccion,
                sec_detalle as secDetalle,
                cod_seccion_catalogo as codSeccionCatalogo,
                tipo_catalogo as tipoCatalogo,
                cod_catalogo as codCatalogo,
                cod_actividad as codActividad,
                cod_ciudad as codCiudad,
                cod_pais as codPais,
                valoracion,
                puntaje,
                ponderacion
            FROM
                cum_matriz_detalle
            WHERE
                cod_matriz = ${codMatriz}
            `
        );
    }
    
    getByCodPaisAndCodCatalogo(
        cnx: EntityManager,
        codPais: number,
        codCatalogo: number
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_matriz as codMatriz
            FROM
                cum_matriz_detalle
            WHERE
                cod_catalogo = ${codCatalogo}
                AND cod_pais = ${codPais}
            `
        );
    }

    getMaxSecDetalle(
        cnx: EntityManager,
        codMatriz: number,
        codSeccion: number,
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                MAX(sec_detalle) as secDetalle
            FROM
                cum_matriz_detalle
            WHERE
                cod_matriz = ${codMatriz}
                AND cod_seccion = ${codSeccion}
            `
        );
    }

    insert(cnx: EntityManager, objModelo: CumMatrizDetalleModel): Promise<CumMatrizDetalleModel> {
        return cnx.save(CumMatrizDetalleModel, objModelo);
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }

    updateByCods(
        cnx: EntityManager,
        objCond: CumMatrizDetalleUpdateCondInterface,
        objModelo: CumMatrizDetalleModel
        ): Promise<UpdateResult> {
            return cnx.update(
                CumMatrizDetalleModel,
                {
                    codMatriz: objCond.codMatriz,
                    codSeccion: objCond.codSeccion,
                    secDetalle: objCond.secDetalle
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
        objCond: CumMatrizDetalleUpdateCondInterface,
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(CumMatrizDetalleModel)
            .where('codMatriz = :codMatriz', { codMatriz: objCond.codMatriz })
            .andWhere('codSeccion = :codSeccion', { codSeccion: objCond.codSeccion, })
            .andWhere('secDetalle = :secDetalle', { secDetalle: objCond.secDetalle })
            .execute();
    }
    
}