import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { 
    SriCuentaRetencionAutocompleteTipoRetInterface, 
    SriCuentaRetencionGetAllInterface, 
    SriCuentaRetencionIngresarInterface 
} from '../../../interfaces/financiero/sri/sriCuentaRetencion.interface';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import SriCuentaRetencionRepository from './repository';
import { SriCuentaRetencionModel } from "../../../entities/sriCuentaRetencionModel";
import { 
    NO_INGRESA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_ACTUALIZA_REGISTRO 
} from '../../../globals/seguridad/mensajes';
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";

export default class SriCuentaRetencionComponent implements ComponentInterface {
   
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const sriCuentaRetencionRepository = new SriCuentaRetencionRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await sriCuentaRetencionRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await sriCuentaRetencionRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: SriCuentaRetencionGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            busqueda,
            estado
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE scr.cod_empresa = ${ codEmpresa }\n`;
        condiciones += estado ? `AND scr.estado = '${ estado }' \n`: '';
        condiciones += busqueda 
        ? `AND scr.descripcion LIKE UPPER('%${ busqueda }%') \n`: '';
       
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }
    
    getByCodRetencion(
        cnx: CnxInterface,
        codEmpresa: number,
        codRetencion: number
    ) {
        return new SriCuentaRetencionRepository().getByCodRetencion(
            cnx.cnxConsulta,
            codEmpresa,
            codRetencion
        );
    }

    getAllPtv(
        cnx: CnxInterface,
        codEmpresa: number,
    ) {
        return new SriCuentaRetencionRepository().getAllPtv(
            cnx.cnxConsulta,
            codEmpresa,
        );
    }

    getAutocomplete(
        cnx: CnxInterface,
        codEmpresa: number, 
        campoBusqueda: string,
    ) {
        return new SriCuentaRetencionRepository().getAutocomplete(
            cnx.cnxConsulta,
            codEmpresa,
            campoBusqueda
        );
    }

    getAutocompleteByTipoRetencion(
        cnx: CnxInterface,
        condiciones: SriCuentaRetencionAutocompleteTipoRetInterface
    ) {
        return new SriCuentaRetencionRepository().getAutocompleteByTipoRetencion(
            cnx.cnxConsulta,
            condiciones
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: SriCuentaRetencionIngresarInterface) {
        try {
            const sriCuentaRetencionModel = payload as SriCuentaRetencionModel;
            
            const libParametros      = new SegEmpresaParametroControllerLib();
            const { valParametro } = await libParametros.getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                "cod_retencion"
              );
           
            sriCuentaRetencionModel.codRetencion = valParametro
            sriCuentaRetencionModel.codCuentaCxc = payload.codCuentaCxc
            sriCuentaRetencionModel.codCuenta = payload.codCuentaCxp
            const respIngresar = await new SriCuentaRetencionRepository().insert(cnx.cnxProceso, sriCuentaRetencionModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `Cuenta Retencion (${sriCuentaRetencionModel.codEmpresa})`
                ));

            return {
                codRetencion: respIngresar.codRetencion
            };
        } catch (error) {
            throw error;
        }
    }
    
    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codRetencion: number,
        payload: SriCuentaRetencionIngresarInterface) {
        try {
            const sriCuentaRetencionRepository = new SriCuentaRetencionRepository();
            const codCuentaCxp = payload.codCuentaCxp
            delete payload.codCuentaCxp
            const sriCuentaRetencionModel = payload as unknown as SriCuentaRetencionModel;
            sriCuentaRetencionModel.codCuenta = codCuentaCxp
            
            const respActualizar = await sriCuentaRetencionRepository.update(
                cnx.cnxProceso,
                codEmpresa,
                codRetencion,
                sriCuentaRetencionModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('Cuenta Retencion'));

            return {
                codRetencion
            };
        } catch (error) {
            throw error;
        }
    }

    async delete(cnx: CnxInterface, codEmpresa: number, codRetencion: number) {
        try {
            const sriCuentaRetencionModel = new SriCuentaRetencionModel();
            sriCuentaRetencionModel.estado = 'I';
            
            const respEliminar = await new SriCuentaRetencionRepository().delete(
                cnx.cnxProceso,
                codEmpresa,
                codRetencion,
                sriCuentaRetencionModel,
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('Cuenta Retencion'));

            return {
                codRetencion
            };
        } catch (error) {
            throw error;
        }
    }
    
}