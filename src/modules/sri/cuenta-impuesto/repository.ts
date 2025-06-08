import { SriCuentaImpuestoModel } from "../../../entities/sriCuentaImpuestoModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class SriCuentaImpuestoRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
          `
            SELECT 
                sri_cuenta_impuesto.cod_impuesto as codImpuesto,
                sri_cuenta_impuesto.descripcion as descripcion,
                sri_cuenta_impuesto.porcentaje,
                sri_tipo_impuesto.descripcion_tipo_imp as tipoImpuesto,
                cpc.nom_cuenta as cuenta,
                cpc.nro_cuenta_larga as numeroCuentaLarga
            FROM
                sri_cuenta_impuesto
                INNER JOIN sri_tipo_impuesto ON sri_tipo_impuesto.cod_empresa = sri_cuenta_impuesto.cod_empresa
                AND sri_tipo_impuesto.cod_tipo_impuesto = sri_cuenta_impuesto.cod_tipo_impuesto
                INNER JOIN con_plan_cuenta cpc ON cpc.cod_empresa = sri_cuenta_impuesto.cod_empresa
                AND cpc.cod_cuenta  = sri_cuenta_impuesto.cod_cuenta  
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
                sri_cuenta_impuesto
                INNER JOIN sri_tipo_impuesto ON sri_tipo_impuesto.cod_empresa = sri_cuenta_impuesto.cod_empresa
                AND sri_tipo_impuesto.cod_tipo_impuesto = sri_cuenta_impuesto.cod_tipo_impuesto
                INNER JOIN con_plan_cuenta cpc ON cpc.cod_empresa = sri_cuenta_impuesto.cod_empresa
                AND cpc.cod_cuenta  = sri_cuenta_impuesto.cod_cuenta      
            ${condiciones}
            `
        );
    }

    getByCodImpuesto(
        cnx: EntityManager,
        codEmpresa: number,
        codImpuesto: number
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cuenta_impuesto.descripcion,
                cuenta_impuesto.porcentaje,
                cuenta_impuesto.cod_tipo_impuesto_relacionado AS codTipoImpuestoRelacionado,
                cuenta_impuesto.cod_tipo_impuesto AS codTipoImpuesto,
                cuenta_impuesto.tipo_impuesto AS tipoImpuesto,
                cuenta_impuesto.ajuste_temporal AS ajusteTemporal,
                cuenta_impuesto.cod_cuenta AS codCuenta,
                plan_cuenta.nom_cuenta AS nomCuenta,
                CONCAT('(',plan_cuenta.nro_cuenta_larga,') ', plan_cuenta.nom_cuenta) AS nomCuentaImpuesto
            FROM
                sri_cuenta_impuesto cuenta_impuesto
            LEFT JOIN con_plan_cuenta plan_cuenta ON plan_cuenta.cod_empresa = cuenta_impuesto.cod_empresa
                AND plan_cuenta.cod_cuenta = cuenta_impuesto.cod_cuenta 
            WHERE
                cuenta_impuesto.cod_empresa = ${codEmpresa}
            AND cuenta_impuesto.cod_impuesto = ${codImpuesto}
            `
        );
    }

    getAutocomplete(
        cnx: EntityManager,
        codEmpresa: number,
        campoBusqueda: string
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cuenta_impuesto.cod_impuesto AS codImpuesto,
                cuenta_impuesto.cod_cuenta AS codCuenta,
                cuenta_impuesto.porcentaje,
                CONCAT(cuenta_impuesto.descripcion,' (', cuenta_impuesto.cod_impuesto, ')') AS nomCuentaImpuesto
            FROM
                sri_cuenta_impuesto cuenta_impuesto
                LEFT JOIN con_plan_cuenta plan_cuenta ON plan_cuenta.cod_empresa = cuenta_impuesto.cod_empresa
                AND plan_cuenta.cod_cuenta = cuenta_impuesto.cod_cuenta  
                LEFT JOIN sri_tipo_impuesto tipo_impuesto ON tipo_impuesto.cod_empresa = cuenta_impuesto.cod_empresa
                AND tipo_impuesto.cod_tipo_impuesto  = cuenta_impuesto.cod_tipo_impuesto
            WHERE
                cuenta_impuesto.cod_empresa = ${codEmpresa}
                AND (cuenta_impuesto.cod_impuesto  LIKE '%${campoBusqueda}%' 
                    OR cuenta_impuesto.descripcion LIKE '%${campoBusqueda}%' )
            `
        );
    }

    getComboByTipo(
        cnx: EntityManager,
        codEmpresa: number,
        tipoImpuesto: string
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                cuenta_impuesto.cod_impuesto AS codImpuesto,
                cuenta_impuesto.descripcion,
                cuenta_impuesto.cod_cuenta AS codCuenta,
                cuenta_impuesto.porcentaje,
                cuenta_impuesto.ajuste_temporal AS ajusteTemporal,
                plan_cuenta.nom_cuenta AS nomCuenta
            FROM
                sri_cuenta_impuesto cuenta_impuesto
            LEFT JOIN con_plan_cuenta plan_cuenta ON plan_cuenta.cod_empresa = cuenta_impuesto.cod_empresa
                AND plan_cuenta.cod_cuenta = cuenta_impuesto.cod_cuenta
            WHERE
                cuenta_impuesto.cod_empresa = ${codEmpresa}
                AND cuenta_impuesto.tipo_impuesto = '${tipoImpuesto}'
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: SriCuentaImpuestoModel): Promise<SriCuentaImpuestoModel> {
        return cnx.save(SriCuentaImpuestoModel, objModelo);
    }
    
    update(
        cnx: EntityManager,
        codEmpresa: number, 
        codImpuesto: number,
        objModelo: SriCuentaImpuestoModel
        ): Promise<UpdateResult> {
            return cnx.update(
                SriCuentaImpuestoModel,
                {
                    codEmpresa,
                    codImpuesto,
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