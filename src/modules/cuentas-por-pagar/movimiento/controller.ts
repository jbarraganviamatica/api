import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { 
    CxpMovimientoAutocompleteInterface, 
    CxpMovimientoGetByCodProveedorAndDocInterface, 
    CxpMovimientoLiqTarjCreditoInterface, 
    CxpMovimientoProcesoInterface 
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpMovimiento.interface';
import CxpMovimientoComponent from './component';
import { EntityManager } from 'typeorm';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';

export default class CxpMovimientoController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }

    /**
     * @description Autocomplete movimiento
     * @param req 
     * @returns Array
    */
    async getAutocomplete(req: Request) {
        try {
                const cnx: CnxInterface = req.conn;
                const codEmpresa        = Number(req.params.codEmpresa);
                const campoBusqueda     = String(req.params.campoBusqueda);
                return new CxpMovimientoComponent().getAutocomplete(cnx, codEmpresa, campoBusqueda);
            } catch (error) {
                throw error;
        }
    }

    /**
     * @description Autocomplete nota credito
     * @param req 
     * @returns Array
    */
     async getAutocompleteNotaCredito(req: Request) {
        try {
                const cnx: CnxInterface = req.conn;
                
                const filtros = req.query as unknown as CxpMovimientoAutocompleteInterface

                return new CxpMovimientoComponent().getAutocompleteNotaCredito(cnx,filtros);
            } catch (error) {
                throw error;
        }
    }

    /**
     * @description Lista movimiento por cod movimiento
     * @param req 
     * @returns object
     */
    async getByCodCodMovimiento(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codMovimiento         = Number(req.params.codMovimiento);

            const [ datosMovimiento ] = await new CxpMovimientoComponent().getByCodMovimiento(
                cnx,
                codEmpresa,
                codMovimiento
            );

            if (!datosMovimiento)
                throw new Error(NO_EXISTE_REGISTRO('movimiento'));
                
            return datosMovimiento;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista movimiento por cod proveedor and info doc
     * @param req 
     * @returns array
     */
    async getMovByCodProveedorAndDoc(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CxpMovimientoGetByCodProveedorAndDocInterface;

            return new CxpMovimientoComponent().getMovByCodProveedorAndDoc(cnx, payload);
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingresar movimiento
     * @param req 
     * @returns object
     */
    async insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const payload = req.body as CxpMovimientoProcesoInterface;

                const codMovimiento = await new CxpMovimientoComponent().insert(cnxTran, payload);

                return {
                    codMovimiento
                };
            } catch (error) {
                throw error;
            }
        });
    }

    /**
     * @description Ingresar movimiento para liq tarj credito
     * @param req 
     * @returns object
     */
    async insertLiqTarjCredito(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const payload = req.body as CxpMovimientoLiqTarjCreditoInterface;

                const codMovimiento = await new CxpMovimientoComponent().insert(cnxTran, payload);

                return {
                    codMovimiento
                };
            } catch (error) {
                throw error;
            }
        });
    }
    
    /**
     * @description Actualizar movimiento
     * @param req 
     * @returns object
     */
    async update(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codMovimiento     = Number(req.params.codMovimiento);
            const payload           = req.body as CxpMovimientoProcesoInterface;

            await new CxpMovimientoComponent().update(
                cnx,
                codEmpresa,
                codMovimiento,
                payload
            );

            return {
                codMovimiento
            };
        } catch (error) {
            throw error;
        }
    }
    
    delete(req: Request) {
        throw new Error('Method not implemented.');
    }
    
}