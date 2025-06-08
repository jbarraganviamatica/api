import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { EntityManager, UpdateResult } from "typeorm";
import { AfiDetdepreciacionModel } from "../../../entities/afiDetDepreciacionModel";

export default class AfiDepreciacionDetRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        throw new Error("Method not implemented.");
    }

    getAllByCodActivoFijo(cnx: EntityManager, codEmpresa:number, codActivoFijo: number): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                cod_activo_fijo as codActivoFijo,
                cod_cab_depreciacion as codCabDepreciacion,
                valor_activo As valorActivo
            FROM
                afi_det_depreciacion
            WHERE
                cod_empresa = ${codEmpresa}
                AND cod_activo_fijo = ${codActivoFijo}
            `
        );
    }

    insert(cnx: EntityManager, objModelo: AfiDetdepreciacionModel): Promise<AfiDetdepreciacionModel> {
        return cnx.save(AfiDetdepreciacionModel, objModelo);
    }

    update(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<UpdateResult> {
        throw new Error("Method not implemented.");
    }

    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }

}