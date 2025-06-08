import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { SriCuentaRetencionModel } from "../../../entities/sriCuentaRetencionModel";
import { SriCuentaRetencionAutocompleteTipoRetInterface } from "../../../interfaces/financiero/sri/sriCuentaRetencion.interface";

export default class SriCuentaRetencionRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                scr.cod_retencion as codigo,
                scr.codigo_sri as codigoSri,
                scr.descripcion as descripcion ,
                scr.porcentaje_ret as porcentajeRet,
                str.descripcion_tipo_ret as tipoRetencion,
                cpp.nom_cuenta as cuentaContableCxp,
                cpc.nom_cuenta as cuentaContableCxc
            FROM
                sri_cuenta_retencion scr
                INNER JOIN sri_tipo_retencion str ON scr.cod_empresa = str.cod_empresa
                AND str.cod_tipo_retencion = scr.cod_tipo_retencion
                INNER JOIN con_plan_cuenta cpp ON cpp.cod_empresa = str.cod_empresa
                AND cpp.cod_cuenta = scr.cod_cuenta
                INNER JOIN con_plan_cuenta cpc ON cpc.cod_empresa = str.cod_empresa
                AND cpc.cod_cuenta  = scr.cod_cuenta_cxc   
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(scr.cod_retencion) AS cantidad
            FROM 
                sri_cuenta_retencion scr
                INNER JOIN sri_tipo_retencion str ON scr.cod_empresa = str.cod_empresa
                AND str.cod_tipo_retencion = scr.cod_tipo_retencion
                INNER JOIN con_plan_cuenta cpp ON cpp.cod_empresa = str.cod_empresa
                AND cpp.cod_cuenta = scr.cod_cuenta
                INNER JOIN con_plan_cuenta cpc ON cpc.cod_empresa = str.cod_empresa
                AND cpc.cod_cuenta  = scr.cod_cuenta_cxc      
            ${ condiciones }
            `
        );
    }

    getMax(cnx: EntityManager, codEmpresa: number): Promise<any> {
        return cnx.query(
            `
            SELECT 
                MAX(cod_retencion) AS codRetencion
            FROM
                sri_cuenta_retencion
            WHERE
                cod_empresa = ${codEmpresa}
            `
        );
    }

    getByCodRetencion(
        cnx: EntityManager,
        codEmpresa: number,
        codRetencion: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                scr.cod_retencion as codigo,
                scr.codigo_sri as codigoSri,
                scr.descripcion as descripcion ,
                scr.porcentaje_ret as porcentajeRet,
                scr.ret_uso_rango as retUsoRango,
                scr.ret_uso_dividendo as retUsoDividendo,
                scr.permite_pto_venta  as permitePtoVenta,
                scr.cod_tipo_retencion  as codTipoRetencion,
                str.descripcion_tipo_ret as tipoRetencion,
                scr.rango_desde as rangoDesde,
                scr.rango_hasta as rangoHasta,
                cpp.cod_cuenta AS codCuentaCxp,
                CONCAT('(', cpp.cod_cuenta, ') ', cpp.nom_cuenta) AS nomCuentaCxp,
                CONCAT('(', cpp.nro_cuenta_larga, ') ', cpp.nom_cuenta) AS nomCuentaLargaCxp,
                cpc.cod_cuenta AS codCuentaCxc,
                CONCAT('(', cpc.cod_cuenta, ') ', cpp.nom_cuenta) AS nomCuentaCxc,
                CONCAT('(', cpc.nro_cuenta_larga, ') ', cpp.nom_cuenta) AS nomCuentaLargaCxc,
                scr.estado  AS estado 
            FROM 
                sri_cuenta_retencion scr
                INNER JOIN sri_tipo_retencion str ON scr.cod_empresa = str.cod_empresa
                AND str.cod_tipo_retencion = scr.cod_tipo_retencion
                INNER JOIN con_plan_cuenta cpp ON cpp.cod_empresa = str.cod_empresa
                AND cpp.cod_cuenta = scr.cod_cuenta
                INNER JOIN con_plan_cuenta cpc ON cpc.cod_empresa = str.cod_empresa
                AND cpc.cod_cuenta  = scr.cod_cuenta_cxc
            WHERE
                scr.cod_empresa = ${codEmpresa}
            AND	scr.cod_retencion = ${codRetencion}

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
                cuenta_retencion.cod_retencion AS codRetencion,
                cuenta_retencion .porcentaje_ret AS porcentaje,
                cuenta_retencion.codigo_sri AS codigoSri,
		        cuenta_retencion.cod_tipo_retencion AS codTipoRetencion,
		        str.descripcion_tipo_ret AS nomTipoRetencion,
		        cuenta_retencion.descripcion AS cuentaRetencion,
		        CONCAT('(', cuenta_retencion.cod_retencion, ') ', cuenta_retencion.descripcion) AS nomCuentaRetencion,
		        cuenta_retencion.cod_cuenta_cxc AS codCuentaCxc,
		        cpp.nom_cuenta AS nomCuentaCxc
            FROM
                sri_cuenta_retencion cuenta_retencion
		        LEFT JOIN con_plan_cuenta cpp ON cpp.cod_empresa = cuenta_retencion.cod_empresa
    		    AND cpp.cod_cuenta = cuenta_retencion.cod_cuenta_cxc 
    		    LEFT JOIN sri_tipo_retencion str ON str.cod_empresa = cuenta_retencion.cod_empresa
    		    AND str.cod_tipo_retencion = cuenta_retencion.cod_retencion  
            WHERE
                cuenta_retencion.cod_empresa = ${codEmpresa}
                AND cod_cuenta_cxc != '' or cod_cuenta_cxc != null
                AND (cuenta_retencion.cod_retencion  LIKE '%${campoBusqueda}%' OR cuenta_retencion.descripcion  LIKE '%${campoBusqueda}%' )
                AND cuenta_retencion.estado = 'A' 
            `
        );
    }

    getAutocompleteByTipoRetencion(
        cnx: EntityManager,
        condiciones: SriCuentaRetencionAutocompleteTipoRetInterface
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cod_retencion AS codRetencion,
                descripcion,
                porcentaje_ret AS porcentajeRet,
                cod_cuenta AS codCuenta,
                cod_cuenta_cxc AS codCuentaCxc
            FROM
                sri_cuenta_retencion	
            WHERE	
                cod_empresa = ${ condiciones.codEmpresa }
            AND cod_tipo_retencion = ${ condiciones.codTipoRetencion }
            AND (cod_retencion LIKE '%${ condiciones.campoBusqueda }%' 
                OR descripcion LIKE '%${ condiciones.campoBusqueda }%')
            AND estado = 'A'
            ORDER BY descripcion 
            `
        );
    }

    getAllPtv(
        cnx: EntityManager,
        codEmpresa: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_retencion as codRetencion,
                codigo_sri as codigoSri,
                descripcion,
                cod_cuenta as codCuenta,
                cod_tipo_retencion as codTipoRetencion,
                porcentaje_ret as porcentajeRet,
                cod_cuenta_cxc as codCuentaCxc
            FROM 
                sri_cuenta_retencion
            WHERE
                cod_empresa = ${codEmpresa}
                and est_cuenta_ret = 'A'
                and permite_pto_venta = 'S'
            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: SriCuentaRetencionModel): Promise<SriCuentaRetencionModel> {
        return cnx.save(SriCuentaRetencionModel, objModelo);
    }
    
    update(
        cnx: EntityManager,
        codEmpresa: number, 
        codRetencion: number,
        objModelo: SriCuentaRetencionModel
        ): Promise<UpdateResult> {
            return cnx.update(
                SriCuentaRetencionModel,
                {
                    codEmpresa,
                    codRetencion,
                },
                objModelo
            );
    }
    
    delete(
        cnx: EntityManager, 
        codEmpresa: number, 
        codRetencion: number,
        objModelo: SriCuentaRetencionModel
        ): Promise<UpdateResult> {
            return cnx.update(
                SriCuentaRetencionModel,
                {
                    codEmpresa,
                    codRetencion,
                },
                objModelo
            );
        }

}