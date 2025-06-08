import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CxpModificarRetencionRepository from './repository';
import { CxpModificarRetencionGetAllInterface } from "../../../interfaces/financiero/cuentas-por-pagar/cxpModificarRetencion.interface";
import { SRI_COD_TIPO_COMPROBANTE_DIV, SRI_COD_TIPO_COMPROBANTE_N_C } from "../../../globals/configuracion/environment";

export default class CxpModificarRetencionComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cxpModificarRetencionRepository = new CxpModificarRetencionRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cxpModificarRetencionRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cxpModificarRetencionRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: CxpModificarRetencionGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            codTipoComprobante,
            codTipoImpuesto,
            fecDesde,
            fecHasta
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE mov.cod_empresa = ${ codEmpresa }\n`;
        condiciones += codTipoImpuesto != 'null' ? `AND sri_tipo.cod_tipo_retencion = ${codTipoImpuesto} \n` : '';
        condiciones += fecDesde && fecHasta  ? `AND DATE(mov.fec_documento) BETWEEN '${fecDesde}' AND '${fecHasta}' \n` : '';
        condiciones += `AND mov.est_documento = 'A'\n`;
        condiciones += `AND !ISNULL(ret_mov.cod_movimiento)\n`;
        if(codTipoComprobante){
            switch(codTipoComprobante){
                case 'TNC':
                    condiciones += `AND mov.cod_tipo_comprobante != ${SRI_COD_TIPO_COMPROBANTE_N_C}\n`;
                    break;
                case 'TEND':
                    condiciones += `AND mov.cod_tipo_comprobante IN (${SRI_COD_TIPO_COMPROBANTE_N_C}, ${SRI_COD_TIPO_COMPROBANTE_DIV})\n`;
                    break;
                default:
                    condiciones += `AND mov.cod_tipo_comprobante = ${codTipoComprobante}\n`;
                    break;
            }
        }
        condiciones += `AND (mov.cod_cab_transaccion != 0 OR mov.cod_cab_transaccion IS null)\n`;
        condiciones += campoBusqueda ? `AND (mov.cod_movimiento  like '%${campoBusqueda}%' OR 
                mov.num_movimiento  like '%${campoBusqueda}%' OR
                mov.concepto  like '%${campoBusqueda}%' OR
                mov.fec_documento like '%${campoBusqueda}%')\n` : '';
        condiciones += `GROUP by mov.cod_movimiento \n`;
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodMovimientoAndCodSecRetencion(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number,
        codSecRetencion: number,
    ) {
        return new CxpModificarRetencionRepository().getByCodMovimientoAndCodSecRetencion(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento,
            codSecRetencion
        );
    }

    getByCodMovimientoAndNroSerieRetencion(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number,
        nroSerieRetencion: string,
    ) {
        return new CxpModificarRetencionRepository().getByCodMovimientoAndNroSerieRetencion(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento,
            nroSerieRetencion
        );
    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error("Method not implemented.");
    }
    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error("Method not implemented.");
    }
    delete(cnx: CnxInterface, codEmpresa: number, cod: string | number) {
        throw new Error("Method not implemented.");
    }
    
}