import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CajBankTarjetaCreditoComponent from './component';
import { BanTarjetaCreditoGetBinTarjetaInterface } from "../../../interfaces/bancos/reimpresion-cheque/banTarjetaCredito.interface";
import { NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";


export default class CajBankTarjetaCreditoController implements ControllerInterface {

    getAll(req: Request) {
        throw new Error("Method not implemented.");
    }

    /**
     * @description Autocomplete tarjeta credito
     * @param req 
     * @returns Array
    */
     async getAutocomplete(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const campoBusqueda     = String(req.params.campoBusqueda);

            return  new  CajBankTarjetaCreditoComponent().getAutocomplete(cnx, codEmpresa, campoBusqueda);
            
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista de tarjeta credito por bin tarjeta
     * @param req 
     * @returns Object
    */
    async getBinTarjeta(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const filtros        = req.query as unknown as BanTarjetaCreditoGetBinTarjetaInterface;

            const [datos] =  await new  CajBankTarjetaCreditoComponent().getBinTarjeta(cnx,filtros);
            
            if(!datos)
                throw new Error(NO_EXISTE_REGISTRO('tarjeta credito'));

            return datos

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