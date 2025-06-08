import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CumAlertaRangoComponent from './component';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from 'typeorm';
import { 
    CumAlertaRangoGetAllInterface, CumAlertaRangoProcesoInterface
} from '../../../interfaces/financiero/cumplimiento/cumAlertaRango.interface';

export default class CumAlertaController implements ControllerInterface {
    
    /**
     * @description Lista Alerta por filtros
     * @param req 
     * @returns array
    */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CumAlertaRangoGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CumAlertaRangoComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar alerta por codigo 
     * @param req 
     * @returns object
     */
    async getByCodAlerta(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codAlertaRango        = Number(req.params.codAlertaRango);

            const [ datos ] = await new CumAlertaRangoComponent().getByCodAlerta(
                cnx,
                codAlertaRango
            );

            if (!datos)
                throw new Error(NO_EXISTE_REGISTRO('Alerta'));
                
            return datos;

        } catch (error) {
            throw error;
        }
    }


    /**
     * @description Ingreso Alerta
     * @param req 
     * @returns codAlerta
     */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const Alerta = req.body as CumAlertaRangoProcesoInterface;
                 
                const { codAlerta } = await new CumAlertaRangoComponent().insert(
                    cnxTran,
                    Alerta
                )
               
                return {
                    codAlerta: codAlerta
                };

            } catch (error) {
                throw error;
            }
        })
    }
    
    /**
     * @description Actualiza Alerta
     * @param req 
     * @returns codAlerta
     */
    update(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const codAlertaRango = Number(req.params.codAlertaRango);

                const body       = req.body as CumAlertaRangoProcesoInterface;
                
                await new CumAlertaRangoComponent().updateSimple(
                    cnxTran,
                    codAlertaRango,
                    body
                );

                return {
                    codAlertaRango: codAlertaRango
                };

            } catch (error) {
               throw error;
            } 
        });
    }

    /**
     * @description Elimina Alerta (forma logica)
     * @param req
     * @returns object
     */
    async delete(req: Request) {
        const cnx: CnxInterface = req.conn;

        const codAlerta = Number(req.params.codAlertaRango);
        
        return new CumAlertaRangoComponent().deleteByCodAlerta(
            cnx,
            codAlerta,
        );
    }

    
}