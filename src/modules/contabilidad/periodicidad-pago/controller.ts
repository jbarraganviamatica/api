import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import ConPeriodicidadPagoComponent from './component';

export default class ConPeriodicidadPagoController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }

    /**
    * @description Listar periodicidad de pago para combo
    * @param req
    * @returns CxpPeriodicidadPagoModel[]
    */
    getCombo(req: Request) {
        const cnx: CnxInterface = req.conn;
        const codEmpresa        = Number(req.query.codEmpresa);

        return new ConPeriodicidadPagoComponent().getCombo(cnx, codEmpresa);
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