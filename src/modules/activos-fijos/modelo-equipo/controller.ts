import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { AfiModeloEquipoGetAllInterface, AfiModeloEquipoProcesoInterface } from '../../../interfaces/financiero/activos-fijos/afiModeloEquipointerface';
import { NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import AfiModeloEquipoComponent from './component';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';

export default class AfiModeloEquipoController implements ControllerInterface {
    
   /**
     * @description Lista modelo equipo por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as AfiModeloEquipoGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new AfiModeloEquipoComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista modelo equipo por cod modelo equipo
     * @param req
     * @returns object
     */
     async getByCodModeloEquipo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codModeloEquipo         = Number(req.params.codModeloEquipo);

            const [ datosModeloEquipo ] = await new AfiModeloEquipoComponent().getByCodModeloEquipo(
                cnx,
                codEmpresa,
                codModeloEquipo
            );

            if(!datosModeloEquipo)
                throw new Error(NO_EXISTE_REGISTRO('modelo equipo'));
                
            return datosModeloEquipo;

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Ingreso modelo equipo
     * @param req 
     * @returns object
     */
    async insert(req: Request) {
        const cnx: CnxInterface = req.conn;
        try {
            const modeloEquipo = req.body as AfiModeloEquipoProcesoInterface;
            const res = await new AfiModeloEquipoComponent().insert(
                cnx,
                modeloEquipo
            )
            return {
                codModeloEquipo: res.codModeloEquipo
            };

        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Actualiza modelo equipo
     * @param req 
     * @returns object
     */
    async update(req: Request) {
        const cnx: CnxInterface = req.conn;
        try {
            const codEmpresa = Number(req.params.codEmpresa);
            const codModeloEquipo = Number(req.params.codModeloEquipo);
            const body       = req.body as AfiModeloEquipoProcesoInterface;

            const res = await new AfiModeloEquipoComponent().update(
                cnx,
                codEmpresa,
                codModeloEquipo,
                body
            )

            return {
                codModeloEquipo: res.codModeloEquipo
            };
        } catch (error) {
            throw error;
        } 
    }
    
    /**
     * @description Elimina modelo equipo (forma logica)
     * @param req
     * @returns object
     */
     async delete(req: Request) {
        const cnx: CnxInterface = req.conn;

        const codEmpresa   = Number(req.params.codEmpresa);
        const codModeloEquipo   = Number(req.params.codModeloEquipo);
        
        return new AfiModeloEquipoComponent().delete(
            cnx,
            codEmpresa,
            codModeloEquipo,
        );
    }
    
}