import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CumMatrizEmpleadoDetalleComponent from './component';

export default class CumMatrizEmpleadoDetalleController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }
    
    /**
     * @description Lista matriz empleado detalle por cod matriz
     * @param req 
     * @returns array
    */
    getAllByCodMatriz(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codMatriz         = Number(req.params.codMatriz);

            return new CumMatrizEmpleadoDetalleComponent().getAllByCodMatriz(
                cnx,
                codMatriz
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