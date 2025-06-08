import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from "express";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { ConBalanceAcumuladoGetAllInterface } from '../../../interfaces/financiero/contabilidad/conBalanceAcumulado.interface';
import ConBalanceAcumuladoComponent from './component';

export default class ConBalanceAcumuladoController implements ControllerInterface {

    getAll(req: Request) {
        throw new Error("Method not implemented.");
    }
    
    /**
     * @description Generar balance acumulado por filtros
     * @param req 
     * @returns array
     */
     getAllByCondiciones(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as ConBalanceAcumuladoGetAllInterface;

            return new ConBalanceAcumuladoComponent().getAllByCondiciones(cnx, payload);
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