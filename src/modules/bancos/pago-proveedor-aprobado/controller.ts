import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CxpPagoProveedorGetAllInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpPagoProveedor.interface';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import BanPagoProveedorAprobadoComponent from './component';
import { CxpPagoProveedorAprobadoDenegarInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpPagoProveedorAprobado.interface';
import { CxpCuotaMovimientoClavesInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpCuotaMovimiento.interface';
import CxpCuotaMovimientoComponent from '../../cuentas-por-pagar/cuota-movimiento/component';
import { EntityManager } from 'typeorm';

export default class BanPagoProveedorAprobadoController implements ControllerInterface {
    
    /**
     * @description Listar pago proveedores aprobados por filtros
     * @param req 
     * @returns array
     */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CxpPagoProveedorGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new BanPagoProveedorAprobadoComponent().getAllAvanzado(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Actualiza cxp cuota movimiento por cod movimiento y sec cuota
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

                const { codEmpresa, movimientos } = req.body as CxpPagoProveedorAprobadoDenegarInterface;
    
                const cxpCuotaMovimientoComponent = new CxpCuotaMovimientoComponent();
    
                for (const reg of movimientos) {
                    const condCuotaMovimiento: CxpCuotaMovimientoClavesInterface = {
                        ...reg,
                        codEmpresa
                    };
                    
                    await cxpCuotaMovimientoComponent.updateDenegarCuota(cnxTran, condCuotaMovimiento);
                }

                return {
                    movimientos
                };
            } catch (error) {
                throw error;     
            };
        });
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