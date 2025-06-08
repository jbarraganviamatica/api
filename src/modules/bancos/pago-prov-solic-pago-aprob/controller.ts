import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import CajBankPagoProvSolicPagoAprobComponent from './component';
import { BanPagoProvSolicPagoAprobGetAllInterface } from '../../../interfaces/financiero/bancos/banPagoProvSolicPagoAprob.interface';

export default class CajBankPagoProvSolicPagoAprobController implements ControllerInterface {
    
    /**
     * @description Lista pago proveedores solc pago aprob
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as BanPagoProvSolicPagoAprobGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CajBankPagoProvSolicPagoAprobComponent().getAll(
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
