import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { BanReimpresionChequeGetAllInterface, BanReimpresionChequeGetAllByCodMovsBancosInterface } from '../../../interfaces/bancos/reimpresion-cheque/banReimpresionCheque.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request, Response } from 'express';
import BanReimpresionChequeComponent from './component';
import { buildPdf } from './reportePdf';
import { NO_EXISTE_LISTADO } from '../../../globals/seguridad/mensajes';
import { buildXls } from './reporteXls';
import { REPORTE_NO_GENERADO } from '../../../globals/reportes/mensajes';

export default class BanReimpresionChequeController implements ControllerInterface {
    
    /**
     * @description Lista reimpresion cheques por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as BanReimpresionChequeGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new BanReimpresionChequeComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Genera pdf de reporte cheque
     * @param req 
     * @returns pdf
     */
    async reporteChequePdf(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as BanReimpresionChequeGetAllByCodMovsBancosInterface;

            const datosListado = await new BanReimpresionChequeComponent().getAllByCodMovBancos(cnx, payload);

            if (datosListado.length === 0)
                throw new Error(NO_EXISTE_LISTADO('cheques'));

            const doc = await buildPdf(
                cnx,
                payload.codEmpresa, 
                datosListado
            );

            return doc;
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Genera xls de reporte cheque
     * @param req 
     * @returns xls
     */
    async reporteChequeXls(req: Request, res: Response) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as BanReimpresionChequeGetAllByCodMovsBancosInterface;

            const datosListado = await new BanReimpresionChequeComponent().getAllByCodMovBancos(cnx, payload);

            if (datosListado.length === 0)
                throw new Error(NO_EXISTE_LISTADO('cheques'));

            const reporte = await buildXls(
                cnx,
                payload.codEmpresa,
                datosListado, 
                res
            );

            if (!reporte)
                throw new Error(REPORTE_NO_GENERADO);
            
            return reporte();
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