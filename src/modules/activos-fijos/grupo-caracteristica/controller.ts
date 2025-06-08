import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { AfiGrupoCaracteristicaGetAllInterface } from '../../../interfaces/financiero/activos-fijos/afiGrupoCaracteristica.interface';
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import AfiGrupoCaracteristicaComponent from './component';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';

export default class AfiGrupoCaracteristicaController implements ControllerInterface {
    
   /**
     * @description Lista grupo caracteristica por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as AfiGrupoCaracteristicaGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new AfiGrupoCaracteristicaComponent().getAll(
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