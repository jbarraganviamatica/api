import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CumCiudadComponent from './component';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from 'typeorm';
import { 
    CumCiudadGetAllInterface, CumCiudadProcesoInterface
} from '../../../interfaces/financiero/cumplimiento/cumCiudad.interface';

export default class CumCiudadController implements ControllerInterface {
    
    /**
     * @description Lista Ciudad por filtros
     * @param req 
     * @returns array
    */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CumCiudadGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CumCiudadComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar ciudad por cod ciudad 
     * @param req 
     * @returns object
     */
    async getByCodCiudad(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codCiudad        = Number(req.params.codCiudad);

            const [ datos ] = await new CumCiudadComponent().getByCodCiudad(
                cnx,
                codCiudad
            );

            if (!datos)
                throw new Error(NO_EXISTE_REGISTRO('Ciudad'));
                
            return datos;

        } catch (error) {
            throw error;
        }
    }


    /**
     * @description Ingreso Ciudad
     * @param req 
     * @returns codCiudad
     */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const Ciudad = req.body as CumCiudadProcesoInterface;
                 
                const { codCiudad } = await new CumCiudadComponent().insert(
                    cnxTran,
                    Ciudad
                )
               
                return {
                    codCiudad
                };

            } catch (error) {
                throw error;
            }
        })
    }
    
    /**
     * @description Actualiza Ciudad
     * @param req 
     * @returns codCiudad
     */
    update(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const codCiudad = Number(req.params.codCiudad);

                const body       = req.body as CumCiudadProcesoInterface;
                
                await new CumCiudadComponent().updateSimple(
                    cnxTran,
                    codCiudad,
                    body
                );

                return {
                    codCiudad
                };

            } catch (error) {
               throw error;
            } 
        });
    }

    /**
     * @description Elimina Ciudad (forma logica)
     * @param req
     * @returns object
     */
    async delete(req: Request) {
        const cnx: CnxInterface = req.conn;

        const codCiudad = Number(req.params.codCiudad);
        
        return new CumCiudadComponent().deleteByCodCiudad(
            cnx,
            codCiudad,
        );
    }

    
}