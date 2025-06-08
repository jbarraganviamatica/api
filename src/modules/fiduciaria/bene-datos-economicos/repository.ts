import { FidConstBeneDatosEconomicosModel } from "../../../entities/fidConstBeneDatosEconomicosModel";
import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";

export default class FidConsBeneDatosEconomicosRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getByCods(
        cnx: EntityManager,
        codEmpresa: number,
        codPersona: number,
        tipoDatoEconomico: string
    ): Promise<any[]> {
        return cnx.query(
          `
            SELECT
                sueldo_fijo as sueldoFijo
            FROM
                fid_const_bene_datos_economicos
            WHERE
                cod_empresa = ${codEmpresa}
                and cod_persona = ${codPersona}
                and tipo_dato_economico = '${tipoDatoEconomico}'
            `
        );
    }

    insert(cnx: EntityManager, objModelo: FidConstBeneDatosEconomicosModel): Promise<FidConstBeneDatosEconomicosModel> {
        return cnx.save(FidConstBeneDatosEconomicosModel, objModelo);
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }

    updateByCods(
        cnx: EntityManager,
        codEmpresa: number,
        codPersona: number,
        tipoDatoEconomico: string,
        objModelo: FidConstBeneDatosEconomicosModel
    ): Promise<UpdateResult> {
        return cnx.update(
            FidConstBeneDatosEconomicosModel,
            {
                codEmpresa,
                codPersona,
                tipoDatoEconomico
            },
            objModelo
        );
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }

}