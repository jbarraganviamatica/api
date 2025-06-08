import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumMatrizEmpleadoDetalleRepository from './repository';
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_INGRESA_REGISTRO 
} from "../../../globals/seguridad/mensajes";
import { CumMatrizEmpleadoDetalleModel } from "../../../entities/cumMatrizEmpleadoDetalleModel";
import { CumMatrizEmpleadoDetalleProcesoInterface } from "../../../interfaces/financiero/cumplimiento/cumMatrizEmpleadoDetalle.interface";

export default class CumMatrizEmpleadoDetalleComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }

    getAllByCodMatriz(
        cnx: CnxInterface,
        codMatriz: number,
    ) {
        return new CumMatrizEmpleadoDetalleRepository().getAllByCodMatriz(
            cnx.cnxConsulta,
            codMatriz,
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CumMatrizEmpleadoDetalleProcesoInterface) {
        try {
            const cumMatrizEmpleadoDetalleModel = payload as CumMatrizEmpleadoDetalleModel;
            
            const respIngresar = await new CumMatrizEmpleadoDetalleRepository().insert(cnx.cnxProceso, cumMatrizEmpleadoDetalleModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`matriz empleado detalle (${cumMatrizEmpleadoDetalleModel.periodo})`));

            return {
                periodo: respIngresar.periodo
            };
        } catch (error) {
            throw error;
        }
    }

    async update(
        cnx: CnxInterface,
        codMatriz: number,
        periodo: number,
        payload: any) {
        try {
            const cumMatrizEmpleadoDetalleModel = payload as CumMatrizEmpleadoDetalleModel;
            
            const respActualizar = await new CumMatrizEmpleadoDetalleRepository().update(
                cnx.cnxProceso,
                codMatriz,
                periodo,
                cumMatrizEmpleadoDetalleModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('matriz empleado detalle'));

            return periodo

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

    async hardDelete(
        cnx: CnxInterface, 
        codMatriz: number,
        periodo: number
    ){
        try {
            
            const resp = await new CumMatrizEmpleadoDetalleRepository().hardDelete(
                cnx.cnxProceso,
                codMatriz,
                periodo
            );

            if (resp.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('matriz empleado detalle'));

            return periodo

        } catch (error) {
            throw error;
        }
    }

}