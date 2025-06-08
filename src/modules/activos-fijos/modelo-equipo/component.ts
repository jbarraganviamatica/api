import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import {  
    AfiModeloEquipoGetAllInterface,
    AfiModeloEquipoProcesoInterface 
} from '../../../interfaces/financiero/activos-fijos/afiModeloEquipointerface';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import AfiModeloEquipoRepository from './repository';
import { AfiModeloEquipoModel } from "../../../entities/afiModeloEquipoModel";
import { 
    NO_INGRESA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_ACTUALIZA_REGISTRO 
} from '../../../globals/seguridad/mensajes';
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";


export default class AfiModeloEquipoComponent implements ComponentInterface {
   
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const afiModeloEquipoRepository = new AfiModeloEquipoRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await afiModeloEquipoRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await afiModeloEquipoRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: AfiModeloEquipoGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            codClase,
            estado
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE modelo_equipo.cod_empresa = ${ codEmpresa }\n`;
        condiciones += codClase != 'null' ? `AND modelo_equipo.cod_clase = ${ codClase }\n` : '';
        condiciones += estado ? `AND modelo_equipo.est_modelo_equipo = '${ estado }'\n` : '';
        condiciones += campoBusqueda 
        ? `AND (modelo_equipo.cod_modelo_equipo  LIKE '%${campoBusqueda}%' OR modelo_equipo.descripcion  LIKE '%${campoBusqueda}%')\n`: '';
       
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodModeloEquipo(
        cnx: CnxInterface,
        codEmpresa: number,
        codModeloEquipo: number
    ) {
        return new AfiModeloEquipoRepository().getByCodModeloEquipo(
            cnx.cnxConsulta,
            codEmpresa,
            codModeloEquipo
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: AfiModeloEquipoProcesoInterface) {
        try {
            const afiModeloEquipoModel = payload as AfiModeloEquipoModel;

            const libParametros      = new SegEmpresaParametroControllerLib();
            const { valParametro } = await libParametros.getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                "cod_modelo_equipo"
              );

            afiModeloEquipoModel.codModeloEquipo = valParametro
            afiModeloEquipoModel.codUsuarioIng  = global.usuarioSistema.codUsuario;
            afiModeloEquipoModel.fecIngreso     = new Date();

            const respIngresar = await new AfiModeloEquipoRepository().insert(cnx.cnxProceso, afiModeloEquipoModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `modelo equipo (${afiModeloEquipoModel.codModeloEquipo})`
                ));

            return {
                codModeloEquipo: respIngresar.codModeloEquipo
            };
        } catch (error) {
            throw error;
        }
    }
    
    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codModeloEquipo: number,
        payload: AfiModeloEquipoProcesoInterface) {
        try {
            const afiModeloEquipoRepository = new AfiModeloEquipoRepository();

            const afiModeloEquipoModel = payload as AfiModeloEquipoModel;
            afiModeloEquipoModel.codUsuarioAct  = global.usuarioSistema.codUsuario;
            afiModeloEquipoModel.fecActualiza     = new Date();

            const respActualizar = await afiModeloEquipoRepository.update(
                cnx.cnxProceso,
                codEmpresa,
                codModeloEquipo,
                afiModeloEquipoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('modelo equipo'));

            return {
                codModeloEquipo
            };
        } catch (error) {
            throw error;
        }
    }

    async delete(cnx: CnxInterface, codEmpresa: number, codModeloEquipo: number) {
        try {
            const afiModeloEquipoModel = new AfiModeloEquipoModel();
            afiModeloEquipoModel.estModeloEquipo = 'I';
            
            const respEliminar = await new AfiModeloEquipoRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codModeloEquipo,
                afiModeloEquipoModel,
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('modelo equipo'));

            return {
               codModeloEquipo
            };
            
        } catch (error) {
            throw error;
        }
    }

    async hardDelete(cnx: CnxInterface, codEmpresa: number, codModeloEquipo: number) {
        try {
            
            const respEliminar = await new AfiModeloEquipoRepository().hardDelete(
                cnx.cnxProceso,
                codEmpresa,
                codModeloEquipo,
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('modelo equipo'));

            return {
               codModeloEquipo
            };
            
        } catch (error) {
            throw error;
        }
    }
    
}