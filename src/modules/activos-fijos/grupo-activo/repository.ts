import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { AfiGrupoActivoModel } from "../../../entities/afiGrupoActivoModel";

export default class AfiGrupoActivoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                afi_grupo_activo.cod_grupo_activo  AS codGrupoActivo,
                afi_grupo_activo.nom_grupo_activo  AS nomGrupoActivo,
                afi_grupo_activo.descripcion,
                afi_tipo_activo.nom_tipo_activo AS tipoActivo,
                (  CASE
                     WHEN afi_grupo_activo.est_grupo_activo  = 'A' THEN 'Activo'
                     WHEN afi_grupo_activo.est_grupo_activo = 'I' THEN 'Inactivo'
                 END) AS estado
            FROM
                afi_grupo_activo
                INNER JOIN afi_tipo_activo  ON afi_tipo_activo.cod_empresa = afi_grupo_activo.cod_empresa
                AND  afi_tipo_activo.cod_tipo_activo = afi_grupo_activo.cod_tipo_activo   
            ${condiciones}
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
          `
            SELECT 
                COUNT(cod_grupo_activo) AS cantidad
            FROM 
                afi_grupo_activo 
            ${condiciones}
            `
        );
    }

    getByCodGrupoActivo(
        cnx: EntityManager,
        codEmpresa: number,
        codGrupoActivo: number
      ): Promise<any[]> {
        return cnx.query(
          `
            SELECT 
                grupo_activo.cod_grupo_activo  AS codGrupoActivo,
                grupo_activo.nom_grupo_activo  AS nomGrupoActivo,
                grupo_activo.descripcion,
                tipo_activo.cod_tipo_activo  AS codTipoActivo,
                tipo_activo.nom_tipo_activo AS tipoActivo,
                grupo_activo.est_grupo_activo AS estGrupoActivo,
                grupo_activo.abreviacion,
                grupo_activo.descripcion,
                grupo_activo.anio_vida_util AS anioVidaUtil,
                grupo_activo.porc_depreciacion AS porcDepreciacion,
                tablas_varias.cod_tipo  AS codTipoDepreciacion,
                tablas_varias.descripcion AS tipoDepreciacion,
                grupo_activo.cod_cuenta_gasto AS codCuentaGasto,
                CONCAT('(', ctag.cod_cuenta, ') ', ctag.nom_cuenta) AS nomCuentaGasto,
                grupo_activo.cod_cuenta_depreciacion  AS codCuentaDepreciacion,
                CONCAT('(', ctad.cod_cuenta, ') ', ctad.nom_cuenta) AS nomCuentaDepreciacion,
                grupo_activo.cod_cuenta_dadodebaja  AS codCuentaDadodebaja,
                CONCAT('(', ctab.cod_cuenta, ') ', ctab.nom_cuenta) AS nomCuentaDadobaja
            FROM
                afi_grupo_activo grupo_activo
                INNER JOIN afi_tipo_activo tipo_activo  ON tipo_activo.cod_empresa = grupo_activo.cod_empresa
                AND  tipo_activo.cod_tipo_activo = grupo_activo.cod_tipo_activo
                LEFT JOIN con_plan_cuenta ctag ON ctag.cod_empresa = grupo_activo.cod_empresa 
                AND ctag.cod_cuenta = grupo_activo.cod_cuenta_gasto
                LEFT JOIN con_plan_cuenta ctad ON ctad.cod_empresa = grupo_activo.cod_empresa 
                AND ctad.cod_cuenta = grupo_activo.cod_cuenta_depreciacion  
                LEFT JOIN con_plan_cuenta ctab ON ctab.cod_empresa = grupo_activo.cod_empresa 
                AND ctab.cod_cuenta = grupo_activo.cod_cuenta_dadodebaja 
                LEFT JOIN tablas_varias ON tablas_varias.cod_tipo = grupo_activo.cod_tipo_depreciacion
                AND tablas_varias.cod_tabla = 400
            WHERE
                grupo_activo.cod_empresa = ${codEmpresa}
                AND	grupo_activo.cod_grupo_activo = ${codGrupoActivo}
            `
        );
    }

    getCombo(cnx: EntityManager, codEmpresa: number): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_grupo_activo AS codGrupoActivo,
                nom_grupo_activo AS nombre,
                descripcion
            FROM
                afi_grupo_activo
            WHERE
                cod_empresa = ${codEmpresa}
            AND est_grupo_activo = 'A'
            ORDER BY nom_grupo_activo
            `
        );
    }

    insert(cnx: EntityManager,objModelo: AfiGrupoActivoModel): Promise<AfiGrupoActivoModel> {
        return cnx.save(AfiGrupoActivoModel, objModelo);
    }

    update(
        cnx: EntityManager,
        codEmpresa: number,
        codGrupoActivo: number,
        objModelo: AfiGrupoActivoModel
        ): Promise<UpdateResult> {
            return cnx.update(
                AfiGrupoActivoModel,
                {
                    codEmpresa,
                    codGrupoActivo,
                },
              objModelo
            );
    }

    delete(cnx: EntityManager,codEmpresa: number, cod: string | number,objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }
}
