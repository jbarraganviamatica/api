import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { CxpAuxiliarProveedoresGetAllInterface } from "../../../interfaces/financiero/cuentas-por-pagar/cxpAuxiliarProveedores.interface";
import CxpAuxiliarProveedoresComponent from './component';

export default class CxpAuxiliarProveedoresController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error("Method not implemented.");
    }

    /**
     * @description Lista auxiliar proveedores por filtros 
     * @param req 
     * @returns array
    */
    getAllAuxiliarProveedor(req: Request){
        try {
            const cnx: CnxInterface         = req.conn;
            const payload                   = req.query as unknown as CxpAuxiliarProveedoresGetAllInterface;

            return new CxpAuxiliarProveedoresComponent().getAllAuxiliarProveedor(cnx, payload);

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