import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import ConfHistoricoIvaRepository from "./repository";
import { NO_ACTUALIZA_REGISTRO, NO_INGRESA_REGISTRO } from "../../../globals/seguridad/mensajes";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { ConfHistoricoIvaModel } from "../../../entities/confHistoricoIvaModel";
import { ConfHistoricoIvaProcesoInterface } from "../../../interfaces/configuracion/confHistoricoIva.interface";

export default class ConfHistoricoIvaComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error("Method not implemented.");
    }

    getAllByCodImpuesto(
        cnx: CnxInterface,
        codImpuesto: number
    ) {
        return new ConfHistoricoIvaRepository().getAllByCodImpuesto(
            cnx.cnxConsulta,
            codImpuesto
        );
    }

    getByCodImpuestoLast(
        cnx: CnxInterface,
        codImpuesto: number
    ) {
        return new ConfHistoricoIvaRepository().getByCodImpuestoLast(
            cnx.cnxConsulta,
            codImpuesto
        );
    }

    getMaxHistoricoIva(
        cnx: CnxInterface,
    ) {
        return new ConfHistoricoIvaRepository().getMaxHistoricoIva(
            cnx.cnxConsulta,
        );
    }
    
    async insert(
        cnx: CnxInterface,
        payload: ConfHistoricoIvaProcesoInterface) {
        try {
            const confHistoricoIvaModel = payload as ConfHistoricoIvaModel;
            
            let codHistoricoIva = 0;
            const [ historicoIva ] = await new ConfHistoricoIvaComponent().getMaxHistoricoIva(cnx);
            
            if(historicoIva)
                codHistoricoIva = historicoIva.codHistoricoIva + 1;
            
            confHistoricoIvaModel.codHistoricoIva = codHistoricoIva;
            const respIngresar = await new ConfHistoricoIvaRepository().insert(cnx.cnxProceso, confHistoricoIvaModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(`historico iva (${codHistoricoIva})`
            ));

            return {
                codHistoricoIva,
            };
        } catch (error) {
            throw error;
        }
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: string | number, payload: any) {
        throw new Error("Method not implemented.");
    }

    async updateBasico(
        cnx: CnxInterface,
        codHistoricoIva: number,
        payload: ConfHistoricoIvaProcesoInterface) {
        try {
            const confHistoricoIvaModel = payload as ConfHistoricoIvaModel;
            
            const respActualizar = await new ConfHistoricoIvaRepository().updateBasico(
                cnx.cnxProceso,
                codHistoricoIva,
                confHistoricoIvaModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO("historico iva"));

            return {
                codHistoricoIva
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