import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import {
    AfiTipoActivoGetAllInterface,
    AfiTipoActivoIngresarInterface
} from '../../../interfaces/financiero/activos-fijos/afiTipoActivo.interface';
import { NO_EXISTE_LISTADO, NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import AfiTipoActivoComponent from './component';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';

export default class AfiTipoActivoController implements ControllerInterface {
    
   /**
     * @description Lista tipo activo por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as AfiTipoActivoGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new AfiTipoActivoComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista tipo activo por cod tipo activo
     * @param req
     * @returns object
     */
     async getByCodTipoActivo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codTipoActivo         = Number(req.params.codTipoActivo);

            const [ datosTipoActivo ] = await new AfiTipoActivoComponent().getByCodTipoActivo(
                cnx,
                codEmpresa,
                codTipoActivo
            );

            if(!datosTipoActivo)
                throw new Error(NO_EXISTE_REGISTRO('tipo activo'));
                
            return datosTipoActivo;
        } catch (error) {
            throw error;
        }
    }

    /**
    * @description Combo de tipo activo
    * @param req
    * @returns array
    */
    async getCombo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa = Number(req.params.codEmpresa);

            const datosCombo =  await new AfiTipoActivoComponent().getCombo(
                cnx,
                codEmpresa
            );

            if( datosCombo.length === 0)
                throw new Error(NO_EXISTE_LISTADO('tipo activo'))

            return datosCombo;
        } catch (error) {
          throw error;
        }
    }

    /**
     * @description Ingreso tipo activo
     * @param req 
     * @returns object
     */
    async insert(req: Request) {
        const cnx: CnxInterface = req.conn;
        try {
            const tipoActivo = req.body as AfiTipoActivoIngresarInterface;
            const res = await new AfiTipoActivoComponent().insert(
                cnx,
                tipoActivo
            )
            return {
                codTipoActivo: res.codTipoActivo
            };

        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Actualiza tipo activo
     * @param req 
     * @returns object
     */
    async update(req: Request) {
        const cnx: CnxInterface = req.conn;
        try {
            const codEmpresa = Number(req.params.codEmpresa);
            const codTipoActivo = Number(req.params.codTipoActivo);
            const body       = req.body as AfiTipoActivoIngresarInterface;

            const res = await new AfiTipoActivoComponent().update(
                cnx,
                codEmpresa,
                codTipoActivo,
                body
            )

            return {
                codTipoActivo: res.codTipoActivo
            };
        } catch (error) {
            throw error;
        } 
    }
    
    /**
     * @description Elimina tipo activo (forma logica)
     * @param req
     * @returns object
     */
     async delete(req: Request) {
        const cnx: CnxInterface = req.conn;

        const codEmpresa   = Number(req.params.codEmpresa);
        const codTipoActivo   = Number(req.params.codTipoActivo);
        
        return new AfiTipoActivoComponent().delete(
            cnx,
            codEmpresa,
            codTipoActivo,
        );
    }
    
}