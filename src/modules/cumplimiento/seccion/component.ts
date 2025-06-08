import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumSeccionRepository from './repository';
import { CumSeccionGetAllInterface } from "../../../interfaces/financiero/fiduciaria/cumSeccion.interface";

export default class CumSeccionComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cumSeccionRepository = new CumSeccionRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cumSeccionRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cumSeccionRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: CumSeccionGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            campoBusqueda,
            estado,
            tipoFicha
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE 0 = 0\n`;
        condiciones += campoBusqueda ? `AND (nombre LIKE UPPER('%${ campoBusqueda }%'))\n`: '';
        condiciones += estado ? `AND estado = '${estado}' \n`: '';
        condiciones += tipoFicha ? `AND tipo_ficha = '${tipoFicha}' \n` : '';

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodSeccion(
        cnx: CnxInterface,
        codSeccion: number
    ) {
        return new CumSeccionRepository().getByCodSeccion(
            cnx.cnxConsulta,
            codSeccion
        );
    }

    getAllByTipoFicha(
        cnx: CnxInterface,
        tipoFicha: string
    ) {
        return new CumSeccionRepository().getAllByTipoFicha(
            cnx.cnxConsulta,
            tipoFicha
        );
    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error("Method not implemented.");
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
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