import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { AfiCabDepreciacionModel } from "../../../entities/afiCabDepreciacionModel";

export default class AfiDepreciacionCabRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cab_depreciacion.cod_cab_depreciacion as codDepreciacion,
                DATE_FORMAT(cab_depreciacion.fecha_depreciacion , '%Y-%m-%d') as fechaDepreciacion,
                grupo_activo.nom_grupo_activo As grupo,
                activo_fijo.descripcion As activo,
                cab_depreciacion.total_depreciacion  as valorDepreciacion,
                cab_depreciacion.cod_cab_transaccion  as codAsiento,
                cab_trasaccion.asiento_anulacion as asientoAnulacion
            FROM
                afi_cab_depreciacion cab_depreciacion
            LEFT JOIN con_cab_transaccion cab_trasaccion ON cab_trasaccion.cod_empresa = cab_depreciacion.cod_empresa 
                AND cab_trasaccion.cod_cab_transaccion = cab_depreciacion.cod_cab_transaccion 
            LEFT JOIN afi_det_depreciacion det_depreciacion ON det_depreciacion.cod_empresa = cab_depreciacion.cod_empresa
                AND det_depreciacion.cod_cab_depreciacion = cab_depreciacion.cod_cab_depreciacion
            LEFT JOIN afi_activo_fijo activo_fijo ON activo_fijo.cod_empresa = cab_depreciacion.cod_empresa 
                AND activo_fijo.cod_activo_fijo = det_depreciacion.cod_activo_fijo
            LEFT JOIN afi_grupo_activo grupo_activo ON grupo_activo.cod_empresa = cab_depreciacion.cod_empresa
                AND grupo_activo.cod_grupo_activo = activo_fijo.cod_grupo_activo
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(*) AS cantidad
            FROM 
                afi_cab_depreciacion cab_depreciacion
            LEFT JOIN con_cab_transaccion cab_trasaccion ON cab_trasaccion.cod_empresa = cab_depreciacion.cod_empresa 
                AND cab_trasaccion.cod_cab_transaccion = cab_depreciacion.cod_cab_transaccion 
            LEFT JOIN afi_det_depreciacion det_depreciacion ON det_depreciacion.cod_empresa = cab_depreciacion.cod_empresa
                AND det_depreciacion.cod_cab_depreciacion = cab_depreciacion.cod_cab_depreciacion
            LEFT JOIN afi_activo_fijo activo_fijo ON activo_fijo.cod_empresa = cab_depreciacion.cod_empresa 
                AND activo_fijo.cod_activo_fijo = det_depreciacion.cod_activo_fijo
            LEFT JOIN afi_grupo_activo grupo_activo ON grupo_activo.cod_empresa = cab_depreciacion.cod_empresa
                AND grupo_activo.cod_grupo_activo = activo_fijo.cod_grupo_activo    
            ${ condiciones }
            `
        );
    }

    insert(cnx: EntityManager, objModelo: AfiCabDepreciacionModel): Promise<AfiCabDepreciacionModel> {
        return cnx.save(AfiCabDepreciacionModel, objModelo);
    }

    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        codCabDepreciacion: number, 
        objModelo: AfiCabDepreciacionModel
        ): Promise<UpdateResult> {
            return cnx.update(
                AfiCabDepreciacionModel,
                {
                    codEmpresa,
                    codCabDepreciacion
                },
            objModelo
            );
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }

}