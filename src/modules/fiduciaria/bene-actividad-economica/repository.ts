import { FidConstBeneActividadEconomicaModel } from "../../../entities/fidConstBeneActvidadEconomicaModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class FidConsBeneActividadEconomicaRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getByCods(
        cnx: EntityManager,
        codEmpresa: number,
        codPersona: number,
        tipoActividadEconomica: string
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                situacion_laboral as situacionLaboral,
                act_economica_empresa as actEconomicaEmpresa
            FROM
                fid_const_bene_actividad_economica
            WHERE
                cod_empresa = ${codEmpresa}
                and cod_persona = ${codPersona}
                and tipo_actividad_economica = '${tipoActividadEconomica}'
            `
        );
    }

    insert(cnx: EntityManager, objModelo: FidConstBeneActividadEconomicaModel): Promise<FidConstBeneActividadEconomicaModel> {
        return cnx.save(FidConstBeneActividadEconomicaModel, objModelo);
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }

    updateByCods(
        cnx: EntityManager,
        codEmpresa: number,
        codPersona: number,
        tipoActividadEconomica: string,
        objModelo: FidConstBeneActividadEconomicaModel
    ): Promise<UpdateResult> {
        return cnx.update(
            FidConstBeneActividadEconomicaModel,
            {
                codEmpresa,
                codPersona,
                tipoActividadEconomica
            },
            objModelo
        );
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }

}