import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { CxpProveedoresModel } from "../../../entities/cxpProveedoresModel";

export default class CxpProveedorRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cxp_proveedores.cod_proveedor  AS codProveedor,
                CONCAT(persona.nombres, ' ', persona.apellidos) AS nombresApellidos,
                persona.nombre_comercial AS nombreComercial,
                persona.razon_social AS razonSocial,
                persona.num_identificacion AS numIdentificacion,
                persona_direccion.direccion,
                persona_direccion.telefono,
                persona_direccion.celular,
                seg_pais.nom_pais AS nomPais,
                (CASE
                    WHEN cxp_proveedores.est_proveedor  = 'A' THEN "Activo"
                    WHEN cxp_proveedores.est_proveedor = 'I' THEN "Inactivo"
                END) AS estado
            FROM 
                cxp_proveedores
                INNER JOIN persona ON cxp_proveedores.cod_persona = persona.cod_persona 
                INNER JOIN persona_direccion ON persona.cod_persona = persona_direccion.cod_persona 
                AND persona_direccion.cod_tipo_dir = 'P'
                INNER JOIN seg_pais ON persona.cod_pais = seg_pais.cod_pais
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(cxp_proveedores.cod_proveedor) AS cantidad
            FROM 
                cxp_proveedores
                INNER JOIN persona ON cxp_proveedores.cod_persona = persona.cod_persona 
                INNER JOIN persona_direccion ON persona.cod_persona = persona_direccion.cod_persona 
                AND persona_direccion.cod_tipo_dir = 'P'
                INNER JOIN seg_pais ON persona.cod_pais = seg_pais.cod_pais
            ${ condiciones }
            `
        );
    }

    getByCodProveedor(
        cnx: EntityManager, 
        codEmpresa: number, 
        codProveedor: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                cxp_proveedores.cod_persona AS codPersona,
                persona.nombre_comercial AS nombreComercial,
                persona.razon_social AS razonSocial,
                persona.tipo_identificacion AS tipoIdentificacion,
                persona.num_identificacion AS numIdentificacion,
                persona.nombres,
                persona.apellidos,
                persona.est_civil AS estCivil,
                seg_pais.cod_pais As codPais,
                persona.email,
                DATE_FORMAT(persona.fecha_nacimiento,'%Y-%m-%d') AS fechaNacimiento,
                persona.tipo_sujeto as tipoSujeto,
                cxp_proveedores.cod_proveedor  AS codProveedor,
                cxp_proveedores.cod_tipo_proveedor As codTipoProveedor,
                cxp_proveedores.cod_cuenta_anticipo AS codCuentaAnticipo,
                plan_cuenta_anticipo.nom_cuenta AS nomCuentaAnticipo,
                cxp_proveedores.cod_cuenta AS codCuenta,
                plan_cuenta.nom_cuenta AS nomCuenta,
                cxp_proveedores.cod_cuenta_garantia As codCuentaGarantia,
                plan_cuenta_garantia.nom_cuenta As nomCuentaGarantia,
                cxp_proveedores.est_tipo_pago As estTipoPago,
                cxp_proveedores.forma_pago As formaPago,
                cxp_proveedores.cod_banco As codBanco,
                banco.nom_banco As nomBanco,
                cxp_proveedores.nro_cuenta As nroCuenta,
                cxp_proveedores.cod_clase_proveedor As codClaseProveedor,
                cxp_proveedores.prov_local_exterior As provLocalExterior,
                cxp_proveedores.doble_tributacion As dobleTributacion,
                cxp_proveedores.pago_suj_retencion AS pagoSujRetencion,
                cxp_proveedores.est_detallar_deposito AS estDetallarDeposito,
                cxp_proveedores.tipo_cuenta AS tipoCuenta,
                cxp_proveedores.titular_cuenta AS titularCuenta,
                cxp_proveedores.tipo_identificacion_titular AS tipoIdentificacionTitular,
                cxp_proveedores.numero_identificacion_titular As numIdentificacionTitular,
                cxp_prov_accionista.cod_cuenta As codCuentaAccionista,
                CONCAT('(', plan_cuenta_acc_cuenta.cod_cuenta, ') ', plan_cuenta_acc_cuenta.nom_cuenta) AS nomCuentaAccionista,
                cxp_prov_accionista.porcentaje_participacion AS porcParticipacion,
                cxp_prov_accionista.tipo_retencion_fuente AS tipoRetencionFuente,
                sri_cuenta_retencion.descripcion AS descripcionRetencionFuente,
                cxp_prov_accionista.cod_cuenta_capital_asignado AS codCuentaCapitalAsignado,
                CONCAT('(', plan_cuenta_acc_capital.cod_cuenta, ') ', plan_cuenta_acc_capital.nom_cuenta) AS nomCuentaCapital,
                cxp_prov_accionista.cod_tipo_beneficiario AS codTipoBeneficiario,
                cxp_prov_accionista.cod_tipo_dividendo AS codTipoDividendo,
                cxp_proveedores.est_proveedor AS estProveedor,
                IF(cxp_proveedores.est_detallar_deposito IS NULL 
                    OR cxp_proveedores.est_detallar_deposito = '' 
                    OR cxp_proveedores.est_detallar_deposito = '0', 
                    '0', '1') AS estDetallarDeposito  
            FROM 
                cxp_proveedores
            INNER JOIN persona ON cxp_proveedores.cod_persona = persona.cod_persona 
            LEFT JOIN seg_pais ON persona.cod_pais = seg_pais.cod_pais
            LEFT JOIN con_plan_cuenta plan_cuenta ON plan_cuenta.cod_empresa = cxp_proveedores.cod_empresa
				AND plan_cuenta.cod_cuenta = cxp_proveedores.cod_cuenta
            LEFT JOIN con_plan_cuenta plan_cuenta_garantia ON plan_cuenta_garantia.cod_empresa = cxp_proveedores.cod_empresa
				AND plan_cuenta_garantia.cod_cuenta = cxp_proveedores.cod_cuenta_garantia
            LEFT JOIN con_plan_cuenta plan_cuenta_anticipo ON plan_cuenta_anticipo.cod_empresa = cxp_proveedores.cod_empresa
				AND plan_cuenta_anticipo.cod_cuenta = cxp_proveedores.cod_cuenta_anticipo
            LEFT JOIN seg_banco banco ON banco.cod_empresa= cxp_proveedores.cod_empresa 
                AND banco.cod_banco = cxp_proveedores.cod_banco
            LEFT JOIN cxp_prov_accionista ON cxp_prov_accionista.cod_empresa = cxp_proveedores.cod_empresa
            	AND cxp_prov_accionista.cod_prov_accionista = cxp_proveedores.cod_proveedor
            LEFT JOIN con_plan_cuenta plan_cuenta_acc_cuenta ON plan_cuenta_acc_cuenta.cod_empresa = cxp_proveedores.cod_empresa
				AND plan_cuenta_acc_cuenta.cod_cuenta = cxp_prov_accionista.cod_cuenta
			LEFT JOIN con_plan_cuenta plan_cuenta_acc_capital ON plan_cuenta_acc_capital.cod_empresa = cxp_proveedores.cod_empresa
				AND plan_cuenta_acc_capital.cod_cuenta = cxp_prov_accionista.cod_cuenta_capital_asignado
			LEFT JOIN sri_cuenta_retencion ON sri_cuenta_retencion.cod_empresa = cxp_prov_accionista.cod_empresa
				AND sri_cuenta_retencion.cod_retencion = cxp_prov_accionista.tipo_retencion_fuente 
            WHERE
                cxp_proveedores.cod_empresa = ${ codEmpresa }
                AND cxp_proveedores.cod_proveedor = ${ codProveedor }
            `
        );
    }

    getComboByCodClaseProveedor(
        cnx: EntityManager,
        codEmpresa: number,
        codClaseProveedor: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cxp_proveedores.cod_proveedor AS codProveedor,
                IF(
                    persona.razon_social IS NOT NULL
                    AND persona.razon_social <> '',
                    persona.razon_social,
                    CONCAT(
                        persona.nombres,
                        ' ',
                        persona.apellidos
                    )
                ) AS nomProveedor
            FROM
                cxp_proveedores
            INNER JOIN persona ON cxp_proveedores.cod_persona = persona.cod_persona
            WHERE
                cxp_proveedores.cod_empresa = ${ codEmpresa }
            AND cxp_proveedores.cod_clase_proveedor = ${ codClaseProveedor }
            ORDER BY nomProveedor
            `
        )
    }
    
    insert(cnx: EntityManager, objModelo: CxpProveedoresModel): Promise<CxpProveedoresModel> {
        return cnx.save(CxpProveedoresModel, objModelo);
    }
    
    update(
        cnx: EntityManager, 
        codEmpresa: number, 
        codProveedor: number, 
        objModelo: CxpProveedoresModel
    ): Promise<UpdateResult> {
        return cnx.update(
            CxpProveedoresModel, 
            {
                codEmpresa,
                codProveedor
            },
            objModelo
        );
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