import { CxpMovimientosModel } from '../../../entities/cxpMovimientosModel';
import { ConCuentaRetencionEnum, ConTipoComprobanteEnum, ConTipoImpuestoEnum } from '../../../enum/atsEnum';
import { NO_ACTUALIZA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { AneImpAtsComprasGetAllInterface, AneImpAtsComprasUpdateProcesoInterface, AneImpAtsQueryInterface } from '../../../interfaces/financiero/anexos-impuestos/ats.interface';
import AneImpAtsRepository from './repository';

export default class AneImpAtsComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error('Method not implemented.');
    }

    async getAllCompras(
        cnx: CnxInterface, 
        objFiltros: any,
        objPaginacion: PaginacionInterface
    ) {
        try {
            
            const aneImpAtsRepository = new AneImpAtsRepository();

            let condiciones = this.builCondicionesGetAllCompras(
                objFiltros,
                objPaginacion,
                true
            );
    
            const datosListado = await aneImpAtsRepository.getAllCompras(cnx.cnxProceso, condiciones);

            condiciones = this.builCondicionesGetAllCompras(
                objFiltros,
                objPaginacion,
                false
            );

            const [datosTotalCompras] = await aneImpAtsRepository.getAllCountCompras(cnx.cnxConsulta, condiciones);
            const [datosMontoIvaCompras] = await aneImpAtsRepository.getSumMontoIvaCompras(cnx.cnxConsulta, condiciones);

            const [datosTotalNotasCredito] = await aneImpAtsRepository.getAllCountNotasCredCompras(cnx.cnxConsulta, condiciones);
            
            await aneImpAtsRepository.getRowNumber(cnx.cnxConsulta);
            const datosRetencionesIvaFte = await aneImpAtsRepository.getRetencionesIvaFte(cnx.cnxConsulta, condiciones);

            return {
                registros                       : datosListado,
                totalRegistrosCompras           : Number(datosTotalCompras.cantCompras),
                totalBaseImponibleCompras       : Number(datosTotalCompras.totalBaseImponible),
                totalBaseNoGrabaIvaCompras      : Number(datosTotalCompras.totalBaseNoGrabaIva),
                totalMontoIvaCompras            : Number(datosMontoIvaCompras.totalMontoIva),

                totalRegistrosNotasCredito      : Number(datosTotalNotasCredito.cantNotasCredito),
                totalBaseImponibleNotasCredito  : Number(datosTotalNotasCredito.totalBaseImponibleNotasCredito),
                totalBaseNoGrabaIvaNotasCredito : Number(datosTotalNotasCredito.totalBaseNoGrabaIvaNotasCredito),
                totalMontoIvaNotasCredito       : Number(datosTotalNotasCredito.totalMontoIvaNotasCredito),

                retenciones                     : datosRetencionesIvaFte
            }

        } catch (error) {
            throw error;
        }
    }

    private builCondicionesGetAllCompras(
        objFiltros: AneImpAtsComprasGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {

        let objQuery: AneImpAtsQueryInterface = {
            relacionesTabla: '',
            condiciones: ''
        };

        const {
            codEmpresa,
            campoBusqueda,
            fecDesde,
            fecHasta
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        objQuery.relacionesTabla = `INNER JOIN sri_tipo_comprobante ON cxp_movimientos.cod_empresa = sri_tipo_comprobante.cod_empresa
        AND cxp_movimientos.cod_tipo_comprobante = sri_tipo_comprobante.cod_tipo_comprobante
        AND sri_tipo_comprobante.cod_tipo_comprobante != ${ConTipoComprobanteEnum.Memo}\n`;

        objQuery.relacionesTabla += `INNER JOIN view_persona_proveedor ON cxp_movimientos.cod_empresa = view_persona_proveedor.cod_empresa
        AND cxp_movimientos.cod_proveedor = view_persona_proveedor.cod_proveedor\n`;

        objQuery.relacionesTabla += `INNER JOIN sri_tipo_sustento ON cxp_movimientos.cod_empresa = sri_tipo_sustento.cod_empresa
        AND cxp_movimientos.cod_tipo_sustento = sri_tipo_sustento.cod_tipo_sustento\n`;

        objQuery.relacionesTabla += `LEFT JOIN cxp_imp_movimientos AS movimiento_iva ON cxp_movimientos.cod_empresa = movimiento_iva.cod_empresa
        AND cxp_movimientos.cod_movimiento = movimiento_iva.cod_movimiento
        AND movimiento_iva.cod_tipo_impuesto = ${ConTipoImpuestoEnum.Iva}\n`;

        objQuery.relacionesTabla += `LEFT JOIN cxp_imp_movimientos AS movimientos_ice ON cxp_movimientos.cod_empresa = movimientos_ice.cod_empresa
        AND cxp_movimientos.cod_movimiento = movimientos_ice.cod_movimiento
        AND movimiento_iva.cod_tipo_impuesto = ${ConTipoImpuestoEnum.Ice}\n`;

        objQuery.relacionesTabla += `LEFT JOIN cxp_ret_movimientos ret_bienes ON cxp_movimientos.cod_empresa = ret_bienes.cod_empresa
        AND cxp_movimientos.cod_movimiento = ret_bienes.cod_movimiento
        AND ret_bienes.cod_retencion = ${ConCuentaRetencionEnum.RetencionIva30}\n`;

        objQuery.relacionesTabla += `LEFT JOIN cxp_ret_movimientos ret_servicios ON cxp_movimientos.cod_empresa = ret_servicios.cod_empresa
        AND cxp_movimientos.cod_movimiento = ret_servicios.cod_movimiento
        AND ret_servicios.cod_retencion = ${ConCuentaRetencionEnum.RetencionIva70}\n`;

        objQuery.relacionesTabla += `LEFT JOIN cxp_ret_movimientos ret_serv_cien ON cxp_movimientos.cod_empresa = ret_serv_cien.cod_empresa
        AND cxp_movimientos.cod_movimiento = ret_serv_cien.cod_movimiento
        AND ret_serv_cien.cod_retencion = ${ConCuentaRetencionEnum.RetencionIva100}\n`;     

        objQuery.relacionesTabla += `LEFT JOIN cxp_ret_movimientos ON cxp_movimientos.cod_empresa = cxp_ret_movimientos.cod_empresa
        AND cxp_movimientos.cod_movimiento = cxp_ret_movimientos.cod_movimiento
        AND cxp_ret_movimientos.cod_sec_retencion = 1\n`;

        objQuery.relacionesTabla += `LEFT JOIN sri_cuenta_retencion ON cxp_movimientos.cod_empresa = sri_cuenta_retencion.cod_empresa
            AND cxp_ret_movimientos.cod_retencion = sri_cuenta_retencion.cod_retencion`;

        objQuery.condiciones = `WHERE cxp_movimientos.cod_empresa = ${codEmpresa}\n`;
        objQuery.condiciones += campoBusqueda 
            ? `AND(view_persona_proveedor.num_identificacion = '${campoBusqueda}' OR cxp_movimientos.num_movimiento LIKE '%${campoBusqueda}%')\n`
            : '';
        
        objQuery.condiciones += fecDesde ? `AND DATE(cxp_movimientos.fec_documento) BETWEEN '${fecDesde}' AND '${fecHasta}'\n` : '';
        objQuery.condiciones += `AND cxp_movimientos.est_documento = 'A'`;

        if(esListado) {
            objQuery.condiciones += orderBy ? `ORDER BY ${orderBy} ${order}\n`: '';
            objQuery.condiciones += limit > 0 ? `LIMIT ${limit} OFFSET ${offset}`: '';
        }

        return objQuery;
    }

    getByCodCompras(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number
    ) {
        return new AneImpAtsRepository().getByCodCompras(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento
        );
    }

    async getAllVentas(
        cnx: CnxInterface, 
        objFiltros: any,
        objPaginacion: PaginacionInterface
    ) {
        try {
            
            const aneImpAtsRepository = new AneImpAtsRepository();

            let condiciones = this.builCondicionesGetAllVentas(
                objFiltros,
                objPaginacion,
                true
            );
    
            const datosListado = await aneImpAtsRepository.getAllVentas(cnx.cnxProceso, condiciones);

            condiciones = this.builCondicionesGetAllVentas(
                objFiltros,
                objPaginacion,
                false
            );

            const [datosTotalVentas] = await aneImpAtsRepository.getAllCountVentas(cnx.cnxConsulta, condiciones);

            return {
                registros                       : datosListado,
                totalRegistrosVentas            : Number(datosTotalVentas.cantVentas),
                totalBaseImponibleVentas        : Number(datosTotalVentas.totalBaseImponible),
                totalBaseGrabaIvaVentas         : Number(datosTotalVentas.totalBaseNoGrabaIva),
                totalMontoIvaVentas             : Number(datosTotalVentas.totalMontoIva)
            };   

        } catch (error) {
            throw error;
        }
    }

    private builCondicionesGetAllVentas(
        objFiltros: AneImpAtsComprasGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {

        const {
            codEmpresa,
            campoBusqueda,
            fecDesde,
            fecHasta
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE vts_cab_factura.cod_empresa = ${codEmpresa}\n`;
        condiciones += campoBusqueda ? `AND persona.num_identificacion = '${campoBusqueda}'\n`: '';
        condiciones += fecDesde ? `AND DATE(vts_cab_factura.fec_emision) BETWEEN '${fecDesde}' AND '${fecHasta}'` : '';
        condiciones += `AND vts_cab_factura.est_factura != 'AN'\n`;
        condiciones += `AND vts_cab_factura.tipo_factura != 'DEV' \n`;

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${orderBy} ${order}\n`: '';
            condiciones += limit > 0 ? `LIMIT ${limit} OFFSET ${offset}`: '';
        }

        return condiciones;
    }

    getAllRetenciones(
        cnx: CnxInterface,
        objFiltros: AneImpAtsComprasGetAllInterface
    ){
        const {
            codEmpresa,
            campoBusqueda,
            fecDesde,
            fecHasta
        } = objFiltros;

        let condiciones = `WHERE cxc_cab_deposito.cod_empresa = ${ codEmpresa }\n`;
        condiciones += campoBusqueda ? `AND(view_persona_proveedor.num_identificacion = '${campoBusqueda}'\n` : '';
        condiciones += fecDesde ? `AND DATE(cxc_cab_deposito.fec_deposito) BETWEEN '${fecDesde}' AND '${fecHasta}'` : '';
        condiciones += `AND cxc_cab_deposito.est_confirmacion != 'AN'`;

        return new AneImpAtsRepository().getAllRetenciones(cnx.cnxConsulta, condiciones);
    }

    getAllAnulaciones(
        cnx: CnxInterface,
        objFiltros: AneImpAtsComprasGetAllInterface
    ){
        const {
            codEmpresa,
            campoBusqueda,
            fecDesde,
            fecHasta
        } = objFiltros;

        let condiciones = `WHERE cxp_movimientos.cod_empresa = ${ codEmpresa }\n`;
        condiciones += campoBusqueda ? `AND persona.num_identificacion = '${campoBusqueda}'\n` : '';

        condiciones += fecDesde ? `AND DATE(cxp_movimientos.fec_documento) BETWEEN '${fecDesde}' AND '${fecHasta}'` : '';
        condiciones += `AND cxp_movimientos.est_documento = 'I'`;

        return new AneImpAtsRepository().getAllAnulaciones(cnx.cnxConsulta, condiciones);
    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error('Method not implemented.');
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error('Method not implemented.');
    }

    async updateCompras(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number,
        payload: AneImpAtsComprasUpdateProcesoInterface
    ) {
        try {
            const cxpMovimientosModel              = payload as unknown as CxpMovimientosModel;
            cxpMovimientosModel.fecActualiza       = new Date();
            cxpMovimientosModel.codUsuarioAct      = global.usuarioSistema.codUsuario;

            const respActualizar = await new AneImpAtsRepository().updateCompras(
                cnx.cnxProceso,
                codEmpresa,
                codMovimiento,
                cxpMovimientosModel
            );

            if(respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('compra'))

            return codMovimiento;
        } catch (error) {
            throw error;
        }
    }

    delete(cnx: CnxInterface, codEmpresa: number, cod: string | number) {
        throw new Error('Method not implemented.');
    }
    
}