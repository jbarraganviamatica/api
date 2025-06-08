import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import AfiConceptosDebajaRepository from './repository';
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { AfiConceptosDebajaGetAllInterface, AfiConceptosDebajaIngresarInterface } from "../../../interfaces/financiero/activos-fijos/afiConceptosDebaja.interface";
import { AfiConceptosDebajaModel } from "../../../entities/afiConceptosDebajaModel";
import { NO_ACTUALIZA_REGISTRO, NO_ELIMINA_REGISTRO, NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";

export default class AfiConceptosDebajaComponent implements ComponentInterface {

    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const afiConceptosDebajaRepository = new AfiConceptosDebajaRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await afiConceptosDebajaRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await afiConceptosDebajaRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: AfiConceptosDebajaGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            estado
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE conceptos_debaja.cod_empresa = ${ codEmpresa }\n`;
        condiciones += estado ? `AND conceptos_debaja.est_conceptos_debaja = '${ estado }' \n`: '';
        condiciones += campoBusqueda 
        ? `AND conceptos_debaja.nom_conceptos_debaja LIKE UPPER('%${ campoBusqueda }%') \n`: '';
       
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodConceptosDebaja(
        cnx: CnxInterface,
        codEmpresa: number,
        codConceptosDebaja: number
    ) {
        return new AfiConceptosDebajaRepository().getByCodConceptosDebaja(
            cnx.cnxConsulta,
            codEmpresa,
            codConceptosDebaja
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: AfiConceptosDebajaIngresarInterface) {
        try {
            const afiConceptosDebajaModel = payload  as AfiConceptosDebajaModel;
            
            const libParametros      = new SegEmpresaParametroControllerLib();
            const { valParametro } = await libParametros.getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                "cod_conceptos_debaja"
              );
           
            afiConceptosDebajaModel.codConceptosDebaja = valParametro
            afiConceptosDebajaModel.fecIngreso = new Date();
            afiConceptosDebajaModel.codUsuarioIng = global.usuarioSistema.codUsuario;
            
            const respIngresar = await new AfiConceptosDebajaRepository().insert(cnx.cnxProceso, afiConceptosDebajaModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `Conceptos de baja (${afiConceptosDebajaModel.codEmpresa})`
                ));

            return {
                codConceptosDebaja: respIngresar.codConceptosDebaja
            };

        } catch (error) {
            throw error;
        }
    }

    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codConceptosDebaja: number,
        payload: AfiConceptosDebajaIngresarInterface) {
        try {

            const afiConceptosDebajaModel = payload as AfiConceptosDebajaModel;
            afiConceptosDebajaModel.codUsuarioAct =  global.usuarioSistema.codUsuario;
            afiConceptosDebajaModel.fecActualiza = new Date();
            
            const respActualizar = await new AfiConceptosDebajaRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codConceptosDebaja,
                afiConceptosDebajaModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('Conceptos de baja'));

            return {
                codConceptosDebaja
            };
            
        } catch (error) {
            throw error;
        }
    }
    
    async delete(cnx: CnxInterface, codEmpresa: number, codConceptosDebaja: number) {
        try {
            const afiConceptosDebajaModel =  new AfiConceptosDebajaModel();
            afiConceptosDebajaModel.estConceptosDebaja = 'I';
            
            const respEliminar = await new AfiConceptosDebajaRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codConceptosDebaja,
                afiConceptosDebajaModel,
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('Conceptos de baja'));

            return {
                codConceptosDebaja
            };
        } catch (error) {
            throw error;
        }
    }
   
    getCombo(cnx: CnxInterface, codEmpresa: number) {
        return new AfiConceptosDebajaRepository().getCombo(
            cnx.cnxConsulta,
            codEmpresa
        );
    }

}