import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { DeleteResult, EntityManager, UpdateResult } from "typeorm";
import { AfiActivoFijoModel } from "../../../entities/afiActivoFijoModel";

export default class AfiActivoFijoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                activo_fijo.cod_activo_fijo AS codActivoFijo,
                activo_fijo.codigo,
                activo_fijo.descripcion,
                seg_sucursal.nom_sucursal AS nomSucursal,
                seg_departamento.nom_departamento AS nomDepartamento,
                proveedores.cod_proveedor as codProveedor,
                concat ( persona.nombres , ' ',persona.apellidos  ) AS nombreProveedor,
                grupo_activo.nom_grupo_activo AS nomGrupo,
                tipo_activo.nom_tipo_activo AS tipoActivo,
                activo_fijo.valor_activo AS valorActivo,
                activo_fijo.valor_residual AS valorResidual,
                activo_fijo.anio_vida_util AS anioVidaUtil,
                (CASE 
                        WHEN modelo_equipo.est_modelo_equipo  = 'A' THEN 'Alquilado'
                END) AS estModeloEquipo,
                (CASE 
                            WHEN activo_fijo.est_activo_fijo  = 'A' THEN 'ACTIVO'
                            WHEN activo_fijo.est_activo_fijo = 'I' THEN 'INACTIVO'
                        END) AS estado
            FROM
                afi_activo_fijo activo_fijo
                LEFT JOIN cxp_proveedores proveedores ON proveedores.cod_empresa = activo_fijo.cod_empresa 
                AND proveedores.cod_proveedor  = activo_fijo.cod_proveedor
                LEFT JOIN persona ON persona.cod_persona = proveedores.cod_persona
                LEFT JOIN seg_sucursal ON  seg_sucursal.cod_empresa = activo_fijo.cod_empresa
                AND seg_sucursal.cod_sucursal = activo_fijo.cod_sucursal
                LEFT JOIN seg_departamento ON seg_departamento.cod_empresa = activo_fijo.cod_empresa 
                AND seg_departamento.cod_departamento = activo_fijo.cod_departamento
                LEFT JOIN afi_grupo_activo grupo_activo ON grupo_activo.cod_empresa = activo_fijo.cod_empresa
                AND grupo_activo.cod_grupo_activo = activo_fijo.cod_grupo_activo
                LEFT JOIN afi_modelo_equipo modelo_equipo ON modelo_equipo.cod_empresa = activo_fijo.cod_empresa
                AND modelo_equipo.cod_modelo_equipo  = activo_fijo.cod_modelo
                LEFT JOIN afi_tipo_activo tipo_activo ON grupo_activo.cod_empresa = tipo_activo.cod_empresa 
                AND grupo_activo.cod_tipo_activo = tipo_activo.cod_tipo_activo   
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(activo_fijo.cod_activo_fijo) AS cantidad
            FROM 
                afi_activo_fijo activo_fijo
                LEFT JOIN cxp_proveedores proveedores ON proveedores.cod_empresa = activo_fijo.cod_empresa 
                AND proveedores.cod_proveedor  = activo_fijo.cod_proveedor
                LEFT JOIN persona ON persona.cod_persona = proveedores.cod_persona
                LEFT JOIN seg_sucursal ON  seg_sucursal.cod_empresa = activo_fijo.cod_empresa
                AND seg_sucursal.cod_sucursal = activo_fijo.cod_sucursal
                LEFT JOIN seg_departamento ON seg_departamento.cod_empresa = activo_fijo.cod_empresa 
                AND seg_departamento.cod_departamento = activo_fijo.cod_departamento
                LEFT JOIN afi_grupo_activo grupo_activo ON grupo_activo.cod_empresa = activo_fijo.cod_empresa
                AND grupo_activo.cod_grupo_activo = activo_fijo.cod_grupo_activo
                LEFT JOIN afi_modelo_equipo modelo_equipo ON modelo_equipo.cod_empresa = activo_fijo.cod_empresa
                AND modelo_equipo.cod_modelo_equipo  = activo_fijo.cod_modelo
                LEFT JOIN afi_tipo_activo tipo_activo ON grupo_activo.cod_empresa = tipo_activo.cod_empresa 
                AND grupo_activo.cod_tipo_activo = tipo_activo.cod_tipo_activo    
            ${ condiciones }
            `
        );
    }

    getByCodActivoFijo(
        cnx: EntityManager,
        codEmpresa: number,
        codActivoFijo: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                activo_fijo.cod_activo_fijo AS codActivoFijo,
                activo_fijo.codigo,
                date_format(activo_fijo.fecha_adq,'%Y-%m-%d') as fechaAdq,
                date_format(activo_fijo.fecha_ult_depreciacion ,'%Y-%m-%d') as fechaUltimaDepreciacion,
                activo_fijo.descripcion,
                activo_fijo.factura,
                activo_fijo.cant_activos as cantActivos,
                cuenta_gasto.cod_cuenta as codCuentaGasto,
                cuenta_gasto.nom_cuenta as nomCuentaGasto,
                cuenta_depr.cod_cuenta as codCuentaDepreciacion,
                cuenta_depr.nom_cuenta as nomCuentaDepreciacion,
                seg_sucursal.cod_sucursal as codSucursal,
                seg_sucursal.nom_sucursal AS nomSucursal,
                seg_departamento.cod_departamento as codDepartamento,
                seg_departamento.nom_departamento AS nomDepartamento,
                proveedores.cod_proveedor as codProveedor,
                concat ( persona.nombres , ' ',persona.apellidos  ) AS nombreProveedor,
                grupo_activo.cod_grupo_activo as codGrupoActivo,
                grupo_activo.nom_grupo_activo AS nomGrupo,
                activo_fijo.valor_activo AS valorActivo,
                activo_fijo.valor_dep_mensual AS valorDepMensual,
                activo_fijo.valor_residual AS valorResidual,
                activo_fijo.porc_depreciacion as porcDepreciacion,
                activo_fijo.anio_vida_util AS anioVidaUtil,
                activo_fijo.serie,
                activo_fijo.cod_Modelo AS codModelo,
                activo_fijo.cod_marca as codMarca,
                inv_clases.nom_corto as marca,
                activo_fijo.cod_uso_activo as codUsoActivo,
                activo_fijo.cod_responsable as codResponsable,
                activo_fijo.est_activo_fijo AS estado
            FROM
                afi_activo_fijo activo_fijo
                LEFT JOIN cxp_proveedores proveedores ON proveedores.cod_empresa = activo_fijo.cod_empresa 
                AND proveedores.cod_proveedor  = activo_fijo.cod_proveedor
                LEFT JOIN persona ON persona.cod_persona = proveedores.cod_persona
                LEFT JOIN seg_sucursal ON  seg_sucursal.cod_empresa = activo_fijo.cod_empresa
                AND seg_sucursal.cod_sucursal = activo_fijo.cod_sucursal
                LEFT JOIN seg_departamento ON seg_departamento.cod_empresa = activo_fijo.cod_empresa 
                AND seg_departamento.cod_departamento = activo_fijo.cod_departamento
                LEFT JOIN afi_grupo_activo grupo_activo ON grupo_activo.cod_empresa = activo_fijo.cod_empresa
                AND grupo_activo.cod_grupo_activo = activo_fijo.cod_grupo_activo
                left join con_plan_cuenta cuenta_gasto on cuenta_gasto.cod_empresa  = activo_fijo.cod_empresa 
                and cuenta_gasto.cod_cuenta = activo_fijo.cod_cuenta_gasto
                left join con_plan_cuenta cuenta_depr on cuenta_depr.cod_empresa  = activo_fijo.cod_empresa 
                and cuenta_depr.cod_cuenta = activo_fijo.cod_cuenta_depreciacion
                left join inv_clases  on inv_clases.cod_empresa  = activo_fijo.cod_empresa 
                and inv_clases.cod_clase  = activo_fijo.cod_marca  
            WHERE
                activo_fijo.cod_empresa = ${ codEmpresa }
                AND activo_fijo.cod_activo_fijo = ${codActivoFijo}
            `
        );
    }

    insert(cnx: EntityManager, objModelo: AfiActivoFijoModel): Promise<AfiActivoFijoModel> {
        return cnx.save(AfiActivoFijoModel, objModelo);
    }
    
    update(
        cnx: EntityManager,
        codEmpresa: number, 
        codActivoFijo: number,
        objModelo: AfiActivoFijoModel
        ): Promise<UpdateResult> {
            return cnx.update(
                AfiActivoFijoModel,
                {
                    codEmpresa,
                    codActivoFijo,
                },
                objModelo
            );
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }

    hardDelete(
        cnx: EntityManager,
        codEmpresa: number,
        codActivoFijo: number,
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(AfiActivoFijoModel)
            .where('codEmpresa = :codEmpresa', { codEmpresa })
            .where('codActivoFijo = :codActivoFijo', { codActivoFijo })
            .execute();
    }

}