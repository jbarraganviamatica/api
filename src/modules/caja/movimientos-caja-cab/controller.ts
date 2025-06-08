import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CajBankMovimientoCajaCabComponent from './component';
import { CajBankMovimientoCajaCabAutocompleteInterface, CajBankMovimientoCajaCabProcesoInterface, CajBankMovimientoCajaHardDeleteInterface } from "../../../interfaces/financiero/caja/cajBankMovimientoCajaCab.interface";
import { EntityManager } from "typeorm";
import { ParamsDictionary } from "express-serve-static-core";
import { ParsedQs } from "qs";

export default class CajBankMovimientoCajaCabController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error("Method not implemented.");
    }

    /**
     * @description Autocomplete movimiento caja por filtros
     * @param req 
     * @returns Array
    */
     async getAutocompleteValesPorLiquidar(req: Request) {
        try {

            const cnx: CnxInterface = req.conn;
            const condiciones        = req.query as unknown as CajBankMovimientoCajaCabAutocompleteInterface
           
            return  new  CajBankMovimientoCajaCabComponent().getAutocompleteValesPorLiquidar(
                cnx, 
                condiciones
            );
        
        } catch (error) {
            throw error;
        }
    }

    insert(req: Request) {
        throw new Error("Method not implemented.");
    }

    /**
     * @description Ingresa movimiento caja desde deposito
     * @param req 
     * @returns object
     */
    insertDeposito(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const payload = req.body as CajBankMovimientoCajaCabProcesoInterface;

                const secMovimientosCaja = await new CajBankMovimientoCajaCabComponent().insert(cnxTran, payload);
                
                return {
                    secMovimientosCaja
                };
            } catch (error) {
                throw error;
            }
        });
    }

    /**
     * @description Ingresa movimiento caja desde cobro abono
     * @param req 
     * @returns object
     */
    insertCobroAbono(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const payload = req.body as CajBankMovimientoCajaCabProcesoInterface;

                const secMovimientosCaja = await new CajBankMovimientoCajaCabComponent().insert(cnxTran, payload);
                
                return {
                    secMovimientosCaja
                };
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

    /**
     * @description Elimina lista sec movimientos caja 
     * @param req 
     * @returns object
     */
    async hardDelete(req: Request) {
        const cnx: CnxInterface = req.conn;

        try {
            const cajBankMovimientoCajaCabComponent       = new CajBankMovimientoCajaCabComponent();
            const { codEmpresa, listaSecMovimientosCaja } = req.query as unknown as CajBankMovimientoCajaHardDeleteInterface;
            
            const arrSecMovimientosCaja: string[] = listaSecMovimientosCaja.split(',');

            for (const secMovimientosCaja of arrSecMovimientosCaja) {
                await cajBankMovimientoCajaCabComponent.hardDelete(
                    cnx,
                    Number(codEmpresa),
                    Number(secMovimientosCaja)
                );
            }

            return {
                listaSecMovimientosCaja
            };
        } catch (error) {
            throw error;
        }
    }
    
}