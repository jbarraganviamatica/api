import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { CajBankMaestroBancosModel } from '../../../entities/cajBankMaestroBancoModel';
import { 
    NO_INGRESA_REGISTRO, 
    NO_ACTUALIZA_REGISTRO, 
    REGISTRO_DUPLICADO_EN_TABLA 
} from '../../../globals/seguridad/mensajes';
import BanCuentasBancariasRepository from './repository';
import { 
    BanCtasBancariasGetAllInterface, 
    BanCtasBancariasPagoProveedorInterface, 
    BanCtasBancariasProcesoInterface 
} from '../../../interfaces/financiero/bancos/banCuentasBancarias.interface';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import { SegEmpresaParametroModel } from '../../../entities/segEmpresaParametroModel';

export default class BanCuentasBancariasComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const banCuentasBancariasRepository = new BanCuentasBancariasRepository();

            let condiciones  = this.buildCondicionesGetAll(
                objFiltros, 
                objPaginacion,
                true
            );

            const datosListado = await banCuentasBancariasRepository.getAll(cnx.cnxConsulta, condiciones);
            
            condiciones = this.buildCondicionesGetAll(
                objFiltros, 
                objPaginacion,
                false
            );
            const [ datoTotalRegistros ] = await banCuentasBancariasRepository.getAllCount(cnx.cnxConsulta, condiciones);
                    
            return {
                registros     : datosListado,
                totalRegistros: Number(datoTotalRegistros.cantidad)
            }
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAll(
        objFiltros: BanCtasBancariasGetAllInterface, 
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            codBanco,
            tipoCuenta,
            estadoMaestroBan
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE cbmb.cod_empresa = ${ codEmpresa }\n`;
        
        condiciones += campoBusqueda
            ? `AND (cbmb.nro_cuenta_bancaria = '${ campoBusqueda }' 
                OR seg_banco.nom_banco LIKE '%${ campoBusqueda }%')\n` 
            : '';
        
        condiciones += (codBanco != 'null') ? `AND seg_banco.cod_banco = ${ codBanco }\n` : '';
        condiciones += tipoCuenta ? `AND cbmb.tipo_cuenta = '${ tipoCuenta }'\n` : '';
        condiciones += estadoMaestroBan ? `AND cbmb.estado_maestro_ban = '${ estadoMaestroBan }'\n` : '';
        
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += limit > 0 ? `LIMIT ${ limit} OFFSET ${ offset }` : '';
        }
        
        return condiciones;
    }
    
    getByCodMaestroBancos(
        cnx: CnxInterface,
        codEmpresa: number,        
        codMaestroBancos: number
    ) {
        return new BanCuentasBancariasRepository().getByCodMaestroBancos(
            cnx.cnxConsulta,
            codEmpresa,
            codMaestroBancos
        );
    }

    getAutocomplete(
        cnx: CnxInterface,
        codEmpresa: number, 
        campoBusqueda: string,
    ) {
        return new BanCuentasBancariasRepository().getAutocomplete(
            cnx.cnxConsulta,
            codEmpresa,
            campoBusqueda
        );
    }

    getAutocompleteTipoCtaCorriente(
        cnx: CnxInterface,
        codEmpresa: number, 
        campoBusqueda: string,
    ) {
        return new BanCuentasBancariasRepository().getAutocompleteTipoCtaCorriente(
            cnx.cnxConsulta,
            codEmpresa,
            campoBusqueda
        );
    }

    getComboTipoCuenta(cnx: CnxInterface, codTabla: number) {
        return new BanCuentasBancariasRepository().getComboTipoCuenta(cnx.cnxConsulta, codTabla);
    }

    getByCodBancoAndNroCtaBancaria(
        cnx: CnxInterface,
        codEmpresa: number,
        codBanco: number,
        nroCuentaBancaria: number
    ) {
        return new BanCuentasBancariasRepository().getByCodBancoAndNroCtaBancaria(
            cnx.cnxConsulta,
            codEmpresa,
            codBanco,
            nroCuentaBancaria
        );
    }

    async insert(cnx: CnxInterface, payload: BanCtasBancariasProcesoInterface) {
        try {
            const banCuentasBancariasRepository = new BanCuentasBancariasRepository();

            const {
                codEmpresa,
                codBanco,
                nroCuentaBancaria
            } = payload;

            const [ datosCtaBancariaExiste ] = await banCuentasBancariasRepository.getByCodBancoAndNroCtaBancaria(
                cnx.cnxConsulta,
                codEmpresa,
                codBanco,
                nroCuentaBancaria
            );

            if (datosCtaBancariaExiste)
                throw new Error(REGISTRO_DUPLICADO_EN_TABLA('nro cuenta bancaria'));
            
            const cajBankMaestroBancosModel                 = payload as unknown as CajBankMaestroBancosModel;
            cajBankMaestroBancosModel.codUsuarioIng         = global.usuarioSistema.codUsuario;
            cajBankMaestroBancosModel.fecIngreso            = new Date();

            const respInsertar = await banCuentasBancariasRepository.insert(cnx.cnxProceso, cajBankMaestroBancosModel);

            if(!respInsertar)
                throw new Error(NO_INGRESA_REGISTRO('cuenta bancaria'));

            return cajBankMaestroBancosModel.codMaestroBancos;
            
        } catch (error) {
            throw error;
        }
    }

    async insertCtaBancaria(cnx: CnxInterface, payload: BanCtasBancariasProcesoInterface) {
        try {
            const banCuentasBancariasRepository = new BanCuentasBancariasRepository();

            const cajBankMaestroBancosModel                 = payload as unknown as CajBankMaestroBancosModel;
            
            const {
                codEmpresa,
                codBanco,
                nroCuentaBancaria
            } = payload;

            const [ datosCtaBancariaExiste ] = await banCuentasBancariasRepository.getByCodBancoAndNroCtaBancaria(
                cnx.cnxConsulta,
                codEmpresa,
                codBanco,
                nroCuentaBancaria
            ); 

            if (datosCtaBancariaExiste)
                throw new Error(REGISTRO_DUPLICADO_EN_TABLA('nro cuenta bancaria'));

            let { valParametro } = await new SegEmpresaParametroControllerLib().getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                codEmpresa,
                'cod_maestro_bancos'
            );

            cajBankMaestroBancosModel.codMaestroBancos      = valParametro;
            cajBankMaestroBancosModel.codUsuarioIng         = global.usuarioSistema.codUsuario;
            cajBankMaestroBancosModel.estadoMaestroBan      = 'A';
            cajBankMaestroBancosModel.fecIngreso            = new Date();

            const respInsertar = await new BanCuentasBancariasRepository().insert(cnx.cnxProceso, cajBankMaestroBancosModel);

            if(!respInsertar)
                throw new Error(NO_INGRESA_REGISTRO('cuenta bancaria'));

            return cajBankMaestroBancosModel.codMaestroBancos;
            
        } catch (error) {
            throw error;
        }
    }

    async update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codMaestroBancos: number, 
        payload: BanCtasBancariasProcesoInterface | BanCtasBancariasPagoProveedorInterface
    ) {
        try {
            const banCuentasBancariasRepository = new BanCuentasBancariasRepository();
            
            const cajBankMaestroBancosModel             = payload as unknown as CajBankMaestroBancosModel;
            cajBankMaestroBancosModel.codUsuarioAct     = global.usuarioSistema.codUsuario;
            cajBankMaestroBancosModel.fecActualiza      = new Date();

            if (cajBankMaestroBancosModel.codBanco) {
                const [ datosCtaBancariaExiste ] = await banCuentasBancariasRepository.getByCodBancoAndNroCtaBancaria(
                    cnx.cnxConsulta,
                    codEmpresa,
                    cajBankMaestroBancosModel.codBanco,
                    cajBankMaestroBancosModel.nroCuentaBancaria
                );
                
                if (datosCtaBancariaExiste) 
                    if (datosCtaBancariaExiste.codMaestroBancos !== codMaestroBancos)
                        throw new Error(REGISTRO_DUPLICADO_EN_TABLA('nro cuenta bancaria'));
            }

            const respActualizar = await new BanCuentasBancariasRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codMaestroBancos,
                cajBankMaestroBancosModel
            );

            if(respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('cuenta bancaria'));

            return codMaestroBancos;

        } catch (error) {
            throw error;
        }
    }

    delete(cnx: CnxInterface, codEmpresa: number, cod: number) {
        throw new Error('Method not implemented.');
    }
}