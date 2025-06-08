import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { ConEstadoCtasOrdenGetAllInterface } from '../../../interfaces/financiero/contabilidad/conEstadoCtasOrden.interface';
import { ConTipoBalanceEnum } from '../../../enum/conTipoBalanceEnum';
import ConEstadoCtasOrdenRepository from './repository';

export default class ConEstadoCtasOrdenComponent implements ComponentInterface {
    
    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error('Method not implemented.');
    }

    async getAllByCondiciones(cnx: CnxInterface, condiciones: ConEstadoCtasOrdenGetAllInterface) {
        try {
            condiciones.tipoEstFinanciero = ConTipoBalanceEnum.EstadoCtasOrden;

            const [ registros ] = await new ConEstadoCtasOrdenRepository().getAllByCondiciones(cnx.cnxProceso, condiciones);
            
            return {
                registros
            };
        } catch (error) {
            throw error;
        }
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