import { CnxInterface } from "./cnx.interface";
import { PaginacionInterface } from './paginacion.interface';

export interface ComponentGenInterface {

    getAll(
        cnx: CnxInterface, 
        objFiltros: any,
        objPaginacion: PaginacionInterface
    ): any;
    
    insert(cnx: CnxInterface, payload: any): any;

    update(
        cnx: CnxInterface, 
        cod: number | string, 
        payload: any
    ): any;

    delete(cnx: CnxInterface, cod: number | string): any;
    
}