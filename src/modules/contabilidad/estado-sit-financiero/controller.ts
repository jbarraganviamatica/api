import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ConEstadoSitFinancieroGetAllInterface } from "../../../interfaces/financiero/contabilidad/conEstadoSitFinanciero.interface";
import ConEstadoSitFinancieroComponent from './component';

export default class ConEstadoSitFinancieroController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error("Method not implemented.");
    }

    /**
     * @description Generar estado sit financiero por filtros
     * @param req 
     * @returns array
     */
    getAllByCondiciones(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as ConEstadoSitFinancieroGetAllInterface;

            return new ConEstadoSitFinancieroComponent().getAllByCondiciones(cnx, payload);
        } catch (error) {
            throw error;
        }
    }
    
    insert(req: Request) {
        throw new Error("Method not implemented.");
    }
    
    update(req: Request) {
        throw new Error("Method not implemented.");
    }
    
    delete(req: Request) {
        throw new Error("Method not implemented.");
    }
    
}