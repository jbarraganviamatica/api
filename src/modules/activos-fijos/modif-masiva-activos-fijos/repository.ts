import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class AfiModifMasivaActivosFijosRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                activo_fijo.cod_activo_fijo AS codActivoFijo,
                activo_fijo.codigo,
                grupo_activo .descripcion AS grupoActivo,
                activo_fijo.descripcion,
                concat ( persona.nombres , ' ',persona.apellidos  ) AS nombreProveedor,
                activo_fijo.factura,
                activo_fijo.serie,
                seg_area.nom_area as nomArea,
                concat ( persona_res.nombres , ' ',persona_res.apellidos  ) AS nomUsuario,
                (CASE 
                    WHEN activo_fijo.est_activo_fijo  = 'A' THEN 'ACTIVO'
                    WHEN activo_fijo.est_activo_fijo = 'I' THEN 'INACTIVO'
                END) AS estado,
                seg_departamento.nom_departamento AS departamento,
                tipo_activo.nom_tipo_activo AS tipoActivo
            FROM
                afi_activo_fijo activo_fijo
                LEFT JOIN afi_grupo_activo grupo_activo ON  activo_fijo.cod_empresa = grupo_activo.cod_empresa
                AND grupo_activo.cod_grupo_activo = activo_fijo.cod_grupo_activo
                LEFT JOIN afi_tipo_activo tipo_activo ON  activo_fijo.cod_empresa = tipo_activo.cod_empresa
                AND tipo_activo.cod_tipo_activo  = grupo_activo.cod_tipo_activo 
                LEFT JOIN cxp_proveedores proveedor ON  activo_fijo.cod_empresa = proveedor.cod_empresa
                AND proveedor.cod_proveedor  = activo_fijo.cod_proveedor
                LEFT JOIN persona ON proveedor.cod_persona =  persona.cod_persona
                LEFT JOIN seg_departamento ON  activo_fijo.cod_empresa = seg_departamento.cod_empresa
                AND seg_departamento.cod_departamento  = activo_fijo.cod_departamento 
                LEFT JOIN seg_area ON  seg_area.cod_empresa = activo_fijo.cod_empresa
                AND seg_area.cod_area  = activo_fijo.cod_area
                LEFT JOIN seg_persona_responsable per_responsable ON  per_responsable.cod_empresa = activo_fijo.cod_empresa
                AND per_responsable.cod_responsable  = activo_fijo.cod_usuario_permiso
                LEFT JOIN persona persona_res ON persona_res.cod_persona =  per_responsable.cod_persona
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
                LEFT JOIN afi_grupo_activo grupo_activo ON  activo_fijo.cod_empresa = grupo_activo.cod_empresa
                AND grupo_activo.cod_grupo_activo = activo_fijo.cod_grupo_activo
                LEFT JOIN afi_tipo_activo tipo_activo ON  activo_fijo.cod_empresa = tipo_activo.cod_empresa
                AND tipo_activo.cod_tipo_activo  = grupo_activo.cod_tipo_activo 
                LEFT JOIN cxp_proveedores proveedor ON  activo_fijo.cod_empresa = proveedor.cod_empresa
                AND proveedor.cod_proveedor  = activo_fijo.cod_proveedor
                LEFT JOIN persona ON proveedor.cod_persona =  persona.cod_persona
                LEFT JOIN seg_departamento ON  activo_fijo.cod_empresa = seg_departamento.cod_empresa
                AND seg_departamento.cod_departamento  = activo_fijo.cod_departamento 
                LEFT JOIN seg_area ON  seg_area.cod_empresa = activo_fijo.cod_empresa
                AND seg_area.cod_area  = activo_fijo.cod_area
                LEFT JOIN seg_persona_responsable per_responsable ON  per_responsable.cod_empresa = activo_fijo.cod_empresa
                AND per_responsable.cod_responsable  = activo_fijo.cod_usuario_permiso
                LEFT JOIN persona persona_res ON persona_res.cod_persona =  per_responsable.cod_persona     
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