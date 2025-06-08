import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { Request } from "express";
import { NO_EXISTE_LISTADO, NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import ConCentroCostoComponent from './component';
import { EntityManager } from "typeorm";
import { ConCentroCostoInterface,ConCentroCostoGetAllInterface } from "../../../interfaces/financiero/contabilidad/conCentroCosto.Interface";
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';

export default class ConCentroCostoController implements ControllerInterface {
    
    /**
     * @description Lista centro costo
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as ConCentroCostoGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new ConCentroCostoComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar centros de costo por cod empresa para combo
     * @param req 
     * @returns array
     */
    async getCombo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);

            const datosCombo = await new ConCentroCostoComponent().getCombo(cnx, codEmpresa);

            if (datosCombo.length === 0)
                throw new Error(NO_EXISTE_LISTADO('centros de costo'));
            
            return datosCombo;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Autocomplete centro de costos
     * @param req 
     * @returns ConCentroCostoModel
    */
    async getAutocomplete(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const campoBusqueda     = String(req.params.campoBusqueda);

            return new ConCentroCostoComponent().getAutocomplete(cnx, codEmpresa, campoBusqueda);
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista centro costo por cod centro costo
     * @param req
     * @returns ConCentroCosto
     */
     async getByCodCentroCosto(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codCentroCosto         = Number(req.params.codCentroCosto);

            const [ datosCentroCosto ] = await new ConCentroCostoComponent().getByCodCentroCosto(
                cnx,
                codEmpresa,
                codCentroCosto
            );

            if(!datosCentroCosto)
                throw new Error(NO_EXISTE_REGISTRO('centro costo'));
                
            return datosCentroCosto;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingreso centro costo
     * @param req 
     * @returns codCentroCosto
     */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const conCentroCosto = req.body as ConCentroCostoInterface;
                 
                const res = await new ConCentroCostoComponent().insert(
                    cnxTran,
                    conCentroCosto
                )
               
                return {
                    codCentroCosto: res.codCentroCosto
                };

            } catch (error) {
                throw error;
            }
        })
    }
    /**
     * @description Actualiza centro costo
     * @param req 
     * @returns codCentroCosto
     */
    update(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const codEmpresa = Number(req.params.codEmpresa);
                const codCentroCosto = Number(req.params.codCentroCosto);
                const body       = req.body as ConCentroCostoInterface;

                const res = await new ConCentroCostoComponent().update(
                    cnx,
                    codEmpresa,
                    codCentroCosto,
                    body
                )

                return {
                    codCentroCosto: res.codCentroCosto
                };
            } catch (error) {
               throw error;
            } 
        });
    }

     /**
     * @description Elimina  centro costo (forma logica)
     * @param req
     * @returns codCentroCosto
     */
    delete(req: Request) {
        const cnx: CnxInterface = req.conn;

        const codEmpresa   = Number(req.params.codEmpresa);
        const codCentroCosto = Number(req.params.codCentroCosto);
        
        return new ConCentroCostoComponent().delete(
            cnx,
            codEmpresa,
            codCentroCosto,
        );
    }

}