import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CxpRetencionMovimientoComponent from './component';

export default class CxpRetencionMovimientoController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }

    /**
     * @description Lista retenciones para doc proveedor por cod movimiento
     * @param req 
     * @returns array
     */
    async getAllDocProveedorByCodMovimiento(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codMovimiento     = Number(req.params.codMovimiento);

            return await new CxpRetencionMovimientoComponent().getAllDocProveedorByCodMovimiento(
                cnx,
                codEmpresa,
                codMovimiento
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