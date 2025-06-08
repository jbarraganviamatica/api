import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { ConEstadoSitIntegralGetAllInterface } from '../../../interfaces/financiero/contabilidad/conEstadoSitIntegral.interface';
import ConEstadoSitIntegralComponent from './component';

export default class ConEstadoSitIntegralController implements ControllerInterface {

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
            const payload           = req.query as unknown as ConEstadoSitIntegralGetAllInterface;

            return new ConEstadoSitIntegralComponent().getAllByCondiciones(cnx, payload);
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