import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { 
    ConfCabRetencionDividendosProcesoInterface,
    ConfRetencionDividendosGetAllInterface 
} from '../../../interfaces/configuracion/confRetencionDividendosCab.interface';
import ConfRetencionDividendosCabRepository from './repository'
import { ConfFraccionRetDividendosCabModel } from '../../../entities/confFraccionRetDividendosCabModel';
import { NO_ACTUALIZA_REGISTRO, NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import { SegEmpresaParametroModel } from '../../../entities/segEmpresaParametroModel';

export default class ConfRetencionDividendosCabComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const confRetencionDividendosCabRepository = new ConfRetencionDividendosCabRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await confRetencionDividendosCabRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await confRetencionDividendosCabRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: ConfRetencionDividendosGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE cod_empresa = ${ codEmpresa }\n`;

        condiciones += campoBusqueda 
        ? `AND (cod_fraccion_ret_dividendo LIKE '%${ campoBusqueda }%' OR
                anio like '%${campoBusqueda}%')\n`: '';
       
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodAnio(
        cnx: CnxInterface,
        codEmpresa: number,
        anio: number
    ) {
        return new ConfRetencionDividendosCabRepository().getByCodAnio(
            cnx.cnxConsulta,
            codEmpresa,
            anio
        );
    }
    
    async insert(
        cnx: CnxInterface,
        payload: ConfCabRetencionDividendosProcesoInterface
    ) {
        try {
            const libParametros    = new SegEmpresaParametroControllerLib();

            const { valParametro } = await libParametros.getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                "cod_fraccion_ret_dividendo",
            );
            const confFraccionRetDividendosCabModel = payload as ConfFraccionRetDividendosCabModel;
            confFraccionRetDividendosCabModel.codFraccionRetDividendo = valParametro;
            confFraccionRetDividendosCabModel.fecIngreso = new Date();
            confFraccionRetDividendosCabModel.codUsuarioIng = global.usuarioSistema.codUsuario;

            const respIngresar = await new ConfRetencionDividendosCabRepository().insert(cnx.cnxProceso, confFraccionRetDividendosCabModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`fraccion ret dividendo`));

            return valParametro

        } catch (error) {
            throw error;
        }
    }
    
    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codFraccionRetDividendo: number,
        anio: number
    ) {
        try {
            const confFraccionRetDividendosCabModel = new ConfFraccionRetDividendosCabModel;
            confFraccionRetDividendosCabModel.anio = anio;
            confFraccionRetDividendosCabModel.codUsuarioAct = global.usuarioSistema.codUsuario;
            confFraccionRetDividendosCabModel.fecActualiza = new Date();

            const respActualizar = await new ConfRetencionDividendosCabRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codFraccionRetDividendo,
                confFraccionRetDividendosCabModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('fraccion ret dividendo'));

            return codFraccionRetDividendo;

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