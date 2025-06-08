import { COD_TIPO_PERSONA_EMPLEADO, COD_TIPO_PERSONA_PROVEEDOR } from "../../../globals/configuracion/environment";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { 
    CxpAnulacionPagoCondicionesInterface, 
    CxpAnulacionPagoGetAllAnuladosInterface, 
    CxpAnulacionPagoGetAllInterface 
} from "../../../interfaces/financiero/cuentas-por-pagar/cxpAnulacionPago.interface";
import CxpAnularPagosRepository from './repository';

export default class CxpAnularPagosComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cxpAnularPagosRepository = new CxpAnularPagosRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cxpAnularPagosRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cxpAnularPagosRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: CxpAnulacionPagoGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            tipoBeneficiario,
            codBeneficiario,
            fecDesde,
            fecHasta,
            tipoFecha
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE cxp_abono_cuota.cod_empresa  = ${ codEmpresa }\n`;
        condiciones += `AND (cxp_abono_cuota.est_tipo_pago <> 'AN' OR 
            cxp_abono_cuota.est_tipo_pago is null OR 
            cxp_abono_cuota.est_tipo_pago = '')\n`;
        condiciones += `AND (not ISNULL(cxp_abono_cuota.cod_cab_transaccion)) \n`;
        condiciones += campoBusqueda ? `AND con_cab_transaccion.glosa LIKE '%${campoBusqueda}%' \n`: '';

        switch (tipoFecha){
            case 'FD':
                condiciones += fecDesde && fecHasta ? `AND DATE(cxp_movimientos.fec_documento) BETWEEN '${fecDesde}' AND '${fecHasta}' \n`: '';
                break;
            case 'FV':
                condiciones += fecDesde && fecHasta ? `AND DATE(cxp_movimientos.fec_vencimiento) BETWEEN '${fecDesde}' AND '${fecHasta}' \n`: '';
                break;
            case 'FC':
                condiciones += fecDesde && fecHasta ? `AND DATE(cxp_abono_cuota.fec_pago) BETWEEN '${fecDesde}' AND '${fecHasta}' \n`: '';
                 break;
        }

        switch (Number(tipoBeneficiario)){
            case COD_TIPO_PERSONA_PROVEEDOR:
                condiciones += codBeneficiario != 'null' ? `AND cxp_movimientos.cod_proveedor = ${codBeneficiario}\n`: '';
                condiciones += `AND cxp_movimientos.tipo_beneficiario =  ${tipoBeneficiario}\n`;
                break;
            case COD_TIPO_PERSONA_EMPLEADO:
                condiciones += codBeneficiario != 'null' ? `AND cxp_movimientos.cod_beneficiario = ${codBeneficiario}\n`: '';
                condiciones += `AND cxp_movimientos.tipo_beneficiario =  ${tipoBeneficiario}\n`;
                break;
        }
        condiciones += `GROUP BY con_cab_transaccion.sec_movimiento , con_cab_transaccion.cod_tipo_mov\n`;
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    async getAllPagosAnulados(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cxpAnularPagosRepository = new CxpAnularPagosRepository();

            let condiciones = this.buildCondicionesGetAllPagosAnulados(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cxpAnularPagosRepository.getAllPagosAnulados(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAllPagosAnulados(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cxpAnularPagosRepository.getAllPagosAnuladosCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAllPagosAnulados(
        objFiltros: CxpAnulacionPagoGetAllAnuladosInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            tipoBeneficiario,
            codBeneficiario,
            fecDesde,
            fecHasta,
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE cxp_anulacion_pago.cod_empresa  = ${ codEmpresa }\n`;

        condiciones += fecDesde && fecHasta ? `AND DATE(cxp_movimientos.fec_ingreso) BETWEEN '${fecDesde}' AND '${fecHasta}' \n`: '';

        switch (Number(tipoBeneficiario)){
            case COD_TIPO_PERSONA_PROVEEDOR:
                condiciones += codBeneficiario != 'null' ? `AND cxp_movimientos.cod_proveedor = ${codBeneficiario}\n`: '';
                condiciones += `AND cxp_movimientos.tipo_beneficiario =  ${tipoBeneficiario}\n`;
                break;
            case COD_TIPO_PERSONA_EMPLEADO:
                condiciones += codBeneficiario != 'null' ? `AND cxp_movimientos.cod_beneficiario = ${codBeneficiario}\n`: '';
                condiciones += `AND cxp_movimientos.tipo_beneficiario =  ${tipoBeneficiario}\n`;
                break;
        }

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    anularPago(
        cnx: CnxInterface,
        objCond:CxpAnulacionPagoCondicionesInterface
    ) {
        return new CxpAnularPagosRepository().anularPago(
            cnx.cnxProceso,
            objCond
        );
    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error("Method not implemented.");
    }
    
    update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number, 
        payload: any
    ) {
        throw new Error("Method not implemented.");
    }
    
    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error("Method not implemented.");
    }

}