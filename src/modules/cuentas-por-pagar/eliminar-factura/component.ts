import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { CxpEliminarFacturaGetAllInterface } from "../../../interfaces/financiero/cuentas-por-pagar/cxpEliminarFactura.interface";
import CxpEliminarFacturaRepository from './repository';

export default class CxpEliminarFacturaComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cxpEliminarFacturaRepository = new CxpEliminarFacturaRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cxpEliminarFacturaRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cxpEliminarFacturaRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: CxpEliminarFacturaGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            codProveedor,
            codTipoComprobante,
            fecDesde,
            fecHasta,
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE mov.cod_empresa = ${ codEmpresa }\n`;
        condiciones += campoBusqueda
            ? `AND (mov.cod_movimiento  like '%${campoBusqueda}%' OR
                mov.concepto  like '%${campoBusqueda}%' OR
                mov.fec_documento like '%${campoBusqueda}%')\n`
            : ''; 
        condiciones += (codTipoComprobante !== 'null') ? `AND mov.cod_tipo_comprobante = ${ codTipoComprobante }\n` : ''; 
        condiciones += `AND mov.est_documento != 'I' \n` ;
        condiciones += `AND (mov.cod_cab_transaccion != 0 OR mov.cod_cab_transaccion IS null) \n` ;
        condiciones += codProveedor ? `AND mov.cod_proveedor = ${ codProveedor }\n` : ''; 
        condiciones += fecDesde && fecHasta ? `AND DATE(mov.fec_documento) BETWEEN '${fecDesde}' AND '${fecHasta}'\n` : ''; 

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodMovimiento(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number
    ) {
        return new CxpEliminarFacturaRepository().getByCodMovimiento(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento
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