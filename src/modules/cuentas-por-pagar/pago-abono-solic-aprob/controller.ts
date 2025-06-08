import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { 
    CxpPagoAbonoSolicAprobGetAllInterface,
    CxpPagoAbonoSolicAprobDenegarInterface,
    CxpPagoAbonoSolicAprobUpdateInterface
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpPagoAbonoSolicAprob.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import CxpPagoAbonoSolicAprobComponent from './component';
import { EntityManager } from 'typeorm';
import CxpCuotaMovimientoComponent from '../cuota-movimiento/component';
import { CxpCuotaMovimientoModel } from '../../../entities/cxpCuotaMovimientoModel';

export default class CxpPagoAbonoSolicAprobController implements ControllerInterface {
    
    /**
     * @description Lista pago abonos solicitudes aprobadas por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CxpPagoAbonoSolicAprobGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CxpPagoAbonoSolicAprobComponent().getAll(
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

    /**
     * @description Actualiza est aprobacion de cuota movimiento
     * @param req 
     * @returns object
     */
     async denegar(req: Request) {
        const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                     cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const payload       = req.body as CxpPagoAbonoSolicAprobDenegarInterface;
                const {
                    codEmpresa,
                    arrObjPagoAbono
                } = payload

                if(arrObjPagoAbono.length > 0){
                    await this.actArrObjActCuotaMov(
                        cnxTran,
                        codEmpresa,
                        arrObjPagoAbono,
                    );
                }

                return {
                    codEmpresa
                };

            } catch (error) {
                throw error;
            }
        });
    }
    
    private async actArrObjActCuotaMov(
        cnx: CnxInterface,
        codEmpresa: number,
        arrObjMov: CxpPagoAbonoSolicAprobUpdateInterface[],
    ) {
        try {
            
            const cxpCuotaMovimientoComponent = new CxpCuotaMovimientoComponent();
            for(const objMov of arrObjMov) { 
                const {codMovimiento, secCuota} = objMov
                const cxpCuotaMovimientoModel = new CxpCuotaMovimientoModel()
                cxpCuotaMovimientoModel.estAprobacion = ''
                cxpCuotaMovimientoModel.secCuota = secCuota
                await cxpCuotaMovimientoComponent.update(
                    cnx,
                    codEmpresa,
                    codMovimiento,
                    cxpCuotaMovimientoModel
                ); 
            }

            return true;

        } catch (error) {
            throw error;
        }
    }

    update(req: Request) {
        throw new Error('Method not implemented.');
    }
    
    delete(req: Request) {
        throw new Error('Method not implemented.');
    }

}
