import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { 
    CxpAprobSolicPagoGetAllInterface,
    CxpAprobSolicPagoInterface,
    CxpAprobSolicPagoUpdateInterface,
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpAprobSolicPago.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import CxpAprobSolicPagoComponent from './component';
import { EntityManager } from 'typeorm';
import CxpCuotaMovimientoComponent from '../cuota-movimiento/component';
import { CxpCuotaMovimientoClavesInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpCuotaMovimiento.interface';
import CxpMovimientoComponent from '../movimiento/component';
import { CxpMovimientosModel } from '../../../entities/cxpMovimientosModel';

export default class CxpAprobSolicPagoController implements ControllerInterface {
    
    /**
     * @description Lista aprobacion de solicitudes de pago por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CxpAprobSolicPagoGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CxpAprobSolicPagoComponent().getAll(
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
     * @description Actualiza est aprobacion de movimiento y cuota movimiento
     * @param req 
     * @returns object
     */
     async aprobar(req: Request) {
        const cnx: CnxInterface = req.conn;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                     cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };
                const payload = req.body as CxpAprobSolicPagoInterface;
                const {
                    codEmpresa,
                    arrObjPago
                } = payload;

                if(arrObjPago.length > 0){
                    await this.updateArrMovimientos(
                        cnxTran,
                        codEmpresa,
                        arrObjPago,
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
    
    private async updateArrMovimientos(
        cnx: CnxInterface,
        codEmpresa: number,
        arrObjMov: CxpAprobSolicPagoUpdateInterface[],
    ) {
        try {
            
            const cxpCuotaMovimientoComponent = new CxpCuotaMovimientoComponent();
            const cxpMovimientoComponent = new CxpMovimientoComponent();
            const cxpMovimientosModel = new CxpMovimientosModel;

            const fecha = new Date();
            const mes = (fecha.getMonth() + 1).toString().padStart(2, '0');
            const dia = fecha.getDate().toString().padStart(2, '0');

            cxpMovimientosModel.estAprobacion = 'A';
            cxpMovimientosModel.fecAprobacion = `${fecha.getFullYear()}-${mes}-${dia}`;
            for(const objMov of arrObjMov) { 
                const objCond: CxpCuotaMovimientoClavesInterface = {
                    codEmpresa,
                    codMovimiento: objMov.codMovimiento,
                    secCuota: objMov.secCuota
                };         
                await cxpCuotaMovimientoComponent.updateAprobarCuota(
                    cnx,
                    objCond
                ); 

                await cxpMovimientoComponent.update(
                    cnx,
                    codEmpresa,
                    objMov.codMovimiento,
                    cxpMovimientosModel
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
