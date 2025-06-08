import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { CxpPagoProveedorGetAllInterface, CxpPagoProveedorQueryInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpPagoProveedor.interface';
import CxpPagoProveedorRepository from './repository';
import { 
    COD_TIPO_PERSONA_EMPLEADO,
    COD_TIPO_PERSONA_PROVEEDOR,
    CXP_COD_FORMA_PAGO_CHEQUE, 
    CXP_COD_FORMA_PAGO_CREDITO, 
    CXP_COD_FORMA_PAGO_TRANSF_BANCARIAS, 
    SRI_COD_TIPO_COMPROBANTE_N_C, 
    TIPO_BENEFICIARIO_EMPLEADO, 
    TIPO_BENEFICIARIO_PROVEEDOR 
} from '../../../globals/configuracion/environment';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';

export default class CxpPagoProveedorComponent implements ComponentInterface {
    
    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error('Method not implemented.');
    }

    async getAllAvanzado(
        cnx: CnxInterface,
        objFiltros: any,
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cxpPagoProveedorRepository = new CxpPagoProveedorRepository();

            let condiciones = await this.buildCondicionesGetAllAvanzado(
                cnx,
                objFiltros,
                objPaginacion,
                true
            );

            let datosListado = await cxpPagoProveedorRepository.getAllAvanzado(cnx.cnxConsulta, condiciones);

            condiciones = await this.buildCondicionesGetAllAvanzado(
                cnx,
                objFiltros,
                objPaginacion,
                false
            );

            const [ datosTotalRegistros ] = await cxpPagoProveedorRepository.getAllAvanzadoCount(cnx.cnxConsulta, condiciones);

            datosListado = datosListado.map(({ 
                tipoBeneficiario, 
                codProveedor = null,
                nomProveedor = null,
                codCuentaProveedor = null,
                codBeneficEmp = null,
                nomEmpleado = null,
                codCuentaEmpleado = null,
                ...otrasProp 
            }) => {
                let codBeneficiario: number | null = null,
                    nomBeneficiario: string | null = null,
                    codCuentaBeneficiario : string | null = null;

                switch (tipoBeneficiario) {
                    case COD_TIPO_PERSONA_PROVEEDOR:
                        codBeneficiario       = codProveedor;
                        nomBeneficiario       = nomProveedor;
                        codCuentaBeneficiario = codCuentaProveedor;
                        break;
                    case COD_TIPO_PERSONA_EMPLEADO:
                        codBeneficiario       = codBeneficEmp;
                        nomBeneficiario       = nomEmpleado
                        codCuentaBeneficiario = codCuentaEmpleado;
                        break;
                }

                return {
                    ...otrasProp,
                    tipoBeneficiario,
                    codBeneficiario,
                    nomBeneficiario,
                    codCuentaBeneficiario
                };
            });

            return {
                registros     :datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;
        }
    }

    private async buildCondicionesGetAllAvanzado(
        cnx: CnxInterface,
        objFiltros: CxpPagoProveedorGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        let objQuery: CxpPagoProveedorQueryInterface = {
            camposSelect   : '',
            relacionesTabla: '',
            condiciones    : ''
        };

        const {
            codEmpresa,
            numMovimiento,
            tipoBeneficiario,
            codProveedor,
            codEmpleado,
            tipoFecha,
            fecDesde,
            fecHasta
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        objQuery.relacionesTabla = `INNER JOIN sri_tipo_comprobante sri_tipo_comp ON cxp_mov.cod_empresa = sri_tipo_comp.cod_empresa
            AND cxp_mov.cod_tipo_comprobante = sri_tipo_comp.cod_tipo_comprobante\n`;

        objQuery.relacionesTabla += `INNER JOIN cxp_cuota_movimiento cxp_cuota_mov ON cxp_mov.cod_empresa = cxp_cuota_mov.cod_empresa 
            AND cxp_mov.cod_movimiento = cxp_cuota_mov.cod_movimiento 
            AND (cxp_cuota_mov.tipo_cuota IS NULL OR cxp_cuota_mov.tipo_cuota != 'R')
            AND (cxp_cuota_mov.est_pago_cuota IS NULL OR cxp_cuota_mov.est_pago_cuota != 'T')\n`;

        objQuery.condiciones = `WHERE cxp_mov.cod_empresa = ${ codEmpresa }\n`;

        objQuery.condiciones += `AND cxp_mov.cod_forma_pago IN (
            ${ CXP_COD_FORMA_PAGO_CHEQUE }, 
            ${ CXP_COD_FORMA_PAGO_CREDITO },
            ${ CXP_COD_FORMA_PAGO_TRANSF_BANCARIAS }
        )\n`;
        
        objQuery.condiciones += `AND cxp_mov.cod_tipo_comprobante != ${ SRI_COD_TIPO_COMPROBANTE_N_C }\n`;

        objQuery.condiciones += `AND cxp_cuota_mov.est_cuota = 'A'\n`;

        objQuery.condiciones += `AND IF(IFNULL(cxp_mov.nivel_aprobacion, '') = '01', cxp_mov.est_aprobacion = 'A', cxp_mov.est_documento = 'A')\n`;

        objQuery.condiciones += numMovimiento 
            ? `AND CONCAT(cxp_mov.serie1_mov, '-', cxp_mov.serie2_mov, '-', cxp_mov.num_movimiento) LIKE '%${ numMovimiento }%'\n` 
            : '';

        const { valParametro: prmCodCtaMemo } = await new SegEmpresaParametroControllerLib().getParametrosByCodParametro(
            cnx,
            codEmpresa,
            'cod_cuenta_memo'
        );
        
        switch (tipoBeneficiario) {
            case TIPO_BENEFICIARIO_PROVEEDOR:
                objQuery.camposSelect += `${ this.getQueryPorBeneficiario('selectProveedor') }`;

                objQuery.relacionesTabla += this.getQueryPorBeneficiario('innerProveedor');

                objQuery.condiciones += (codProveedor !== 'null')
                    ? `AND cxp_mov.tipo_beneficiario = ${ COD_TIPO_PERSONA_PROVEEDOR } 
                        AND cxp_mov.cod_proveedor = ${ codProveedor }\n`
                    : `AND cxp_mov.tipo_beneficiario = ${ COD_TIPO_PERSONA_PROVEEDOR }\n`; 
                
                break;
            case TIPO_BENEFICIARIO_EMPLEADO:
                objQuery.camposSelect += `${ this.getQueryPorBeneficiario('selectEmpleado', prmCodCtaMemo) }`;
            
                objQuery.relacionesTabla += this.getQueryPorBeneficiario('innerEmpleado');

                objQuery.condiciones += (codEmpleado !== 'null')
                    ? `AND cxp_mov.tipo_beneficiario = ${ COD_TIPO_PERSONA_EMPLEADO } 
                        AND cxp_mov.cod_beneficiario = ${ codEmpleado }\n`
                    : `AND cxp_mov.tipo_beneficiario = ${ COD_TIPO_PERSONA_EMPLEADO }\n`; 

                break;
            default:
                objQuery.camposSelect += `${ this.getQueryPorBeneficiario('selectProveedor') },\n`;
                objQuery.camposSelect += this.getQueryPorBeneficiario('selectEmpleado', prmCodCtaMemo);
                
                objQuery.relacionesTabla += `${ this.getQueryPorBeneficiario('innerProveedor') }\n`;
                objQuery.relacionesTabla += this.getQueryPorBeneficiario('innerEmpleado');

                break;
        }        
        
        switch (tipoFecha) {
            case 'D':
                objQuery.condiciones += `AND DATE(cxp_mov.fec_documento) BETWEEN '${ fecDesde }' AND '${ fecHasta }'\n`;
                break;
            case 'I':
                objQuery.condiciones += `AND DATE(cxp_mov.fec_ingreso) BETWEEN '${ fecDesde }' AND '${ fecHasta }'\n`;
                break;
            case 'V':
                objQuery.condiciones += `AND DATE(cxp_mov.fec_vencimiento) BETWEEN '${ fecDesde }' AND '${ fecHasta }'\n`;
                break;
        }

        if (esListado) {
            objQuery.condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            objQuery.condiciones += limit > 0 ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }
          
        return objQuery;
    }

    private getQueryPorBeneficiario(nomScript: string, codCuenta?: number) {
        let objQuery = {
            selectProveedor: `cxp_mov.cod_proveedor AS codProveedor,
                IF(persona_prov.razon_social = '', 
                CONCAT(persona_prov.nombres, ' ', persona_prov.apellidos),
                persona_prov.razon_social 
            ) AS nomProveedor,
            cxp_prov.cod_cuenta AS codCuentaProveedor`,
            innerProveedor: `LEFT JOIN cxp_proveedores cxp_prov ON cxp_mov.cod_empresa = cxp_prov.cod_empresa
                AND cxp_mov.cod_proveedor = cxp_prov.cod_proveedor
            LEFT JOIN persona persona_prov ON cxp_prov.cod_persona = persona_prov.cod_persona`,
            selectEmpleado: `cxp_mov.cod_beneficiario AS codBeneficEmp,
                CONCAT(persona_emp.nombres, ' ', persona_emp.apellidos) AS nomEmpleado,
                CONVERT(${ codCuenta }, DECIMAL) AS codCuentaEmpleado`,
            innerEmpleado: `LEFT JOIN rol_empleado rol_emp ON cxp_mov.cod_empresa = rol_emp.cod_empresa
                AND cxp_mov.cod_beneficiario = rol_emp.cod_empleado
            LEFT JOIN persona persona_emp ON rol_emp.cod_persona = persona_emp.cod_persona`
        };

        return objQuery[nomScript];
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