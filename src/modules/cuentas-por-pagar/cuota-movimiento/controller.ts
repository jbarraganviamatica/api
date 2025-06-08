import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { CxpCuotaMovimientoProcesoInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpCuotaMovimiento.interface';
import CxpCuotaMovimientoComponent from './component';

export default class CxpCuotaMovimientoController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }

     /**
     * @description Lista cuota movimiento por cod movimiento
     * @param req 
     * @returns object
     */
     async getAllByCodCodMovimiento(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codMovimiento         = Number(req.params.codMovimiento);

            return await new CxpCuotaMovimientoComponent().getAllByCodCodMovimiento(
                cnx,
                codEmpresa,
                codMovimiento
            );
            
        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Ingresar cuota movimiento
     * @param req 
     * @returns 
     */
    async insert(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.body as CxpCuotaMovimientoProcesoInterface;
            
            const secCuota = await new CxpCuotaMovimientoComponent().insert(cnx, payload);
    
            return {
                secCuota
            };
        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Actualizar cuota movimiento
     * @param req 
     * @returns object
     */
    async update(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codMovimiento     = Number(req.params.codMovimiento);
            const payload           = req.body as CxpCuotaMovimientoProcesoInterface;

            const secCuota = await new CxpCuotaMovimientoComponent().update(
                cnx, 
                codEmpresa,
                codMovimiento,
                payload
            );

            return {
                secCuota
            };
        } catch (error) {
            throw error;
        }
    }
    
    delete(req: Request) {
        throw new Error('Method not implemented.');
    }
    
}