import { COD_TIPO_PERSONA_FIDEICOMISO } from "../../../globals/configuracion/environment";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class FidNegocioRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAllNegocioPersona(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                fid_negocio.cod_negocio as codNegocio,
                fid_negocio.cod_tipo_negocio as codTipoNegocio,
                fid_negocio.cod_tipo_fideicomiso as codTipoFideicomiso,
                fid_negocio.rendir_cuenta_a as rendirCuentaA,
                fid_negocio.cod_empresa_negocio as codEmpresaNegocio,
                DATE_FORMAT(fid_negocio.fec_constitucion, '%Y-%m-%d') AS fecConstitucion,
                persona.cod_persona as codPersona,
                CONCAT(persona.nombres, ' ', persona.apellidos) AS nombreCompleto,
                persona.nombre_comercial AS nombreComercial,
                persona.razon_social AS razonSocial,
                persona.tipo_identificacion AS tipoIdentificacion,
                persona.num_identificacion AS numIdentificacion,
                persona_direccion.direccion AS direccion
            FROM
	            fid_negocio
            INNER join persona on persona.cod_persona = fid_negocio.cod_persona 
            INNER JOIN relacion_persona ON persona.cod_persona = relacion_persona.cod_persona 
                AND relacion_persona.cod_tipo_persona = ${COD_TIPO_PERSONA_FIDEICOMISO}
            LEFT JOIN persona_direccion ON persona.cod_persona = persona_direccion.cod_persona
                AND persona_direccion.cod_tipo_dir = 'P'
            ${condiciones}
            `
        );
    }

    getAllNegocioPersonaCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
          `
            SELECT 
                COUNT(fid_negocio.cod_negocio) AS cantidad
            FROM 
            fid_negocio
                INNER join persona on persona.cod_persona = fid_negocio.cod_persona 
            INNER JOIN relacion_persona ON persona.cod_persona = relacion_persona.cod_persona 
                AND relacion_persona.cod_tipo_persona = 23
            LEFT JOIN persona_direccion ON persona.cod_persona = persona_direccion.cod_persona
                AND persona_direccion.cod_tipo_dir = 'P'  
            ${condiciones}
            `
        );
    }

    getByCodNegocioEmpresa(
        cnx: EntityManager,
        codNegocioEmpresa: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                fid_negocio.cod_empresa as codEmpresa,
                fid_negocio.cod_negocio as codNegocio,
                fid_negocio.est_negocio as estNegocio,
                fid_negocio.cod_tipo_negocio as codTipoNegocio,
                fid_negocio.cod_sucursal as codSucursal,
                persona.tipo_identificacion as tipoIdentificacion,
                persona.num_identificacion as numIdentificacion,
                fid_negocio.cod_supercia_empresa as codEmpresaSupCias,
                date_format(fid_negocio.fec_inicio_actividad, '%Y-%m-%d') as fecInicioActividad,
                persona.razon_social as razonSocial,
                persona.nombre_comercial as nomComercial,
                fid_negocio.objeto_negocio as objetoNegocio,
                fid_negocio.cod_tipo_fideicomiso as codTipoFideicomiso,
                persona.cod_pais as codPais,
                date_format(fid_negocio.fec_constitucion , '%Y-%m-%d') as fecConstitucion,
                date_format(fid_negocio.fec_liquidacion_escritura  , '%Y-%m-%d') as fecLiquidacionEscritura,
                date_format(fid_negocio.fec_liquidacion_sri, '%Y-%m-%d') as fecLiquidacionSri,
                fid_negocio.cod_tipo_inscripcion as codTipoInscripcion,
                fid_negocio.num_denominacion as numDenominacion,
                date_format(fid_negocio.fec_inscripcion_mv, '%Y-%m-%d') as fecInscMvp,
                fid_negocio.periodo_rendicion_cuenta as periodoRendCuentas,
                date_format(fid_negocio.fec_ult_rendicion , '%Y-%m-%d') as fecUltRendicion,
                date_format(fid_negocio.fec_prox_rendicion  , '%Y-%m-%d') as fecProxRendicion,
                date_format(fid_negocio.fec_plazo_hasta  , '%Y-%m-%d') as fecPlazoHasta,
                fid_negocio.cod_honorario_adm_fid as codHorarioAdm,
                fid_negocio.val_honorario_adm_fid as valHorarioAdm,
                fid_negocio.permite_facturar as permitirFacturar,
                fid_negocio.cod_suspension_facturacion as codSuspFacturacion,
                fid_negocio.rendir_cuenta_a as rendirCuentaA,
                fid_negocio.cod_oficial_negocio as codOficialNegocio
            FROM
                fid_negocio	
            LEFT join persona on persona.cod_persona = fid_negocio.cod_persona
            WHERE
                fid_negocio.cod_empresa_negocio = ${ codNegocioEmpresa }
            `
        );
    }

    getByCodNegocio(
        cnx: EntityManager,
        codNegocio: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                fid_negocio.cod_empresa as codEmpresa,
                fid_negocio.cod_negocio as codNegocio,
                fid_negocio.est_negocio as estNegocio,
                fid_negocio.cod_empresa_negocio as codEmpresaNegocio,
                fid_negocio.cod_tipo_negocio as codTipoNegocio,
                fid_negocio.cod_sucursal as codSucursal,
                persona.tipo_identificacion as tipoIdentificacion,
                persona.num_identificacion as numIdentificacion,
                fid_negocio.cod_supercia_empresa as codEmpresaSupCias,
                date_format(fid_negocio.fec_inicio_actividad, '%Y-%m-%d') as fecInicioActividad,
                persona.razon_social as razonSocial,
                persona.nombre_comercial as nomComercial,
                fid_negocio.objeto_negocio as objetoNegocio,
                fid_negocio.cod_tipo_fideicomiso as codTipoFideicomiso,
                persona.cod_pais as codPais,
                date_format(fid_negocio.fec_constitucion , '%Y-%m-%d') as fecConstitucion,
                date_format(fid_negocio.fec_liquidacion_escritura  , '%Y-%m-%d') as fecLiquidacionEscritura,
                date_format(fid_negocio.fec_liquidacion_sri, '%Y-%m-%d') as fecLiquidacionSri,
                fid_negocio.cod_tipo_inscripcion as codTipoInscripcion,
                fid_negocio.num_denominacion as numDenominacion,
                date_format(fid_negocio.fec_inscripcion_mv, '%Y-%m-%d') as fecInscMvp,
                fid_negocio.periodo_rendicion_cuenta as periodoRendCuentas,
                date_format(fid_negocio.fec_ult_rendicion , '%Y-%m-%d') as fecUltRendicion,
                date_format(fid_negocio.fec_prox_rendicion  , '%Y-%m-%d') as fecProxRendicion,
                date_format(fid_negocio.fec_plazo_hasta  , '%Y-%m-%d') as fecPlazoHasta,
                fid_negocio.cod_honorario_adm_fid as codHorarioAdm,
                fid_negocio.val_honorario_adm_fid as valHorarioAdm,
                fid_negocio.permite_facturar as permitirFacturar,
                fid_negocio.cod_suspension_facturacion as codSuspFacturacion,
                fid_negocio.rendir_cuenta_a as rendirCuentaA,
                fid_negocio.cod_oficial_negocio as codOficialNegocio
            FROM
                fid_negocio	
            LEFT join persona on persona.cod_persona = fid_negocio.cod_persona
            WHERE
                fid_negocio.cod_negocio = ${ codNegocio }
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