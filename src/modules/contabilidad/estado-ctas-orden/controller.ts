import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import ConEstadoCtasOrdenComponent from './component';
import { ConEstadoCtasOrdenGetAllInterface } from '../../../interfaces/financiero/contabilidad/conEstadoCtasOrden.interface';

export default class ConEstadoCtasOrdenController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }

    /**
     * @description Generar estado ctas orden por filtros
     * @param req 
     * @returns array
     */
    getAllByCondiciones(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as ConEstadoCtasOrdenGetAllInterface;

            return new ConEstadoCtasOrdenComponent().getAllByCondiciones(cnx, payload);
        } catch (error) {
            throw error;
        }
    }
    
    insert(req: Request) {
        throw new Error('Method not implemented.');
    }
    
    update(req: Request) {
        throw new Error('Method not implemented.');
    }
    
    delete(req: Request) {
        throw new Error('Method not implemented.');
    }

}