import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { 
    CxcControlDepositoClavesInterface,
    CxcControlDepositoDepGeneralInterface,
    CxcControlDepositoProcesoInterface, 
    CxcControlDepositoUpdateTarjetaCreditoInterface 
} from '../../../interfaces/cuentas-por-cobrar/cxcControlDeposito.interface';
import { CxcControlDepositosModel } from '../../../entities/cxcControlDepositosModel';
import { NO_ACTUALIZA_REGISTRO, NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';
import CxcControlDepositoRepository from './repository';
import { CxcCancelacionDetCondicionInterface } from '../../../interfaces/cuentas-por-cobrar/cxcCancelacionDet.interface';

export default class CxcControlDepositoComponent implements ComponentInterface {
    
    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error('Method not implemented.');
    }

    async insert(cnx: CnxInterface, payload: CxcControlDepositoProcesoInterface) {
        try {
            const cxcControlDepositosModel         = payload as CxcControlDepositosModel;
            cxcControlDepositosModel.codUsuarioIng = global.usuarioSistema.codUsuario;
            cxcControlDepositosModel.fecIngreso    = new Date();

            const respIngresar = await new CxcControlDepositoRepository().insert(cnx.cnxProceso, cxcControlDepositosModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `control deposito (cod det cancelacion: ${ cxcControlDepositosModel.codDetCancelacion })`
                ));
                
            return cxcControlDepositosModel.codDetCancelacion;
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