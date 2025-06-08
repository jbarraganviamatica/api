import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { 
    AfiTipoActivoGetAllInterface, 
    AfiTipoActivoIngresarInterface  
} from '../../../interfaces/financiero/activos-fijos/afiTipoActivo.interface';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import AfiTipoActivoRepository from './repository';
import { AfiTipoActivoModel } from "../../../entities/afiTipoActivoModel";
import { 
    NO_INGRESA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_ACTUALIZA_REGISTRO 
} from '../../../globals/seguridad/mensajes';
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";
export default class AfiTipoActivoComponent implements ComponentInterface {
   
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const afiTipoActivoRepository = new AfiTipoActivoRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await afiTipoActivoRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await afiTipoActivoRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: AfiTipoActivoGetAllInterface,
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

        let condiciones = `WHERE cod_empresa = ${ codEmpresa }\n`;

        condiciones += busqueda 
        ? `AND (cod_tipo_activo = '${ busqueda }'
            OR nom_tipo_activo LIKE UPPER('%${ busqueda }%')
        ) \n`: '';
       
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodTipoActivo(
        cnx: CnxInterface,
        codEmpresa: number,
        codTipoActivo: number
    ) {
        return new AfiTipoActivoRepository().getByCodTipoActivo(
            cnx.cnxConsulta,
            codEmpresa,
            codTipoActivo
        );
    }

    getCombo(cnx: CnxInterface, codEmpresa: number) {
        return new AfiTipoActivoRepository().getCombo(
            cnx.cnxConsulta,
            codEmpresa
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: AfiTipoActivoIngresarInterface) {
        try {
            const afiTipoActivoModel = payload as AfiTipoActivoModel;

            const libParametros      = new SegEmpresaParametroControllerLib();
            const { valParametro } = await libParametros.getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                "cod_tipo_activo"
              );

            afiTipoActivoModel.codTipoActivo = valParametro
            afiTipoActivoModel.codUsuarioIng  = global.usuarioSistema.codUsuario;
            afiTipoActivoModel.fecIngreso     = new Date();
            const respIngresar = await new AfiTipoActivoRepository().insert(cnx.cnxProceso, afiTipoActivoModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `tipo activo (${afiTipoActivoModel.codTipoActivo})`
                ));

            return {
                codTipoActivo: respIngresar.codTipoActivo
            };
        } catch (error) {
            throw error;
        }
    }
    
    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codTipoActivo: number,
        payload: AfiTipoActivoIngresarInterface) {
        try {
            const afiTipoActivoRepository = new AfiTipoActivoRepository();

            const afiTipoActivoModel = payload as AfiTipoActivoModel;
            afiTipoActivoModel.codUsuarioAct  = global.usuarioSistema.codUsuario;
            afiTipoActivoModel.fecActualiza     = new Date();

            const respActualizar = await afiTipoActivoRepository.update(
                cnx.cnxProceso,
                codEmpresa,
                codTipoActivo,
                afiTipoActivoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('tipo activo'));

            return {
                codTipoActivo
            };
        } catch (error) {
            throw error;
        }
    }

    async delete(cnx: CnxInterface, codEmpresa: number, codTipoActivo: number) {
        try {
            const afiTipoActivoModel = new AfiTipoActivoModel();
            afiTipoActivoModel.estTipoActivo = 'I';
            
            const respEliminar = await new AfiTipoActivoRepository().delete(
                cnx.cnxProceso,
                codEmpresa,
                codTipoActivo,
                afiTipoActivoModel,
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('tipo activo'));

            return {
               codTipoActivo
            };
            
        } catch (error) {
            throw error;
        }
    }
    
}