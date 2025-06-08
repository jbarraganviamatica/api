import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { SriTipoRetencionGetAllInterface, SriTipoRetencionIngresarInterface } from '../../../interfaces/financiero/sri/sriTipoRetencion.interface';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import SriTipoRetencionRepository from './repository';
import { SriTipoRetencionModel } from "../../../entities/sriTipoRetencionModel";
import { NO_INGRESA_REGISTRO, NO_ELIMINA_REGISTRO, NO_ACTUALIZA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";
export default class SriTipoRetencionComponent implements ComponentInterface {
   
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const sriTipoRetencionRepository = new SriTipoRetencionRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await sriTipoRetencionRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await sriTipoRetencionRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: SriTipoRetencionGetAllInterface,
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
        ? `AND descripcion_tipo_ret LIKE UPPER('%${ busqueda }%') \n`: '';
       
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodTipoRetencion(
        cnx: CnxInterface,
        codEmpresa: number,
        codTipoRetencion: number
    ) {
        return new SriTipoRetencionRepository().getByCodTipoRetencion(
            cnx.cnxConsulta,
            codEmpresa,
            codTipoRetencion
        );
    }

    getByDescripcion(
        cnx: CnxInterface,
        codEmpresa: number,
        descripcion: string
    ) {
        return new SriTipoRetencionRepository().getByDescripcion(
            cnx.cnxConsulta,
            codEmpresa,
            descripcion
        );
    }

    getByAbreviacion(
        cnx: CnxInterface,
        codEmpresa: number,
        descripcion: string
    ) {
        return new SriTipoRetencionRepository().getByAbreviacion(
            cnx.cnxConsulta,
            codEmpresa,
            descripcion
        );
    }

    getCombo(cnx: CnxInterface, codEmpresa: number) {
        return new SriTipoRetencionRepository().getCombo(
            cnx.cnxConsulta,
            codEmpresa
        );
    }
    
    async insert(
        cnx: CnxInterface,
        payload: SriTipoRetencionIngresarInterface) {
        try {
            const sriTipoRetencionModel = payload as unknown as SriTipoRetencionModel;
            const libParametros      = new SegEmpresaParametroControllerLib();
            const { valParametro } = await libParametros.getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                "cod_tipo_retencion"
              );
              
            sriTipoRetencionModel.codTipoRetencion = valParametro
            const respIngresar = await new SriTipoRetencionRepository().insert(cnx.cnxProceso, sriTipoRetencionModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `tipo Retencion (${sriTipoRetencionModel.codEmpresa})`
                ));

            return {
                codTipoRetencion: respIngresar.codTipoRetencion
            };
        } catch (error) {
            throw error;
        }
    }
    
    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codTipoRetencion: number,
        payload: SriTipoRetencionIngresarInterface) {
        try {
            const sriTipoRetencionRepository = new SriTipoRetencionRepository();

            const sriTipoRetencionModel = payload as unknown as SriTipoRetencionModel;

            const respActualizar = await sriTipoRetencionRepository.update(
                cnx.cnxProceso,
                codEmpresa,
                codTipoRetencion,
                sriTipoRetencionModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('tipo Retencion'));

            return {
                codTipoRetencion
            };
        } catch (error) {
            throw error;
        }
    }

    async delete(cnx: CnxInterface, codEmpresa: number, codTipoRetencion: number) {
        try {
            const sriTipoRetencionModel = new SriTipoRetencionModel();
            sriTipoRetencionModel.estRetencion = 'I';
            
            const respEliminar = await new SriTipoRetencionRepository().delete(
                cnx.cnxProceso,
                codEmpresa,
                codTipoRetencion,
                sriTipoRetencionModel,
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('tipo Retencion'));

            return {
                codTipoRetencion
            };
        } catch (error) {
            throw error;
        }
    }
    
}