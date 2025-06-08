import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import FidConsBeneActividadEconomicaRepository from "./repository";
import { NO_ACTUALIZA_REGISTRO, NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";
import { FidConstBeneActividadEconomicaModel } from "../../../entities/fidConstBeneActvidadEconomicaModel";
import { FidConsBeneAtividadEconomicaGetByCodsInterface, FidConsBeneAtividadEconomicaProcesoInterface } from "../../../interfaces/financiero/fiduciaria/fidConsBeneActividadEconomica.interface";

export default class FidConsBeneActividadEconomicaComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }

    getByCods(
        cnx: CnxInterface,
        cond: FidConsBeneAtividadEconomicaGetByCodsInterface,
    ) {
        const { codEmpresa, codPersona, tipoActividadEconomica } = cond;

        return new FidConsBeneActividadEconomicaRepository().getByCods(
            cnx.cnxConsulta,
            codEmpresa,
            codPersona,
            tipoActividadEconomica
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: FidConsBeneAtividadEconomicaProcesoInterface) {
        try {
            const fidConstBeneActividadEconomicaModel = payload as FidConstBeneActividadEconomicaModel;
            fidConstBeneActividadEconomicaModel.fecIngresoMod = new Date();
            const respIngresar = await new FidConsBeneActividadEconomicaRepository().insert(cnx.cnxProceso, fidConstBeneActividadEconomicaModel);
    
            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`cons bene actividad economica (${fidConstBeneActividadEconomicaModel.codPersona})`));
    
            return {
                codPersona: respIngresar.codPersona,
            };
        } catch (error) {
            throw error;
        }
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error("Method not implemented.");
    }

    async updateByCods(
        cnx: CnxInterface,
        cond: FidConsBeneAtividadEconomicaGetByCodsInterface,
        payload: FidConsBeneAtividadEconomicaProcesoInterface) {
        try {
            const { codEmpresa, codPersona, tipoActividadEconomica } = cond;

            const fidConstBeneActividadEconomicaModel = payload as FidConstBeneActividadEconomicaModel;
            fidConstBeneActividadEconomicaModel.fecIngresoMod = new Date();

            const respActualizar = await new FidConsBeneActividadEconomicaRepository().updateByCods(
                cnx.cnxProceso,
                codEmpresa,
                codPersona,
                tipoActividadEconomica,
                fidConstBeneActividadEconomicaModel
            );
    
            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('cons bene actividad economica'));
    
            return {
                codPersona
            };
        } catch (error) {
            throw error;
        }
    }
    
    delete(cnx: CnxInterface, codEmpresa: number, cod: string | number) {
        throw new Error("Method not implemented.");
    }

}