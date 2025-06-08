import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { BanChequeraClavesCtaBancInterface, BanChequeraClavesInterface, BanChequeraProcesoInterface } from '../../../interfaces/financiero/bancos/banChequera.interface';
import { CajBankChequeraModel } from '../../../entities/cajBankChequeraModel';
import { NO_ACTUALIZA_REGISTRO, NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';
import BanChequeraRepository from './repository';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import { SegEmpresaParametroModel } from '../../../entities/segEmpresaParametroModel';

export default class BanChequeraComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error('Method not implemented.');
    }

    getMaxCodChequera(
        cnx: CnxInterface,
        codEmpresa: number,
        codMaestroBancos: number
    ) {
        return new BanChequeraRepository().getMaxCodChequera(
            cnx.cnxConsulta,
            codEmpresa,
            codMaestroBancos
        );
    }
    
    async insert(cnx: CnxInterface, payload: BanChequeraProcesoInterface) {
        try {
            const cajBankChequeraModel          = payload as CajBankChequeraModel;
            cajBankChequeraModel.codUsuarioIng  = global.usuarioSistema.codUsuario;
            cajBankChequeraModel.fecIngreso     = new Date();
            cajBankChequeraModel.estadoCheque   = 'A';
            cajBankChequeraModel.nroActual      = cajBankChequeraModel.nroSerieInicial;

            const respIngresar = await new BanChequeraRepository().insert(cnx.cnxProceso, cajBankChequeraModel);

            if(!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('chequera'));

            return cajBankChequeraModel.codMaestroBancos;

        } catch (error) {
            throw error;
        }
    }

    async insertChequera(cnx: CnxInterface, payload: BanChequeraProcesoInterface) {
        try {
            
            const cajBankChequeraModel          = payload as CajBankChequeraModel;
            
            let { valParametro } = await new SegEmpresaParametroControllerLib().getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                'cod_chequera'
            );
            
            cajBankChequeraModel.codChequera    = valParametro;
            cajBankChequeraModel.codUsuarioIng  = global.usuarioSistema.codUsuario;
            cajBankChequeraModel.fecIngreso     = new Date();
            cajBankChequeraModel.estadoCheque   = 'A';
            cajBankChequeraModel.nroActual      = cajBankChequeraModel.nroSerieInicial;

            const respIngresar = await new BanChequeraRepository().insert(cnx.cnxProceso, cajBankChequeraModel);

            if(!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('chequera'));

            return cajBankChequeraModel.codMaestroBancos;

        } catch (error) {
            throw error;
        }
    }
    
    update(cnx: CnxInterface, codEmpresa: number, cod: number, payload: any) {
        throw new Error('Method not implemented.');
    }

    async updateByCods(
        cnx: CnxInterface,
        objCondiciones: BanChequeraClavesInterface,
        payload: BanChequeraProcesoInterface
    ) {
        try {
            const cajBankChequeraModel          = payload as unknown as CajBankChequeraModel;
            cajBankChequeraModel.codUsuarioAct  = global.usuarioSistema.codUsuario;
            cajBankChequeraModel.fecActualiza   = new Date();
            
            const respActualizar = await new BanChequeraRepository().updateByCods(
                cnx.cnxProceso,
                objCondiciones,
                cajBankChequeraModel
            );
            
            if(respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO(
                    `det chequera (${cajBankChequeraModel.codChequera})`
                ));

            return objCondiciones.codMaestroBancos;

        }catch(error) {
            throw error;
        }
    }

    async updateNroActualByCods(
        cnx: CnxInterface,
        objCondiciones: BanChequeraClavesCtaBancInterface,
        nroActual: number
    ) {
        try {
            const {
                codMaestroBancos,
                codChequera,
                nroCuentaBancaria
            }= objCondiciones;

            const cajBankChequeraModel = new CajBankChequeraModel();
            
            cajBankChequeraModel.nroActual     = nroActual + 1;
            cajBankChequeraModel.codUsuarioAct = global.usuarioSistema.codUsuario;
            cajBankChequeraModel.fecActualiza  = new Date();

            const respActualizar = await new BanChequeraRepository().updateByNroCuentaBancaria(
                cnx.cnxProceso,
                objCondiciones,
                cajBankChequeraModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO(
                    `chequera (cod maestro bancos: ${ codMaestroBancos }, cod chequera: ${ codChequera }, nroCuentaBancaria: ${ nroCuentaBancaria })`
                ));
            
            return {
                codMaestroBancos,
                codChequera
            };
        } catch (error) {
            throw error;
        }
    } 
    
    delete(cnx: CnxInterface, codEmpresa: number, cod: number) {
        throw new Error('Method not implemented.');
    }
    
}