import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CumActividadComponent from './component';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from 'typeorm';
import { 
    CumActividadGetAllInterface, 
    CumActividadProcesoInterface 
} from '../../../interfaces/financiero/fiduciaria/cumActividad.interface';

export default class CumActividadController implements ControllerInterface {
    
    /**
     * @description Lista Actividad por filtros
     * @param req 
     * @returns array
    */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CumActividadGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CumActividadComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar actividad por cod actividad 
     * @param req 
     * @returns object
     */
    async getByCodActividad(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codActividad        = Number(req.params.codActividad);

            const [ datos ] = await new CumActividadComponent().getByCodActividad(
                cnx,
                codActividad
            );

            if (!datos)
                throw new Error(NO_EXISTE_REGISTRO('actividad'));
                
            return datos;

        } catch (error) {
            throw error;
        }
    }


    /**
     * @description Ingreso Actividad
     * @param req 
     * @returns codActividad
     */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const actividad = req.body as CumActividadProcesoInterface;
                 
                const { codActividad } = await new CumActividadComponent().insert(
                    cnxTran,
                    actividad
                )
               
                return {
                    codActividad
                };

            } catch (error) {
                throw error;
            }
        })
    }
    
    /**
     * @description Actualiza Actividad
     * @param req 
     * @returns codActividad
     */
    update(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const codActividad = Number(req.params.codActividad);

                const body       = req.body as CumActividadProcesoInterface;
                
                await new CumActividadComponent().updateSimple(
                    cnxTran,
                    codActividad,
                    body
                );

                return {
                    codActividad
                };

            } catch (error) {
               throw error;
            } 
        });
    }

    /**
     * @description Elimina actividad (forma logica)
     * @param req
     * @returns object
     */
    async delete(req: Request) {
        const cnx: CnxInterface = req.conn;

        const codActividad = Number(req.params.codActividad);
        
        return new CumActividadComponent().deleteByCodActividad(
            cnx,
            codActividad,
        );
    }

    
}