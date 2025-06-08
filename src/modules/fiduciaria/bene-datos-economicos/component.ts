import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import FidConsBeneDatosEconomicosRepository from "./repository";
import { NO_ACTUALIZA_REGISTRO, NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";
import { FidConstBeneDatosEconomicosModel } from '../../../entities/fidConstBeneDatosEconomicosModel'
import { FidConsBeneDatosEconomicosGetByCodsInterface, FidConsBeneDatosEconomicosProcesoInterface } from "../../../interfaces/financiero/fiduciaria/fidConsBeneDatosEconomicos.interface";
export default class FidConsBeneDatosEconomicosComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }

    getByCods(
        cnx: CnxInterface,
        cond: FidConsBeneDatosEconomicosGetByCodsInterface,
        ) {
            const { codEmpresa, codPersona, tipoDatoEconomico } = cond;
    
        return new FidConsBeneDatosEconomicosRepository().getByCods(
            cnx.cnxConsulta,
            codEmpresa,
            codPersona,
            tipoDatoEconomico
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: FidConsBeneDatosEconomicosProcesoInterface) {
        try {
            const fidConstBeneDatosEconomicosModel = payload as FidConstBeneDatosEconomicosModel;
            fidConstBeneDatosEconomicosModel.fecIngresoMod = new Date();
            const respIngresar = await new FidConsBeneDatosEconomicosRepository().insert(cnx.cnxProceso, fidConstBeneDatosEconomicosModel);
    
            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`cons bene datos economicos (${fidConstBeneDatosEconomicosModel.codPersona})`));
    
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
        cond: FidConsBeneDatosEconomicosGetByCodsInterface,
        payload: FidConsBeneDatosEconomicosProcesoInterface) {
        try {
            const { codEmpresa, codPersona, tipoDatoEconomico } = cond;

            const fidConstBeneDatosEconomicosModel = payload as FidConstBeneDatosEconomicosModel;
            fidConstBeneDatosEconomicosModel.fecIngresoMod = new Date();

            const respActualizar = await new FidConsBeneDatosEconomicosRepository().updateByCods(
                cnx.cnxProceso,
                codEmpresa,
                codPersona,
                tipoDatoEconomico,
                fidConstBeneDatosEconomicosModel
            );
    
            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('cons bene datos economicos'));
    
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