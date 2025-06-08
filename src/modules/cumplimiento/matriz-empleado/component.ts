import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumMatrizEmpleadoRepository from './repository';
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_INGRESA_REGISTRO 
} from "../../../globals/seguridad/mensajes";
import { CumMatrizEmpleadoModel } from "../../../entities/cumMatrizEmpleadoModel";
import { CumMatrizEmpleadoGetAllInterface, CumMatrizEmpleadoProcesoInterface } from "../../../interfaces/financiero/cumplimiento/cumMatrizEmpleado.interface";

export default class CumMatrizEmpleadoComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cumMatrizEmpleadoRepository = new CumMatrizEmpleadoRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cumMatrizEmpleadoRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cumMatrizEmpleadoRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: CumMatrizEmpleadoGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            codMatriz,
            codEmpleado,
            estado
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE cum_matriz_empleado.cod_empresa = ${codEmpresa} \n`;
        condiciones += estado ? `AND cum_matriz_empleado.estado = '${estado}' \n`: '';
        condiciones += codEmpleado !== 'null' ? `AND cum_matriz_empleado.cod_empleado = ${codEmpleado} \n`: '';
        condiciones += codMatriz !== 'null' ? `AND cum_matriz_empleado.cod_matriz = ${codMatriz} \n`: '';
        
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodMatriz(
        cnx: CnxInterface,
        codMatriz: number
    ) {
        return new CumMatrizEmpleadoRepository().getByCodMatriz(
            cnx.cnxConsulta,
            codMatriz
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: any) {
        try {
            const cumMatrizEmpleadoModel = payload as CumMatrizEmpleadoModel;
            cumMatrizEmpleadoModel.fecCreacion = new Date();
            cumMatrizEmpleadoModel.codUsuarioIng = global.usuarioSistema.codUsuario;

            const respIngresar = await new CumMatrizEmpleadoRepository().insert(cnx.cnxProceso, cumMatrizEmpleadoModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`matriz empleado (${cumMatrizEmpleadoModel.codMatriz})`));

            return respIngresar.codMatriz;
            
        } catch (error) {
            throw error;
        }
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: number | string, payload: any) {
        throw new Error("Method not implemented.");
    }
    
    async updateByCodMatriz(
        cnx: CnxInterface,
        codMatriz: number,
        payload: CumMatrizEmpleadoProcesoInterface) {
        try {
            const cumMatrizEmpleadoModel = payload as CumMatrizEmpleadoModel;
            cumMatrizEmpleadoModel.fecActualiza = new Date();
            cumMatrizEmpleadoModel.codUsuarioAct = global.usuarioSistema.codUsuario;

            const respActualizar = await new CumMatrizEmpleadoRepository().updateByCodMatriz(
                cnx.cnxProceso,
                codMatriz,
                cumMatrizEmpleadoModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('matriz empleado'));

            return {
                codMatriz,
            };
        } catch (error) {
            throw error;
        }
    }
    
    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error("Method not implemented.");
    }

}