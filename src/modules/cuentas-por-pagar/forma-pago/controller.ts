import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { NO_EXISTE_LISTADO } from "../../../globals/seguridad/mensajes";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import CxpFormaPagoComponent from './component';

export default class CxpFormaPagoController implements ControllerInterface {

    getAll(req: Request) {
        throw new Error("Method not implemented.");
    }

    /**
     * @description Listar formas de pago por cod empresa y cod modulo para combo
     * @param req 
     * @returns array
     */
    async getCombo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codModulo         = Number(req.params.codModulo);

            const datosCombo = await new CxpFormaPagoComponent().getCombo(
                cnx, 
                codEmpresa,
                codModulo
            );

            if (datosCombo.length === 0)
                throw new Error(NO_EXISTE_LISTADO('formas de pago'));
            
            return datosCombo;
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