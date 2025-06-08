import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { CxpProvDividendoUtilidadCabModel } from '../../../entities/cxpProvDividendoUtilidadCabModel'

export default class CxpProvDividendoUtilidadCabRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                anio,
                (CASE 
                    WHEN estado  = 'P' THEN 'Procesado'
                    WHEN estado = 'A' THEN 'Pendiente'
                END) AS estado
            FROM 
                cxp_prov_dividendo_utilidad_cab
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
            cxp_prov_dividendo_utilidad_cab
            ${ condiciones }
            `
        );
    }

    getByAnio(
        cnx: EntityManager,
        codEmpresa: number,
        anio: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                anio,
                capital_social AS capitalSocial,
                utilidad_distribuir AS utilidadDistribuir,
                DATE_FORMAT(fec_emision, '%Y-%m-%d') AS fecEmision
            FROM 
                cxp_prov_dividendo_utilidad_cab
            WHERE 
                cod_empresa = ${ codEmpresa }
                AND anio = ${ anio }
            `
        );
    }

    getAllDistribucionAccionistaByAnio(
        cnx: EntityManager,
        codEmpresa: number,
        anio: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                dist_accionista.anio,
                IF(
                persona.nombre_comercial = '' 
                OR persona.nombre_comercial IS NULL,
                IF(
                    persona.razon_social = '' 
                    OR persona.razon_social IS NULL,
                    CONCAT(persona.nombres,' ',persona.apellidos),
                    persona.razon_social
                    ),
                    persona.nombre_comercial
                )as proveedor,
                dist_accionista.valor_dividendo as valorDividendo,
                dist_accionista.porcentaje_participacion as porcentajeParticipacion,
                dist_accionista.valor_distribucion as valorDistribucion,
                dist_accionista.sujeto_a_retencion as sujetoRetencion,
                dist_accionista.valor_dividendo_exento as valorDividendoExento,
                dist_accionista.valor_ingreso_gravado as valorIngresoGravado,
                dist_accionista.valor_imp_renta as valorImpRenta,
                dist_accionista.valor_pagar as valorPagar
            FROM 
                cxp_prov_distribucion_accionista  dist_accionista
            left join cxp_proveedores on cxp_proveedores.cod_empresa = dist_accionista.cod_empresa 
                and cxp_proveedores.cod_proveedor = dist_accionista.cod_prov_accionista
            left join persona on persona.cod_persona = cxp_proveedores.cod_persona
            WHERE 
                dist_accionista.cod_empresa = ${ codEmpresa }
                AND dist_accionista.anio = ${ anio }
            `
        );
    }

    insert(
    	cnx: EntityManager, objModelo: CxpProvDividendoUtilidadCabModel): Promise<CxpProvDividendoUtilidadCabModel> {
    	return cnx.save(CxpProvDividendoUtilidadCabModel, objModelo);
  	}
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        cod: number, 
        objModelo: any
    ): Promise<any> {
        throw new Error("Method not implemented.");
    }
    
}