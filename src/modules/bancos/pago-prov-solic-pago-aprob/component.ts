import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import CajBankPagoProvSolicPagoAprobRepository from './repository';
import { 
    COD_TIPO_PERSONA_EMPLEADO,
    COD_TIPO_PERSONA_PROVEEDOR,
    TIPO_BENEFICIARIO_EMPLEADO,
    TIPO_BENEFICIARIO_PROVEEDOR,
} from '../../../globals/configuracion/environment';
import { 
    BanPagoProvSolicPagoAprobGetAllInterface, 
    BanPagoProvSolicPagoAprobQueryInterface 
} from '../../../interfaces/financiero/bancos/banPagoProvSolicPagoAprob.interface';

export default class CajBankPagoProvSolicPagoAprobComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface,
        objFiltros: any,
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cajBankPagoProvSolicPagoAprobRepository = new CajBankPagoProvSolicPagoAprobRepository();

            let condiciones = this.buildCondicionesGetAllAvanzado(
                objFiltros,
                objPaginacion,
                true
            );
            
            let datosListado = await cajBankPagoProvSolicPagoAprobRepository.getAllAvanzado(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAllAvanzado(
                objFiltros,
                objPaginacion,
                false
            );
            
            const [ datosTotalRegistros ] = await cajBankPagoProvSolicPagoAprobRepository.getAllAvanzadoCount(cnx.cnxConsulta, condiciones);

            return {
                registros     :datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAllAvanzado(
        objFiltros: BanPagoProvSolicPagoAprobGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        let objQuery: BanPagoProvSolicPagoAprobQueryInterface = {
            camposSelect   : '',
            relacionesTabla: '',
            condiciones    : ''
        };
        const {
            codEmpresa,
            numMovimiento,
            tipoBeneficiario,
            codBeneficiario,
            fecDesde,
            fecHasta,
            tipoFecha,
            tipoOrden
        } = objFiltros;

        const {
            limit,
            offset
        } = objPaginacion;
        
        objQuery.condiciones += `WHERE mov.cod_empresa = ${codEmpresa} \n `
        switch(tipoBeneficiario){
            case TIPO_BENEFICIARIO_PROVEEDOR:
                objQuery.camposSelect += `IF(
                    proveedor.nombre_comercial = '' 
                    OR proveedor.nombre_comercial IS NULL,
                    IF(
                        proveedor.razon_social = '' 
                       OR proveedor.razon_social IS NULL,
                       CONCAT(proveedor.nombres,' ',proveedor.apellidos),
                       proveedor.razon_social
                     ),
                     proveedor.nombre_comercial
                ) as beneficiario`
                objQuery.relacionesTabla = `LEFT JOIN cxp_proveedores ON cxp_proveedores.cod_empresa = mov.cod_empresa 
                        AND cxp_proveedores.cod_proveedor = mov.cod_proveedor
                    LEFT JOIN persona proveedor ON proveedor.cod_persona = cxp_proveedores.cod_persona`
                objQuery.condiciones += codBeneficiario != 'null' ? `AND mov.cod_proveedor = ${codBeneficiario} \n ` : ''
                break
            case TIPO_BENEFICIARIO_EMPLEADO:
                objQuery.camposSelect += ` IF(
                    CONCAT(empleado.nombres,' ',empleado.apellidos) = '' 
                    OR CONCAT(empleado.nombres,' ',empleado.apellidos) IS NULL,
                    IF(
                        empleado.nombre_comercial = '' 
                        OR empleado.nombre_comercial IS NULL,
                        empleado.razon_social,
                        empleado.nombre_comercial
                    ),
                    CONCAT(empleado.nombres,' ',empleado.apellidos)
                ) as beneficiario`
                objQuery.relacionesTabla = `LEFT JOIN rol_empleado  ON rol_empleado.cod_empresa = mov.cod_empresa 
                        AND rol_empleado.cod_empleado = mov.cod_beneficiario
                    LEFT JOIN persona empleado ON empleado.cod_persona = rol_empleado.cod_persona `
                objQuery.condiciones += codBeneficiario != 'null' ? ` AND mov.cod_beneficiario = ${codBeneficiario} \n ` : ''
                break
        }
        
        objQuery.condiciones += numMovimiento ? `AND mov.num_movimiento LIKE '%${numMovimiento}%'\n` : ''
        objQuery.condiciones += `AND mov.tipo_beneficiario = ${tipoBeneficiario == TIPO_BENEFICIARIO_PROVEEDOR ? COD_TIPO_PERSONA_PROVEEDOR : COD_TIPO_PERSONA_EMPLEADO} \n`
        objQuery.condiciones += `AND mov.est_documento = 'A' \n`
        objQuery.condiciones += `AND mov.est_aprobacion ='A' \n`
        if(tipoFecha == 'FI')
            objQuery.condiciones += fecDesde && fecHasta ? `AND DATE(mov.fec_ingreso) BETWEEN '${fecDesde}' AND '${fecHasta}' \n ` : ''
        else
            objQuery.condiciones += fecDesde && fecHasta ? `AND DATE(mov.fec_aprobacion) BETWEEN '${fecDesde}' AND '${fecHasta}' \n ` : ''
        
        if (esListado) {
            switch(tipoOrden){
                case 'OB':
                    if(tipoBeneficiario == TIPO_BENEFICIARIO_PROVEEDOR || tipoBeneficiario == ''){
                        objQuery.condiciones += `ORDER BY IF(proveedor.nombre_comercial = "", IF(proveedor.razon_social = "", CONCAT(proveedor.nombres," ",
                        proveedor.apellidos), proveedor.razon_social), proveedor.nombre_comercial),mov.cod_tipo_comprobante,
                        mov.serie1_mov,mov.serie2_mov,mov.num_movimiento \n` ;
                    }else{
                        objQuery.condiciones += `ORDER BY IF(empleado.nombre_comercial = "", IF(empleado.razon_social = "", CONCAT(empleado.nombres," ",empleado.apellidos),
                        empleado.razon_social), empleado.nombre_comercial),mov.cod_tipo_comprobante,mov.serie1_mov,mov.serie2_mov,mov.num_movimiento \n` ;
                    }
                    break;
                case 'OFD':
                    objQuery.condiciones += `ORDER BY mov.fec_documento,mov.cod_tipo_comprobante,mov.serie1_mov,mov.serie2_mov,mov.num_movimiento \n` ;
                    break;
                case 'OFB':
                    objQuery.condiciones += `ORDER BY mov.fec_vencimiento,mov.cod_tipo_comprobante,mov.serie1_mov,mov.serie2_mov,mov.num_movimiento \n` ;
                    break;
                default:
                    objQuery.condiciones += `ORDER BY mov.fec_ingreso,mov.cod_tipo_comprobante,mov.serie1_mov,mov.serie2_mov,mov.num_movimiento  \n` ;
                    break;
            }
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