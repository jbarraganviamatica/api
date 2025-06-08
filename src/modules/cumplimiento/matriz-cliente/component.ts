import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumMatrizClienteRepository from './repository';
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_INGRESA_REGISTRO 
} from "../../../globals/seguridad/mensajes";
import { 
    CumMatrizClienteGetAllInterface,
    CumMatrizClienteProcesoInterface 
} from "../../../interfaces/financiero/cumplimiento/cumMatrizCliente.interface";
import { CumMatrizClienteModel } from "../../../entities/cumMatrizClienteModel";

export default class CumMatrizClienteComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cumMatrizClienteRepository = new CumMatrizClienteRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cumMatrizClienteRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cumMatrizClienteRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: CumMatrizClienteGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codCliente,
            codMatriz,
            codNegocioFiduciario,
            numIdentificacion,
            estado
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE 0 = 0\n`;
        
        condiciones += estado ? `AND cum_matriz_cliente.estado = '${estado}' \n`: '';
        condiciones += codCliente !== 'null' ? `AND cum_matriz_cliente.cod_cliente = ${codCliente} \n`: '';
        condiciones += codMatriz !== 'null' ? `AND cum_matriz_cliente.cod_matriz = ${codMatriz} \n`: '';
        condiciones += codNegocioFiduciario !== 'null' ? `AND cum_matriz_cliente.cod_negocio_fiduciario = ${codNegocioFiduciario} \n`: '';
        condiciones += numIdentificacion ? `AND cum_matriz_cliente.num_identificacion = '${numIdentificacion}' \n` : "";
        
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
        return new CumMatrizClienteRepository().getByCodMatriz(
            cnx.cnxConsulta,
            codMatriz
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CumMatrizClienteProcesoInterface) {
        try {
            const cumMatrizClienteModel = payload as CumMatrizClienteModel;
            cumMatrizClienteModel.fecCreacion = new Date();
            cumMatrizClienteModel.codUsuarioIng = global.usuarioSistema.codUsuario;

            const respIngresar = await new CumMatrizClienteRepository().insert(cnx.cnxProceso, cumMatrizClienteModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`matriz cliente (${cumMatrizClienteModel.codMatriz})`));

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
        payload: CumMatrizClienteProcesoInterface) {
        try {
            const cumMatrizClienteModel = payload as CumMatrizClienteModel;
            cumMatrizClienteModel.fecActualiza = new Date();
            cumMatrizClienteModel.codUsuarioAct = global.usuarioSistema.codUsuario;

            const respActualizar = await new CumMatrizClienteRepository().updateByCodMatriz(
                cnx.cnxProceso,
                codMatriz,
                cumMatrizClienteModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('matriz cliente'));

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