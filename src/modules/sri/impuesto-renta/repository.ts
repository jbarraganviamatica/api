import { RepositoryInterface } from "../../../interfaces/configuracion/repository.interface";
import { DeleteResult, EntityManager, UpdateResult } from "typeorm";
import { SriImpuestoRentaModel } from "../../../entities/sriImpuestoRentaModel";

export default class SriImpuestoRentaRepository implements RepositoryInterface {
    
    getAll(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                periodo,
                fraccion_desde AS fraccionDesde,
                fraccion_hasta AS fraccionHasta,
                retencion_fraccion_basica AS retencionFraccionBasica,
                retencion_excedente AS retencionExcedente
            FROM
                sri_impuesto_renta 
            ${ condiciones }
            `
        );
    }

    getAllCount(cnx: EntityManager, condiciones: string): Promise<any[]> {
        return cnx.query(
            `
            SELECT 
                COUNT(periodo) AS cantidad
            FROM 
                sri_impuesto_renta     
            ${ condiciones }
            `
        );
    }


    getByPeriodo(
        cnx: EntityManager,
        periodo: number,
    ): Promise<any[]> {
        return cnx.query(
            `
            SELECT
                periodo,
                fraccion_desde AS fraccionDesde,
                fraccion_hasta AS fraccionHasta,
                retencion_fraccion_basica AS retencionFraccionBasica,
                retencion_excedente AS retencionExcedente
            FROM 
                sri_impuesto_renta
            WHERE
                periodo = ${periodo}

            `
        );
    }
    
    insert(cnx: EntityManager, objModelo: SriImpuestoRentaModel): Promise<SriImpuestoRentaModel> {
        return cnx.save(SriImpuestoRentaModel, objModelo);
    }
    
    update(
        cnx: EntityManager,
        codEmpresa: number,
        periodo: number, 
        objModelo: SriImpuestoRentaModel
        ): Promise<UpdateResult> {
            return cnx.update(
                SriImpuestoRentaModel,
                {
                    periodo,
                },
                objModelo
            );
    }

    
    delete(cnx: EntityManager, codEmpresa: number, cod: string | number, objModelo: any): Promise<any> {
        throw new Error("Method not implemented.");
    }

    hardDelete(
        cnx: EntityManager,
        periodo: number,
    ): Promise<DeleteResult> {
        return cnx.createQueryBuilder()
            .delete()
            .from(SriImpuestoRentaModel)
            .where('periodo = :periodo', { periodo })
            .execute();
    }
    

}