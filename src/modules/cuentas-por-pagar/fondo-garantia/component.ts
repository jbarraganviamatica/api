import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import CxpFondoGarantiaRepository from './repository';

export default class CxpFondoGarantiaComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error('Method not implemented.');
    }

    getByCodMovimiento(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number,
    ) {
        return new CxpFondoGarantiaRepository().getByCodMovimiento(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento
        );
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