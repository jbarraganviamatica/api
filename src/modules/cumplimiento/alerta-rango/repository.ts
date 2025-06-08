import { CumAlertaRangoModel } from "../../../entities/cumAlertaRangoModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class CumAlertaRangoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_alerta as codAlerta,
                cod_tipo_alerta as codTipoAlerta,
                v.descripcion as tipoAlerta,
                nombre,
                texto,
                color,
                rango_desde AS rangoDesde,
                rango_hasta as rangoHasta,
                (CASE 
                    WHEN cum_alerta_rango.estado = 'A' THEN 'ACTIVO'
                    WHEN cum_alerta_rango.estado = 'I' THEN 'INACTIVO'
                END) AS estado
            FROM
	            cum_alerta_rango
            LEFT JOIN tablas_varias as v on cod_tabla = 502 and cod_tipo = cod_tipo_alerta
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
                cum_alerta_rango    
            ${condiciones}
            `
        );
    }

    getByCodAlerta(
        cnx: EntityManager,
        codAlerta: number
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_alerta as codAlerta,
                cod_tipo_alerta as codTipoAlerta,
                nombre,
                texto,
                color,
                rango_desde AS rangoDesde,
                rango_hasta as rangoHasta,                
                estado
            FROM
                cum_alerta_rango
            WHERE
                cod_alerta = ${codAlerta}
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CumAlertaRangoModel): Promise<CumAlertaRangoModel> {
        return cnx.save(CumAlertaRangoModel, objModelo);
    }

    update(cnx: EntityManager, codAlerta: number | string, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
    
    updateByCodAlerta(
        cnx: EntityManager,
        codAlerta: number,
        objModelo: CumAlertaRangoModel
        ): Promise<UpdateResult> {
            return cnx.update(
                CumAlertaRangoModel,
                {
                    codAlerta,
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