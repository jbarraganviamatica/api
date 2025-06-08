import { CumMatrizEmpleadoHistoricoModel } from "../../../entities/cumMatrizEmpleadoHistoricoModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class CumMatrizEmpleadoHistoricoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cum_matriz_empleado_historico.cod_matriz as codMatriz,
                cum_matriz_empleado.nombre_razon_social as nombreRazonSocial,
                cum_matriz_empleado.tipo_identificacion as tipoIdentificacion,
                cum_matriz_empleado.num_identificacion as numIdentificacion,
                seg_cargo.nom_cargo as nomCargo,
                cum_matriz_empleado_historico.sec_historico as secHistorico,
                DATE_FORMAT(cum_matriz_empleado_historico.fecha_actualizacion,'%Y-%m-%d') as fechaActualizacion,
                cum_matriz_empleado_historico.cod_usuario as codUsuario,
                cum_matriz_empleado_historico.ruta_archivo as rutaArchivo,
                (CASE 
                    WHEN cum_matriz_empleado_historico.estado = 'A' THEN 'ACTIVO'
                    WHEN cum_matriz_empleado_historico.estado = 'I' THEN 'INACTIVO'
                END) AS estado
            FROM
	            cum_matriz_empleado_historico
            left join cum_matriz_empleado ON cum_matriz_empleado.cod_matriz = cum_matriz_empleado_historico.cod_matriz
            left join rol_empleado ON rol_empleado.cod_empleado = cum_matriz_empleado.cod_empleado
                and rol_empleado.cod_empresa = cum_matriz_empleado.cod_empresa
            left join seg_cargo ON cum_matriz_empleado.cod_empresa = seg_cargo.cod_empresa
                and seg_cargo.cod_cargo = cum_matriz_empleado.cod_cargo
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
                cum_matriz_empleado_historico
            left join cum_matriz_empleado ON cum_matriz_empleado.cod_matriz = cum_matriz_empleado_historico.cod_matriz
            left join rol_empleado ON rol_empleado.cod_empleado = cum_matriz_empleado.cod_empleado
                and rol_empleado.cod_empresa = cum_matriz_empleado.cod_empresa  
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
                cum_matriz_empleado_historico
            WHERE
                cod_matriz = ${codMatriz}
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CumMatrizEmpleadoHistoricoModel): Promise<CumMatrizEmpleadoHistoricoModel> {
        return cnx.save(CumMatrizEmpleadoHistoricoModel, objModelo);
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