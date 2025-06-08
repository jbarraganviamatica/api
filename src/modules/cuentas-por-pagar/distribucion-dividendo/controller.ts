import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import CxpProvDividendoUtilidadCabComponent from './component';
import {
     CxpProvDividendoUtilidadCabGetAllInterface, 
     CxpProvDividendoUtilidadCabProesoInterface 
} from "../../../interfaces/financiero/cuentas-por-pagar/cxpProvDividendoUtilidadCab.interface";
import { NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";
import { EXISTE_DISTRIBUCION_ANIO } from "../../../globals/cuentas-por-pagar/mensajes";

export default class CxpProvDividendoUtilidadCabController implements ControllerInterface {
    
    /**
     * @description Lista dividendos utilidad por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CxpProvDividendoUtilidadCabGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CxpProvDividendoUtilidadCabComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista dividendo utilidad por anio
     * @param req 
     * @returns object
     */
    async getByAnio(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const anio     = Number(req.params.anio);

            const [ datosDocProveedor ] = await new CxpProvDividendoUtilidadCabComponent().getByAnio(
                cnx,
                codEmpresa,
                anio
            );

            if (!datosDocProveedor)
                throw new Error(NO_EXISTE_REGISTRO('dividendo utilidad'));
                
            return datosDocProveedor;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista distribucion accionista por anio
     * @param req 
     * @returns array
     */
    async getAllDistribucionAccionistaByAnio(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const anio     = Number(req.params.anio);

            return await new CxpProvDividendoUtilidadCabComponent().getAllDistribucionAccionistaByAnio(
                cnx,
                codEmpresa,
                anio
            );
                
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingresar dividendo utilidad cab
     * @param req 
     * @returns object
     */
    async insert(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.body as CxpProvDividendoUtilidadCabProesoInterface;

            const {
                codEmpresa,
                anio
            } = payload;

            const [datosDistribucion] = await new CxpProvDividendoUtilidadCabComponent().getByAnio(
                cnx,
                codEmpresa,
                Number(anio)
            )
            if(datosDistribucion)
                throw new Error(EXISTE_DISTRIBUCION_ANIO);
            
            await new CxpProvDividendoUtilidadCabComponent().insert(cnx, payload);

            return {
                anio
            };

        } catch (error) {
            throw error;
        }
    }

    update(req: Request){
        throw new Error("Method not implemented.");
    }

    delete(req: Request) {
        throw new Error("Method not implemented.");
    }

}