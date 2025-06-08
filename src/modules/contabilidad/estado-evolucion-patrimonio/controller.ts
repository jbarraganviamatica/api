import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from "express";
import { ConEstEvoPatrimonioComponent } from "./component";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ConEstEvoPatrimonioInterface } from '../../../interfaces/financiero/contabilidad/conEstEvoPatrimonio.interface';

export default class ConEstEvoPatrimonioController implements ControllerInterface {
    
    /**
     * @description Listar estado evolucion patrimonio
     * @param req 
     * @returns ConEstEvoPatrimonioModel
    */                      
     async getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const objFiltros    = req.query as unknown as ConEstEvoPatrimonioInterface;

            return new ConEstEvoPatrimonioComponent().getAll(cnx, objFiltros);
            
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