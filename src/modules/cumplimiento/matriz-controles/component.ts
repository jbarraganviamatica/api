import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumMatrizControlesRepository from './repository';
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_ELIMINA_REGISTRO, 
    NO_INGRESA_REGISTRO 
} from "../../../globals/seguridad/mensajes";
import { CumMatrizControlesProcesoInterface } from "../../../interfaces/financiero/cumplimiento/cumMatrizControles.interface";
import { CumMatrizControlesModel } from "../../../entities/cumMatrizControlesModel";

export default class CumMatrizControlesComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }

    getAllByCodMatriz(
        cnx: CnxInterface,
        codMatriz: number,
    ) {
        return new CumMatrizControlesRepository().getAllByCodMatriz(
            cnx.cnxConsulta,
            codMatriz,
        );
    }

    getByCodMatrizAndCodControl(
        cnx: CnxInterface,
        codMatriz: number,
        codControl: number
    ) {
        return new CumMatrizControlesRepository().getByCodMatrizAndCodControl(
            cnx.cnxConsulta,
            codMatriz,
            codControl
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CumMatrizControlesProcesoInterface) {
        try {
            const cumMatrizControlesModel = payload as CumMatrizControlesModel;
            
            const respIngresar = await new CumMatrizControlesRepository().insert(cnx.cnxProceso, cumMatrizControlesModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`matriz controles (${cumMatrizControlesModel.codMatriz})`));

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
        payload: CumMatrizControlesProcesoInterface) {
        try {
            const cumMatrizControlesModel = payload as CumMatrizControlesModel;
            
            const respActualizar = await new CumMatrizControlesRepository().update(
                cnx.cnxProceso,
                codMatriz,
                codControl,
                cumMatrizControlesModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('matriz control'));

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
            
            const resp = await new CumMatrizControlesRepository().hardDelete(
                cnx.cnxProceso,
                codMatriz,
                codControl
            );

            if (resp.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('matriz control'));

            return codControl

        } catch (error) {
            throw error;
        }
    }

}