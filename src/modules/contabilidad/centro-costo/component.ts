import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import ConCentroCostoRepository from './repository';
import { 
    NO_INGRESA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_ACTUALIZA_REGISTRO 
} from '../../../globals/seguridad/mensajes';
import { ConCentroCostoInterface } from "../../../interfaces/financiero/contabilidad/conCentroCosto.Interface";
import { ConCentroCostoModel } from "../../../entities/conCentroCostoModel";
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";
import { ConCentroCostoGetAllInterface} from "../../../interfaces/financiero/contabilidad/conCentroCosto.Interface"
export default class ConCentroCostoComponent implements ComponentInterface {

    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const conCentroCostoRepository = new ConCentroCostoRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await conCentroCostoRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await conCentroCostoRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: ConCentroCostoGetAllInterface,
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
        ? `AND descripcion LIKE UPPER('%${ busqueda }%') \n`: '';
       
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getCombo(cnx: CnxInterface, codEmpresa: number) {
        return new ConCentroCostoRepository().getCombo(cnx.cnxConsulta, codEmpresa);
    }

    getAutocomplete(
        cnx: CnxInterface,
        codEmpresa: number, 
        campoBusqueda: string,
    ) {
        return new ConCentroCostoRepository().getAutocomplete(
            cnx.cnxConsulta,
            codEmpresa,
            campoBusqueda
        );
    }

    getByCodCentroCosto(
        cnx: CnxInterface,
        codEmpresa: number,
        codCentroCosto: number
    ) {
        return new ConCentroCostoRepository().getByCodCentroCosto(
            cnx.cnxConsulta,
            codEmpresa,
            codCentroCosto
        );
    }

    async insert(
        cnx: CnxInterface, 
        payload: ConCentroCostoInterface) {
            try {
                const conCentroCosto = payload as unknown as ConCentroCostoModel;
                
                const libParametros      = new SegEmpresaParametroControllerLib();
                const { valParametro } = await libParametros.getSecuenciaParametroByCodParametro(
                    cnx,
                    SegEmpresaParametroModel,
                    payload.codEmpresa,
                    "cod_centro_costo"
                  );

                conCentroCosto.codCentroCosto = valParametro
                const respIngresar = await new ConCentroCostoRepository().insert(cnx.cnxProceso, conCentroCosto);
                
                if (!respIngresar)
                    throw new Error(NO_INGRESA_REGISTRO(
                        `Centro costo (${conCentroCosto.codCentroCosto})`
                    ));
    
                return {
                    codCentroCosto: respIngresar.codCentroCosto
                };
    
            } catch (error) {
                throw error;
            }
    }
    
    async update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codCentroCosto: number, 
        payload: ConCentroCostoInterface
    ) {
        try {
            const conCentroCostoRepository = new ConCentroCostoRepository();

            const conCentroCostoModel = payload as unknown as ConCentroCostoModel;

            const respActualizar = await conCentroCostoRepository.update(
                cnx.cnxProceso,
                codEmpresa,
                codCentroCosto,
                conCentroCostoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('Centro costo'));
            return {
                codCentroCosto
            };
        } catch (error) {
            throw error;
        }
    }
    
    async delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codCentroCosto: number, 
    ) {
        try {
            const conCentroCostoModel = new ConCentroCostoModel();
            conCentroCostoModel.estado = 'I';
            
            const respEliminar = await new ConCentroCostoRepository().delete(
                cnx.cnxProceso,
                codEmpresa,
                codCentroCosto,
                conCentroCostoModel,
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO(' centro costo'));

            return {
                codCentroCosto
            };
        } catch (error) {
            throw error;
        }
    }
    
}