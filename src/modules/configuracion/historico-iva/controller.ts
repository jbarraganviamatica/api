import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import ConfHistoricoIvaComponent from './component';

export default class ConfHistoricoIvaController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }
    
    /**
     * @description Lista historico
     * @param req 
     * @returns array
    */
    async getAllByCodImpuesto(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codImpuesto = Number(req.params.codImpuesto);

            return new ConfHistoricoIvaComponent().getAllByCodImpuesto(cnx, codImpuesto);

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