import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CumCatalogoComponent from './component';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from 'typeorm';
import { 
    CumCatalogoGetAllInterface, 
    CumCatalogoProcesoInterface 
} from '../../../interfaces/financiero/fiduciaria/cumCatalogo.interface';
import { EXISTE_CATALOGO_DESCRIPCION } from '../../../globals/fiduciaria/mensajes';

export default class CumCatalogoController implements ControllerInterface {
    
    /**
     * @description Lista Catalogo por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CumCatalogoGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CumCatalogoComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar catalogo por cod catalogo 
     * @param req 
     * @returns object
     */
    async getByCodCatalogo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codCatalogo       = Number(req.params.codCatalogo);

            const [ datos ] = await new CumCatalogoComponent().getByCodCatalogo(
                cnx,
                codCatalogo
            );

            if (!datos)
                throw new Error(NO_EXISTE_REGISTRO('catalogo'));
                
            return datos;

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista catalogo by cod tipo catalogo
     * @param req 
     * @returns array
    */
    async getComboByTipo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;

            const codTipoCatalogo = Number(req.params.codTipoCatalogo);

            return new CumCatalogoComponent().getComboByTipo(
                cnx,
                codTipoCatalogo
            );

        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Ingreso catalogo
     * @param req 
     * @returns codCatalogo
     */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const catalogo = req.body as CumCatalogoProcesoInterface;
                const { descripcion, codTipoCatalogo } = catalogo;

                const [findCatalogo] = await new CumCatalogoComponent().getCatalogoByDescripcionAndTipo(
                    cnxTran,
                    codTipoCatalogo,
                    descripcion
                );

                if(findCatalogo)
                    throw new Error(EXISTE_CATALOGO_DESCRIPCION);
                
                const { codCatalogo } = await new CumCatalogoComponent().insert(
                    cnxTran,
                    catalogo
                )
               
                return {
                    codCatalogo
                };

            } catch (error) {
                throw error;
            }
        })
    }
    
    /**
     * @description Actualiza Catalogo
     * @param req 
     * @returns codCatalogo
     */
    update(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const codCatalogo = Number(req.params.codCatalogo);

                const body       = req.body as CumCatalogoProcesoInterface;
                const { descripcion } = body;

                const [ catalogo ] = await new CumCatalogoComponent().getByCodCatalogo(
                    cnxTran,
                    codCatalogo
                );

                const [findCatalogo] = await new CumCatalogoComponent().getCatalogoByDescripcionAndTipo(
                    cnxTran,
                    catalogo.codTipoCatalogo,
                    descripcion
                );

                if(findCatalogo && findCatalogo.codCatalogo !== codCatalogo)
                    throw new Error(EXISTE_CATALOGO_DESCRIPCION);

                await new CumCatalogoComponent().updateSimple(
                    cnxTran,
                    codCatalogo,
                    body
                );

                return {
                    codCatalogo
                };

            } catch (error) {
               throw error;
            } 
        });
    }

    /**
     * @description Elimina catalogo (forma logica)
     * @param req
     * @returns object
     */
    async delete(req: Request) {
        const cnx: CnxInterface = req.conn;

        const codCatalogo = Number(req.params.codCatalogo);
        
        return new CumCatalogoComponent().deleteByCodCatalogo(
            cnx,
            codCatalogo,
        );
    }

    
}