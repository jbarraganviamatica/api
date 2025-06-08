import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CxpProvisionMovimientoComponent from './component';
import { NO_EXISTE_LISTADO } from '../../../globals/seguridad/mensajes';

export default class CxpProvisionMovimientoController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }

    /**
     * @description Lista provisiones de movimiento para doc proveedor por cod movimiento
     * @param req 
     * @returns array
     */
    async getAllDocProveedorByCodMovimiento(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codMovimiento     = Number(req.params.codMovimiento);

            return await new CxpProvisionMovimientoComponent().getAllDocProveedorByCodMovimiento(
                cnx,
                codEmpresa,
                codMovimiento
            )
                
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista provisiones de movimiento por cod movimiento
     * @param req 
     * @returns array
     */
    async getAllByCodMovimiento(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codMovimiento     = Number(req.params.codMovimiento);

            return  await new CxpProvisionMovimientoComponent().getAllByCodMovimiento(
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