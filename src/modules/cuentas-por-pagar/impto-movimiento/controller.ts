import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { CxpImptoMovimientoProcesoInterface, CxpImptoMovimientoClavesInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpImptoMovimiento.interface';
import CxpImptoMovimientoComponent from './component';
import { NO_EXISTE_LISTADO } from '../../../globals/seguridad/mensajes';

export default class CxpImptoMovimientoController implements ControllerInterface {

    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }

    /**
     * @description Lista impuestos para doc proveedor por cod movimiento
     * @param req 
     * @returns array
     */
    async getAllDocProveedorByCodMovimiento(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codMovimiento     = Number(req.params.codMovimiento);

            const datosImpuestos = await new CxpImptoMovimientoComponent().getAllDocProveedorByCodMovimiento(
                cnx,
                codEmpresa,
                codMovimiento
            );

            if (datosImpuestos.length === 0)
                throw new Error(NO_EXISTE_LISTADO('impuestos del movimiento'));
                
            return datosImpuestos;
        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Ingresar imp movimientos
     * @param req 
     * @returns object
     */
    async insert(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.body as CxpImptoMovimientoProcesoInterface;

            const secImpFactura = await new CxpImptoMovimientoComponent().insert(cnx, payload);

            return {
                secImpFactura
            };
        } catch (error) {
            throw error;
        }
    }
    
    update(req: Request) {
        throw new Error('Method not implemented.');
    }

    delete(req: Request) {
        throw new Error('Method not implemented.');
    }
    
    /**
     * @description Eliminar impto movimiento (forma fisica)
     * @param req 
     * @returns object
     */
     async hardDelete(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CxpImptoMovimientoClavesInterface;

            const secImpFactura = await new CxpImptoMovimientoComponent().hardDelete(cnx, payload);

            return {
                secImpFactura
            };
        } catch (error) {
            throw error;
        }
    }
   
}