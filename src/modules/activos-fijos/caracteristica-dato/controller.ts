import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { AfiCaracteristicaDatoGetAllInterface } from '../../../interfaces/financiero/activos-fijos/afiCaracteristicaDato.interface';
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import AfiCaracteristicaDatoComponent from './component';

export default class AfiCaracteristicaDatController implements ControllerInterface {
    
   /**
     * @description Lista caracteristica dato
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as AfiCaracteristicaDatoGetAllInterface;

            return new AfiCaracteristicaDatoComponent().getAll(
                cnx,
                payload,
            );

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista caracteristica dato por cod activo fijo
     * @param req
     * @returns array
     */
     async getAllByCodActivoFijo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codActivoFijo      = Number(req.params.codActivoFijo);

            const datosCaractDato  = await new AfiCaracteristicaDatoComponent().getAllByCodActivoFijo(
                cnx,
                codEmpresa,
                codActivoFijo
            );

            return datosCaractDato;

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