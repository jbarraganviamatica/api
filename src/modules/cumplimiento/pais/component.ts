import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CumPaisRepository from './repository';
import { 
    NO_ACTUALIZA_REGISTRO,
    NO_ELIMINA_REGISTRO,
    NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";
import { CumPaisModel } from "../../../entities/cumPaisModel";
import { CumPaisProcesoInterface } from "../../../interfaces/financiero/fiduciaria/cumPais.interface";

export default class CumPaisComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }

    getCombo(
        cnx: CnxInterface,
    ) {
        return new CumPaisRepository().getCombo(
            cnx.cnxConsulta,
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: CumPaisProcesoInterface) {
        try {
            const cumPaisModel = payload as CumPaisModel;
            const respIngresar = await new CumPaisRepository().insert(cnx.cnxProceso, cumPaisModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`pais catalogo (${cumPaisModel.codPais})`));

            return {
                codPais: cumPaisModel.codPais,
            };
        } catch (error) {
            throw error;
        }
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: number | string, payload: any) {
        throw new Error("Method not implemented.");
    }

    async updateByCodPais(
        cnx: CnxInterface,
        codPais: number,
        payload: CumPaisProcesoInterface) {
        try {
            const cumPaisModel = payload as CumPaisModel;
            
            const respActualizar = await new CumPaisRepository().updateByCodPais(
                cnx.cnxProceso,
                codPais,
                cumPaisModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('pais'));

            return {
                codPais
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

    async hardDelete(
        cnx: CnxInterface,
        codPais: number,
    ) {
        try {
            const respEliminar = await new CumPaisRepository().hardDelete(cnx.cnxProceso, codPais);

            if(respEliminar.affected === 0)
                throw new Error(
                  NO_ELIMINA_REGISTRO(`pais (${codPais})`)
                );
                
            return codPais;

        } catch (error) {
            throw error;
        }
    }

}