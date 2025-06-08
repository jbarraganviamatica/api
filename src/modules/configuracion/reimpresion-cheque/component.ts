import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import ConfReimpresionChequeRepository from './repository';
import { ConfReimpresionChequeGetAllInterface, ConfReimpresionChequeProcesoInterface } from '../../../interfaces/configuracion/confReimpresionCheque.interface';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import { SegEmpresaParametroModel } from '../../../entities/segEmpresaParametroModel';
import { ConfReporteReimpChequeModel } from '../../../entities/confReporteReimpChequeModel';
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_INGRESA_REGISTRO
} from '../../../globals/seguridad/mensajes';

export default class ConfReimpresionChequeComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const confReimpresionChequeRepository = new ConfReimpresionChequeRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );

            const datosListado = await confReimpresionChequeRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );

            const [ datosTotalRegistros ] = await confReimpresionChequeRepository.getAllCount(cnx.cnxConsulta, condiciones);
        
            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAll(
        objFiltros: ConfReimpresionChequeGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            codBanco,
            nroCuentaBancaria,
            fecDesde,
            fecHasta,
            estado
        } = objFiltros;

        const { 
            order, 
            orderBy, 
            limit, 
            offset 
        } = objPaginacion;

        let condiciones = `WHERE conf_reporte.cod_empresa = ${ codEmpresa }\n`;

        condiciones += (codBanco !== 'null') ? `AND conf_reporte.cod_banco = ${ codBanco }\n` : '';

        condiciones += nroCuentaBancaria ? `AND conf_reporte.nro_cuenta_bancaria LIKE '%${ nroCuentaBancaria }%'\n` : ''; 

        condiciones += `AND DATE(conf_reporte.fec_ingreso) BETWEEN '${ fecDesde }' AND '${ fecHasta }'\n`;

        condiciones += estado ? `AND conf_reporte.estado = '${ estado }'\n` : '';

        if (esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodConfigReporte(
        cnx: CnxInterface,
        codEmpresa: number,
        codConfigReporte: number
    ) {
        return new ConfReimpresionChequeRepository().getByCodConfigReporte(
            cnx.cnxConsulta,
            codEmpresa,
            codConfigReporte
        );
    }

    getByCodBanco(
        cnx: CnxInterface,
        codEmpresa: number,
        codBanco: number
    ) {
        return new ConfReimpresionChequeRepository().getByCodBanco(
            cnx.cnxConsulta,
            codEmpresa,
            codBanco
        );
    }
    
    async insert(cnx: CnxInterface, payload: ConfReimpresionChequeProcesoInterface) {
        try {
            const { codEmpresa } = payload;

            const { valParametro } = await new SegEmpresaParametroControllerLib().getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                codEmpresa,
                'cod_config_reporte'
            );

            const confReporteReimpChequeModel            = payload as ConfReporteReimpChequeModel; 
            confReporteReimpChequeModel.codConfigReporte = valParametro;
            confReporteReimpChequeModel.codUsuarioIng    = global.usuarioSistema.codUsuario;
            confReporteReimpChequeModel.fecIngreso       = new Date();

            const respIngresar = await new ConfReimpresionChequeRepository().insert(cnx.cnxProceso, confReporteReimpChequeModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('conf reimpresion cheque'));
                
            return confReporteReimpChequeModel.codConfigReporte;
        } catch (error) {
            throw error;
        }
    }
    
    async update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codConfigReporte: number, 
        payload: ConfReimpresionChequeProcesoInterface
    ) {
        try {
            const confReporteReimpChequeModel         = payload as ConfReporteReimpChequeModel; 
            confReporteReimpChequeModel.codUsuarioAct = global.usuarioSistema.codUsuario;
            confReporteReimpChequeModel.fecActualiza  = new Date();

            const respActualizar = await new ConfReimpresionChequeRepository().update(
                cnx.cnxProceso, 
                codEmpresa,
                codConfigReporte,
                confReporteReimpChequeModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('conf reimpresion cheque'));
            
            return codConfigReporte;
        } catch (error) {
            throw error;
        }
    }

    async delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codConfigReporte: number
    ) {
        try {
            const confReporteReimpChequeModel         = new ConfReporteReimpChequeModel();
            confReporteReimpChequeModel.estado        = 'I';
            confReporteReimpChequeModel.codUsuarioAct = global.usuarioSistema.codUsuario;
            confReporteReimpChequeModel.fecActualiza  = new Date();

            const respActualizar = await new ConfReimpresionChequeRepository().update(
                cnx.cnxProceso, 
                codEmpresa,
                codConfigReporte,
                confReporteReimpChequeModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('conf reimpresion cheque'));
            
            return codConfigReporte;
        } catch (error) {
            throw error;
        }
    }

}