import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';

import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { 
    CajBankMovimientoCajaActualizaInterface,
    CajBankMovimientoCajaCabAutocompleteInterface, 
    CajBankMovimientoCajaCabProcesoInterface 
} from '../../../interfaces/financiero/caja/cajBankMovimientoCajaCab.interface';
import { CajBankMovimientoCajaModel } from '../../../entities/cajBankMovimientoCajaModel';
import { NO_ACTUALIZA_REGISTRO, NO_ELIMINA_REGISTRO, NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';
import CajBankMovimientoCajaCabRepository from './repository';
import { SegEmpresaParametroModel } from '../../../entities/segEmpresaParametroModel';

export default class CajBankMovimientoCajaCabComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error('Method not implemented.');
    }

    getAutocompleteValesPorLiquidar(
        cnx: CnxInterface,
        condiciones: CajBankMovimientoCajaCabAutocompleteInterface
    ) {
        return new CajBankMovimientoCajaCabRepository().getAutocompleteValesPorLiquidar(
            cnx.cnxConsulta,
            condiciones
        );
       
    }

    getBySecMovimientoCaja(
        cnx: CnxInterface,
        codEmpresa: number,        
        secMovimientoCaja: number
    ) {
        return new CajBankMovimientoCajaCabRepository().getBySecMovimientoCaja(
            cnx.cnxConsulta,
            codEmpresa,
            secMovimientoCaja
        );
    }

    getByNroVale(
        cnx: CnxInterface,
        codEmpresa: number,
        codCaja: number,
        nroVale: string,
    ) {
        return new CajBankMovimientoCajaCabRepository().getByNroVale(
            cnx.cnxConsulta,
            codEmpresa,
            codCaja,
            nroVale
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CajBankMovimientoCajaCabProcesoInterface,
    ) {
        try {
            const libParametros      = new SegEmpresaParametroControllerLib();
            const { valParametro } = await libParametros.getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                "sec_movimientos_caja"
              );
            
            const cajBankMovimientoCajaModel               = payload as CajBankMovimientoCajaModel;
            cajBankMovimientoCajaModel.secMovimientosCaja  = valParametro;
            cajBankMovimientoCajaModel.codUsuario          = global.usuarioSistema.codUsuario;
            cajBankMovimientoCajaModel.codUsuarioIng       = global.usuarioSistema.codUsuario;
            cajBankMovimientoCajaModel.fecIngreso          = new Date();
            
            const respIngresar = await new CajBankMovimientoCajaCabRepository().insert(cnx.cnxProceso, cajBankMovimientoCajaModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('cab mov caja'));
            
            return valParametro;
        } catch (error) {
            throw error;
        }
    }

    async updateAnulado(
        cnx: CnxInterface, 
        codEmpresa: number, 
        secMovimientosCaja: number,
        payload: CajBankMovimientoCajaActualizaInterface
        ) {
            try {

                const cajBankMovimientoCajaModel  = payload as CajBankMovimientoCajaModel;

                const respIngresar = await new CajBankMovimientoCajaCabRepository().update(
                    cnx.cnxProceso, 
                    codEmpresa,
                    secMovimientosCaja,
                    cajBankMovimientoCajaModel
                );
    
                if(!respIngresar)
                    throw new Error(NO_ACTUALIZA_REGISTRO('cab mov caja'));
    
                return secMovimientosCaja;
                
            } catch (error) {
                throw error; 
            }
    }

    update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: string | number, 
        payload: any
    ) {
        throw new Error('Method not implemented.');
    }

    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: string | number
    ) {
        throw new Error('Method not implemented.');
    }

    async hardDelete(
        cnx: CnxInterface,
        codEmpresa: number,
        secMovimientosCaja: number
    ) {
        try {
            const respEliminar = await new CajBankMovimientoCajaCabRepository().hardDelete(
                cnx.cnxProceso,
                codEmpresa,
                secMovimientosCaja
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO(
                    `cab mov caja (secMovimientosCaja: ${ secMovimientosCaja })`
                ));
                
            return secMovimientosCaja;
        } catch (error) {
            throw error;
        }
    }

}