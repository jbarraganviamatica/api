import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumMatrizProveedorHistoricoRepository from './repository';
import { NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";
import { 
    CumMatrizProveedorHistoricoGetAllInterface, 
    CumMatrizProveedorHistoricoProcesoInterface 
} from "../../../interfaces/financiero/cumplimiento/cumMatrizProveedorHistorico.interface";
import { CumMatrizProveedorHistoricoModel } from "../../../entities/cumMatrizProveedorHistoricoModel";

export default class CumMatrizProveedorHistoricoComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cumMatrizProveedorHistoricoRepository = new CumMatrizProveedorHistoricoRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cumMatrizProveedorHistoricoRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cumMatrizProveedorHistoricoRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: CumMatrizProveedorHistoricoGetAllInterface,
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
        condiciones += campoBusqueda ? `AND (cum_matriz_proveedor.nombre_razon_social LIKE UPPER('%${ campoBusqueda }%'))\n`: '';
        condiciones += estado ? `AND cum_matriz_proveedor_historico.estado = '${estado}' \n`: '';
        condiciones += codPersona !== 'null' ? `AND cum_matriz_proveedor.cod_persona = ${codPersona} \n` : '';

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
        return new CumMatrizProveedorHistoricoRepository().getMaxSecHistorico(
            cnx.cnxConsulta,
            codMatriz,
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CumMatrizProveedorHistoricoProcesoInterface) {
        try {
            const cumMatrizProveedorHistoricoModel = payload as CumMatrizProveedorHistoricoModel;
            cumMatrizProveedorHistoricoModel.codUsuario  = global.usuarioSistema.codUsuario;
            cumMatrizProveedorHistoricoModel.fechaActualizacion = new Date();
            
            const respIngresar = await new CumMatrizProveedorHistoricoRepository().insert(cnx.cnxProceso, cumMatrizProveedorHistoricoModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`matriz historico detalle (${cumMatrizProveedorHistoricoModel.codMatriz})`));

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