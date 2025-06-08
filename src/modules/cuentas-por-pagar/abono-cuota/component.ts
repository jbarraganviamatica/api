import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import CxpAbonoCuotaRepository from './repository';
import { NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { CxpAbonoCuotaModel } from '../../../entities/cxpAbonoCuotaModel';
import { CxpAbonoCuotaCondicionesInterface, CxpAbonoCuotaProcesoInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpAbonoCuota.interface';

export default class CxpAbonoCuotaComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error('Method not implemented.');
    }

    getMaxSecAbonoByCodMovimiento(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number
    ) {
        return new CxpAbonoCuotaRepository().getMaxSecAbonoByCodMovimiento(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento
        );
    }

    getBySecMovPago(
        cnx: CnxInterface,
        codEmpresa: number,
        secMovPago: number
    ) {
        return new CxpAbonoCuotaRepository().getBySecMovPago(
            cnx.cnxConsulta,
            codEmpresa,
            secMovPago
        );
    }

    getAllByCodMovimiento(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number
    ) {
        return new CxpAbonoCuotaRepository().getAllByCodMovimiento(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento
        );
    }

    getTipoPagoByCondiciones(
        cnx: CnxInterface,
        objCond: CxpAbonoCuotaCondicionesInterface,
    ) {
        return new CxpAbonoCuotaRepository().getTipoPagoByCondiciones(
            cnx.cnxConsulta,
            objCond
        );
    }

    async insert(cnx: CnxInterface, payload: CxpAbonoCuotaProcesoInterface) {
        try {

            const cxpAbonoCuotaModel = payload as CxpAbonoCuotaModel;
           
            const respIngresar = await new CxpAbonoCuotaRepository().insert(cnx.cnxProceso, cxpAbonoCuotaModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('abono cuota'));
            
            return payload.secCuota
            
        } catch (error) {
            throw error;
        }
    }
    
    update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number, 
        payload: any
    ) {
        throw new Error('Method not implemented.');
    }
    
    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error('Method not implemented.');
    }

}