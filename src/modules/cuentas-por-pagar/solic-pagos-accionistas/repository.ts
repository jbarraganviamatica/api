import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class CxpSolicPagosAccionistasRepository implements RepositoryInterface {

    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getEstadoCierreMes(
        cnx: EntityManager,
        codEmpresa: number,
        anio: number,
        mes: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                estado
            FROM
                con_cierre_contable
            WHERE
                cod_empresa = ${ codEmpresa }
                AND ano_cierre = ${ anio }
                AND mes_cierre = ${ mes }
            `
        );
    }

    getTipoComprobanteByCod(
        cnx: EntityManager,
        codEmpresa: number,
        codTipoComprobante: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                nom_corto AS nomCorto
            FROM
                sri_tipo_comprobante
            WHERE
                cod_empresa = ${ codEmpresa }
                AND cod_tipo_comprobante = ${ codTipoComprobante }
            `
        );
    }

    getMontoVale(
        cnx: EntityManager,
        codEmpresa: number,
        codVale: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                monto
            FROM
                cxp_movimiento_caja
            WHERE
                cod_empresa = ${ codEmpresa }
                AND cod_vale_caja = ${ codVale }
            `
        );
    }

    getProveedorByCod(
        cnx: EntityManager,
        codEmpresa: number,
        codProveedor: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                persona.nom_comercial AS nomComercial,
                CONCAT(persona.nombres, ' ', persona.apellidos) AS nombreCompleto
            FROM
                cxp_proveedores cxp_prov
            INNER JOIN persona ON cxp_prov.cod_persona = persona.cod_persona
            WHERE
                cxp_prov.cod_empresa = ${ codEmpresa }
                AND cxp_prov.cod_proveedor = ${ codProveedor }
            `
        );
    }

    getEmpleadoByCod(
        cnx: EntityManager,
        codEmpresa: number,
        codEmpleado: number
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                persona.nom_comercial AS nomComercial,
                CONCAT(persona.nombres, ' ', persona.apellidos) AS nombreCompleto
            FROM
                rol_empleado rol_emp
            INNER JOIN persona ON rol_emp.cod_persona = persona.cod_persona
            WHERE
                rol_emp.cod_empresa = ${ codEmpresa }
                AND rol_emp.cod_empleado = ${ codEmpleado }
            `
        );
    }

    insert(cnx: EntityManager, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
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
