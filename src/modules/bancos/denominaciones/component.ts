import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import CajBankDenominacionesRepository from './repository';
import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';


export default class CajBankDenominacionesComponent implements ComponentInterface{
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error('Method not implemented.');
    }
        
    async getAllByCodEmpresa(
        cnx: CnxInterface,
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {

        try {
            let codEmpresa = objFiltros.codEmpresa
            const cajBankDenominacionRepository = new CajBankDenominacionesRepository();

            let condiciones  = this.buildCondicionesGetAll(
                objPaginacion,
                true
            );

            const datosListado = await cajBankDenominacionRepository.getAllDenominacionesByCodEmpresa(cnx.cnxConsulta,  codEmpresa, condiciones);
            
            condiciones = this.buildCondicionesGetAll(
                objPaginacion,
                false
            );
            const [ datoTotalRegistros ] = await cajBankDenominacionRepository.getAllDenominacionesByCodEmpresaCount(cnx.cnxConsulta, codEmpresa,condiciones);
            return {
                registros     : datosListado,
                totalRegistros: Number(datoTotalRegistros.cantidad)
            }
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAll(
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;
        let condiciones: string = '';
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += limit > 0 ? `LIMIT ${ limit} OFFSET ${ offset }` : '';
        }
        
        return condiciones;
    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error('Method not implemented.');
    }
    update(cnx: CnxInterface, codEmpresa: number, cod: number, payload: any) {
        throw new Error('Method not implemented.');
    }
    delete(cnx: CnxInterface, codEmpresa: number, cod: number) {
        throw new Error('Method not implemented.');
    }
}