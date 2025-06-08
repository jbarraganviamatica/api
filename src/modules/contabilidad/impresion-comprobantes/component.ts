import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { ConImpresionComprobanteGetAllInterface } from "../../../interfaces/financiero/contabilidad/conImpresionComprobante.interface";
import ConImpComprobanteRepository from "./repository";

export default class ConImpComprobanteComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const conImpComprobanteRepository = new ConImpComprobanteRepository();

            let condiciones = this.buildCondicionesGetAll(
            objFiltros,
            objPaginacion,
            true
            );
            const datosListado = await conImpComprobanteRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await conImpComprobanteRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAll(
        objFiltros: ConImpresionComprobanteGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            codTipoMov,
            codDepartamento,
            fecEmisionDesde,
            fecEmisionHasta,
            codSucursal
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE cab_transaccion.cod_empresa = ${ codEmpresa }\n`;

        condiciones += campoBusqueda 
            ? `AND (cab_transaccion.cod_cab_transaccion = '${ campoBusqueda }'
            OR cab_transaccion.sec_movimiento = '${ campoBusqueda }'
            OR cab_transaccion.glosa LIKE '%${ campoBusqueda }%')\n`
            : '';
        condiciones += (codTipoMov != 'null') ? `AND cab_transaccion.cod_tipo_mov = ${ codTipoMov }\n` : '';
        condiciones += (codDepartamento != 'null') ? `AND cab_transaccion.cod_departamento = '${codDepartamento}'\n` : '';
        condiciones += (codSucursal != 'null') ? `AND cab_transaccion.cod_sucursal = ${codSucursal}\n` : '';
        condiciones += fecEmisionDesde ? `AND cab_transaccion.fec_emision BETWEEN '${ fecEmisionDesde }' AND '${ fecEmisionHasta }'\n` : '';
        
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += limit > 0 ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCod(
        cnx: CnxInterface,
        codEmpresa: number,
        codCabTransaccion: string
    ) {
        return new ConImpComprobanteRepository().getByCod(
            cnx.cnxConsulta,
            codEmpresa,
            codCabTransaccion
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