import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { 
    AfiActivoFijoGetAllInterface, 
    AfiActivoFijoProcesoInterface, 
    AfiActivoFijoUpdateInterface} from '../../../interfaces/financiero/activos-fijos/afiActivoFijo.interface';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import AfiActivoFijoRepository from './repository';
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_INGRESA_REGISTRO 
} from '../../../globals/seguridad/mensajes';
import { AfiActivoFijoModel } from "../../../entities/afiActivoFijoModel";
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import AfiDepreciacionDetComponent from "../depreciacion-det/component";
import { NO_ELIMINA_ACTIVO_FIJO } from "../../../globals/activos-fijos/mensajes";

export default class AfiActivoFijoComponent implements ComponentInterface {

    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }
       
    async getAllByEstActivoFijo(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const afiActivoFijoRepository = new AfiActivoFijoRepository();

            let condiciones = this.buildCondicionesGetAllEstActivoFijo(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await afiActivoFijoRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAllEstActivoFijo(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await afiActivoFijoRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAllEstActivoFijo(
        objFiltros: AfiActivoFijoGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            codGrupoActivo,
            valorResidual,
            estado,
            codTipoActivoFijo
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE activo_fijo.cod_empresa = ${ codEmpresa }\n`;
        
        condiciones += codGrupoActivo != 'null' ? `AND activo_fijo.cod_grupo_activo = ${codGrupoActivo} \n`: '';
        if(valorResidual)
            condiciones += valorResidual == 'S' ? `AND activo_fijo.valor_residual > 0 \n`: `AND activo_fijo.valor_residual = 0 \n`;
        condiciones += estado ? `AND activo_fijo.est_activo_fijo = '${estado}' \n`: '';
        condiciones += codTipoActivoFijo != 'null' ? `AND tipo_activo.cod_tipo_activo = ${codTipoActivoFijo} \n`: '';
        condiciones += campoBusqueda 
            ? `AND (activo_fijo.cod_activo_fijo LIKE '%${ campoBusqueda }%' OR  activo_fijo.codigo LIKE '%${ campoBusqueda }%' OR activo_fijo.descripcion LIKE '%${ campoBusqueda }%' ) \n`: '';
        
        condiciones += `AND ISNULL(activo_fijo.dadodebaja) \n`;
        
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    async darDeBaja(
        cnx: CnxInterface,
        codEmpresa: number,
        codActivoFijo: number,
        codConceptosDebaja: number) {
        try {
            const afiActivoFijoRepository = new AfiActivoFijoRepository();
            
            const afiTipoActivoModel = new AfiActivoFijoModel();

            afiTipoActivoModel.dadodebaja = '1';
            afiTipoActivoModel.estActivoFijo = 'I';
            afiTipoActivoModel.codConceptosDebaja = codConceptosDebaja.toString();
            afiTipoActivoModel.valorDebaja = null;
            const respActualizar = await afiActivoFijoRepository.update(
                cnx.cnxProceso,
                codEmpresa,
                codActivoFijo,
                afiTipoActivoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('activo fijo'));

            return codActivoFijo
            
        } catch (error) {
            throw error;
        }
    }

    getByCodActivoFijo(
        cnx: CnxInterface,
        codEmpresa: number,
        codActivoFijo: number
    ) {
        return new AfiActivoFijoRepository().getByCodActivoFijo(
            cnx.cnxConsulta,
            codEmpresa,
            codActivoFijo
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: AfiActivoFijoProcesoInterface,
        numInvocAntSecuencia: number = 0
        ) {
        try {
            const afiActivoFijoModel = payload as AfiActivoFijoModel;

            const libParametros    = new SegEmpresaParametroControllerLib();

            const { valParametro } = await libParametros.getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                "cod_activo_fijo",
                numInvocAntSecuencia
            );

            afiActivoFijoModel.codActivoFijo = valParametro;
            afiActivoFijoModel.codUsuarioIng  = global.usuarioSistema.codUsuario;
            afiActivoFijoModel.fecIngreso     = new Date();
        
            const respIngresar = await new AfiActivoFijoRepository().insert(cnx.cnxProceso, afiActivoFijoModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `activo fijo (${afiActivoFijoModel.codActivoFijo})`
                ));

            return valParametro

        } catch (error) {
            throw error;
        }
    }

    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codActivoFijo: number,
        payload: AfiActivoFijoUpdateInterface) {
        try {
            const afiActivoFijoRepository = new AfiActivoFijoRepository();

            const afiActivoFijoModel = payload as AfiActivoFijoModel;
            afiActivoFijoModel.codUsuarioAct  = global.usuarioSistema.codUsuario;
            afiActivoFijoModel.fecActualiza     = new Date();
            
            const respActualizar = await afiActivoFijoRepository.update(
                cnx.cnxProceso,
                codEmpresa,
                codActivoFijo,
                afiActivoFijoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('Activo fijo'));

            return codActivoFijo
            
        } catch (error) {
            throw error;
        }
    }

    async hardDelete(
        cnx: CnxInterface, 
        codEmpresa:number, 
        codActivoFijo: number
        ){
        try {
            const objDepreciacion = await new AfiDepreciacionDetComponent().getAllByCodActivoFijo(
                cnx,
                codEmpresa,
                codActivoFijo
            )
            if(objDepreciacion.length > 0)
                throw new Error(NO_ELIMINA_ACTIVO_FIJO(codActivoFijo));
                
            const resp = await new AfiActivoFijoRepository().hardDelete(
                cnx.cnxProceso,
                codEmpresa,
                codActivoFijo,
            );

            if (resp.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('activo fijo'));

            return codActivoFijo

        } catch (error) {
            throw error;
        }
    }
    
    delete(cnx: CnxInterface, codEmpresa: number, cod: string | number) {
        throw new Error("Method not implemented.");
    }
    
}