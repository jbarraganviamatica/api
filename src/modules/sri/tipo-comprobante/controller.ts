import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import SriTipoComprobanteComponent from './component';
import { NO_EXISTE_LISTADO } from '../../../globals/seguridad/mensajes';

export default class SriTipoComprobanteController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error("Method not implemented.");
    }

    /**
     * @description Listar tipos comprobante por cod empresa para combo
     * @param req 
     * @returns array
     */
    async getCombo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);

            const datosCombo = await new SriTipoComprobanteComponent().getCombo(cnx, codEmpresa);

            if (datosCombo.length === 0)
                throw new Error(NO_EXISTE_LISTADO('tipos de comprobante'));
            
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