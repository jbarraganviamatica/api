import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import AfiDepreciacionCabRepository from './repository';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { 
    AfiDepreciacionCabProcesoInterface,
    AfiDepreciacionCabGetAllInterface,  
    AfiDepreciacionCabActInterface
} from "../../../interfaces/financiero/activos-fijos/afiDepreciacionCab.interface";
import { AfiCabDepreciacionModel } from "../../../entities/afiCabDepreciacionModel";
import { NO_ACTUALIZA_REGISTRO, NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";

export default class AfiDepreciacionCabComponent implements ComponentInterface {

    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const afiDepreciacionCabRepository = new AfiDepreciacionCabRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await afiDepreciacionCabRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await afiDepreciacionCabRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: AfiDepreciacionCabGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            codGrupoActivo,
            fecDesde,
            fecHasta,
            fecUltDepreciacion,
            estado,
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE cab_depreciacion.cod_empresa = ${ codEmpresa }\n`;
        
        condiciones += codGrupoActivo != 'null' ? `AND grupo_activo.cod_grupo_activo = ${codGrupoActivo} \n`: '';
        condiciones += (fecDesde && fecHasta) ? `AND DATE(cab_depreciacion.fecha_depreciacion) BETWEEN '${fecDesde}' AND '${fecHasta}' \n`: '';
        condiciones += estado ? `AND cab_depreciacion.estado = '${estado}' \n`: '';
        condiciones += fecUltDepreciacion ? `AND activo_fijo.fecha_ult_depreciacion = '${fecUltDepreciacion}' \n`: '';
        condiciones += campoBusqueda ? 
            `AND (cab_depreciacion.cod_cab_transaccion LIKE '%${ campoBusqueda }%' 
            OR  cab_depreciacion.cod_cab_depreciacion LIKE '%${ campoBusqueda }%' 
            OR cab_depreciacion.total_depreciacion LIKE '%${ campoBusqueda }%') \n`: '';
        
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    async insert(
        cnx: CnxInterface,
        payload: AfiDepreciacionCabProcesoInterface,
        numInvocAntSecuencia: number = 0) {
        try {
            const afiCabDepreciacionModel = payload  as AfiCabDepreciacionModel;
            
            const libParametros      = new SegEmpresaParametroControllerLib();
            const { valParametro } = await libParametros.getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                "cod_cab_depreciacion",
                numInvocAntSecuencia
              );

            afiCabDepreciacionModel.codCabDepreciacion = valParametro
            afiCabDepreciacionModel.fecIngreso = new Date();
            afiCabDepreciacionModel.codUsuarioIng = global.usuarioSistema.codUsuario;
            
            const respIngresar = await new AfiDepreciacionCabRepository().insert(cnx.cnxProceso, afiCabDepreciacionModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `Cab depreciacion (${afiCabDepreciacionModel.codEmpresa})`
                ));

            return valParametro
            
        } catch (error) {
            throw error;
        }
    }

    async update(
        cnx: CnxInterface, 
        codEmpresa: number,
        codCabDepreciacion: number, 
        payload: AfiDepreciacionCabActInterface
    ) {
        try {
            const afiCabDepreciacionModel            = payload as AfiCabDepreciacionModel;
            afiCabDepreciacionModel.codUsuarioAct    = global.usuarioSistema.codUsuario;
            afiCabDepreciacionModel.fecActualiza     = new Date();

            const respActualizar = await new AfiDepreciacionCabRepository().update(
                cnx.cnxProceso,            
                codEmpresa,
                codCabDepreciacion,
                afiCabDepreciacionModel
            );

            if(respActualizar.affected === 0) 
                throw new Error(NO_ACTUALIZA_REGISTRO('cab depreciacion'));

            return {
                codCabDepreciacion
            };  

        } catch (error) {
            throw error;
        }
    }
    
    delete(cnx: CnxInterface, codEmpresa: number, cod: string | number) {
        throw new Error("Method not implemented.");
    }
    
}