import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { getPaginacionYFiltrosHelper } from "../../../helpers/paginacionHelper";
import { ConAsientoPlantillaDetGetAllInterface } from "../../../interfaces/financiero/contabilidad/conAsientoPlantillaDet.interface";
import ConAsientoPlantillaDetComponent from "./component";

export default class BanMovBancarioDetController implements ControllerInterface {
    
    /**
     * @description Listar det movimientos bancarios por codMovBancos
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as ConAsientoPlantillaDetGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new ConAsientoPlantillaDetComponent().getAll(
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