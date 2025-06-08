import { EntityManager } from 'typeorm';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { ConfReimpresionChequeGetAllInterface, ConfReimpresionChequeProcesoInterface } from '../../../interfaces/configuracion/confReimpresionCheque.interface';
import ConfReimpresionChequeComponent from './component';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';

export default class ConfReimpresionChequeController implements ControllerInterface {
    
    /**
     * @description Lista conf reimpresion cheque por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as ConfReimpresionChequeGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new ConfReimpresionChequeComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Lista conf reimpresion cheque por cod config reporte
     * @param req 
     * @returns object
     */
    async getByCodConfigReporte(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codEmpresa        = Number(req.params.codEmpresa);
            const codConfigReporte  = Number(req.params.codConfigReporte);

            const [ datosConf ] = await new ConfReimpresionChequeComponent().getByCodConfigReporte(
                cnx,
                codEmpresa,
                codConfigReporte
            );

            if (!datosConf)
                throw new Error(NO_EXISTE_REGISTRO('conf reimpresion cheque'));
                
            return datosConf;
        } catch (error) {
            throw error;
        }
    }
    
    /**
     * @description Ingresa conf reimpresion cheque
     * @param req 
     * @returns object
     */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                const payload = req.body as ConfReimpresionChequeProcesoInterface;

                const { fontSize } = payload;

                payload.fontSizeNomBeneficiario = fontSize;
                payload.fontSizeValorMovimiento = fontSize;
                payload.fontSizeValorTexto      = fontSize;
                payload.fontSizeFecMovimiento   = fontSize;

                delete payload.fontSize;

                const codConfigReporte = await new ConfReimpresionChequeComponent().insert(cnxTran, payload);

                return {
                    codConfigReporte
                };
            } catch (error) {
                throw error;
            }
        });
    }
    
    /**
     * @description Actualiza conf reimpresion cheque
     * @param req 
     * @returns object
     */
    async update(req: Request) {
        const cnx: CnxInterface = req.conn;
        const codEmpresa        = Number(req.params.codEmpresa);
        const codConfigReporte  = Number(req.params.codConfigReporte);

        const payload = req.body as ConfReimpresionChequeProcesoInterface;

        const { fontSize } = payload;

        payload.fontSizeNomBeneficiario = fontSize;
        payload.fontSizeValorMovimiento = fontSize;
        payload.fontSizeValorTexto      = fontSize;
        payload.fontSizeFecMovimiento   = fontSize;

        delete payload.fontSize;

        await new ConfReimpresionChequeComponent().update(
            cnx,
            codEmpresa,
            codConfigReporte,
            payload
        );

        return {
            codConfigReporte
        };
    }
    
    /**
     * @description Elimina conf reimpresion cheque (forma logica)
     * @param req 
     * @returns object
     */
    async delete(req: Request) {
        const cnx: CnxInterface = req.conn;
        const codEmpresa        = Number(req.params.codEmpresa);
        const codConfigReporte  = Number(req.params.codConfigReporte);

        await new ConfReimpresionChequeComponent().delete(
            cnx,
            codEmpresa,
            codConfigReporte
        );

        return {
            codConfigReporte
        };
    }

}