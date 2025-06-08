import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import CxpAnulacionDocumentosRepository from './repository';
import { 
    COD_TIPO_PERSONA_EMPLEADO,
    COD_TIPO_PERSONA_PROVEEDOR,
    SRI_COD_TIPO_COMPROBANTE_DIV,
    SRI_COD_TIPO_COMPROBANTE_MEMO,
    SRI_COD_TIPO_COMPROBANTE_N_C,
    SRI_COD_TIPO_COMPROBANTE_PROFORMA,
    SRI_TODOS_MENOS_NC,
    SRI_TODOS_MENOS_NC_COMPROBANTE_PAGO,
} from '../../../globals/configuracion/environment';
import { 
    CxpAnulacionDocumentosGetAllInterface, 
    CxpAnulacionDocumentosQueryInterface 
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpAnulacionDocumentos.interface';

export default class CxpAnulacionDocumentosComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface,
        objFiltros: any,
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cxpAnulacionDocumentosRepository = new CxpAnulacionDocumentosRepository();

            let condiciones = this.buildCondicionesGetAllAvanzado(
                objFiltros,
                objPaginacion,
                true
            );
            
            let datosListado = await cxpAnulacionDocumentosRepository.getAllAvanzado(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAllAvanzado(
                objFiltros,
                objPaginacion,
                false
            );
            
            const [ datosTotalRegistros ] = await cxpAnulacionDocumentosRepository.getAllAvanzadoCount(cnx.cnxConsulta, condiciones);

            return {
                registros     :datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAllAvanzado(
        objFiltros: CxpAnulacionDocumentosGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        let objQuery: CxpAnulacionDocumentosQueryInterface = {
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
            fecHasta,
            chkRetencion,
            tipoComprobante,
            estadoMov,
            tipoDocumento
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
                ) as beneficiario`;
                objQuery.relacionesTabla = `LEFT JOIN cxp_proveedores ON cxp_proveedores.cod_empresa = cxp_movimientos.cod_empresa 
                        AND cxp_proveedores.cod_proveedor = cxp_movimientos.cod_proveedor
                    LEFT JOIN persona persona_proveedor ON persona_proveedor.cod_persona = cxp_proveedores.cod_persona
                    LEFT JOIN cxp_autorizacion_proveedor ON cxp_autorizacion_proveedor.cod_empresa = cxp_proveedores.cod_empresa
                        AND cxp_autorizacion_proveedor.cod_proveedor = cxp_proveedores.cod_proveedor`
                objQuery.condiciones += codBeneficiario != 'null' ? `AND cxp_movimientos.cod_proveedor = ${codBeneficiario} \n ` : '';
                break;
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
                break;
            default:
                objQuery.camposSelect += `
                IF(cxp_movimientos.tipo_beneficiario = ${COD_TIPO_PERSONA_PROVEEDOR},
                    IF(
                        persona_proveedor.nombre_comercial = '' 
                        OR persona_proveedor.nombre_comercial IS NULL,
                        IF(
                           persona_proveedor.razon_social = '' 
                           OR persona_proveedor.razon_social IS NULL,
                           CONCAT(persona_proveedor.nombres,' ',persona_proveedor.apellidos),
                           persona_proveedor.razon_social
                         ),
                       persona_proveedor.nombre_comercial
                    ),
                    IF(
                        CONCAT(persona_empleado.nombres,' ',persona_empleado.apellidos) = '' 
                        OR CONCAT(persona_empleado.nombres,' ',persona_empleado.apellidos) IS NULL,
                        IF(
                          persona_empleado.nombre_comercial = '' 
                          OR persona_empleado.nombre_comercial IS NULL,
                          persona_empleado.razon_social,
                          persona_empleado.nombre_comercial
                        ),
                        CONCAT(persona_empleado.nombres,' ',persona_empleado.apellidos)
                    )   
                ) as beneficiario`;
                objQuery.relacionesTabla = `LEFT JOIN cxp_proveedores ON cxp_proveedores.cod_empresa = cxp_movimientos.cod_empresa 
                    AND cxp_proveedores.cod_proveedor = cxp_movimientos.cod_proveedor
                    LEFT JOIN persona persona_proveedor ON persona_proveedor.cod_persona = cxp_proveedores.cod_persona
                    LEFT JOIN rol_empleado  ON rol_empleado.cod_empresa = cxp_movimientos.cod_empresa 
                        AND rol_empleado.cod_empleado = cxp_movimientos.cod_beneficiario
                    LEFT JOIN persona persona_empleado ON persona_empleado.cod_persona = rol_empleado.cod_persona 
                    LEFT JOIN cxp_autorizacion_proveedor ON cxp_autorizacion_proveedor.cod_empresa = cxp_proveedores.cod_empresa
                        AND cxp_autorizacion_proveedor.cod_proveedor = cxp_proveedores.cod_proveedor`
                break;
        }
        
        objQuery.condiciones += campoBusqueda ? `AND (cxp_movimientos.cod_movimiento LIKE '%${campoBusqueda}%' 
            OR  cxp_movimientos.num_movimiento LIKE '%${campoBusqueda}%' OR 
            UPPER(cxp_movimientos.concepto) LIKE '%${campoBusqueda}%' )\n` : ''
        objQuery.condiciones += tipoBeneficiario ? `AND cxp_movimientos.tipo_beneficiario = ${tipoBeneficiario} \n`:'';
        objQuery.condiciones += `AND cxp_movimientos.est_documento != 'I' \n`
        objQuery.condiciones += `AND cxp_abono_cuota.abono  is NULL \n`
        objQuery.condiciones += `AND cxp_movimientos.est_documento = '${estadoMov}' \n`
        if(tipoDocumento)
            objQuery.condiciones += tipoDocumento == 'F' ? `AND (cxp_movimientos.est_tipo_factura IN('B','S','R')) \n`: `AND cxp_movimientos.est_tipo_factura = 'N' \n`;
        
        if(tipoComprobante == SRI_TODOS_MENOS_NC ||tipoComprobante == SRI_TODOS_MENOS_NC_COMPROBANTE_PAGO )
            objQuery.condiciones += tipoComprobante == SRI_TODOS_MENOS_NC ? `AND cxp_movimientos.cod_tipo_comprobante != ${SRI_COD_TIPO_COMPROBANTE_N_C} \n`: `AND(cxp_movimientos.cod_tipo_comprobante != ${SRI_COD_TIPO_COMPROBANTE_N_C} AND cxp_movimientos.cod_tipo_comprobante != ${SRI_COD_TIPO_COMPROBANTE_DIV})`;
        else
            objQuery.condiciones += tipoComprobante ? `AND cxp_movimientos.cod_tipo_comprobante = '${tipoComprobante}' \n`: '';
        
        if(tipoComprobante == SRI_COD_TIPO_COMPROBANTE_PROFORMA|| tipoComprobante == SRI_COD_TIPO_COMPROBANTE_MEMO)
            objQuery.condiciones += fecDesde && fecHasta ? `AND DATE(cxp_movimientos.fec_ingreso) BETWEEN '${fecDesde}' AND '${fecHasta}' \n ` : ''
        else
            objQuery.condiciones += fecDesde && fecHasta ? `AND DATE(cxp_movimientos.fec_documento) BETWEEN '${fecDesde}' AND '${fecHasta}' \n ` : ''

        objQuery.condiciones += chkRetencion == 1 ? `AND (
            IFNULL(
                   (SELECT COUNT(*) FROM cxp_cuota_movimiento 
                    WHERE cxp_cuota_movimiento.cod_empresa = cxp_movimientos.cod_empresa 
                        AND cxp_cuota_movimiento.cod_movimiento = cxp_movimientos.cod_movimiento 
                        AND cxp_cuota_movimiento.tipo_cuota = 'R'),
                    0
            ) = 0) \n`: '';

        objQuery.condiciones += `GROUP BY cxp_movimientos.cod_movimiento \n`
        if (esListado) {
            objQuery.condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            objQuery.condiciones += limit > 0 ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }
          
        return objQuery;
    }

    getByCodMovimiento(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number
    ) {
        return new CxpAnulacionDocumentosRepository().getByCodMovimiento(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento
        );
    }

    getTotalAbonado(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number
    ) {
        return new CxpAnulacionDocumentosRepository().getTotalAbonado(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento
        );
    }

    getCountPrestamo(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number
    ) {
        return new CxpAnulacionDocumentosRepository().getCountPrestamo(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento
        );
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