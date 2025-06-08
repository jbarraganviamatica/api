import { CumMatrizProveedorDetalleModel } from "../../../entities/cumMatrizProveedorDetalleModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { DeleteResult, EntityManager, UpdateResult } from "typeorm";
import { CumMatrizProveedorDetalleUpdateCondInterface } from "../../../interfaces/financiero/cumplimiento/cumMatrizProveedorDetalle.interface";

export default class CumMatrizProveedorDetalleRepository implements RepositoryInterface {
    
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
                cum_matriz_proveedor_detalle
            WHERE
                cod_matriz = ${codMatriz}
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
                cum_matriz_proveedor_detalle
            WHERE
                cod_matriz = ${codMatriz}
                AND cod_seccion = ${codSeccion}
            `
        );
    }

    insert(cnx: EntityManager, objModelo: CumMatrizProveedorDetalleModel): Promise<CumMatrizProveedorDetalleModel> {
        return cnx.save(CumMatrizProveedorDetalleModel, objModelo);
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }

    updateByCods(
        cnx: EntityManager,
        objCond: CumMatrizProveedorDetalleUpdateCondInterface,
        objModelo: CumMatrizProveedorDetalleModel
        ): Promise<UpdateResult> {
            return cnx.update(
                CumMatrizProveedorDetalleModel,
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
        objCond: CumMatrizProveedorDetalleUpdateCondInterface,
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(CumMatrizProveedorDetalleModel)
            .where('codMatriz = :codMatriz', { codMatriz: objCond.codMatriz })
            .andWhere('codSeccion = :codSeccion', { codSeccion: objCond.codSeccion, })
            .andWhere('secDetalle = :secDetalle', { secDetalle: objCond.secDetalle })
            .execute();
    }
    
}