import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import CajBankDenominacionesComponent from './component';
import { getPaginacionYFiltrosHelper } from "../../../helpers/paginacionHelper";
import { CajBankDenominacionGetAllInterface } from "../../../interfaces/financiero/denominaciones/cajBankDenominacion";
import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { ParamsDictionary } from "express-serve-static-core";
import { ParsedQs } from "qs";

export default class CajBankDenominacionesController implements ControllerInterface{
    getAll(req: Request<ParamsDictionary, any, any, ParsedQs, Record<string, any>>) {
        throw new Error("Method not implemented.");
    }

    /**
     * @description Listar las denominaciones
     * @param req 
     * @returns CajBankDenominacionModel
    */
    async getAllByCodEmpresa(req: Request) {
        try {
            const cnx: CnxInterface         = req.conn;
            const payload                   = req.query as unknown as CajBankDenominacionGetAllInterface;
            const { filtros, paginacion }   = getPaginacionYFiltrosHelper(payload);

            const datosDenominacion = await new CajBankDenominacionesComponent().getAllByCodEmpresa(
                cnx,
                filtros,
                paginacion
            );

            if(!datosDenominacion)
                throw new Error(NO_EXISTE_REGISTRO('denominacion'));
            
            return datosDenominacion
        } catch (error) {
            throw error;
        }
    }

    insert(req: Request<ParamsDictionary, any, any, ParsedQs, Record<string, any>>) {
        throw new Error("Method not implemented.");
    }
    update(req: Request<ParamsDictionary, any, any, ParsedQs, Record<string, any>>) {
        throw new Error("Method not implemented.");
    }
    delete(req: Request<ParamsDictionary, any, any, ParsedQs, Record<string, any>>) {
        throw new Error("Method not implemented.");
    }
}