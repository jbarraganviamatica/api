import { CnxInterface } from "./cnx.interface";
import { PaginacionInterface } from './paginacion.interface';

export interface ComponentInterface {

    getAll(
        cnx: CnxInterface, 
        objFiltros: any,
        objPaginacion: PaginacionInterface
    ): any;
    
    insert(cnx: CnxInterface, payload: any): any;

    update(
        cnx: CnxInterface,
        codEmpresa: number,
        cod: number | string, 
        payload: any
    ): any;

    delete(
        cnx: CnxInterface, 
        codEmpresa: number,
        cod: number | string
    ): any;
    
}