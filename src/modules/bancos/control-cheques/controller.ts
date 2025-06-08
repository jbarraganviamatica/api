import { Request } from 'express';
import { BanControlChequeEstadoEnum } from '../../../enum/banControlChequeEnum';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { getFechaActualHelper } from '../../../helpers/fechasHelper';
import BanControlChequeComponent from './component';
import { 
    BanControlChequeGetAllInterface, 
    BanControlChequeProcesoInterface, 
    BanControlChequeClavesInterface, 
    BanControlChequeEntregadoInterface 
} from '../../../interfaces/financiero/bancos/banControlCheque.interface';

export default class BanControlChequeController implements ControllerInterface {
    
    /**
     * @description Listar control de cheques por filtros 
     * @param req 
     * @returns array
    */
     getAll(req: Request) {
        try {
            const cnx: CnxInterface         = req.conn;
            const payload                   = req.query as unknown as BanControlChequeGetAllInterface;
            const { filtros, paginacion }   = getPaginacionYFiltrosHelper(payload);

            return new BanControlChequeComponent().getAll(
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

    /**
     * @description Actualiza estado cheque a EN(Entregado)
     * @param req 
     * @returns object
     */
    async updateEntregado(req: Request) {
        const cnx: CnxInterface = req.conn;
        
        const {
            codEmpresa,
            arrIngCodMovBan
        } = req.body as BanControlChequeEntregadoInterface;

        const banControlChequeComponent = new BanControlChequeComponent();

        const payload: BanControlChequeProcesoInterface = {
            fechaEntregaCheque : getFechaActualHelper()
        };

        for (const codMovBancos of arrIngCodMovBan) {
            const objCondiciones: BanControlChequeClavesInterface = {
                codEmpresa,
                codMovBancos
            };

            await banControlChequeComponent.updateEstado(
                cnx,
                objCondiciones,
                BanControlChequeEstadoEnum.Entregado,
                payload
            );
        }
        
        return {codMovBancos: arrIngCodMovBan};
    }

    /**
     * @description Actualizar estado cheque: de EN(entregado) a EM(Emitido)
     * @param req 
     * @returns object
    */
    async updateReversa(req: Request) {
        const cnx: CnxInterface = req.conn;
        const codEmpresa        = Number(req.params.codEmpresa);
        const codMovBancos      = req.params.codMovBancos;

        const objClaves: BanControlChequeClavesInterface = {
            codEmpresa,
            codMovBancos
        };

        const payload: BanControlChequeProcesoInterface = {
            fechaEntregaCheque : null
        };

        await new BanControlChequeComponent().updateEstado(
            cnx,
            objClaves,
            BanControlChequeEstadoEnum.Emitido,
            payload
        );
    }

    delete(req: Request) {
        throw new Error('Method not implemented.');
    }
    
}