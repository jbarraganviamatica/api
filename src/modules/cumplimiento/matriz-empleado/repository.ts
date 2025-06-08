import { CumMatrizEmpleadoModel } from "../../../entities/cumMatrizEmpleadoModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class CumMatrizEmpleadoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cum_matriz_empleado.cod_matriz as codMatriz,
                cum_matriz_empleado.cod_empleado as codEmpleado,
                cum_matriz_empleado.cod_cargo as codCargo,
                seg_cargo.nom_cargo as nomCargo,
                cum_matriz_empleado.nombre_razon_social as nombreRazonSocial,
                cum_matriz_empleado.tipo_identificacion as tipoIdentificacion,
                cum_matriz_empleado.num_identificacion as numIdentificacion,
                (CASE 
                    WHEN cum_matriz_empleado.estado = 'A' THEN 'ACTIVO'
                    WHEN cum_matriz_empleado.estado = 'I' THEN 'INACTIVO'
                END) AS estado
            FROM
	            cum_matriz_empleado
            left join seg_cargo on seg_cargo.cod_empresa = cum_matriz_empleado.cod_empresa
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
                cum_matriz_empleado
            left join seg_cargo on seg_cargo.cod_empresa = cum_matriz_empleado.cod_empresa
                and seg_cargo.cod_cargo = cum_matriz_empleado.cod_cargo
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
                cum_matriz_empleado.cod_matriz as codMatriz,
                cum_matriz_empleado.cod_empleado as codEmpleado,
                cum_matriz_empleado.cod_persona as codPersona,
                date_format(persona.fecha_nacimiento,'%Y-%m-%d') as fechaNacimiento,
                cum_matriz_empleado.cod_cargo as codCargo,
                rol_empleado.cod_departamento as codDepartamento,
                rol_empleado.cod_tipo_sangre as codTipoSangre,
                rol_empleado.sueldo_basico as sueldoBasco,
                rol_empleado.est_empleado as estEmpleado,
                cum_matriz_empleado.nombre_razon_social as nombreRazonSocial,
                cum_matriz_empleado.tipo_identificacion as tipoIdentificacion,
                cum_matriz_empleado.num_identificacion as numIdentificacion,
                cum_matriz_empleado.estado
            FROM
                cum_matriz_empleado
            left join rol_empleado on rol_empleado.cod_empresa = cum_matriz_empleado.cod_empresa
                and rol_empleado.cod_empleado = cum_matriz_empleado.cod_empleado
            left join persona on cum_matriz_empleado.cod_persona = persona.cod_persona
            WHERE
                cod_matriz = ${codMatriz}
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CumMatrizEmpleadoModel): Promise<CumMatrizEmpleadoModel> {
        return cnx.save(CumMatrizEmpleadoModel, objModelo);
    }

    update(cnx: EntityManager, codEmpresa: number, cod: number | string, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
    
    updateByCodMatriz(
        cnx: EntityManager,
        codMatriz: number,
        objModelo: CumMatrizEmpleadoModel
        ): Promise<UpdateResult> {
            return cnx.update(
                CumMatrizEmpleadoModel,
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