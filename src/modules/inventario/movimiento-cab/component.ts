import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { InvCabMovimientoModel } from '../../../entities/invCabMovimientoModel';
import InvCabMovimientoRepository from './repository';
import { NO_ACTUALIZA_REGISTRO } from '../../../globals/seguridad/mensajes';

export default class InvCabMovimientoComponent implements ComponentInterface {
    
    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error('Method not implemented.');
    }
    
    insert(cnx: CnxInterface, payload: any) {
        throw new Error('Method not implemented.');
    }
    
    update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number, 
        payload: any
    ) {
        throw new Error('Method not implemented.');
    }

    async updateDocProveedor(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codMovimiento: string, 
        concepto: string
    ) {
        try {
            const invCabMovimientoModel         = new InvCabMovimientoModel();
            invCabMovimientoModel.concepto      = concepto;
            invCabMovimientoModel.fecActualiza  = new Date();
            invCabMovimientoModel.codUsuarioAct = global.usuarioSistema.codUsuario;

            const respActualizar = await new InvCabMovimientoRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codMovimiento,
                invCabMovimientoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('cab movimiento'));
                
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
        throw new Error('Method not implemented.');
    }


}