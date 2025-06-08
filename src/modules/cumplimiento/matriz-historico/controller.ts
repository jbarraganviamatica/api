import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CumMatrizHistoricoComponent from './component';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { CumMatrizHistoricoGetAllInterface } from '../../../interfaces/financiero/cumplimiento/cumMatrizHistorico.interface';

export default class CumMatrizHistoricoController implements ControllerInterface {
    
    /**
     * @description Lista Matriz historico por filtros
     * @param req 
     * @returns array
    */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CumMatrizHistoricoGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CumMatrizHistoricoComponent().getAll(
                cnx,
                filtros,
                paginacion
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