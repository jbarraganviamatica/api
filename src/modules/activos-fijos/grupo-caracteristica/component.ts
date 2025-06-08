import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { 
    AfiGrupoCaracteristicaIngresarInterface, 
    AfiGrupoCaracteristicaGetAllInterface  
} from '../../../interfaces/financiero/activos-fijos/afiGrupoCaracteristica.interface';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import AfiGrupoCaracteristicaRepository from './repository';
import { AfiGrupoCaracteristicaModel } from "../../../entities/afiGrupoCaracteristicaModel";
import { NO_INGRESA_REGISTRO, NO_ELIMINA_REGISTRO } from '../../../globals/seguridad/mensajes';
export default class AfiGrupoCaracteristicaComponent implements ComponentInterface {
   
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const afiGrupoCaracteristicaRepository = new AfiGrupoCaracteristicaRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await afiGrupoCaracteristicaRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await afiGrupoCaracteristicaRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: AfiGrupoCaracteristicaGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            codGrupo,
            estado
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE afi_grupo_caracteristica.cod_empresa = ${ codEmpresa }\n`;
        condiciones += estado ? `AND afi_caracteristicas_activo.est_caracteristica = '${ estado }'\n` : '';
        condiciones += codGrupo != 'null' ? `AND afi_grupo_caracteristica.cod_grupo = ${ codGrupo }\n` : '';
        condiciones += campoBusqueda 
        ? `AND (afi_caracteristicas_activo.cod_caracteristica  LIKE '%${campoBusqueda}%' OR afi_caracteristicas_activo.nom_caracteristica  LIKE '%${campoBusqueda}%'
        OR afi_caracteristicas_activo.des_caracteristica  LIKE '%${campoBusqueda}%')  \n`: '';
       
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }
   
    async insert(
        cnx: CnxInterface,
        payload: AfiGrupoCaracteristicaIngresarInterface) {
        try {
            const afiGrupoCaracteristicaModel = payload as AfiGrupoCaracteristicaModel;

            afiGrupoCaracteristicaModel.codUsuarioIng  = global.usuarioSistema.codUsuario;
            afiGrupoCaracteristicaModel.fecIngreso     = new Date();
            const respIngresar = await new AfiGrupoCaracteristicaRepository().insert(cnx.cnxProceso, afiGrupoCaracteristicaModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `grupo caracteristica (${afiGrupoCaracteristicaModel.codGrupo})`
                ));

            return {
                codGrupo: respIngresar.codGrupo
            };
        } catch (error) {
            throw error;
        }
    }
    
    async hardDelete(cnx: CnxInterface, codEmpresa: number,codGrupo: number,
        codCaracteristica: number,) {
        try {
            const respEliminar = await new AfiGrupoCaracteristicaRepository().hardDelete(
                cnx.cnxProceso,
                codEmpresa,
                codGrupo,
                codCaracteristica,
            );
            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('Grupo Caracteristica'));

            return {
                codGrupo
            };
        } catch (error) {
            throw error;
        }
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error("Method not implemented.");
    }
    delete(cnx: CnxInterface, codEmpresa: number, cod: string | number) {
        throw new Error("Method not implemented.");
    }
    
}