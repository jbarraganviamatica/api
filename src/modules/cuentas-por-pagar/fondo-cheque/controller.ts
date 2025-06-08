import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import CxpFondoChequeComponent from './component';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';

export default class CxpFondoChequeController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }

    /**
     * @description Lista fondos cheque por referencia
     * @param req 
     * @returns object
     */
    async getAllByReferencia(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const referencia        = req.params.referencia;

            return new CxpFondoChequeComponent().getAllByReferencia(
                cnx,
                codEmpresa,
                referencia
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