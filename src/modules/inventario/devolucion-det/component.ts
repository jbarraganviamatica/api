import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { InvDetDevolucionProcesoInterface } from '../../../interfaces/inventario/invDevolucionDet.interface';
import InvDetDevolucionRepository from './repository';
import { NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { InvDetDevolucionModel } from '../../../entities/invDetDevolucionModel';

export default class InvDetDevolucionComponent implements ComponentInterface {
    
    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error('Method not implemented.');
    }
    
    async insert(cnx: CnxInterface, payload: InvDetDevolucionProcesoInterface) {
        try {
            const invDetDevolucionModel = payload as InvDetDevolucionModel;

            const respIngresar = await new InvDetDevolucionRepository().insert(cnx.cnxProceso, invDetDevolucionModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `det devolucion (cod det devolucion: ${ payload.codDetDevolucion })`
                ));
                
            return payload.codDetDevolucion;
        } catch (error) {
            throw error;
        }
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