import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { SriTipoImpuestoGetAllInterface, SriTipoImpuestoIngresarInterface } from '../../../interfaces/financiero/sri/sriTipoImpuesto.interface ';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import SriTipoImpuestoRepository from './repository';
import { SriTipoImpuestoModel } from "../../../entities/sriTipoImpuestoModel";
import { NO_INGRESA_REGISTRO, NO_ELIMINA_REGISTRO, NO_ACTUALIZA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";
export default class SriTipoImpuestoComponent implements ComponentInterface {
   
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const sriTipoImpuestoRepository = new SriTipoImpuestoRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await sriTipoImpuestoRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await sriTipoImpuestoRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: SriTipoImpuestoGetAllInterface,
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
        ? `AND descripcion_tipo_imp LIKE UPPER('%${ busqueda }%') \n`: '';
       
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodTipoImpuesto(
        cnx: CnxInterface,
        codEmpresa: number,
        codTipoImpuesto: number
    ) {
        return new SriTipoImpuestoRepository().getByCodTipoImpuesto(
            cnx.cnxConsulta,
            codEmpresa,
            codTipoImpuesto
        );
    }

    getByDescripcion(
        cnx: CnxInterface,
        codEmpresa: number,
        descripcion: string
    ) {
        return new SriTipoImpuestoRepository().getByDescripcion(
            cnx.cnxConsulta,
            codEmpresa,
            descripcion
        );
    }

    getCombo(cnx: CnxInterface, codEmpresa: number) {
        return new SriTipoImpuestoRepository().getCombo(
            cnx.cnxConsulta,
            codEmpresa
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: SriTipoImpuestoIngresarInterface) {
        try {
            const sriTipoImpuestoModel = payload as SriTipoImpuestoModel;

            const libParametros      = new SegEmpresaParametroControllerLib();
            const { valParametro } = await libParametros.getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                "cod_tipo_impuesto"
              );

            sriTipoImpuestoModel.codTipoImpuesto = valParametro
            const respIngresar = await new SriTipoImpuestoRepository().insert(cnx.cnxProceso, sriTipoImpuestoModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `tipo impuesto (${sriTipoImpuestoModel.codEmpresa})`
                ));

            return {
                codTipoImpuesto: respIngresar.codTipoImpuesto
            };
        } catch (error) {
            throw error;
        }
    }
    
    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codTipoImpuesto: number,
        payload: SriTipoImpuestoIngresarInterface) {
        try {
            const sriTipoImpuestoRepository = new SriTipoImpuestoRepository();

            const sriTipoImpuestoModel = payload as unknown as SriTipoImpuestoModel;

            const respActualizar = await sriTipoImpuestoRepository.update(
                cnx.cnxProceso,
                codEmpresa,
                codTipoImpuesto,
                sriTipoImpuestoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('tipo impuesto'));

            return {
                codTipoImpuesto
            };
        } catch (error) {
            throw error;
        }
    }

    async delete(cnx: CnxInterface, codEmpresa: number, codTipoImpuesto: number) {
        try {
            const sriTipoImpuestoModel = new SriTipoImpuestoModel();
            sriTipoImpuestoModel.estImpuesto = 'I';
            
            const respEliminar = await new SriTipoImpuestoRepository().delete(
                cnx.cnxProceso,
                codEmpresa,
                codTipoImpuesto,
                sriTipoImpuestoModel,
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('tipo impuesto'));

            return {
               codTipoImpuesto
            };
        } catch (error) {
            throw error;
        }
    }
    
}