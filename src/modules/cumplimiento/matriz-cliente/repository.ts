import { CumMatrizClienteModel } from "../../../entities/cumMatrizClienteModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class CumMatrizClienteRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cum_matriz_cliente.cod_matriz as codMatriz,
                cum_matriz_cliente.nombre_razon_social as nombreRazonSocial,
                seg_empresa.nom_empresa as nomEmpresa,
                (CASE 
                    WHEN cum_matriz_cliente.estado = 'A' THEN 'ACTIVO'
                    WHEN cum_matriz_cliente.estado = 'I' THEN 'INACTIVO'
                END) AS estado
            FROM
	            cum_matriz_cliente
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
                cum_matriz_cliente    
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
                matriz_cliente.cod_matriz as codMatriz,
                matriz_cliente.nombre_razon_social as nombreRazonSocial,
                seg_empresa.cod_empresa as codEmpresa,
                seg_empresa.nom_empresa as nomEmpresa,
                date_format(persona.fecha_nacimiento,'%Y-%m-%d') as fechaNacimiento,
                matriz_cliente.tipo_identificacion as tipoIdentificacion,
                matriz_cliente.num_identificacion as numIdentificacion,
                matriz_cliente.cod_tipo_estructura as codTipoEstructura,
                matriz_cliente.cod_tipo_fideicomiso as codTipoFideicomiso,
                DATE_FORMAT(matriz_cliente.fec_constitucion, '%Y-%m-%d') AS fecConstitucion,
                matriz_cliente.nom_beneficiario as nomBeneficiario,
                matriz_cliente.tipo_identificacion_beneficiario as tipoIdentificacionBeneficiario,
                matriz_cliente.num_identificacion_beneficiario as numIdentificacionBeneficiario,
                matriz_cliente.cod_tipo_estructura_beneficiario as codTipoEstructuraBeneficiario,
                matriz_cliente.cod_negocio_fiduciario as codNegocioFiduciario,
                matriz_cliente.calificacion_riesgo_sin_controles as calificacionRiesgoSinControles,
                matriz_cliente.valoracion_controles_aplicados as valoracionControlesAplicados,
                matriz_cliente.justificacion_alerta as justificacionAlerta,
                matriz_cliente.calificacion_riesgo_con_controles as calificacionRiesgoConControles,
                matriz_cliente.cod_procedimiento_recomendado as codProcedimientoRecomendado,
                matriz_cliente.ingreso_mensual as ingresoMensual,
                matriz_cliente.numero_accionistas as numeroAccionistas,
                matriz_cliente.numero_accionistas_rep_legal as numeroAccionistasRepLegal,
                matriz_cliente.numero_rep_legal as numeroRepLegal,
                matriz_cliente.cod_persona as codPersona,
                matriz_cliente.cod_cliente as codCliente,
                vts_persona_cliente.cod_tipo_cliente as codTipoCliente,
                matriz_cliente.estado
            FROM
                cum_matriz_cliente matriz_cliente
            left join seg_empresa on seg_empresa.cod_empresa = matriz_cliente.cod_empresa 
            left join vts_persona_cliente ON vts_persona_cliente.cod_cliente = matriz_cliente.cod_cliente
                and vts_persona_cliente.cod_empresa = matriz_cliente.cod_empresa
            left join persona on matriz_cliente.cod_persona = persona.cod_persona
            WHERE
                matriz_cliente.cod_matriz = ${codMatriz}
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: CumMatrizClienteModel): Promise<CumMatrizClienteModel> {
        return cnx.save(CumMatrizClienteModel, objModelo);
    }

    update(cnx: EntityManager, codEmpresa: number, cod: number | string, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
    
    updateByCodMatriz(
        cnx: EntityManager,
        codMatriz: number,
        objModelo: CumMatrizClienteModel
        ): Promise<UpdateResult> {
            return cnx.update(
                CumMatrizClienteModel,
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