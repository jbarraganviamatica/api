import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { 
    AfiCaracteristicasActivoGetAllInterface, 
    AfiCaracteristicasActivoIngresarInterface 
} from '../../../interfaces/financiero/activos-fijos/afiCaracteristicasActivo.interface';
import { NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import AfiCaracteristicasActivoComponent from './component';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';

export default class AfiCaracteristicasActivoController implements ControllerInterface {
    
   /**
     * @description Lista caracteristica activo por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as AfiCaracteristicasActivoGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new AfiCaracteristicasActivoComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista caracteristica activo por cod caracteristica
     * @param req
     * @returns object
     */
     async getByCodCaracteristicaActivo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codCaracteristica         = Number(req.params.codCaracteristica);

            const [ datosCaracteristica ] = await new AfiCaracteristicasActivoComponent().getByCodCaracteristica(
                cnx,
                codEmpresa,
                codCaracteristica
            );

            if(!datosCaracteristica)
                throw new Error(NO_EXISTE_REGISTRO('caracteristica activo'));
                
            return datosCaracteristica;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Autocomplete caracteristicas activo por cod grupo activo
     * @param req 
     * @returns Array
    */
     async getAutocompleteByCodGrupoActivo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codGrupoActivo    = Number(req.params.codGrupoActivo);
            const campoBusqueda     = String(req.params.campoBusqueda);

            return  new  AfiCaracteristicasActivoComponent().getAutocompleteByCodGrupoActivo(
                cnx, 
                codEmpresa,
                codGrupoActivo,
                campoBusqueda
            );
            
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingreso caracteristica activo
     * @param req 
     * @returns object
     */
    async insert(req: Request) {
        const cnx: CnxInterface = req.conn;
        try {
            const caracteristicaActivo = req.body as AfiCaracteristicasActivoIngresarInterface;
            const res = await new AfiCaracteristicasActivoComponent().insert(
                cnx,
                caracteristicaActivo
            )
            return {
                codCaracteristica: res.codCaracteristica
            };

        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Actualiza caracteristica activo
     * @param req 
     * @returns object
     */
    async update(req: Request) {
        const cnx: CnxInterface = req.conn;
        try {
            const codEmpresa = Number(req.params.codEmpresa);
            const codCaracteristica = Number(req.params.codCaracteristica);
            const body       = req.body as AfiCaracteristicasActivoIngresarInterface;

            const res = await new AfiCaracteristicasActivoComponent().update(
                cnx,
                codEmpresa,
                codCaracteristica,
                body
            )

            return {
                codCaracteristica: res.codCaracteristica
            };
        } catch (error) {
            throw error;
        } 
    }
    
    /**
     * @description Elimina caracteristica activo (forma logica)
     * @param req
     * @returns object
     */
    delete(req: Request) {
        const cnx: CnxInterface = req.conn;

        const codEmpresa   = Number(req.params.codEmpresa);
        const codCaracteristica   = Number(req.params.codCaracteristica);
        
        return new AfiCaracteristicasActivoComponent().delete(
            cnx,
            codEmpresa,
            codCaracteristica,
        );
    }
    
}