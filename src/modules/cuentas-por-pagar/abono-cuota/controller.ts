import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CxpAbonoCuotaComponent from './component';

export default class CxpAbonoCuotaController implements ControllerInterface {

    getAll(req: Request) {
        throw new Error("Method not implemented.");
    }

    /**
     * @description Lista abono cuota por sec mov pago
     * @param req 
     * @returns object
     */
    async getBySecMovPago(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const secMovPago         = Number(req.params.secMovPago);

            let [ datosAbonoCuota ] = await new CxpAbonoCuotaComponent().getBySecMovPago(
                cnx,
                codEmpresa,
                secMovPago
            );

            if (!datosAbonoCuota)
                datosAbonoCuota = null;

            return datosAbonoCuota;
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