import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import CxpPagosAbonosRepository from './repository';
import { 
    COD_TIPO_PERSONA_EMPLEADO,
    COD_TIPO_PERSONA_PROVEEDOR,
} from '../../../globals/configuracion/environment';
import { 
    CxpPagosAbonosGetAllInterface, 
    CxpPagosAbonosQueryInterface 
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpPagosAbonos.interface';

export default class CxpPagosAbonosComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface,
        objFiltros: any,
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cxpPagosAbonosRepository = new CxpPagosAbonosRepository();

            let condiciones = this.buildCondicionesGetAllAvanzado(
                objFiltros,
                objPaginacion,
                true
            );
            
            let datosListado = await cxpPagosAbonosRepository.getAllAvanzado(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAllAvanzado(
                objFiltros,
                objPaginacion,
                false
            );
            
            const [ datosTotalRegistros ] = await cxpPagosAbonosRepository.getAllAvanzadoCount(cnx.cnxConsulta, condiciones);

            return {
                registros     :datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAllAvanzado(
        objFiltros: CxpPagosAbonosGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        let objQuery: CxpPagosAbonosQueryInterface = {
            camposSelect   : '',
            relacionesTabla: '',
            condiciones    : ''
        };
        const {
            codEmpresa,
            campoBusqueda,
            tipoBeneficiario,
            codBeneficiario,
            fecDesde,
            fecHasta
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;
        
        objQuery.condiciones += `WHERE cxp_movimientos.cod_empresa = ${codEmpresa} \n `
        switch(Number(tipoBeneficiario)){
            case COD_TIPO_PERSONA_PROVEEDOR:
                objQuery.camposSelect += `IF(
                    persona_proveedor.nombre_comercial = '' 
                    OR persona_proveedor.nombre_comercial IS NULL,
                    IF(
                       persona_proveedor.razon_social = '' 
                       OR persona_proveedor.razon_social IS NULL,
                       CONCAT(persona_proveedor.nombres,' ',persona_proveedor.apellidos),
                       persona_proveedor.razon_social
                     ),
                   persona_proveedor.nombre_comercial
                ) as beneficiario`
                objQuery.relacionesTabla = `LEFT JOIN cxp_proveedores ON cxp_proveedores.cod_empresa = cxp_movimientos.cod_empresa 
                        AND cxp_proveedores.cod_proveedor = cxp_movimientos.cod_proveedor
                    LEFT JOIN persona persona_proveedor ON persona_proveedor.cod_persona = cxp_proveedores.cod_persona`
                objQuery.condiciones += codBeneficiario != 'null' ? `AND cxp_movimientos.cod_proveedor = ${codBeneficiario} \n ` : ''
                break
            case COD_TIPO_PERSONA_EMPLEADO:
                objQuery.camposSelect += ` IF(
                    CONCAT(persona_empleado.nombres,' ',persona_empleado.apellidos) = '' 
                    OR CONCAT(persona_empleado.nombres,' ',persona_empleado.apellidos) IS NULL,
                    IF(
                      persona_empleado.nombre_comercial = '' 
                      OR persona_empleado.nombre_comercial IS NULL,
                      persona_empleado.razon_social,
                      persona_empleado.nombre_comercial
                    ),
                    CONCAT(persona_empleado.nombres,' ',persona_empleado.apellidos)
                ) as beneficiario`
                objQuery.relacionesTabla = `LEFT JOIN rol_empleado  ON rol_empleado.cod_empresa = cxp_movimientos.cod_empresa 
                        AND rol_empleado.cod_empleado = cxp_movimientos.cod_beneficiario
                    LEFT JOIN persona persona_empleado ON persona_empleado.cod_persona = rol_empleado.cod_persona `
                objQuery.condiciones += codBeneficiario != 'null' ? ` AND cxp_movimientos.cod_beneficiario = ${codBeneficiario} \n ` : ''
                break
        }
        
        objQuery.condiciones += campoBusqueda ? `AND (cxp_movimientos.cod_movimiento LIKE '%${campoBusqueda}%' 
            OR  cxp_movimientos.num_movimiento LIKE '%${campoBusqueda}%'  )\n` : ''
        objQuery.condiciones += `AND cxp_movimientos.tipo_beneficiario = ${tipoBeneficiario} \n`
        objQuery.condiciones += `AND cxp_movimientos.est_documento = 'A' \n`
        objQuery.condiciones += `AND (cxp_movimientos.est_pago_documento != 'T' OR cxp_movimientos.est_pago_documento is NULL) \n`
        objQuery.condiciones += `AND IF(IFNULL(cxp_movimientos.nivel_aprobacion,'') = '01', cxp_movimientos.est_aprobacion='A', cxp_movimientos.est_documento = 'A') \n`
        objQuery.condiciones += fecDesde && fecHasta ? `AND DATE(cxp_movimientos.fec_ingreso) BETWEEN '${fecDesde}' AND '${fecHasta}' \n ` : ''
        
        if (esListado) {
            objQuery.condiciones += `GROUP BY cxp_movimientos.cod_movimiento \n`
            objQuery.condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            objQuery.condiciones += limit > 0 ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }
          
        return objQuery;
    }

    async getAllAprobados(
        cnx: CnxInterface,
        objFiltros: any,
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cxpPagosAbonosRepository = new CxpPagosAbonosRepository();

            let condiciones = this.buildCondicionesGetAllAprobados(
                objFiltros,
                objPaginacion,
                true
            );
            
            let datosListado = await cxpPagosAbonosRepository.getAllAprobados(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAllAprobados(
                objFiltros,
                objPaginacion,
                false
            );
            
            const [ datosTotalRegistros ] = await cxpPagosAbonosRepository.getAllAprobadosCount(cnx.cnxConsulta, condiciones);

            return {
                registros     :datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAllAprobados(
        objFiltros: CxpPagosAbonosGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        let objQuery: CxpPagosAbonosQueryInterface = {
            camposSelect   : '',
            relacionesTabla: '',
            condiciones    : ''
        };
        const {
            codEmpresa,
            campoBusqueda,
            tipoBeneficiario,
            codBeneficiario,
            fecDesde,
            fecHasta
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;
        
        objQuery.condiciones += `WHERE cxp_movimientos.cod_empresa = ${codEmpresa} \n `
        switch(Number(tipoBeneficiario)){
            case COD_TIPO_PERSONA_PROVEEDOR:
                objQuery.camposSelect += `IF(
                    persona_proveedor.nombre_comercial = '' 
                    OR persona_proveedor.nombre_comercial IS NULL,
                    IF(
                       persona_proveedor.razon_social = '' 
                       OR persona_proveedor.razon_social IS NULL,
                       CONCAT(persona_proveedor.nombres,' ',persona_proveedor.apellidos),
                       persona_proveedor.razon_social
                     ),
                   persona_proveedor.nombre_comercial
                ) as beneficiario`
                objQuery.relacionesTabla = `LEFT JOIN cxp_proveedores ON cxp_proveedores.cod_empresa = cxp_movimientos.cod_empresa 
                        AND cxp_proveedores.cod_proveedor = cxp_movimientos.cod_proveedor
                    LEFT JOIN persona persona_proveedor ON persona_proveedor.cod_persona = cxp_proveedores.cod_persona`
                objQuery.condiciones += codBeneficiario != 'null' ? `AND cxp_movimientos.cod_proveedor = ${codBeneficiario} \n ` : ''
                break
            case COD_TIPO_PERSONA_EMPLEADO:
                objQuery.camposSelect += ` IF(
                    CONCAT(persona_empleado.nombres,' ',persona_empleado.apellidos) = '' 
                    OR CONCAT(persona_empleado.nombres,' ',persona_empleado.apellidos) IS NULL,
                    IF(
                      persona_empleado.nombre_comercial = '' 
                      OR persona_empleado.nombre_comercial IS NULL,
                      persona_empleado.razon_social,
                      persona_empleado.nombre_comercial
                    ),
                    CONCAT(persona_empleado.nombres,' ',persona_empleado.apellidos)
                ) as beneficiario`
                objQuery.relacionesTabla = `LEFT JOIN rol_empleado  ON rol_empleado.cod_empresa = cxp_movimientos.cod_empresa 
                        AND rol_empleado.cod_empleado = cxp_movimientos.cod_beneficiario
                    LEFT JOIN persona persona_empleado ON persona_empleado.cod_persona = rol_empleado.cod_persona `
                objQuery.condiciones += codBeneficiario != 'null' ? ` AND cxp_movimientos.cod_beneficiario = ${codBeneficiario} \n ` : ''
                break
        }
        
        objQuery.condiciones += campoBusqueda ? `AND (cxp_movimientos.num_movimiento LIKE '%${campoBusqueda}%')\n` : ''
        objQuery.condiciones += `AND cxp_movimientos.tipo_beneficiario = ${tipoBeneficiario} \n`
        objQuery.condiciones += `AND cxp_movimientos.est_documento = 'A' \n`
        objQuery.condiciones += `AND (cxp_movimientos.est_pago_documento != 'T' OR cxp_movimientos.est_pago_documento is NULL) \n`
        objQuery.condiciones += fecDesde && fecHasta ? `AND DATE(cxp_movimientos.fec_ingreso) BETWEEN '${fecDesde}' AND '${fecHasta}' \n ` : ''
        
        if (esListado) {
            objQuery.condiciones += `GROUP BY cxp_movimientos.cod_movimiento \n`
            objQuery.condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            objQuery.condiciones += limit > 0 ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }
          
        return objQuery;
    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error('Method not implemented.');
    }
    
    update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number, 
        payload: any
    ) {
        throw new Error('Method not implemented.');
    }
    
    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error('Method not implemented.');
    }

}