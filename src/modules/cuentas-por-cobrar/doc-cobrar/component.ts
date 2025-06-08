import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { 
    CxcDocCobrarProcesoInterface, 
    CxcDocCobrarChequeInterface, 
    CxcDocCobrarNotaCreditoInterface, 
} from '../../../interfaces/cuentas-por-cobrar/cxcDocCobrar.interface';
import { CxcDocCobrarModel } from '../../../entities/cxcDocCobrarModel';
import { SecuenciaLargaGetInterface } from '../../../interfaces/seguridad/secuenciaLarga.interface';
import { SegSucursalParametroModel } from '../../../entities/segSucursalParametroModel';
import { SecuenciaLargaControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import CxcDocCobrarRepository from './repository';
import { NO_INGRESA_REGISTRO, NO_ACTUALIZA_REGISTRO } from '../../../globals/seguridad/mensajes';

export default class CxcDocCobrarComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error('Method not implemented.');
    }

    getByCodDocCobrar(
        cnx: CnxInterface,
        codEmpresa: number,
        codDocCobrar: string
    ) {
        return new CxcDocCobrarRepository().getByCodDocCobrar(
            cnx.cnxConsulta,
            codEmpresa,
            codDocCobrar
        );
    }

    getByCodCabFactura(
        cnx: CnxInterface,
        codEmpresa: number,
        codCabFactura: string
    ) {
        return new CxcDocCobrarRepository().getByCodCabFactura(
            cnx.cnxConsulta,
            codEmpresa,
            codCabFactura
        );
    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error('Method not implemented.');
    }

    async insertTransaccion(
        cnx: CnxInterface, 
        payload: CxcDocCobrarProcesoInterface | CxcDocCobrarChequeInterface,
        numInvocAntSecuencia: number
    ) {
        try {
            const { codEmpresa, codSucursal } = payload;

            const objCondSecuenciaLarga: SecuenciaLargaGetInterface = {
                codEmpresa,
                codSucursal,
                codParamSec                : 'cod_doc_cobrar',
                SegSucursalParametroModelMS: SegSucursalParametroModel
            };

            const { secuenciaLarga } = await new SecuenciaLargaControllerLib().getSecuenciaLarga(
                cnx, 
                objCondSecuenciaLarga,
                numInvocAntSecuencia
            );

            const cxcDocCobrarModel         = payload as CxcDocCobrarModel;
            cxcDocCobrarModel.codDocCobrar  = secuenciaLarga;
            cxcDocCobrarModel.codUsuarioIng = global.usuarioSistema.codUsuario;
            cxcDocCobrarModel.fecIngreso    = new Date();

            const respIngresar = await new CxcDocCobrarRepository().insert(cnx.cnxProceso, cxcDocCobrarModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `doc cobrar (cod doc cobrar: ${ secuenciaLarga })`
                ));
            
            return secuenciaLarga;
        } catch (error) {
            throw error;
        }
    }

    async updateNotaCredito(
        cnx: CnxInterface,
        codEmpresa: number,
        codDocCobrar: string,
        payload: CxcDocCobrarNotaCreditoInterface
    ) {
        try {
            const cxcDocCobrarModel         = payload as CxcDocCobrarModel;
            cxcDocCobrarModel.codUsuarioAct = global.usuarioSistema.codUsuario;
            cxcDocCobrarModel.fecActualiza  = new Date();

            const respActualizar = await new CxcDocCobrarRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codDocCobrar,
                cxcDocCobrarModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO(
                    `doc cobrar (cod doc cobrar: ${ codDocCobrar })`
                ));
                
            return codDocCobrar;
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