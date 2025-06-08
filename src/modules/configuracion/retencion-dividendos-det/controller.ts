import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import ConfRetencionDividendosDetComponent from './component'
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
export default class ConfRetencionDividendosDetController implements ControllerInterface {
    
    getAll(req: Request) {
        throw new Error('Method not implemented.');
    }

    /**
     * @description Lista fraccion ret dividendos det por cod fraccion ret dividendo
     * @param req
     * @returns array
     */
    async getAllByCodFraccionRetDividendo(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codFraccionRetDividendo       = Number(req.params.codFraccionRetDividendo);

            return await new ConfRetencionDividendosDetComponent().getAllByCodFraccionRetDividendo(
                cnx,
                codEmpresa,
                codFraccionRetDividendo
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