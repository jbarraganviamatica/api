import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { 
    CxcCancelacionDetCondicionInterface, 
    CxcCancelacionDetProcesoInterface, 
    CxcCancelacionDetTarjetaCreditoInterface } from '../../../interfaces/cuentas-por-cobrar/cxcCancelacionDet.interface';
import { CxcDetCancelacionModel } from '../../../entities/cxcDetCancelacionModel';
import CxcCancelacionDetRepository from './repository';
import { NO_ACTUALIZA_REGISTRO, NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';

export default class CxcCancelacionDetComponent implements ComponentInterface {
    
    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error('Method not implemented.');
    }

    async insert(cnx: CnxInterface, payload: CxcCancelacionDetProcesoInterface) {
        try {
            const cxcDetCancelacionModel         = payload as CxcDetCancelacionModel;
            cxcDetCancelacionModel.codUsuarioIng = global.usuarioSistema.codUsuario;
            cxcDetCancelacionModel.fecIngreso    = new Date();

            const respIngresar = await new CxcCancelacionDetRepository().insert(cnx.cnxProceso, cxcDetCancelacionModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `det cancelacion (cod det cancelacion: ${ cxcDetCancelacionModel.codDetCancelacion })`
                ));
                
            return cxcDetCancelacionModel.codDetCancelacion;
        } catch (error) {
            throw error;
        }
    }
    
    async updateTarjetaCredito(
        cnx: CnxInterface, 
        codEmpresa: number,
        objCondicion : CxcCancelacionDetCondicionInterface,
        payload: CxcCancelacionDetTarjetaCreditoInterface
    ) {
        try {
            const cxcDetCancelacionModel         = payload as CxcDetCancelacionModel;
            cxcDetCancelacionModel.codUsuarioAct = global.usuarioSistema.codUsuario;
            cxcDetCancelacionModel.fecActualiza  = new Date();

            const respActualizar = await new CxcCancelacionDetRepository().updateTarjetaCredito(
                cnx.cnxProceso,
                codEmpresa,
                objCondicion,
                cxcDetCancelacionModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO(
                    `det cancelacion (cod det cancelacion: ${ objCondicion.codDetCancelacion })`
                ));
                
            return objCondicion.codDetCancelacion;
            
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