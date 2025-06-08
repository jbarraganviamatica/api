import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumMatrizHistoricoRepository from './repository';
import { NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";
import { CumMatrizHistoricoGetAllInterface, CumMatrizHistoricoProcesoInterface } from "../../../interfaces/financiero/cumplimiento/cumMatrizHistorico.interface";
import { CumMatrizHistoricoModel } from "../../../entities/cumMatrizHistoricoModel";

export default class CumMatrizHistoricoComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cumMatrizHistoricoRepository = new CumMatrizHistoricoRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cumMatrizHistoricoRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cumMatrizHistoricoRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: CumMatrizHistoricoGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            campoBusqueda,
            codPersona,
            estado,
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE 0 = 0\n`;
        condiciones += campoBusqueda ? `AND (cum_matriz_cliente.nombre_razon_social LIKE UPPER('%${ campoBusqueda }%'))\n`: '';
        condiciones += estado ? `AND cum_matriz_historico.estado = '${estado}' \n`: '';
        condiciones += codPersona !== 'null' ? `AND cum_matriz_cliente.cod_persona = ${codPersona} \n` : '';

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getMaxSecHistorico(
        cnx: CnxInterface,
        codMatriz: number,
    ) {
        return new CumMatrizHistoricoRepository().getMaxSecHistorico(
            cnx.cnxConsulta,
            codMatriz,
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CumMatrizHistoricoProcesoInterface) {
        try {
            const cumMatrizHistoricoModel = payload as CumMatrizHistoricoModel;
            cumMatrizHistoricoModel.codUsuario  = global.usuarioSistema.codUsuario;
            cumMatrizHistoricoModel.fechaActualizacion = new Date();
            
            const respIngresar = await new CumMatrizHistoricoRepository().insert(cnx.cnxProceso, cumMatrizHistoricoModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`matriz detalle (${cumMatrizHistoricoModel.codMatriz})`));

            return {
                codMatriz: respIngresar.codMatriz
            };
        } catch (error) {
            throw error;
        }
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error("Method not implemented.");
    }
    
    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error("Method not implemented.");
    }

}