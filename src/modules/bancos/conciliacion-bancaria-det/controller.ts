import { Request } from 'express';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { BanConciliacionDetMovimientosInterface } from '../../../interfaces/financiero/bancos/banConciliacionBancariaDet';
import BanConciliacionDetComponent from './component';

export default class BanConciliacionDetController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }
    
    /**
     * @description Lista detalle de movimientos bancarios - conciliacion  
     * @param req 
     * @returns array
    */                      
    async getAllDetMovimientos(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as BanConciliacionDetMovimientosInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new BanConciliacionDetComponent().getAllDetMovimientos(cnx, filtros, paginacion);
            
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista movimientos seleccionados
     * @param req 
     * @returns array
    */                      
    async getAllDetRegistrosSeleccionados(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const objFiltros        = req.query as unknown as BanConciliacionDetMovimientosInterface;

            return new BanConciliacionDetComponent().getAllDetRegistrosSeleccionados(cnx, objFiltros);
            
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