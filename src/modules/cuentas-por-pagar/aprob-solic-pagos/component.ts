import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import CxpAprobSolicPagoRepository from './repository';
import { 
    COD_TIPO_PERSONA_EMPLEADO,
    COD_TIPO_PERSONA_PROVEEDOR,
} from '../../../globals/configuracion/environment';
import { 
    CxpAprobSolicPagoGetAllInterface
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpAprobSolicPago.interface';
import { 
    CxpPagosAbonosQueryInterface
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpPagosAbonos.interface';

export default class CxpAprobSolicPagoComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface,
        objFiltros: any,
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cxpAprobSolicPagoRepository = new CxpAprobSolicPagoRepository();

            let condiciones = this.buildCondicioneaGetAllAvanzado(
                objFiltros,
                objPaginacion,
                true
            );
            
            let datosListado = await cxpAprobSolicPagoRepository.getAllAvanzado(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicioneaGetAllAvanzado(
                objFiltros,
                objPaginacion,
                false
            );
            
            const [ datosTotalRegistros ] = await cxpAprobSolicPagoRepository.getAllAvanzadoCount(cnx.cnxConsulta, condiciones);

            return {
                registros     :datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;
        }
    }

    private buildCondicioneaGetAllAvanzado(
        objFiltros: CxpAprobSolicPagoGetAllInterface,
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
            fecHasta,
            codFormaPago,
            tipoOrdenamiento
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;
        
        let orderByGeneral;
        objQuery.condiciones += `WHERE cxp_movimientos.cod_empresa = ${codEmpresa} \n `;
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
                    LEFT JOIN persona persona_proveedor ON persona_proveedor.cod_persona = cxp_proveedores.cod_persona`;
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
                ) as beneficiario`;
                objQuery.relacionesTabla = `LEFT JOIN rol_empleado  ON rol_empleado.cod_empresa = cxp_movimientos.cod_empresa 
                        AND rol_empleado.cod_empleado = cxp_movimientos.cod_beneficiario
                    LEFT JOIN persona persona_empleado ON persona_empleado.cod_persona = rol_empleado.cod_persona `;
                objQuery.condiciones += codBeneficiario != 'null' ? ` AND cxp_movimientos.cod_beneficiario = ${codBeneficiario} \n ` : '';
                break;
            default:
                objQuery.camposSelect += ` IF(
                    cxp_movimientos.tipo_beneficiario = ${COD_TIPO_PERSONA_PROVEEDOR},
                        IF(
                              persona_proveedor.nombre_comercial = '' 
                          OR persona_proveedor.nombre_comercial IS NULL,
                          IF(
                             persona_proveedor.razon_social = '' 
                             OR persona_proveedor.razon_social IS NULL,
                             CONCAT(persona_proveedor.nombres,' ',persona_proveedor.apellidos),
                             persona_proveedor.razon_social
                         ),
                      persona_proveedor.nombre_comercial),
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
                    LEFT JOIN persona persona_empleado ON persona_empleado.cod_persona = rol_empleado.cod_persona `;    
                break;
        }
        
        objQuery.condiciones += campoBusqueda ? `AND cxp_movimientos.num_movimiento LIKE '%${campoBusqueda}%'\n` : '';
        objQuery.condiciones += tipoBeneficiario ? `AND cxp_movimientos.tipo_beneficiario = ${tipoBeneficiario} \n`: '';
        objQuery.condiciones += codFormaPago != 'null' ? `AND cxp_movimientos.cod_forma_pago = ${codFormaPago} \n `: '';
        objQuery.condiciones += `AND cxp_movimientos.est_documento = 'A' \n`;
        objQuery.condiciones += fecDesde && fecHasta ? `AND DATE(cxp_movimientos.fec_vencimiento) BETWEEN '${fecDesde}' AND '${fecHasta}' \n ` : '';
        objQuery.condiciones += `AND (cxp_movimientos.est_pago_documento != 'T' OR cxp_movimientos.est_pago_documento is NULL) \n`;
        objQuery.condiciones += `AND cxp_movimientos.cod_tipo_comprobante != 4 \n`;

        switch(tipoOrdenamiento){
            case 'OB':
                if(Number(tipoBeneficiario) == COD_TIPO_PERSONA_PROVEEDOR){
                    orderByGeneral = `IF(persona_proveedor.nombre_comercial = "", IF(persona_proveedor.razon_social = "", 
                        CONCAT(persona_proveedor.nombres," ",persona_proveedor.apellidos),persona_proveedor.razon_social
                        ), persona_proveedor.nombre_comercial),cxp_movimientos.cod_tipo_comprobante,cxp_movimientos.serie1_mov,cxp_movimientos.serie2_mov,cxp_movimientos.num_movimiento`;
                }else if(Number(tipoBeneficiario) == COD_TIPO_PERSONA_EMPLEADO){
                    orderByGeneral = `IF(persona_empleado.nombre_comercial = "", IF(persona_empleado.razon_social = "", 
                        CONCAT(persona_empleado.nombres," ",persona_empleado.apellidos), persona_empleado.razon_social),
                        persona_empleado.nombre_comercial),cxp_movimientos.cod_tipo_comprobante,cxp_movimientos.serie1_mov,
                        cxp_movimientos.serie2_mov,cxp_movimientos.num_movimiento`;
                }else{
                    orderByGeneral = `IF(persona_proveedor.nombre_comercial = "", IF(persona_proveedor.razon_social = "", 
                        CONCAT(persona_proveedor.nombres," ",persona_proveedor.apellidos), persona_proveedor.razon_social),
                        persona_proveedor.nombre_comercial),IF(persona_empleado.nombre_comercial = "", IF(persona_empleado.razon_social = "", 
                        CONCAT(persona_empleado.nombres," ",persona_empleado.apellidos), persona_empleado.razon_social),
                        persona_empleado.nombre_comercial),cxp_movimientos.cod_tipo_comprobante,
                        cxp_movimientos.serie1_mov,cxp_movimientos.serie2_mov,cxp_movimientos.num_movimiento`;
                }
                break;
            case 'OFD':
                orderByGeneral = `cxp_movimientos.fec_documento,cxp_movimientos.cod_tipo_comprobante,cxp_movimientos.serie1_mov,cxp_movimientos.serie2_mov,cxp_movimientos.num_movimiento`;
                break;
            case 'OFV':
                orderByGeneral = `cxp_cuota_mov.fec_vencimiento,cxp_movimientos.cod_tipo_comprobante,cxp_movimientos.serie1_mov,cxp_movimientos.serie2_mov,cxp_movimientos.num_movimiento`;
                break;
        }
        if (esListado) {
            objQuery.condiciones += `ORDER BY ${ orderByGeneral } ${ order }\n`;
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