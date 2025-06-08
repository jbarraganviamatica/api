import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class AfiDepreciacionMensualActivosFijosRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                activo_fijo.cod_activo_fijo as codActivoFijo,
                grupo_activo.nom_grupo_activo AS grupoActivo,
                activo_fijo.descripcion,
                DATE_FORMAT(activo_fijo.fecha_adq, '%Y-%m-%d') AS fechaAdq,
                DATE_FORMAT(activo_fijo.fecha_ult_depreciacion , '%Y-%m-%d') AS fechaUltimaDepreciacion,
                activo_fijo.valor_activo AS valorActivo,
                activo_fijo.valor_dep_rev as depreciacionAcumulada,
                activo_fijo.valor_residual as valorResidual,
                activo_fijo.valor_dep_mensual AS valorDepMensual,
                activo_fijo.porc_depreciacion AS porcentajeDepreciacion
            FROM
                afi_activo_fijo activo_fijo
                LEFT JOIN afi_grupo_activo grupo_activo ON activo_fijo.cod_empresa=grupo_activo.cod_empresa 
                and activo_fijo.cod_grupo_activo=grupo_activo.cod_grupo_activo 
                LEFT JOIN afi_tipo_activo tipo_activo ON grupo_activo.cod_empresa=tipo_activo.cod_empresa
                and grupo_activo.cod_tipo_activo=tipo_activo.cod_tipo_activo   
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
                afi_activo_fijo activo_fijo
                LEFT JOIN afi_grupo_activo grupo_activo ON activo_fijo.cod_empresa=grupo_activo.cod_empresa 
                and activo_fijo.cod_grupo_activo=grupo_activo.cod_grupo_activo 
                LEFT JOIN afi_tipo_activo tipo_activo ON grupo_activo.cod_empresa=tipo_activo.cod_empresa
                and grupo_activo.cod_tipo_activo=tipo_activo.cod_tipo_activo     
            ${ condiciones }
            `
        );
    }

    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }
}