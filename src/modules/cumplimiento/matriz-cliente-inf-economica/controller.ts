import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CumMatrizClienteInfEconomicaComponent from './component';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';

export default class CumMatrizClienteInfEconomicaController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }
    
    /**
     * @description Lista matriz cliente inf economica
     * @param req 
     * @returns object
    */
    async getByCodMatriz(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codMatriz         = Number(req.params.codMatriz);

            const [ infEconomica ] = await new CumMatrizClienteInfEconomicaComponent().getByCodMatriz(
                cnx,
                codMatriz
            );
            if (!infEconomica)
                throw new Error(NO_EXISTE_REGISTRO('matriz cliente inf economica'));
                            
            return infEconomica;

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