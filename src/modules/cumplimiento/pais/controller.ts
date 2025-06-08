import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CumPaisComponent from './component';

export default class CumPaisController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }
    
    /**
     * @description Listar pais
     * @param req 
     * @returns array
     */
    async getCombo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;

            return await new CumPaisComponent().getCombo(
                cnx
            );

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