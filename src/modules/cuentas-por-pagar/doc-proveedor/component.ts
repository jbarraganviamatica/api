import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { CxpDocProveedorGetAllInterface, CxpSaldoDocProveedorGetAllInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpDocProveedor.interface';
import CxpDocProveedorRepository from './repository';

export default class CxpDocProveedorComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cxpDocProveedorRepository = new CxpDocProveedorRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cxpDocProveedorRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cxpDocProveedorRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: CxpDocProveedorGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            tipoBeneficiario,
            codBeneficiario,
            codTipoComprobante,
            tipoFecha,
            fecDesde,
            fecHasta,
            estDocumento,
            codSucursal,
            codBodega,
            codFabrica,
            nomProducto,
            codCentroCosto,
            asientoContable,
            concepto
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE cxp_mov.cod_empresa = ${ codEmpresa }\n`;

        condiciones += campoBusqueda
            ? `AND (cxp_mov.cod_movimiento = '${ campoBusqueda }' OR
                CONCAT(cxp_mov.serie1_mov, '-', cxp_mov.serie2_mov, '-', cxp_mov.num_movimiento) LIKE '%${ campoBusqueda }%')\n`
            : ''; 
        condiciones += tipoBeneficiario ? `AND cxp_mov.tipo_beneficiario = ${ tipoBeneficiario }\n` : '';
        condiciones += (codBeneficiario !== 'null') ? `AND cxp_mov.cod_persona = ${ codBeneficiario }\n` : '';
        condiciones += (codTipoComprobante !== 'null') ? `AND cxp_mov.cod_tipo_comprobante = ${ codTipoComprobante }\n` : ''; 
        
        switch (tipoFecha) {
            case 'FI':
                condiciones += `AND DATE(cxp_mov.fec_ingreso) BETWEEN '${ fecDesde }' AND '${ fecHasta }'\n`;
                break;
            case 'FP':
                condiciones += `AND DATE(cxp_mov.fec_pago) BETWEEN '${ fecDesde }' AND '${ fecHasta }'\n`;
                break;
            case 'FD':
                condiciones += `AND DATE(cxp_mov.fec_documento) BETWEEN '${ fecDesde }' AND '${ fecHasta }'\n`;
                break;
            case 'FV':
                condiciones += `AND DATE(cxp_mov.fec_vencimiento) BETWEEN '${ fecDesde }' AND '${ fecHasta }'\n`;
                break;
        }

        condiciones += estDocumento ? `AND cxp_mov.est_documento = '${ estDocumento }'\n` : '';
        condiciones += (codSucursal != 'null') ? `AND cxp_mov.cod_sucursal = ${ codSucursal }\n` : '';
        condiciones += (codBodega != 'null') ? `AND inv_cab_mov.cod_bodega = ${ codBodega }\n` : '';
        condiciones += codFabrica ? `AND UPPER(inv_producto.cod_fabrica) = UPPER('${ codFabrica }')\n` : '';
        condiciones += nomProducto ? `AND UPPER(inv_producto.nom_producto) LIKE UPPER('%${ nomProducto }%')\n` : '';
        
        condiciones += (codCentroCosto !== 'null') 
            ? `AND EXISTS (SELECT cod_movimiento 
                FROM 
                    cxp_provicion_movimientos cxp_prov_mov 
                WHERE 
                    cxp_prov_mov.cod_empresa = ${ codEmpresa }
                AND cxp_prov_mov.cod_movimiento =  cxp_mov.cod_movimiento
                AND cxp_prov_mov.cod_centro_costo = ${ codCentroCosto }
            )\n`
            : '';
        
        condiciones += asientoContable ? `AND cxp_mov.cod_cab_transaccion LIKE '%${ asientoContable }%'\n` : '';
        condiciones += concepto ? `AND UPPER(cxp_mov.concepto) LIKE UPPER('%${ concepto }%')\n` : '';

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    async getAllSaldo(
        cnx: CnxInterface, 
        objFiltros: CxpSaldoDocProveedorGetAllInterface, 
        paginacion: PaginacionInterface
    ) {
        try {

            const condiciones = objFiltros;
            condiciones.limit = paginacion.limit;
            condiciones.offset = paginacion.offset;

            const datosListado = await new CxpDocProveedorRepository().getAllSaldo(cnx.cnxProceso, condiciones);

            let filtros = `where cod_empresa = ${condiciones.codEmpresa} \n`;
            if(condiciones.estadoPagoDocumento == 'T')
                filtros += `AND valor_saldo = 0 \n`;
            else
                filtros += `AND valor_saldo > 0 \n`;
            
            const [ datosTotalRegistros ] = await  new CxpDocProveedorRepository().getAllCountSaldo(cnx.cnxProceso, filtros);
            
            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    getByCodMovimiento(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number
    ) {
        return new CxpDocProveedorRepository().getByCodMovimiento(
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