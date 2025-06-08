import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import FidNegocioComponent from './component';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { FidNegocioPersonaGetAllInterface } from '../../../interfaces/financiero/fiduciaria/fidNegocio.interface';

export default class FidNegocioController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }
    
    /**
     * @description Lista negocio persona por filtros
     * @param req 
     * @returns array
    */
    getAllNegocioPersona(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as FidNegocioPersonaGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new FidNegocioComponent().getAllNegocioPersona(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar Negocio persona por cod negocio 
     * @param req 
     * @returns object
     */
    async getByCodNegocio(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codNegocio        = Number(req.params.codNegocio);

            const [datos] = await new FidNegocioComponent().getByCodNegocio(
                cnx,
                codNegocio
            );

            if (!datos)
                throw new Error(NO_EXISTE_REGISTRO('negocio'));
                
            return datos;

        } catch (error) {
            throw error;
        }
    }


    insert(req: Request) {
        throw new Error('Method not implemented.');
    }

    update(req: Request) {
        throw new Error('Method not implemented.');
    }

    delete(req: Request) {
        throw new Error('Method not implemented.');
    }
    
}