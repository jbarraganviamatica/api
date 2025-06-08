import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { NO_EXISTE_LISTADO, NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import AfiConceptosDebajaComponent from './component';
import { getPaginacionYFiltrosHelper } from "../../../helpers/paginacionHelper";
import { 
    AfiConceptosDebajaGetAllInterface,
    AfiConceptosDebajaIngresarInterface
 } from "../../../interfaces/financiero/activos-fijos/afiConceptosDebaja.interface";

export default class AfiConceptosDebajaController implements ControllerInterface {
    
    /**
     * @description Lista conceptos de baja por filtros
     * @param req 
     * @returns array
     */
     getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as AfiConceptosDebajaGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new AfiConceptosDebajaComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

     /**
     * @description Lista conceptos de baja  por cod conceptos de baja
     * @param req
     * @returns object
     */
      async getByCodConceptosDebaja(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codConceptosDebaja  = Number(req.params.codConceptosDebaja);

            const [ datosConceptos ] = await new AfiConceptosDebajaComponent().getByCodConceptosDebaja(
                cnx,
                codEmpresa,
                codConceptosDebaja
            );

            if(!datosConceptos)
                throw new Error(NO_EXISTE_REGISTRO('conceptos de baja'));
                
            return datosConceptos;

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingreso Conceptos de baja
     * @param req 
     * @returns object
     */
    async insert(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;

            const conceptosDebaja = req.body as AfiConceptosDebajaIngresarInterface;
                 
            const res = await new AfiConceptosDebajaComponent().insert(
                cnx,
                conceptosDebaja
            )
               
            return {
                codConceptosDebaja: res.codConceptosDebaja
            };

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Actualiza Conceptos de baja
     * @param req 
     * @returns object
     */
    async update(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;

            const codEmpresa = Number(req.params.codEmpresa);
            const codConceptosDebaja = Number(req.params.codConceptosDebaja);
            const body       = req.body as AfiConceptosDebajaIngresarInterface;

            await new AfiConceptosDebajaComponent().update(
                cnx,
                codEmpresa,
                codConceptosDebaja,
                body
            )

            return {
                codConceptosDebaja
            };

        } catch (error) {
           throw error;
        } 
    }

    /**
     * @description Elimina Conceptos de Baja (forma logica)
     * @param req
     * @returns object
     */
     async delete(req: Request) {
        const cnx: CnxInterface = req.conn;

        const codEmpresa   = Number(req.params.codEmpresa);
        const codConceptosDebaja   = Number(req.params.codConceptosDebaja);
        
        return new AfiConceptosDebajaComponent().delete(
            cnx,
            codEmpresa,
            codConceptosDebaja,
        );
    }
    
    /**
    * @description Combo de conceptos de baja
    * @param req
    * @returns array
    */
    async getCombo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa = Number(req.params.codEmpresa);

            const datosCombo =  await new AfiConceptosDebajaComponent().getCombo(
                cnx,
                codEmpresa
            );

            if( datosCombo.length === 0)
                throw new Error(NO_EXISTE_LISTADO('conceptos de baja'))

            return datosCombo;
        } catch (error) {
          throw error;
        }
    }
    
}