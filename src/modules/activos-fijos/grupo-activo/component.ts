import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { AfiGrupoActivoGetAllInterface, AfiGrupoActivoProcesoInterface} from '../../../interfaces/financiero/activos-fijos/afiGrupoActivo.interface';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import AfiGrupoActivoRepository from './repository';
import { AfiGrupoActivoModel } from "../../../entities/afiGrupoActivoModel";
import { NO_INGRESA_REGISTRO, NO_ELIMINA_REGISTRO, NO_ACTUALIZA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";
export default class AfiGrupoActivoComponent implements ComponentInterface {
   
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const afiGrupoActivoRepository = new AfiGrupoActivoRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await afiGrupoActivoRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await afiGrupoActivoRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: AfiGrupoActivoGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            busqueda
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE afi_grupo_activo.cod_empresa = ${ codEmpresa }\n`;

        condiciones += busqueda 
        ? `AND (afi_grupo_activo.nom_grupo_activo LIKE UPPER('%${ busqueda }%') 
          OR  afi_grupo_activo.cod_grupo_activo LIKE '%${ busqueda }%')  \n`: '';
       
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodGrupoActivo(
        cnx: CnxInterface,
        codEmpresa: number,
        codGrupoActivo: number
    ) {
        return new AfiGrupoActivoRepository().getByCodGrupoActivo(
            cnx.cnxConsulta,
            codEmpresa,
            codGrupoActivo
        );
    }

    getCombo(cnx: CnxInterface, codEmpresa: number) {
        return new AfiGrupoActivoRepository().getCombo(
            cnx.cnxConsulta,
            codEmpresa
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: AfiGrupoActivoProcesoInterface) {
        try {
            const afiGrupoActivoModel = payload as AfiGrupoActivoModel;
            const libParametros      = new SegEmpresaParametroControllerLib();
            const { valParametro } = await libParametros.getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                "cod_grupo_activo"
            );

            afiGrupoActivoModel.codGrupoActivo = valParametro
            afiGrupoActivoModel.codUsuarioIng  = global.usuarioSistema.codUsuario;
            afiGrupoActivoModel.fecIngreso     = new Date();
            const respIngresar = await new AfiGrupoActivoRepository().insert(cnx.cnxProceso, afiGrupoActivoModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `grupo activo (${afiGrupoActivoModel.codGrupoActivo})`
                ));

            return respIngresar.codGrupoActivo;
            
        } catch (error) {
            throw error;
        }
    }
    
    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codGrupoActivo: number,
        payload: AfiGrupoActivoProcesoInterface) {
        try {
            const afiGrupoActivoRepository = new AfiGrupoActivoRepository();

            const afiGrupoActivoModel = payload as AfiGrupoActivoModel;
            afiGrupoActivoModel.codUsuarioAct  = global.usuarioSistema.codUsuario;
            afiGrupoActivoModel.fecActualiza     = new Date();

            const respActualizar = await afiGrupoActivoRepository.update(
                cnx.cnxProceso,
                codEmpresa,
                codGrupoActivo,
                afiGrupoActivoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('grupo activo'));

            return codGrupoActivo;
            
        } catch (error) {
            throw error;
        }
    }

    async delete(cnx: CnxInterface, codEmpresa: number, codGrupoActivo: number) {
        try {
            const afiGrupoActivoModel = new AfiGrupoActivoModel();
            afiGrupoActivoModel.estGrupoActivo = 'I';
            
            const respEliminar = await new AfiGrupoActivoRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codGrupoActivo,
                afiGrupoActivoModel,
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('grupo activo'));

            return codGrupoActivo;
            
        } catch (error) {
            throw error;
        }
    }
    
}