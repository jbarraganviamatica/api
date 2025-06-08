import { CumMatrizHistoricoModel } from "../../../entities/cumMatrizHistoricoModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class CumMatrizHistoricoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cum_matriz_historico.cod_matriz as codMatriz,
                cum_matriz_cliente.nombre_razon_social as nombreRazonSocial,
                cum_matriz_cliente.tipo_identificacion as tipoIdentificacion,
                seg_empresa.cod_empresa as codEmpresa,
                seg_empresa.nom_empresa as nomEmpresa,
                cum_matriz_cliente.num_identificacion as numIdentificacion,
                cum_matriz_historico.sec_historico as secHistorico,
                DATE_FORMAT(cum_matriz_historico.fecha_actualizacion,'%Y-%m-%d') as fechaActualizacion,
                cum_matriz_historico.cod_usuario as codUsuario,
                cum_matriz_historico.ruta_archivo as rutaArchivo,
                (CASE 
                    WHEN cum_matriz_historico.estado = 'A' THEN 'ACTIVO'
                    WHEN cum_matriz_historico.estado = 'I' THEN 'INACTIVO'
                END) AS estado
            FROM
	            cum_matriz_historico
            left join cum_matriz_cliente ON cum_matriz_cliente.cod_matriz = cum_matriz_historico.cod_matriz
            left join vts_persona_cliente ON vts_persona_cliente.cod_cliente = cum_matriz_cliente.cod_cliente
                and vts_persona_cliente.cod_empresa = cum_matriz_cliente.cod_empresa
            left join seg_empresa on seg_empresa.cod_empresa = cum_matriz_cliente.cod_empresa 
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
                cum_matriz_historico 
            left join cum_matriz_cliente ON cum_matriz_cliente.cod_matriz = cum_matriz_historico.cod_matriz
            left join vts_persona_cliente ON vts_persona_cliente.cod_cliente = cum_matriz_cliente.cod_cliente
                and vts_persona_cliente.cod_empresa = cum_matriz_cliente.cod_empresa
            left join seg_empresa on seg_empresa.cod_empresa = cum_matriz_cliente.cod_empresa  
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
                cum_matriz_historico
            WHERE
                cod_matriz = ${codMatriz}
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CumMatrizHistoricoModel): Promise<CumMatrizHistoricoModel> {
        return cnx.save(CumMatrizHistoricoModel, objModelo);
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