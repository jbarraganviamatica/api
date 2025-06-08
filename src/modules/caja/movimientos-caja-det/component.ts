
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { CajBankMoviminetoCajaDetProcesoInterface } from '../../../interfaces/financiero/caja/cajBankMovimientoCajaDet.interface';
import { CajBankMovimientoCajaDetalleModel } from '../../../entities/cajBankMovimientoCajaDetalleModel';
import { NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';
import CajBankMovimientoCajaDetRepository from './repository';

export default class CajBankMovimientoCajDetComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error('Method not implemented.');
    }

    async insert(
        cnx: CnxInterface,
        payload: CajBankMoviminetoCajaDetProcesoInterface,
    ) {
        try {

            const cajBankMovimientoCajaDetalleModel              = payload as CajBankMovimientoCajaDetalleModel;
            
            const respIngresar = await new CajBankMovimientoCajaDetRepository().insert(cnx.cnxProceso, cajBankMovimientoCajaDetalleModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('det mov caja'));
            
            return cajBankMovimientoCajaDetalleModel.secMovimientoCaja;

        } catch (error) {
            throw error;
        }
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error('Method not implemented.');
    }
    delete(cnx: CnxInterface, codEmpresa: number, cod: string | number) {
        throw new Error('Method not implemented.');
    }

   
}