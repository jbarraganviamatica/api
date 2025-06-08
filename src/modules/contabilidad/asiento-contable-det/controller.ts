import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ConAsientoContableDetGetAllInterface } from '../../../interfaces/financiero/contabilidad/conAsientoContableDet.interface';
import { getPaginacionYFiltrosHelper } from "../../../helpers/paginacionHelper";
import ConAsientoContableDetComponent from "./component";

export default class ConAsientoContableDetController implements ControllerInterface {
    
    /**
     * @description Listar det asientos contables por cod cab transaccion 
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as ConAsientoContableDetGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new ConAsientoContableDetComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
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