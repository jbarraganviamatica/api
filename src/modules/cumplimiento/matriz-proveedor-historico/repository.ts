import { CumMatrizProveedorHistoricoModel } from "../../../entities/cumMatrizProveedorHistoricoModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class CumMatrizProveedorHistoricoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cum_matriz_proveedor_historico.cod_matriz as codMatriz,
                cum_matriz_proveedor.nombre_razon_social as nombreRazonSocial,
                cum_matriz_proveedor.tipo_identificacion as tipoIdentificacion,
                cum_matriz_proveedor.num_identificacion as numIdentificacion,
                cum_matriz_proveedor_historico.sec_historico as secHistorico,
                DATE_FORMAT(cum_matriz_proveedor_historico.fecha_actualizacion,'%Y-%m-%d') as fechaActualizacion,
                cum_matriz_proveedor_historico.cod_usuario as codUsuario,
                cum_matriz_proveedor_historico.ruta_archivo as rutaArchivo,
                (CASE 
                    WHEN cum_matriz_proveedor_historico.estado = 'A' THEN 'ACTIVO'
                    WHEN cum_matriz_proveedor_historico.estado = 'I' THEN 'INACTIVO'
                END) AS estado
            FROM
	            cum_matriz_proveedor_historico
            left join cum_matriz_proveedor ON cum_matriz_proveedor.cod_matriz = cum_matriz_proveedor_historico.cod_matriz
            left join cxp_proveedores ON cxp_proveedores.cod_proveedor = cum_matriz_proveedor.cod_proveedor
                and cxp_proveedores.cod_empresa = cum_matriz_proveedor.cod_empresa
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
                cum_matriz_proveedor_historico
            left join cum_matriz_proveedor ON cum_matriz_proveedor.cod_matriz = cum_matriz_proveedor_historico.cod_matriz
            left join cxp_proveedores ON cxp_proveedores.cod_proveedor = cum_matriz_proveedor.cod_proveedor
                and cxp_proveedores.cod_empresa = cum_matriz_proveedor.cod_empresa  
            ${condiciones}
            `
        );
    }

    getMaxSecHistorico(
        cnx: EntityManager,
        codMatriz: number,
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                MAX(sec_historico) as secHistorico
            FROM
                cum_matriz_proveedor_historico
            WHERE
                cod_matriz = ${codMatriz}
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CumMatrizProveedorHistoricoModel): Promise<CumMatrizProveedorHistoricoModel> {
        return cnx.save(CumMatrizProveedorHistoricoModel, objModelo);
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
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