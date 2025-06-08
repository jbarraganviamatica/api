import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { 
    AfiCaracteristicasActivoGetAllInterface, 
    AfiCaracteristicasActivoIngresarInterface 
} from '../../../interfaces/financiero/activos-fijos/afiCaracteristicasActivo.interface';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import AfiCaracteristicasActivoRepository from './repository';
import { AfiCaracteristicasActivoModel } from "../../../entities/afiCaracteristicasActivoModel";
import { 
    NO_INGRESA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_ACTUALIZA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";
export default class AfiCaracteristicasActivoComponent implements ComponentInterface {
   
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const afiCaracteristicasActivoRepository = new AfiCaracteristicasActivoRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await afiCaracteristicasActivoRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await afiCaracteristicasActivoRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: AfiCaracteristicasActivoGetAllInterface,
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
        ? `AND (nom_caracteristica LIKE UPPER('%${ campoBusqueda }%') OR cod_caracteristica like '%${ campoBusqueda }%') \n`: '';
       
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodCaracteristica(
        cnx: CnxInterface,
        codEmpresa: number,
        codCaracteristica: number
    ) {
        return new AfiCaracteristicasActivoRepository().getByCodCaracteristica(
            cnx.cnxConsulta,
            codEmpresa,
            codCaracteristica
        );
    }

    getAutocompleteByCodGrupoActivo(
        cnx: CnxInterface,
        codEmpresa: number, 
        codGrupoActivo: number, 
        campoBusqueda: string,
    ) {
 
        return new AfiCaracteristicasActivoRepository().getAutocompleteByCodGrupoActivo(
            cnx.cnxConsulta,
            codEmpresa,
            codGrupoActivo,
            campoBusqueda
        );
       
    }

    async insert(
        cnx: CnxInterface,
        payload: AfiCaracteristicasActivoIngresarInterface) {
        try {
            const afiCaracteristicasActivoModel = payload as AfiCaracteristicasActivoModel;

            const libParametros      = new SegEmpresaParametroControllerLib();
            const { valParametro } = await libParametros.getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                "cod_caracteristica"
              );

            afiCaracteristicasActivoModel.codCaracteristica = valParametro
            afiCaracteristicasActivoModel.codUsuarioIng  = global.usuarioSistema.codUsuario;
            afiCaracteristicasActivoModel.fecIngreso     = new Date();
            const respIngresar = await new AfiCaracteristicasActivoRepository().insert(cnx.cnxProceso, afiCaracteristicasActivoModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `caracteristica activo (${afiCaracteristicasActivoModel.codCaracteristica})`
                ));

            return {
                codCaracteristica: respIngresar.codCaracteristica
            };
        } catch (error) {
            throw error;
        }
    }
    
    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codCaracteristica: number,
        payload: AfiCaracteristicasActivoIngresarInterface) {
        try {
            const afiCaracteristicasActivoRepository = new AfiCaracteristicasActivoRepository();

            const afiCaracteristicasActivoModel = payload as AfiCaracteristicasActivoModel;
            afiCaracteristicasActivoModel.codUsuarioAct  = global.usuarioSistema.codUsuario;
            afiCaracteristicasActivoModel.fecActualiza     = new Date();

            const respActualizar = await afiCaracteristicasActivoRepository.update(
                cnx.cnxProceso,
                codEmpresa,
                codCaracteristica,
                afiCaracteristicasActivoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('caracteristica activo'));

            return {
                codCaracteristica
            };
        } catch (error) {
            throw error;
        }
    }

    async delete(cnx: CnxInterface, codEmpresa: number, codCaracteristica: number) {
        try {
            const afiCaracteristicasActivoModel = new AfiCaracteristicasActivoModel();
            afiCaracteristicasActivoModel.estCaracteristica = 'I';
            
            const respEliminar = await new AfiCaracteristicasActivoRepository().delete(
                cnx.cnxProceso,
                codEmpresa,
                codCaracteristica,
                afiCaracteristicasActivoModel,
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('caracteristica activo'));

            return {
               codCaracteristica
            };
        } catch (error) {
            throw error;
        }
    }
    
}