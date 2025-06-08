import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { DeleteResult, EntityManager, UpdateResult } from "typeorm";
import { AfiCaracteristicaDatoModel } from "../../../entities/afiCaracteristicaDatoModel";
import { AfiCaracteristicaDatoCondicionesInterface } from "../../../interfaces/financiero/activos-fijos/afiCaracteristicaDato.interface";

export default class AfiCaracteristicaDatoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                DISTINCT caract_activo.cod_caracteristica as codCaracteristica,
                caract_activo.nom_caracteristica as nombre,
                caract_activo.tipo_dato as tipoDato
            FROM
                afi_caracteristica_dato caract_dato
                LEFT JOIN afi_activo_fijo activo_fijo ON activo_fijo.cod_empresa = caract_dato.cod_empresa 
                AND activo_fijo.cod_activo_fijo  = caract_dato.cod_activo_fijo
                LEFT JOIN afi_caracteristicas_activo caract_activo ON caract_activo.cod_empresa = caract_dato.cod_empresa 
                AND caract_activo.cod_caracteristica  = caract_dato.cod_caracteristica 
            ${ condiciones }
            `
        );
    }

    getAllByCodActivoFijo(
        cnx: EntityManager, 
        codEmpresa: number,
        codActivoFijo: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                caract_activo.cod_caracteristica as codCaracteristica,
                caract_activo.nom_caracteristica as nombre,
                caract_activo.tipo_dato as tipoDato,
                caract_dato.dato as dato
            FROM
                afi_caracteristica_dato caract_dato
                LEFT JOIN afi_activo_fijo activo_fijo ON activo_fijo.cod_empresa = caract_dato.cod_empresa 
                AND activo_fijo.cod_activo_fijo  = caract_dato.cod_activo_fijo
                LEFT JOIN afi_caracteristicas_activo caract_activo ON caract_activo.cod_empresa = caract_dato.cod_empresa 
                AND caract_activo.cod_caracteristica  = caract_dato.cod_caracteristica 
                WHERE caract_dato.cod_empresa = ${ codEmpresa }
                AND caract_dato.cod_activo_fijo = ${codActivoFijo}
            `
        );
    }

    insert(cnx: EntityManager, objModelo: AfiCaracteristicaDatoModel): Promise<AfiCaracteristicaDatoModel> {
        return cnx.save(AfiCaracteristicaDatoModel, objModelo);
    }
    
    updateDatoCaracteristica(
        cnx: EntityManager, 
        objCondiciones: AfiCaracteristicaDatoCondicionesInterface, 
        objModelo: AfiCaracteristicaDatoModel
    ): Promise<UpdateResult> {
        return cnx.update(
            AfiCaracteristicaDatoModel,
            {
                codEmpresa : objCondiciones.codEmpresa,
                codActivoFijo: objCondiciones.codActivoFijo,
                codCaracteristica: objCondiciones.codCaracteristica
            },
            objModelo
        );
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }

    hardDelete(
        cnx: EntityManager,
        codEmpresa: number,
        codActivoFijo: number,
        codCaracteristica: number
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(AfiCaracteristicaDatoModel)
            .where('codEmpresa = :codEmpresa', { codEmpresa })
            .andWhere('codActivoFijo = :codActivoFijo', { codActivoFijo })
            .andWhere('codCaracteristica = :codCaracteristica', { codCaracteristica })
            .execute();
    }
}