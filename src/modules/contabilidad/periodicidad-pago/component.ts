import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import ConPeriodicidadPagoRepository from './repository';

export default class ConPeriodicidadPagoComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error('Method not implemented.');
    }

    getCombo(
        cnx: CnxInterface, 
        codEmpresa: number
    ) {
        return new ConPeriodicidadPagoRepository().getCombo(cnx.cnxConsulta, codEmpresa);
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