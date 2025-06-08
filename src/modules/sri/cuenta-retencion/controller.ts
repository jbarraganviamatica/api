import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { SriCuentaRetencionAutocompleteTipoRetInterface, SriCuentaRetencionGetAllInterface, SriCuentaRetencionIngresarInterface } from '../../../interfaces/financiero/sri/sriCuentaRetencion.interface';
import { NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import SriCuentaRetencionComponent from './component';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from "typeorm";

export default class SriCuentaRetencionController implements ControllerInterface {
    
   /**
     * @description Lista Cuenta retencion por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as SriCuentaRetencionGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new SriCuentaRetencionComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista cuenta retencion (permitan pto venta)
     * @param req
     * @returns array
     */
    async getAllPtv(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);

            return await new SriCuentaRetencionComponent().getAllPtv(
                cnx,
                codEmpresa,
            );

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista cuenta retencion por cod retencion
     * @param req
     * @returns object
     */
     async getByCodRetencion(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codRetencion         = Number(req.params.codRetencion);

            const [ datosCentroCosto ] = await new SriCuentaRetencionComponent().getByCodRetencion(
                cnx,
                codEmpresa,
                codRetencion
            );

            if(!datosCentroCosto)
                throw new Error(NO_EXISTE_REGISTRO('cuenta retencion'));
                
            return datosCentroCosto;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Autocomplete cuenta Retencion
     * @param req 
     * @returns arrayy
    */
     async getAutocomplete(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const campoBusqueda     = String(req.params.campoBusqueda);

            return new SriCuentaRetencionComponent().getAutocomplete(cnx, codEmpresa, campoBusqueda);
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Autocomplete de cuenta retencion por tipo retencion
     * @param req 
     * @returns array
     */
    getAutocompleteByTipoRetencion(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as SriCuentaRetencionAutocompleteTipoRetInterface;

            return new SriCuentaRetencionComponent().getAutocompleteByTipoRetencion(cnx, payload);
        } catch (error) {
            throw error;
        }
    }    

    /**
     * @description Ingreso Cuenta retencion
     * @param req 
     * @returns codRetencion
     */
     insert(req: Request) {
        const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const cuentaRetencion = req.body as SriCuentaRetencionIngresarInterface;
                 
                const res = await new SriCuentaRetencionComponent().insert(
                    cnxTran,
                    cuentaRetencion
                )
               
                return {
                    codRetencion: res.codRetencion
                };

            } catch (error) {
                throw error;
            }
        })
    }
    
    /**
     * @description Actualiza Cuenta Retencion
     * @param req 
     * @returns codRetencion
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
                const codRetencion = Number(req.params.codRetencion);
                const body       = req.body as SriCuentaRetencionIngresarInterface;

                const res = await new SriCuentaRetencionComponent().update(
                    cnx,
                    codEmpresa,
                    codRetencion,
                    body
                )

                return {
                    codRetencion: res.codRetencion
                };
            } catch (error) {
               throw error;
            } 
        });
    }
    
    /**
     * @description Elimina Cuenta Retencion (forma logica)
     * @param req
     * @returns codRetencion
     */
     async delete(req: Request) {
        const cnx: CnxInterface = req.conn;

        const codEmpresa   = Number(req.params.codEmpresa);
        const codRetencion   = Number(req.params.codRetencion);
        
        return new SriCuentaRetencionComponent().delete(
            cnx,
            codEmpresa,
            codRetencion,
        );
    }
    
}