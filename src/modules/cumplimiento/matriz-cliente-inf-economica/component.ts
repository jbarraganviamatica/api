import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumMatrizClienteEconomicaRepository from './repository';
import { 
    NO_ACTUALIZA_REGISTRO, 
    NO_INGRESA_REGISTRO 
} from "../../../globals/seguridad/mensajes";
import { CumMatrizClienteInfEconomicaModel } from "../../../entities/cumMatrizClienteInfEconomicaModel";
import { CumMatrizClienteInfEconomicaProcesoInterface } from "../../../interfaces/financiero/cumplimiento/cumMatrizClienteInfEconomica.interface";

export default class CumMatrizClienteInfEconomicaComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }

    getByCodMatriz(
        cnx: CnxInterface,
        codMatriz: number,
    ) {
        return new CumMatrizClienteEconomicaRepository().getByCodMatriz(
            cnx.cnxConsulta,
            codMatriz,
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CumMatrizClienteInfEconomicaProcesoInterface) {
        try {
            const cumMatrizClienteInfEconomicaModel = payload as CumMatrizClienteInfEconomicaModel;
            
            const respIngresar = await new CumMatrizClienteEconomicaRepository().insert(cnx.cnxProceso, cumMatrizClienteInfEconomicaModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`matriz cliente inf economica (${cumMatrizClienteInfEconomicaModel.periodo})`));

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
        payload: CumMatrizClienteInfEconomicaProcesoInterface) {
        try {
            const cumMatrizClienteInfEconomicaModel = payload as CumMatrizClienteInfEconomicaModel;
            
            const respActualizar = await new CumMatrizClienteEconomicaRepository().update(
                cnx.cnxProceso,
                codMatriz,
                periodo,
                cumMatrizClienteInfEconomicaModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('matriz cliente inf economica'));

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

}