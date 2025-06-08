import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { 
    CxpImptoMovDocProveedorInterface, 
    CxpImptoMovimientoClavesInterface, 
    CxpImptoMovimientoProcesoInterface 
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpImptoMovimiento.interface';
import CxpImptoMovimientoRepository from './repository';
import { CxpImpMovimientosModel } from '../../../entities/cxpImpMovimientosModel';
import { NO_INGRESA_REGISTRO, NO_ELIMINA_REGISTRO } from '../../../globals/seguridad/mensajes';

export default class CxpImptoMovimientoComponent implements ComponentInterface {
    
    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error("Method not implemented.");
    }

    getAllDocProveedorByCodMovimiento(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number
    ) {
        return new CxpImptoMovimientoRepository().getAllDocProveedorByCodMovimiento(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento
        );
    }

    getByCodMovimiento(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number
    ) {
        return new CxpImptoMovimientoRepository().getByCodMovimiento(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento
        );
    }
    
    async insert(cnx: CnxInterface, payload: CxpImptoMovimientoProcesoInterface) {
        try {
            const cxpImptoMovimientoRepository = new CxpImptoMovimientoRepository();

            const { codEmpresa, codMovimiento } = payload;

            const [ datoSecuencia ] = await cxpImptoMovimientoRepository.getMaxSecImpFactura(
                cnx.cnxConsulta,
                codEmpresa,
                codMovimiento
            );

            let secImpFactura = 1;

            if (datoSecuencia.secImpFactura)
                secImpFactura = datoSecuencia.secImpFactura + 1;

            const cxpImpMovimientosModel         = payload as CxpImpMovimientosModel;
            cxpImpMovimientosModel.secImpFactura = secImpFactura;
            
            const respIngresar = await cxpImptoMovimientoRepository.insert(cnx.cnxProceso, cxpImpMovimientosModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('imp movimientos'));
                
            return cxpImpMovimientosModel.secImpFactura;
        } catch (error) {
            throw error;
        }
    }

    async insertDocProveedor(cnx: CnxInterface, payload: CxpImptoMovDocProveedorInterface) {
        try {
            const cxpImpMovimientosModel = payload as CxpImpMovimientosModel;

            const respIngresar = await new CxpImptoMovimientoRepository().insert(cnx.cnxProceso, cxpImpMovimientosModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `impuesto movimiento (cod sec imp factura: ${ cxpImpMovimientosModel.secImpFactura })`
                ));
                
            return cxpImpMovimientosModel.secImpFactura;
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
        throw new Error("Method not implemented.");
    }
    
    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error("Method not implemented.");
    }
    
    async hardDelete(cnx: CnxInterface, objCondiciones: CxpImptoMovimientoClavesInterface) {
        try {
            const respEliminar = await new CxpImptoMovimientoRepository().hardDelete(
                cnx.cnxProceso,
                objCondiciones
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('imp movimientos'));
            
            return objCondiciones.secImpFactura;
        } catch (error) {
            throw error;           
        }
    }
    
}