import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { 
    CxpCuotaMovimientoClavesInterface, 
    CxpCuotaMovimientoValoresCuotaInterface, 
    CxpCuotaMovimientoProcesoInterface, 
    CxpCuotaMovimientoAnulacionDocInterface
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpCuotaMovimiento.interface';
import CxpCuotaMovimientoRepository from './repository';
import { CxpCuotaMovimientoModel } from "../../../entities/cxpCuotaMovimientoModel";
import { NO_INGRESA_REGISTRO, NO_ACTUALIZA_REGISTRO } from '../../../globals/seguridad/mensajes';

export default class CxpCuotaMovimientoComponent implements ComponentInterface {
    
    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error("Method not implemented.");
    }

    getByCodMovimientoAndSecCuota(
        cnx: CnxInterface,
        codEmpresa: number,        
        codMovimiento: number,
        secCuota: number
    ) {
        return new CxpCuotaMovimientoRepository().getByCodMovimientoAndSecCuota(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento,
            secCuota
        );
    }

    getSaldoByCodMovimiento(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number
    ) {
        return new CxpCuotaMovimientoRepository().getSaldoByCodMovimiento(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento
        );
    }

    getAllByCodCodMovimiento(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number
    ) {
        return new CxpCuotaMovimientoRepository().getAllByCodCodMovimiento(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento
        );
    }
    
    async insert(cnx: CnxInterface, payload: CxpCuotaMovimientoProcesoInterface) {
        try {
            const cxpCuotaMovimientoRepository = new CxpCuotaMovimientoRepository(); 
            
            const { 
                codEmpresa, 
                codMovimiento,
                fecVencimiento 
            } = payload;
            
            const [ datoSecuencia ] = await cxpCuotaMovimientoRepository.getMaxSecCuota(
                cnx.cnxConsulta,
                codEmpresa,
                codMovimiento
            );

            let secCuota = 1;

            if (datoSecuencia.secCuota)
                secCuota = datoSecuencia.secCuota + 1;

            const cxpCuotaMovimientoModel          = payload as CxpCuotaMovimientoModel;
            cxpCuotaMovimientoModel.secCuota       = secCuota;
            cxpCuotaMovimientoModel.fecVencimiento = fecVencimiento 
                ? new Date(`${ fecVencimiento } 00:00:00`)
                : null;
            
            const respIngresar = await cxpCuotaMovimientoRepository.insert(cnx.cnxProceso, cxpCuotaMovimientoModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('cuota movimiento'));
                
            return cxpCuotaMovimientoModel.secCuota;
        } catch (error) {
            throw error;
        }
    }
    
    async update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codMovimiento: number, 
        payload: CxpCuotaMovimientoProcesoInterface
    ) {
        try {
            const { secCuota } = payload;
            delete payload.secCuota;

            const objCondiciones: CxpCuotaMovimientoClavesInterface = {
                codEmpresa,
                codMovimiento,
                secCuota
            };

            const cxpCuotaMovimientoModel = payload as CxpCuotaMovimientoModel;

            const respEliminar = await new CxpCuotaMovimientoRepository().updateByCods(
                cnx.cnxProceso,
                objCondiciones,
                cxpCuotaMovimientoModel
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('cuota movimiento'));
                
            return secCuota;
        } catch (error) {
            throw error;
        }        
    }

    async updateValoresCuota(
        cnx: CnxInterface,
        condiciones: CxpCuotaMovimientoClavesInterface,
        payload: CxpCuotaMovimientoValoresCuotaInterface
    ) {
        try {
            const cxpCuotaMovimientoModel = payload as CxpCuotaMovimientoModel;

            const respActualizar = await new CxpCuotaMovimientoRepository().updateByCods(
                cnx.cnxProceso,
                condiciones,
                cxpCuotaMovimientoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO(
                    `cuota movimiento ( cod movimiento: ${ condiciones.codMovimiento }, sec cuota: ${ condiciones.secCuota })`
                ));
                
            return condiciones.codMovimiento;
        } catch (error) {
            throw error;
        }
    }

    async updateDenegarCuota(
        cnx: CnxInterface,
        condiciones: CxpCuotaMovimientoClavesInterface
    ) {
        try {
            const cxpCuotaMovimientoModel = new CxpCuotaMovimientoModel();

            cxpCuotaMovimientoModel.estAprobacion = '';

            const respActualizar = await new CxpCuotaMovimientoRepository().updateByCods(
                cnx.cnxProceso,
                condiciones,
                cxpCuotaMovimientoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO(
                    `cuota movimiento (cod movimiento: ${ condiciones.codMovimiento }, sec cuota: ${ condiciones.secCuota })`
                ));  
                
            return condiciones.codMovimiento;
        } catch (error) {
            throw error;
        }
    }

    async updateAprobarCuota(
        cnx: CnxInterface,
        condiciones: CxpCuotaMovimientoClavesInterface
    ) {
        try {
            const cxpCuotaMovimientoModel = new CxpCuotaMovimientoModel();

            cxpCuotaMovimientoModel.estAprobacion = 'AP';

            const respActualizar = await new CxpCuotaMovimientoRepository().updateByCods(
                cnx.cnxProceso,
                condiciones,
                cxpCuotaMovimientoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO(
                    `cuota movimiento (cod movimiento: ${ condiciones.codMovimiento }, sec cuota: ${ condiciones.secCuota })`
                ));  
                
            return condiciones.codMovimiento;
        } catch (error) {
            throw error;
        }
    }

    async updateEstadoPagado(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codMovimiento: number, 
        payload: CxpCuotaMovimientoAnulacionDocInterface
    ) {
        try {

            const cxpCuotaMovimientoModel = payload as CxpCuotaMovimientoModel;
            const resp = await new CxpCuotaMovimientoRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codMovimiento,
                cxpCuotaMovimientoModel
            );

            if (resp.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('cuota movimiento'));
                
            return codMovimiento;

        } catch (error) {
            throw error;
        }        
    }

    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error("Method not implemented.");
    }
    
}