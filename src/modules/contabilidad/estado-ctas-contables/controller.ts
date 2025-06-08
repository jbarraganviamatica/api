import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ConEstadoCtasContablesGetAllInterface } from '../../../interfaces/financiero/contabilidad/conEstadoCtasContables.interface';
import ConEstadoCtasContablesComponent from './component';

export default class ConEstadoCtasContablesController implements ControllerInterface {

    getAll(req: Request) {
        throw new Error("Method not implemented.");
    }

    /**
     * @description Listar estado cuenta contables por filtros
     * @param req 
     * @returns array
     */
    getAllByCondiciones(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as ConEstadoCtasContablesGetAllInterface;

            return new ConEstadoCtasContablesComponent().getAllByCondiciones(cnx, payload);
        } catch (error) {
            throw error;
        }
    }
    
    insert(req: Request) {
        throw new Error("Method not implemented.");
    }
    
    update(req: Request) {
        throw new Error("Method not implemented.");
    }
    
    delete(req: Request) {
        throw new Error("Method not implemented.");
    }
       
}