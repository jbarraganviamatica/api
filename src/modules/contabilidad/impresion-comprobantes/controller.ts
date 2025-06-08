import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { getPaginacionYFiltrosHelper } from "../../../helpers/paginacionHelper";
import { ConImpresionComprobanteGetAllInterface } from "../../../interfaces/financiero/contabilidad/conImpresionComprobante.interface";
import ConImpComprobanteComponent from "./component";
import { NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";

export default class ConImpComprobanteController implements ControllerInterface {
    
    /**
     * @description Listar comprobantes por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as ConImpresionComprobanteGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new ConImpComprobanteComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar comprobante por cod
     * @param req 
     * @returns object
    */
    async getByCod(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codCabTransaccion = req.params.codCabTransaccion;

            const [ datosComprobante ] = await new ConImpComprobanteComponent().getByCod(
                cnx,
                codEmpresa,
                codCabTransaccion
            );
            
            if(!datosComprobante)
                throw new Error(NO_EXISTE_REGISTRO('comprobante'));
                
            return datosComprobante;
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