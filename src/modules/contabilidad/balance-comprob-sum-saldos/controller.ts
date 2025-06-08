import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import ConBalanceComprobSumSaldosComponent from './component';
import { ConBalanceComprobSumSaldosGetAllInterface } from '../../../interfaces/financiero/contabilidad/conBalanceComprobSumSaldos.interface';

export default class ConBalanceComprobSumSaldosController implements ControllerInterface {

    getAll(req: Request) {
        throw new Error("Method not implemented.");
    }

    /**
     * @description Generar balance comprobacion sumas y saldos por filtros
     * @param req 
     * @returns array
     */
    getAllByCondiciones(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as ConBalanceComprobSumSaldosGetAllInterface;

            return new ConBalanceComprobSumSaldosComponent().getAllByCondiciones(cnx, payload);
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