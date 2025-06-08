import { Request } from "express";
import { 
    BanTipoTarjetaGetAllInterface, 
    BanTipoTarjetaIngresarInterface
 } from '../../../interfaces/financiero/bancos/banTipoTarjeta.interface';

import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import CajBankTipoTarjetaComponent from './component';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { NO_EXISTE_LISTADO, NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";

export default class CajBankTipoTarjetaController implements ControllerInterface {

    /**
     * @description Lista tipo tarjeta por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as BanTipoTarjetaGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CajBankTipoTarjetaComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingreso Tipo Tarjeta
     * @param req 
     * @returns codTipoTarjeta
     */
    async insert(req: Request) {
        const cnx: CnxInterface = req.conn;
        try {
            const tipoTarjeta = req.body as BanTipoTarjetaIngresarInterface;
             
            const res = await new CajBankTipoTarjetaComponent().insert(
                cnx,
                tipoTarjeta
            )
            return {
                codTipoTarjeta: res.codTipoTarjeta
            };

        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Actualiza Tipo Tarjeta
     * @param req 
     * @returns codTipoTarjeta
     */
    async update(req: Request) {
        const cnx: CnxInterface = req.conn;

        try {
            const codEmpresa = Number(req.params.codEmpresa);
            const codTipoTarjeta = Number(req.params.codTipoTarjeta);
            const body       = req.body as BanTipoTarjetaIngresarInterface;

            const res = await new CajBankTipoTarjetaComponent().update(
                cnx,
                codEmpresa,
                codTipoTarjeta,
                body
            )

            return {
                codTipoTarjeta: res.codTipoTarjeta
            };

        } catch (error) {
            throw error;
        } 
    }
    
    /**
     * @description Elimina Tipo Tarjeta (forma logica)
     * @param req
     * @returns codTipoTarjeta
     */
     async delete(req: Request) {
        const cnx: CnxInterface = req.conn;

        const codEmpresa   = Number(req.params.codEmpresa);
        const codTipoTarjeta   = Number(req.params.codTipoTarjeta);
        
        return new CajBankTipoTarjetaComponent().delete(
            cnx,
            codEmpresa,
            codTipoTarjeta,
        );
    }

    getAllByCodEmpresa(req: Request){
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa = Number(req.params.codEmpresa);

            return new CajBankTipoTarjetaComponent().getAllByCodEmpresa(cnx, codEmpresa);
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista tipo tarjeta por cod tipo tarjeta
     * @param req
     * @returns object
     */
     async getByCodTipoTarjeta(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codTipoTarjeta         = Number(req.params.codTipoTarjeta);

            const [ datosCentroCosto ] = await new CajBankTipoTarjetaComponent().getByCodTipoTarjeta(
                cnx,
                codEmpresa,
                codTipoTarjeta
            );

            if(!datosCentroCosto)
                throw new Error(NO_EXISTE_REGISTRO('tipo tarjeta'));
                
            return datosCentroCosto;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Autocomplete tipo tarjeta
     * @param req 
     * @returns arrayy
    */
     async getAutocomplete(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const campoBusqueda     = String(req.params.campoBusqueda);

            return new CajBankTipoTarjetaComponent().getAutocomplete(cnx, codEmpresa, campoBusqueda);
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar tipo tarjeta por cod empresa para combo
     * @param req 
     * @returns array
     */
    async getCombo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            
            const datosCombo = await new CajBankTipoTarjetaComponent().getCombo(cnx, codEmpresa);

            if (datosCombo.length === 0)
                throw new Error(NO_EXISTE_LISTADO('tipos de tarjeta'));
            
            return datosCombo;
        } catch (error) {
            throw error;
        }
    }
}