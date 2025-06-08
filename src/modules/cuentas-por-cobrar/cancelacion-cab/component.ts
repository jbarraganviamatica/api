import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { 
    CxcCancelacionCabProcesoInterface
 } from '../../../interfaces/cuentas-por-cobrar/cxcCancelacionCab.interface';
import { SecuenciaLargaGetInterface } from '../../../interfaces/seguridad/secuenciaLarga.interface';
import { SegSucursalParametroModel } from '../../../entities/segSucursalParametroModel';
import { SecuenciaLargaControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import { CxcCabCancelacionModel } from '../../../entities/cxcCabCancelacionModel';
import CxcCancelacionCabRepository from './repository';
import { NO_ACTUALIZA_REGISTRO, NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';

export default class CxcCancelacionCabComponent implements ComponentInterface {
   
    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error('Method not implemented.');
    }

    async insert(cnx: CnxInterface, payload: CxcCancelacionCabProcesoInterface) {
        try {
            const { codEmpresa, codSucursal } = payload;

            const objCondSecuenciaLarga: SecuenciaLargaGetInterface = {
                codEmpresa,
                codSucursal,
                codParamSec                : 'cod_cab_cancelacion',
                SegSucursalParametroModelMS: SegSucursalParametroModel
            };

            const { secuenciaLarga } = await new SecuenciaLargaControllerLib().getSecuenciaLarga(cnx, objCondSecuenciaLarga);

            const cxcCabCancelacionModel             = payload as CxcCabCancelacionModel;
            cxcCabCancelacionModel.codCabCancelacion = secuenciaLarga;
            cxcCabCancelacionModel.codUsuarioIng     = global.usuarioSistema.codUsuario;
            cxcCabCancelacionModel.fecIngreso        = new Date();

            const respIngresar = await new CxcCancelacionCabRepository().insert(cnx.cnxProceso, cxcCabCancelacionModel);

            if (!respIngresar) 
                throw new Error(NO_INGRESA_REGISTRO('cab cancelacion'));

            return secuenciaLarga;
        } catch (error) {
            throw error;
        }
    }

    getByCodCabCancelacion(
        cnx: CnxInterface,
        codEmpresa: number,
        codCabCancelacion: string
    ) {
        return new CxcCancelacionCabRepository().getByCodCabCancelacion(
            cnx.cnxConsulta,
            codEmpresa,
            codCabCancelacion
        );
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