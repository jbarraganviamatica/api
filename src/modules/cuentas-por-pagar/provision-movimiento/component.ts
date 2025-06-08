import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { CxpProvisionMovDocProveedorCuentaInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpProvisionMovimiento.interface';
import { CxpProvicionMovimientosModel } from '../../../entities/CxpProvicionMovimientosModel';
import CxpProvisionMovimientoRepository from './repository';
import { NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';

export default class CxpProvisionMovimientoComponent implements ComponentInterface {
    
    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error('Method not implemented.');
    }

    getAllDocProveedorByCodMovimiento(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number
    ) {
        return new CxpProvisionMovimientoRepository().getAllDocProveedorByCodMovimiento(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento
        );
    }

    getAllByCodMovimiento(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number
    ) {
        return new CxpProvisionMovimientoRepository().getAllByCodMovimiento(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento
        );
    }
    
    insert(cnx: CnxInterface, payload: any) {
        throw new Error('Method not implemented.');
    }

    async insertDocProveedor(cnx: CnxInterface, payload: CxpProvisionMovDocProveedorCuentaInterface) {
        try {
            const cxpProvicionMovimientosModel         = payload as CxpProvicionMovimientosModel;
            cxpProvicionMovimientosModel.codUsuarioIng = global.usuarioSistema.codUsuario;
            cxpProvicionMovimientosModel.fecIngreso    = new Date();

            const respIngresar = await new CxpProvisionMovimientoRepository().insert(cnx.cnxProceso, cxpProvicionMovimientosModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `provision movimiento (sec provicion: ${ cxpProvicionMovimientosModel.secProvicion })`
                ));
                
            return cxpProvicionMovimientosModel.secProvicion;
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