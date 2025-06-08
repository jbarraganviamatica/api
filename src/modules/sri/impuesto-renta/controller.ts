import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { SriImpuestoRentaIngresarInterface, SriImpuestoRentaGetAllInterface } from '../../../interfaces/financiero/sri/sriImpuestoRenta.interface';
import { NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import SriImpuestoRentaComponent from './component';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from "typeorm";
import { ParamsDictionary } from "express-serve-static-core";
import { ParsedQs } from "qs";

export default class SriImpuestoRentaController implements ControllerInterface {
    
   /**
     * @description Lista impuesto renta por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as SriImpuestoRentaGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new SriImpuestoRentaComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista impuesto renta por periodo
     * @param req
     * @returns object
     */
     async getByPeriodo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const periodo        = Number(req.params.periodo);

            const [ datosImpuestoRenta ] = await new SriImpuestoRentaComponent().getByPeriodo(
                cnx,
                periodo
            );

            if(!datosImpuestoRenta)
                throw new Error(NO_EXISTE_REGISTRO('impuesto renta'));
                
            return datosImpuestoRenta;
        } catch (error) {
            throw error;
        }
    }


    /**
     * @description Ingreso impuesto renta
     * @param req 
     * @returns objeto
     */
    async insert(req: Request) {
        const cnx: CnxInterface = req.conn;
        try {
                
            const impuestoRenta = req.body as SriImpuestoRentaIngresarInterface;
            const res = await new SriImpuestoRentaComponent().insert(
                cnx,
                impuestoRenta
            )
               
            return {
                periodo: res.periodo
            };

        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Actualiza impuesto renta
     * @param req 
     * @returns objeto
     */
     async update(req: Request) {
        const cnx: CnxInterface = req.conn;
        try {
            const periodo = Number(req.params.periodo);
            const body       = req.body as SriImpuestoRentaIngresarInterface;

            const res = await new SriImpuestoRentaComponent().update(
                cnx,
                periodo,
                null,
                body
            )

            return {
                periodo: res.periodo
            };
        } catch (error) {
           throw error;
        } 
    }
    
    /**
     * @description Elimina impuesto renta
     * @param req
     * @returns objeto
     */
     async hardDelete(req: Request) {
        const cnx: CnxInterface = req.conn;

        const periodo   = Number(req.params.periodo);
        
        return new SriImpuestoRentaComponent().hardDelete(
            cnx,
            periodo,
        );
    }

    delete(req: Request<ParamsDictionary, any, any, ParsedQs, Record<string, any>>) {
        throw new Error("Method not implemented.");
    }
    
}