import { ConfHistoricoIvaModel } from "../../../entities/confHistoricoIvaModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class ConfHistoricoIvaRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAllByCodImpuesto(
        cnx: EntityManager,
        codImpuesto: number
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_historico_iva AS codHistoricoIva,
                DATE_FORMAT(fecha_desde, '%Y-%m-%d') AS fechaDesde,
                DATE_FORMAT(fecha_hasta, '%Y-%m-%d') AS fechaHasta,
                porcentaje_iva AS porcentajeIva,
                (CASE
                    WHEN ajuste_temporal  = 'T' THEN 'Temporal'
                END) AS ajusteTemporal,
                (CASE
                    WHEN estado  = 'A' THEN 'Activo'
                    WHEN estado = 'I' THEN 'Inactivo'
                END) AS estado
            FROM
                conf_historico_iva
            where
                cod_impuesto = ${codImpuesto}
            `
        );
    }

    getMaxHistoricoIva(
        cnx: EntityManager,
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                MAX(cod_historico_iva) AS codHistoricoIva
            FROM
                conf_historico_iva
            `
        );
    }

    getByCodImpuestoLast(
        cnx: EntityManager,
        codImpuesto: number
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_historico_iva AS codHistoricoIva,
                DATE_FORMAT(fecha_desde, '%Y-%m-%d') AS fechaDesde,
                DATE_FORMAT(fecha_hasta, '%Y-%m-%d') AS fechaHasta,
                porcentaje_iva AS porcentajeIva,
                (CASE
                    WHEN estado  = 'A' THEN 'Activo'
                    WHEN estado = 'I' THEN 'Inactivo'
                END) AS estado
            FROM
                conf_historico_iva
            where
                cod_impuesto = ${codImpuesto}
                AND estado = 'A'
                AND ajuste_temporal is NULL
            order by codHistoricoIva
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: ConfHistoricoIvaModel): Promise<ConfHistoricoIvaModel> {
        return cnx.save(ConfHistoricoIvaModel, objModelo);
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
    
    updateBasico(
        cnx: EntityManager,
        codHistoricoIva: number,
        objModelo: ConfHistoricoIvaModel
        ): Promise<UpdateResult> {
            return cnx.update(
                ConfHistoricoIvaModel,
                {
                    codHistoricoIva,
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
    
}