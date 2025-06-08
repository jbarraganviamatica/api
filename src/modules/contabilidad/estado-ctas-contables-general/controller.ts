import { Request, Response } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { ConEstCuentasContablesGetAllInterface } from '../../../interfaces/financiero/contabilidad/conEstCuentasContables.interface';
import { EstCuentasContablesComponent } from './component';

export default class EstCuentasContablesController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }

    /**
    * @description Lista estado cuentas contables
    * @param req
    * @returns array
    */
    async getAllEstCuentasContables(res: Response, req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload = req.query as unknown as ConEstCuentasContablesGetAllInterface;
            
            return new EstCuentasContablesComponent().getAllEstCuentasContables(cnx, payload);
                        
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