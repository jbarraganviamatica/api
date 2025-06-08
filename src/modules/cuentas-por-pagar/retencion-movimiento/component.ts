import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { CxpRetMovDocProveedorInterface, CxpRetMovCondicionesInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpRetMovimientos.interface';
import { CxpRetMovimientosModel } from '../../../entities/CxpRetMovimientosModel';
import CxpRetencionMovimientoRepository from './repository';
import { NO_ACTUALIZA_REGISTRO, NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';

export default class CxpRetencionMovimientoComponent implements ComponentInterface {
    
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
        return new CxpRetencionMovimientoRepository().getAllDocProveedorByCodMovimiento(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento
        );
    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error('Method not implemented.');
    }

    async insertDocProveedor(cnx: CnxInterface, payload: CxpRetMovDocProveedorInterface) {
        try {
            const cxpRetMovimientosModel         = payload as CxpRetMovimientosModel;
            cxpRetMovimientosModel.codUsuarioIng = global.usuarioSistema.codUsuario;
            cxpRetMovimientosModel.fecIngreso    = new Date();

            const respIngresar = await new CxpRetencionMovimientoRepository().insert(cnx.cnxProceso, cxpRetMovimientosModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `retencion movimiento (cod sec retencion: ${ cxpRetMovimientosModel.codSecRetencion })`
                ));
                
            return cxpRetMovimientosModel.codSecRetencion;
        } catch (error) {
            throw error;
        }
    }

    async updateNroSerieRetencion(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codMovimiento: number, 
        NroSerieRetencion: string
    ) {
        try {
            const cxpRetMovimientosModel         = new CxpRetMovimientosModel;
            cxpRetMovimientosModel.codUsuarioAct = global.usuarioSistema.codUsuario;
            cxpRetMovimientosModel.fecActualiza  = new Date();
            cxpRetMovimientosModel.nroSerieRetencion = NroSerieRetencion;

            const respActualizar = await new CxpRetencionMovimientoRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codMovimiento,
                cxpRetMovimientosModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('ret movimiento'));
            
            return codMovimiento;
        } catch (error) {
            throw error;
        }
    }

    async updateCodRetencion(
        cnx: CnxInterface, 
        objCondicion: CxpRetMovCondicionesInterface, 
        codRetencion: number
    ) {
        try {
            const cxpRetMovimientosModel         = new CxpRetMovimientosModel;
            cxpRetMovimientosModel.codUsuarioAct = global.usuarioSistema.codUsuario;
            cxpRetMovimientosModel.fecActualiza  = new Date();
            cxpRetMovimientosModel.codRetencion = codRetencion;

            const respActualizar = await new CxpRetencionMovimientoRepository().updateCodRetencion(
                cnx.cnxProceso,
                objCondicion,
                cxpRetMovimientosModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('ret movimiento'));
            
            return objCondicion.codMovimiento;
        } catch (error) {
            throw error;
        }
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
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