import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumMatrizProveedorRepository from './repository';
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_INGRESA_REGISTRO 
} from "../../../globals/seguridad/mensajes";
import { CumMatrizProveedorModel } from "../../../entities/cumMatrizProveedorModel";
import { CumMatrizProveedorGetAllInterface, CumMatrizProveedorProcesoInterface } from "../../../interfaces/financiero/cumplimiento/cumMatrizProveedor.interface";

export default class CumMatrizProveedorComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cumMatrizProveedorRepository = new CumMatrizProveedorRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cumMatrizProveedorRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cumMatrizProveedorRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: CumMatrizProveedorGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codMatriz,
            codProveedor,
            estado
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE 0 = 0\n`;
        
        condiciones += estado ? `AND estado = '${estado}' \n`: '';
        condiciones += codProveedor !== 'null' ? `AND cod_proveedor = ${codProveedor} \n`: '';
        condiciones += codMatriz !== 'null' ? `AND cod_matriz = ${codMatriz} \n`: '';
        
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
        return new CumMatrizProveedorRepository().getByCodMatriz(
            cnx.cnxConsulta,
            codMatriz
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CumMatrizProveedorProcesoInterface) {
        try {
            const cumMatrizProveedorModel = payload as CumMatrizProveedorModel;
            cumMatrizProveedorModel.fecCreacion = new Date();
            cumMatrizProveedorModel.codUsuarioIng = global.usuarioSistema.codUsuario;

            const respIngresar = await new CumMatrizProveedorRepository().insert(cnx.cnxProceso, cumMatrizProveedorModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`matriz proveedor (${cumMatrizProveedorModel.codMatriz})`));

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
        payload: CumMatrizProveedorProcesoInterface) {
        try {
            const cumMatrizProveedorModel = payload as CumMatrizProveedorModel;
            cumMatrizProveedorModel.fecActualiza = new Date();
            cumMatrizProveedorModel.codUsuarioAct = global.usuarioSistema.codUsuario;

            const respActualizar = await new CumMatrizProveedorRepository().updateByCodMatriz(
                cnx.cnxProceso,
                codMatriz,
                cumMatrizProveedorModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('matriz proveedor'));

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