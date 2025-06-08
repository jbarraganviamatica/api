import { CumMatrizProveedorModel } from "../../../entities/cumMatrizProveedorModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class CumMatrizProveedorRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cod_matriz as codMatriz,
                nombre_razon_social as nombreRazonSocial,
                tipo_identificacion as tipoIdentificacion,
                num_identificacion as numIdentificacion,
                (CASE 
                    WHEN estado = 'A' THEN 'ACTIVO'
                    WHEN estado = 'I' THEN 'INACTIVO'
                END) AS estado
            FROM
	            cum_matriz_proveedor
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
                cum_matriz_proveedor    
            ${condiciones}
            `
        );
    }

    getByCodMatriz(
        cnx: EntityManager,
        codMatriz: number
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                matriz_proveedor.cod_matriz as codMatriz,
                matriz_proveedor.nombre_razon_social as nombreRazonSocial,
                matriz_proveedor.cod_empresa as codEmpresa,
                matriz_proveedor.tipo_identificacion as tipoIdentificacion,
                matriz_proveedor.num_identificacion as numIdentificacion,
                cxp_proveedores.cod_tipo_proveedor as codTipoProveedor,
                cxp_proveedores.cod_cuenta as codCuenta,
                CONCAT('(', con_plan_cuenta.nro_cuenta_larga, ') ', con_plan_cuenta.nom_cuenta) AS nomCuenta,
                matriz_proveedor.calificacion_riesgo_sin_controles as calificacionRiesgoSinControles,
                matriz_proveedor.valoracion_controles_aplicados as valoracionControlesAplicados,
                matriz_proveedor.justificacion_alerta as justificacionAlerta,
                matriz_proveedor.calificacion_riesgo_con_controles as calificacionRiesgoConControles,
                matriz_proveedor.cod_procedimiento_recomendado as codProcedimientoRecomendado,
                matriz_proveedor.cod_persona as codPersona,
                matriz_proveedor.cod_proveedor as codProveedor,
                matriz_proveedor.estado
            FROM
                cum_matriz_proveedor matriz_proveedor
            left join cxp_proveedores on cxp_proveedores.cod_empresa = matriz_proveedor.cod_empresa
                and cxp_proveedores.cod_proveedor = matriz_proveedor.cod_proveedor
            LEFT JOIN con_plan_cuenta ON con_plan_cuenta.cod_empresa = cxp_proveedores.cod_empresa 
                AND con_plan_cuenta.cod_cuenta = cxp_proveedores.cod_cuenta
            WHERE
                matriz_proveedor.cod_matriz = ${codMatriz}
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CumMatrizProveedorModel): Promise<CumMatrizProveedorModel> {
        return cnx.save(CumMatrizProveedorModel, objModelo);
    }

    update(cnx: EntityManager, codEmpresa: number, cod: number | string, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
    
    updateByCodMatriz(
        cnx: EntityManager,
        codMatriz: number,
        objModelo: CumMatrizProveedorModel
        ): Promise<UpdateResult> {
            return cnx.update(
                CumMatrizProveedorModel,
                {
                    codMatriz,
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