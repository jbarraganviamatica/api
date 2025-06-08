import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumMatrizEmpleadoHistoricoRepository from './repository';
import { NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";
import { CumMatrizEmpleadoHistoricoModel } from "../../../entities/cumMatrizEmpleadoHistoricoModel";
import { CumMatrizEmpleadoHistoricoGetAllInterface, CumMatrizEmpleadoHistoricoProcesoInterface } from "../../../interfaces/financiero/cumplimiento/cumMatrizEmpleadoHistorico.interface";

export default class CumMatrizEmpleadoHistoricoComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cumMatrizEmpleadoHistoricoRepository = new CumMatrizEmpleadoHistoricoRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cumMatrizEmpleadoHistoricoRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cumMatrizEmpleadoHistoricoRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: CumMatrizEmpleadoHistoricoGetAllInterface,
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
        condiciones += campoBusqueda ? `AND (cum_matriz_empleado.nombre_razon_social LIKE UPPER('%${ campoBusqueda }%'))\n`: '';
        condiciones += estado ? `AND cum_matriz_empleado_historico.estado = '${estado}' \n`: '';
        condiciones += codPersona !== 'null' ? `AND cum_matriz_empleado.cod_persona = ${codPersona} \n` : '';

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
        return new CumMatrizEmpleadoHistoricoRepository().getMaxSecHistorico(
            cnx.cnxConsulta,
            codMatriz,
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CumMatrizEmpleadoHistoricoProcesoInterface) {
        try {
            const cumMatrizEmpleadoHistoricoModel = payload as CumMatrizEmpleadoHistoricoModel;
            cumMatrizEmpleadoHistoricoModel.codUsuario  = global.usuarioSistema.codUsuario;
            cumMatrizEmpleadoHistoricoModel.fechaActualizacion = new Date();
            
            const respIngresar = await new CumMatrizEmpleadoHistoricoRepository().insert(cnx.cnxProceso, cumMatrizEmpleadoHistoricoModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`matriz empleado historico (${cumMatrizEmpleadoHistoricoModel.codMatriz})`));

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