import { Request } from "express";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { ConAnalisisHorizontalGetAllInterface } from '../../../interfaces/financiero/contabilidad/conAnalisisHorizontal.interface';
import ConAnalisisHorizontalComponent from './component';

export default class ConAnalisisHorizontalController implements ControllerInterface {

    getAll(req: Request) {
        throw new Error("Method not implemented.");
    }

    /**
     * @description Generar analisis horizontal por filtros
     * @param req 
     * @returns array
     */
    getAllByCondiciones(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as ConAnalisisHorizontalGetAllInterface;

            return new ConAnalisisHorizontalComponent().getAllByCondiciones(cnx, payload);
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