import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import CxcDocCobrarRepository from './repository';
import { NO_INGRESA_REGISTRO, NO_ACTUALIZA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { 
    CxcCuotaMovimientoClavesInterface,
    CxcCuotaMovimientoNotaCreditoInterface,
    CxcCuotaMovimientoProcesoInterface 
} from '../../../interfaces/cuentas-por-cobrar/cxcCuotaMovimiento.interface';
import { CxcCuotaMovimientosModel } from '../../../entities/cxcCuotaMovimientosModel';
import CxcCuotaMovimientoRepository from './repository';

export default class CxcCuotaMovimientoComponent implements ComponentInterface {
    
    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error('Method not implemented.');
    }

    async insert(cnx: CnxInterface, payload: CxcCuotaMovimientoProcesoInterface) {
        try {
            const cxcCuotaMovimientosModel = payload as CxcCuotaMovimientosModel;
            
            const respIngresar = await new CxcDocCobrarRepository().insert(cnx.cnxProceso, cxcCuotaMovimientosModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('cuota movimiento'));
            
            return cxcCuotaMovimientosModel.codDocCobrar;
        } catch (error) {
            throw error;
        }
    }
    
    async update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codDocCobrar: string, 
        payload: CxcCuotaMovimientoProcesoInterface
    ) {
        try {
            const cxcCuotaMovimientosModel         = payload as CxcCuotaMovimientosModel;
            cxcCuotaMovimientosModel.fecUltimoPago = new Date();

            const respActualizar = await new CxcCuotaMovimientoRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codDocCobrar,
                cxcCuotaMovimientosModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO(
                    `cuota movimiento (cod doc cobrar: ${ codDocCobrar })`
                ));
                
            return codDocCobrar;
            
        } catch (error) {
            throw error;
        }
    }

    async updateNotaCredito(
        cnx: CnxInterface,
        condiciones: CxcCuotaMovimientoClavesInterface,
        payload: CxcCuotaMovimientoNotaCreditoInterface
    ) {
        try {
            const cxcCuotaMovimientosModel = payload as CxcCuotaMovimientosModel;

            const respActualizar = await new CxcDocCobrarRepository().updateNotaCredito(
                cnx.cnxProceso,
                condiciones,
                cxcCuotaMovimientosModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO(
                    `cuota movimiento (cod doc cobrar: ${ condiciones.codDocCobrar }, sec cuota: ${ condiciones.secCuota })`
                ));
                
            return condiciones.codDocCobrar;
        } catch (error) {
            throw error;
        }
    }

    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error('Method not implemented.');
    }


}