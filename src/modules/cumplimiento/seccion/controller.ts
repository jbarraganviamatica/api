import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CumSeccionComponent from './component';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { CumSeccionGetAllInterface } from '../../../interfaces/financiero/fiduciaria/cumSeccion.interface';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';

export default class CumSeccionController implements ControllerInterface {
    
    /**
     * @description Lista Secciones por filtros
     * @param req 
     * @returns array
    */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CumSeccionGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CumSeccionComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar seccion por cod seccion 
     * @param req 
     * @returns object
     */
    async getByCodSeccion(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codSeccion       = Number(req.params.codSeccion);

            const [ datos ] = await new CumSeccionComponent().getByCodSeccion(
                cnx,
                codSeccion
            );

            if (!datos)
                throw new Error(NO_EXISTE_REGISTRO('seccion'));
                
            return datos;

        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar seccion por tipo ficha 
     * @param req 
     * @returns Array
     */
    async getAllByTipoFicha(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const tipoFicha       = String(req.params.tipoFicha);

            return await new CumSeccionComponent().getAllByTipoFicha(
                cnx,
                tipoFicha
            );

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