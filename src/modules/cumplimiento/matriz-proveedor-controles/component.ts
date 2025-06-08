import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumMatrizProveedorControlesRepository from './repository';
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_INGRESA_REGISTRO 
} from "../../../globals/seguridad/mensajes";
import { CumMatrizProveedorControlesModel } from "../../../entities/cumMatrizProveedorControlesModel";
import { CumMatrizProveedorControlesProcesoInterface } from "../../../interfaces/financiero/cumplimiento/cumMatrizProveedorControles.interface";

export default class CumMatrizProveedorControlesComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }

    getAllByCodMatriz(
        cnx: CnxInterface,
        codMatriz: number,
    ) {
        return new CumMatrizProveedorControlesRepository().getAllByCodMatriz(
            cnx.cnxConsulta,
            codMatriz,
        );
    }

    getByCodMatrizAndCodControl(
        cnx: CnxInterface,
        codMatriz: number,
        codControl: number
    ) {
        return new CumMatrizProveedorControlesRepository().getByCodMatrizAndCodControl(
            cnx.cnxConsulta,
            codMatriz,
            codControl
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CumMatrizProveedorControlesProcesoInterface) {
        try {
            const cumMatrizControlesModel = payload as CumMatrizProveedorControlesModel;
            
            const respIngresar = await new CumMatrizProveedorControlesRepository().insert(cnx.cnxProceso, cumMatrizControlesModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`matriz proveedor controles (${cumMatrizControlesModel.codMatriz})`));

            return {
                codControl: respIngresar.codControl
            };
        } catch (error) {
            throw error;
        }
    }

    async update(
        cnx: CnxInterface,
        codMatriz: number,
        codControl: number,
        payload: CumMatrizProveedorControlesProcesoInterface) {
        try {
            const cumMatrizControlesModel = payload as CumMatrizProveedorControlesModel;
            
            const respActualizar = await new CumMatrizProveedorControlesRepository().update(
                cnx.cnxProceso,
                codMatriz,
                codControl,
                cumMatrizControlesModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('matriz proveedor control'));

            return codControl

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
        codControl: number
    ){
        try {
            
            const resp = await new CumMatrizProveedorControlesRepository().hardDelete(
                cnx.cnxProceso,
                codMatriz,
                codControl
            );

            if (resp.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('matriz proveedor control'));

            return codControl

        } catch (error) {
            throw error;
        }
    }

}