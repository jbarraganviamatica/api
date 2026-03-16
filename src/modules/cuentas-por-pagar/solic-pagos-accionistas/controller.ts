import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { CxpSolicPagosAccionistasInsertInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpSolicPagosAccionistas.interface';
import { EntityManager } from 'typeorm';
import CxpSolicPagosAccionistasComponent from './component';

export default class CxpSolicPagosAccionistasController implements ControllerInterface {

    getAll(req: Request) {
        throw new Error("Method not implemented.");
    }

    insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        const payload = req.body as CxpSolicPagosAccionistasInsertInterface;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const resultado = await new CxpSolicPagosAccionistasComponent().insert(
                    cnxTran,
                    payload
                );

                return resultado;
            } catch (error) {
                throw error;
            }
        });
    }

    update(req: Request) {
        throw new Error("Method not implemented.");
    }

    delete(req: Request) {
        throw new Error("Method not implemented.");
    }

}
