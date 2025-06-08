import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { InvEmbarqueMovCxpModel } from '../../../entities/invEmbarqueMovCxpModel';
import { NO_ACTUALIZA_REGISTRO } from '../../../globals/seguridad/mensajes';
import CxpImpEmbarqueMovRepository from './repository';
export default class CxpImpEmbarqueMovComponent implements ComponentInterface {
   
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error('Method not implemented.');
    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error('Method not implemented.');
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error('Method not implemented.');
    }
    
    async updateEstado(
        cnx: CnxInterface, 
        codEmpresa: number,
        codEmbarque: number, 
        estado: string
    ) {
        try {
            const invEmbarqueMovCxpModel         = new  InvEmbarqueMovCxpModel;
            invEmbarqueMovCxpModel.codUsuarioAct = global.usuarioSistema.codUsuario;
            invEmbarqueMovCxpModel.fecActualiza  = new Date();
            invEmbarqueMovCxpModel.estado = estado;

            const respActualizar = await new CxpImpEmbarqueMovRepository().update(
                cnx.cnxProceso, 
                codEmpresa,
                codEmbarque,
                invEmbarqueMovCxpModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('embarque mov'));
                
            return codEmbarque;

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